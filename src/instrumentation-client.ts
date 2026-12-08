import * as Sentry from '@sentry/nextjs';
import { env } from '@/config/env';
import { redactSentryEvent } from '@/utils/redact-connection-url';

Sentry.init({
  dsn: env.NEXT_PUBLIC_SENTRY_DSN || undefined,

  // Environment tag — keeps staging crashes out of production crash-free rates
  // release is intentionally omitted: withSentryConfig injects it from git HEAD
  environment: env.NODE_ENV,

  // Tracing: 100% in development for local verification, 10% in production
  tracesSampleRate: env.NODE_ENV === 'development' ? 1.0 : 0.1,

  // Session Replay: 10% of regular sessions in prod, 100% of sessions with unhandled errors
  replaysSessionSampleRate: env.NODE_ENV === 'development' ? 0 : 0.1,
  replaysOnErrorSampleRate: 1.0,

  // Enable Sentry Logs integration + auto-capture warn/error console calls
  enableLogs: true,

  // Session Replay is added later by startReplayWhenIdle (below), not here.
  integrations: [
    // Forward browser console.warn and console.error calls to Sentry Logs
    Sentry.consoleLoggingIntegration({ levels: ['warn', 'error'] }),
  ],

  // Drop browser-extension errors to avoid quota noise
  beforeSend(event) {
    const frames = event.exception?.values?.[0]?.stacktrace?.frames;
    if (
      frames?.some(
        (f) =>
          f.filename?.startsWith('chrome-extension://') ||
          f.filename?.startsWith('moz-extension://')
      )
    ) {
      return null;
    }
    return redactSentryEvent(event);
  },
});

/** How long to wait for an idle moment before starting Replay anyway. */
const REPLAY_IDLE_TIMEOUT_MS = 5000;

function startReplay() {
  Sentry.addIntegration(
    Sentry.replayIntegration({
      // Privacy-first defaults: mask sensitive text and media
      maskAllText: true,
      blockAllMedia: true,
    })
  );
}

function scheduleReplayStart() {
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(startReplay, { timeout: REPLAY_IDLE_TIMEOUT_MS });
    return;
  }

  // Safari without requestIdleCallback
  window.setTimeout(startReplay, REPLAY_IDLE_TIMEOUT_MS);
}

/**
 * Lazy-load Session Replay (Sentry's documented pattern): recording every DOM change while
 * the page hydrates forces repeated layouts (`getBoundingClientRect` for blocked media) and was
 * the largest long task on the home page. Starting once the page has loaded and the browser is
 * idle keeps that work out of first load. Trade-off: an error in the first seconds has no replay.
 */
function startReplayWhenIdle() {
  if (document.readyState === 'complete') {
    scheduleReplayStart();
    return;
  }

  window.addEventListener('load', scheduleReplayStart, { once: true });
}

startReplayWhenIdle();

// Hook into Next.js App Router navigation transitions to record client routing spans
export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;

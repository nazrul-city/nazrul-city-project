'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2, UserPlus, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createAdmin } from '@/features/admin-accounts/actions/create-admin';
import {
  CREATE_ADMIN_DEFAULT_VALUES,
  createAdminSchema,
  type TCreateAdminValues,
} from '@/features/admin-accounts/components/admin-account-schema';
import { useMounted } from '@/hooks';

type TCreateAdminDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function CreateAdminDialog({ isOpen, onClose }: Readonly<TCreateAdminDialogProps>) {
  const isMounted = useMounted();
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TCreateAdminValues>({
    resolver: zodResolver(createAdminSchema),
    defaultValues: CREATE_ADMIN_DEFAULT_VALUES,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  if (!isMounted || !isOpen) {
    return null;
  }

  async function handleValidSubmit(values: TCreateAdminValues) {
    setFormError(null);
    setSuccessMessage(null);

    const result = await createAdmin(values);

    if (!result.ok && 'fieldErrors' in result) {
      if (result.fieldErrors.name) {
        setError('name', { message: result.fieldErrors.name });
      }

      if (result.fieldErrors.email) {
        setError('email', { message: result.fieldErrors.email });
      }

      if (result.fieldErrors.password) {
        setError('password', { message: result.fieldErrors.password });
      }

      return;
    }

    if (!result.ok) {
      setFormError(result.message);
      return;
    }

    reset(CREATE_ADMIN_DEFAULT_VALUES);
    setFormKey((currentKey) => currentKey + 1);
    setSuccessMessage('নতুন অ্যাডমিন অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে।');

    setTimeout(() => {
      onClose();
    }, 1200);
  }

  function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    void handleSubmit(handleValidSubmit)(event);
  }

  function handleTogglePassword() {
    setShowPassword((prev) => !prev);
  }

  function handleBackdropClick() {
    if (!isSubmitting) {
      onClose();
    }
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-admin-dialog-title"
      className="fixed inset-0 z-50 flex animate-in items-center justify-center p-3 backdrop-blur-sm fade-in-0 sm:p-4"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="বন্ধ করুন"
        onClick={handleBackdropClick}
        className="fixed inset-0 bg-background/80"
      />

      {/* Modal Dialog Content */}
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-lg animate-in flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl zoom-in-95">
        {/* Modal Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-border p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <UserPlus className="size-5" />
            </div>
            <div>
              <h2
                id="create-admin-dialog-title"
                className="text-base font-bold text-foreground sm:text-lg"
              >
                নতুন অ্যাডমিন যোগ করুন
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                নতুন অ্যাডমিনের তথ্য প্রদান করে অ্যাকাউন্ট তৈরি করুন।
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="বন্ধ করুন"
            className="size-8 rounded-full"
          >
            <X className="size-4" />
          </Button>
        </div>

        {/* Modal Body / Form */}
        <div className="overflow-y-auto p-4 sm:p-6">
          <form
            key={formKey}
            className="flex flex-col gap-4"
            noValidate
            onSubmit={handleFormSubmit}
          >
            {formError ? (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/10 p-3 text-xs text-destructive sm:text-sm"
              >
                <AlertCircle className="size-4 shrink-0" />
                <span>{formError}</span>
              </div>
            ) : null}

            {successMessage ? (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-xs text-emerald-600 sm:text-sm dark:text-emerald-400"
              >
                <CheckCircle2 className="size-4 shrink-0" />
                <span>{successMessage}</span>
              </div>
            ) : null}

            {/* Name Field */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="create-admin-name"
                className="text-xs font-semibold text-foreground sm:text-sm"
              >
                পূর্ণ নাম <span className="text-destructive">*</span>
              </label>
              <Input
                id="create-admin-name"
                type="text"
                autoComplete="name"
                placeholder="যেমন: জাকিরুল ইসলাম"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'create-admin-name-error' : undefined}
                className="min-h-11 text-base md:text-sm"
                {...register('name')}
              />
              {errors.name ? (
                <p id="create-admin-name-error" className="text-xs text-destructive">
                  {errors.name.message}
                </p>
              ) : null}
            </div>

            {/* Email Field */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="create-admin-email"
                className="text-xs font-semibold text-foreground sm:text-sm"
              >
                ইমেইল ঠিকানা <span className="text-destructive">*</span>
              </label>
              <Input
                id="create-admin-email"
                type="email"
                autoComplete="off"
                placeholder="যেমন: admin@nazrulcity.com"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'create-admin-email-error' : undefined}
                className="min-h-11 text-base md:text-sm"
                {...register('email')}
              />
              {errors.email ? (
                <p id="create-admin-email-error" className="text-xs text-destructive">
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="create-admin-password"
                className="text-xs font-semibold text-foreground sm:text-sm"
              >
                পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর) <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <Input
                  id="create-admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'create-admin-password-error' : undefined}
                  className="min-h-11 pr-11 font-mono text-base md:text-sm"
                  {...register('password')}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={isSubmitting}
                  onClick={handleTogglePassword}
                  aria-label={showPassword ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখুন'}
                  className="absolute top-1/2 right-1 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </Button>
              </div>
              {errors.password ? (
                <p id="create-admin-password-error" className="text-xs text-destructive">
                  {errors.password.message}
                </p>
              ) : (
                <p className="text-xs text-muted-foreground">
                  পাসওয়ার্ড সুরক্ষিত রাখুন। এটি অন্য অ্যাডমিনদের সাথে শেয়ার করবেন না।
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={onClose}
                className="min-h-11 text-sm font-semibold"
              >
                বাতিল
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="min-h-11 gap-2 text-sm font-semibold"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>তৈরি হচ্ছে…</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="size-4" />
                    <span>অ্যাকাউন্ট তৈরি করুন</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
}

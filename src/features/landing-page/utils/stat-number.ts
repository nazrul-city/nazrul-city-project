const BANGLA_DIGITS = '০১২৩৪৫৬৭৮৯';

/** Text before the number, the number (Bangla or Latin digits, commas allowed), text after. */
const STAT_NUMBER_PATTERN = /^([^0-9০-৯]*)([0-9০-৯][0-9০-৯,]*)(.*)$/u;

/** A hero stat such as "২৫০+" split into its number and the text around it. */
export type TStatNumber = {
  prefix: string;
  target: number;
  suffix: string;
  usesBanglaDigits: boolean;
  usesGrouping: boolean;
};

function toLatinDigits(text: string): string {
  return text.replace(/[০-৯]/gu, (digit) => String(BANGLA_DIGITS.indexOf(digit)));
}

/**
 * Reads the number out of an admin-entered stat ("২৫০+", "৬+ বছর", "1,200").
 * Returns null when there is no number, so the caller can show the text as is.
 */
export function parseStatNumber(value: string): TStatNumber | null {
  const match = STAT_NUMBER_PATTERN.exec(value.trim());

  if (!match) {
    return null;
  }

  const [, prefix = '', digits = '', suffix = ''] = match;
  const target = Number(toLatinDigits(digits.replaceAll(',', '')));

  if (!Number.isSafeInteger(target)) {
    return null;
  }

  return {
    prefix,
    target,
    suffix,
    usesBanglaDigits: /[০-৯]/u.test(digits),
    usesGrouping: digits.includes(','),
  };
}

/** Writes a number back in the same style the admin used (Bangla digits, commas). */
export function formatStatNumber(
  value: number,
  { usesBanglaDigits, usesGrouping }: Pick<TStatNumber, 'usesBanglaDigits' | 'usesGrouping'>
): string {
  const text = usesGrouping ? value.toLocaleString('en-US') : String(value);

  if (!usesBanglaDigits) {
    return text;
  }

  return text.replace(/[0-9]/g, (digit) => BANGLA_DIGITS[Number(digit)] ?? digit);
}

'use client';

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { SaveSuccessDialog } from '@/components/shared/save-success-dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { updateHomeService } from '@/features/home-services/actions';
import { HOME_SERVICE_LIMITS, HOME_SERVICE_META } from '@/features/home-services/constants';
import {
  homeServiceFormSchema,
  isHomeServiceField,
  type THomeServiceFieldErrors,
  type THomeServiceFormValues,
} from '@/features/home-services/components/home-service-form-schema';
import { HomeServiceImageField } from '@/features/home-services/components/home-service-image-field';
import { useHomeServiceImageUpload } from '@/features/home-services/hooks/use-home-service-image-upload';
import type { THomeServiceKind } from '@/features/home-services/types/home-service';
import { toBengaliDigits } from '@/utils/to-bengali-digits';

const FIELD_CLASS_NAME = 'w-full text-base md:text-base';
const INPUT_CLASS_NAME = `h-11 ${FIELD_CLASS_NAME}`;

type TFormFieldProps = {
  id: string;
  label: string;
  hint?: string;
  errorMessage?: string;
  children: ReactNode;
};

function FormField({ id, label, hint, errorMessage, children }: Readonly<TFormFieldProps>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-medium text-foreground">
        {label}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {errorMessage ? (
        <p id={`${id}-error`} className="text-base text-destructive">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}

/** Links a field to its hint and (when present) its error, for screen readers. */
function readDescribedBy(id: string, hasHint: boolean, hasError: boolean): string | undefined {
  const ids = [hasError ? `${id}-error` : null, hasHint ? `${id}-hint` : null].filter(Boolean);
  return ids.length > 0 ? ids.join(' ') : undefined;
}

type THomeServiceFormProps = {
  kind: THomeServiceKind;
  defaultValues: THomeServiceFormValues;
};

/** Edit form for one of the two fixed home services (plot or flat). */
export function HomeServiceForm({ kind, defaultValues }: Readonly<THomeServiceFormProps>) {
  const idPrefix = `home-service-${kind.toLowerCase()}`;
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<THomeServiceFormValues>({
    resolver: zodResolver(homeServiceFormSchema),
    defaultValues,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
  const imageUrl = useWatch({ control, name: 'imageUrl' });
  const imageAlt = useWatch({ control, name: 'imageAlt' });
  const description = useWatch({ control, name: 'description' });

  function handleImageUploaded(nextImageUrl: string) {
    setValue('imageUrl', nextImageUrl, { shouldDirty: true, shouldValidate: true });
  }

  const { canUpload, isUploading, uploadError, uploadFile, removeImage } =
    useHomeServiceImageUpload({
      savedImageUrl: defaultValues.imageUrl,
      onUploaded: handleImageUploaded,
    });

  const isBusy = isSubmitting || isUploading;

  function clearImageUrl() {
    setValue('imageUrl', '', { shouldDirty: true });
  }

  function handleImageRemove() {
    void removeImage(imageUrl, clearImageUrl);
  }

  function handleImageFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (file) {
      void uploadFile(file, imageUrl);
    }
  }

  function applyFieldErrors(fieldErrors: THomeServiceFieldErrors) {
    for (const [field, message] of Object.entries(fieldErrors)) {
      if (message && isHomeServiceField(field)) {
        setError(field, { message });
      }
    }
  }

  async function onSubmit(values: THomeServiceFormValues) {
    setFormError(null);

    const result = await updateHomeService(kind, values);

    if (!result.ok) {
      if ('fieldErrors' in result) {
        applyFieldErrors(result.fieldErrors);
        return;
      }

      setFormError(result.message);
      return;
    }

    setSuccessMessage(`${HOME_SERVICE_META[kind].adminLabel} সংরক্ষিত হয়েছে।`);
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    void handleSubmit(onSubmit)(event);
  }

  function handleSuccessClose() {
    setSuccessMessage(null);
  }

  const descriptionCount = `${toBengaliDigits(description.length)}/${toBengaliDigits(HOME_SERVICE_LIMITS.description)} অক্ষর`;

  return (
    <Card className="gap-6 px-4 md:px-6">
      <h2>{HOME_SERVICE_META[kind].adminLabel}</h2>

      <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
        <HomeServiceImageField
          id={`${idPrefix}-image`}
          imageUrl={imageUrl}
          imageAlt={imageAlt}
          canUpload={canUpload}
          isUploading={isUploading}
          disabled={isSubmitting}
          errorMessage={uploadError ?? errors.imageUrl?.message}
          onFileChange={handleImageFileChange}
          onRemove={handleImageRemove}
        />

        <FormField
          id={`${idPrefix}-image-alt`}
          label="ছবির বর্ণনা"
          hint="ছবিতে কী আছে, এক লাইনে (যারা ছবি দেখতে পান না তাদের জন্য)।"
          errorMessage={errors.imageAlt?.message}
        >
          <Input
            id={`${idPrefix}-image-alt`}
            autoComplete="off"
            maxLength={HOME_SERVICE_LIMITS.imageAlt}
            disabled={isBusy}
            aria-invalid={Boolean(errors.imageAlt)}
            aria-describedby={readDescribedBy(
              `${idPrefix}-image-alt`,
              true,
              Boolean(errors.imageAlt)
            )}
            className={INPUT_CLASS_NAME}
            {...register('imageAlt')}
          />
        </FormField>

        <FormField id={`${idPrefix}-title`} label="শিরোনাম" errorMessage={errors.title?.message}>
          <Input
            id={`${idPrefix}-title`}
            autoComplete="off"
            maxLength={HOME_SERVICE_LIMITS.title}
            disabled={isBusy}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={readDescribedBy(`${idPrefix}-title`, false, Boolean(errors.title))}
            className={INPUT_CLASS_NAME}
            {...register('title')}
          />
        </FormField>

        <FormField
          id={`${idPrefix}-description`}
          label="ছোট বর্ণনা"
          hint={descriptionCount}
          errorMessage={errors.description?.message}
        >
          <Textarea
            id={`${idPrefix}-description`}
            rows={4}
            maxLength={HOME_SERVICE_LIMITS.description}
            disabled={isBusy}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={readDescribedBy(
              `${idPrefix}-description`,
              true,
              Boolean(errors.description)
            )}
            className={FIELD_CLASS_NAME}
            {...register('description')}
          />
        </FormField>

        <FormField
          id={`${idPrefix}-cta-text`}
          label="বাটনের লেখা"
          hint={`বাটনটি সবসময় ${HOME_SERVICE_META[kind].href} পাতায় যাবে।`}
          errorMessage={errors.ctaText?.message}
        >
          <Input
            id={`${idPrefix}-cta-text`}
            autoComplete="off"
            maxLength={HOME_SERVICE_LIMITS.ctaText}
            disabled={isBusy}
            aria-invalid={Boolean(errors.ctaText)}
            aria-describedby={readDescribedBy(
              `${idPrefix}-cta-text`,
              true,
              Boolean(errors.ctaText)
            )}
            className={INPUT_CLASS_NAME}
            {...register('ctaText')}
          />
        </FormField>

        {formError ? (
          <p role="alert" className="text-base text-destructive">
            {formError}
          </p>
        ) : null}

        <Button type="submit" className="min-h-11 w-full md:w-auto md:self-start" disabled={isBusy}>
          {isSubmitting ? 'সংরক্ষণ হচ্ছে…' : 'সংরক্ষণ করুন'}
        </Button>
      </form>

      <SaveSuccessDialog message={successMessage} onClose={handleSuccessClose} />
    </Card>
  );
}

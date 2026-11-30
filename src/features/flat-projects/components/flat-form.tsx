'use client';

import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import {
  Building2,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Layers,
  MapPin,
} from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';
import {
  ProjectImageField,
  readImageError,
  type TProjectImageUploader,
} from '@/components/shared/project-image-field';
import { RichTextEditor } from '@/components/shared/rich-text-editor';
import { SaveSuccessDialog } from '@/components/shared/save-success-dialog';
import { createFlat, updateFlat } from '@/features/flat-projects/actions';
import {
  FLAT_CONSTRUCTION_OPTIONS,
  FLAT_FORM_DEFAULTS,
  FLAT_PROPERTY_OPTIONS,
  FLAT_STATUS_OPTIONS,
  flatFormSchema,
  type TFlatFieldErrors,
  type TFlatFormValues,
} from '@/features/flat-projects/components/flat-form-schema';

const FIELD_CLASS_NAME = 'min-h-11 w-full text-base md:text-base';

type TFlatFormProps =
  | { mode: 'create'; defaultValues?: TFlatFormValues }
  | { mode: 'edit'; flatId: string; defaultValues: TFlatFormValues };

type TFormFieldProps = {
  id: string;
  label: string;
  errorId: string;
  errorMessage?: string;
  children: ReactNode;
  hint?: string;
};

function FormField({
  id,
  label,
  errorId,
  errorMessage,
  hint,
  children,
}: Readonly<TFormFieldProps>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-foreground md:text-base">
        {label}
      </label>
      {children}
      {hint && !errorMessage ? (
        <p className="text-xs text-muted-foreground md:text-sm">{hint}</p>
      ) : null}
      {errorMessage ? (
        <p id={errorId} className="text-sm text-destructive">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}

export function FlatForm(props: Readonly<TFlatFormProps>) {
  const defaultValues = props.defaultValues ?? FLAT_FORM_DEFAULTS;
  const [formKey, setFormKey] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const uploaderRef = useRef<TProjectImageUploader | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<TFlatFormValues>({
    resolver: zodResolver(flatFormSchema),
    defaultValues,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
  const images = useWatch({ control, name: 'images' });
  const facilities = useWatch({ control, name: 'facilities' });

  function applyFieldErrors(fieldErrors: TFlatFieldErrors) {
    for (const field of Object.keys(fieldErrors) as (keyof TFlatFieldErrors)[]) {
      const message = fieldErrors[field];

      if (message) {
        setError(field, { message });
      }
    }
  }

  function handleImagesChange(nextImages: string[]) {
    setValue('images', nextImages, { shouldDirty: true, shouldValidate: true });
  }

  function handleFacilitiesChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setValue('facilities', event.target.value.split('\n'), {
      shouldDirty: true,
      shouldValidate: true,
    });
  }

  function handleSuccessClose() {
    setSuccessMessage(null);
  }

  async function handleValidSubmit(values: TFlatFormValues) {
    setFormError(null);
    const images = await uploaderRef.current?.waitForUploads();

    if (!images) {
      setFormError('ছবি আপলোড করা সম্ভব হয়নি। অনুগ্রহ করে পুনরায় নির্বাচন করে সংরক্ষণ করুন।');
      return;
    }

    const nextValues = { ...values, images: [...images] };
    const result =
      props.mode === 'create'
        ? await createFlat(nextValues)
        : await updateFlat(props.flatId, nextValues);

    if (!result.ok && 'fieldErrors' in result) {
      applyFieldErrors(result.fieldErrors);
      return;
    }

    if (!result.ok) {
      setFormError(result.message);
      return;
    }

    if (props.mode === 'create') {
      reset(FLAT_FORM_DEFAULTS);
      setFormKey((currentKey) => currentKey + 1);
      setSuccessMessage('ফ্ল্যাট প্রকল্প সফলভাবে তৈরি হয়েছে।');
      return;
    }

    setSuccessMessage('ফ্ল্যাট প্রকল্পের তথ্য সফলভাবে আপডেট করা হয়েছে।');
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    void handleSubmit(handleValidSubmit)(event);
  }

  return (
    <>
      <form key={formKey} className="flex flex-col gap-6" noValidate onSubmit={handleFormSubmit}>
        {formError ? (
          <div
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive md:text-base"
          >
            {formError}
          </div>
        ) : null}

        {/* কার্ড ১: মৌলিক পরিচিতি ও তথ্য */}
        <Card className="rounded-2xl border-border bg-card shadow-xs">
          <CardHeader className="border-b border-border/60 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Building2 className="size-5" />
              </div>
              <div>
                <CardTitle className="text-base font-bold sm:text-lg">
                  ১. মৌলিক পরিচিতি ও তথ্য
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  প্রকল্পের নাম, প্রধান শিরোনাম, স্লাগ এবং প্রপার্টির ধরন নির্ধারণ করুন।
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-5 pt-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="flat-name"
                label="প্রকল্পের নাম *"
                errorId="flat-name-error"
                errorMessage={errors.name?.message}
                hint="দাপ্তরিক ও ওয়েবসাইটে প্রদর্শনের জন্য নির্ধারিত নাম"
              >
                <Input
                  id="flat-name"
                  placeholder="যেমন: নজরুল সিটি হাইটস"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'flat-name-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('name')}
                />
              </FormField>

              <FormField
                id="flat-slug"
                label="ইউআরএল স্লাগ *"
                errorId="flat-slug-error"
                errorMessage={errors.slug?.message}
                hint="ওয়েব অ্যাড্রেস তৈরি করতে ব্যবহৃত হবে (শুধুমাত্র ছোট হাতের ইংরেজি ও হাইফেন)"
              >
                <Input
                  id="flat-slug"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="যেমন: nazrul-city-heights"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.slug)}
                  aria-describedby={errors.slug ? 'flat-slug-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('slug')}
                />
              </FormField>
            </div>

            <FormField
              id="flat-title"
              label="আকর্ষণীয় শিরোনাম *"
              errorId="flat-title-error"
              errorMessage={errors.title?.message}
              hint="লিস্টিং কার্ড ও মূল ব্যানারে প্রদর্শনের জন্য একটি আকর্ষণীয় শিরোনাম"
            >
              <Input
                id="flat-title"
                placeholder="যেমন: মিরপুর ডিওএইচএস সংলগ্ন আধুনিক সুযোগ-সুবিধা সম্বলিত লাক্সারি ফ্ল্যাট"
                autoComplete="off"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'flat-title-error' : undefined}
                className={FIELD_CLASS_NAME}
                {...register('title')}
              />
            </FormField>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="flat-intro"
                label="সংক্ষিপ্ত পরিচিতি"
                errorId="flat-intro-error"
                errorMessage={errors.shortIntro?.message}
                hint="কার্ড ভিউ ও সংক্ষেপে তুলে ধরার জন্য ১-২ বাক্যের বিবরণ"
              >
                <Input
                  id="flat-intro"
                  placeholder="যেমন: প্রাকৃতিক আলো-বাতাস ও নিরিবিলি পরিবেশে ৩ ও ৪ বেডের ফ্ল্যাট"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.shortIntro)}
                  aria-describedby={errors.shortIntro ? 'flat-intro-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('shortIntro')}
                />
              </FormField>

              <FormField
                id="flat-type"
                label="প্রপার্টির ধরন *"
                errorId="flat-type-error"
                errorMessage={errors.propertyType?.message}
                hint="প্রকল্পটি আবাসিক নাকি বাণিজ্যিক উদ্দেশ্যে নির্মিত"
              >
                <NativeSelect
                  id="flat-type"
                  className="w-full"
                  selectClassName={FIELD_CLASS_NAME}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.propertyType)}
                  aria-describedby={errors.propertyType ? 'flat-type-error' : undefined}
                  {...register('propertyType')}
                >
                  {FLAT_PROPERTY_OPTIONS.map((option) => (
                    <NativeSelectOption key={option.value} value={option.value}>
                      {option.label}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </FormField>
            </div>
          </CardContent>
        </Card>

        {/* কার্ড ২: অবস্থান ও ঠিকানা */}
        <Card className="rounded-2xl border-border bg-card shadow-xs">
          <CardHeader className="border-b border-border/60 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <MapPin className="size-5" />
              </div>
              <div>
                <CardTitle className="text-base font-bold sm:text-lg">
                  ২. অবস্থান ও যোগাযোগের ঠিকানা
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  প্রকল্পের ভৌগোলিক অবস্থান, নিকটবর্তী ল্যান্ডমার্ক এবং গুগল ম্যাপ লিঙ্ক দিন।
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-5 pt-6">
            <FormField
              id="flat-address"
              label="পূর্ণাঙ্গ ঠিকানা *"
              errorId="flat-address-error"
              errorMessage={errors.address?.message}
            >
              <Input
                id="flat-address"
                placeholder="যেমন: প্লট #১২, রোড #০৫, ব্লক #বি, মিরপুর-১২"
                autoComplete="off"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'flat-address-error' : undefined}
                className={FIELD_CLASS_NAME}
                {...register('address')}
              />
            </FormField>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="flat-district"
                label="জেলা *"
                errorId="flat-district-error"
                errorMessage={errors.district?.message}
              >
                <Input
                  id="flat-district"
                  placeholder="যেমন: ঢাকা"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.district)}
                  aria-describedby={errors.district ? 'flat-district-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('district')}
                />
              </FormField>

              <FormField
                id="flat-landmark"
                label="নিকটবর্তী পরিচিত স্থান / ল্যান্ডমার্ক"
                errorId="flat-landmark-error"
                errorMessage={errors.landmark?.message}
              >
                <Input
                  id="flat-landmark"
                  placeholder="যেমন: মেট্রোরেল স্টেশন ও সেন্ট্রাল পার্ক সংলগ্ন"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.landmark)}
                  aria-describedby={errors.landmark ? 'flat-landmark-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('landmark')}
                />
              </FormField>
            </div>

            <FormField
              id="flat-map"
              label="গুগল ম্যাপ এমবেড বা লোকেশন লিঙ্ক"
              errorId="flat-map-error"
              errorMessage={errors.mapEmbedLink?.message}
              hint="গুগল ম্যাপের শেয়ারযোগ্য লিঙ্ক বা এমবেড ইউআরএল (ঐচ্ছিক)"
            >
              <Input
                id="flat-map"
                type="url"
                placeholder="যেমন: https://maps.google.com/maps?q=..."
                autoComplete="off"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.mapEmbedLink)}
                aria-describedby={errors.mapEmbedLink ? 'flat-map-error' : undefined}
                className={FIELD_CLASS_NAME}
                {...register('mapEmbedLink')}
              />
            </FormField>
          </CardContent>
        </Card>

        {/* কার্ড ৩: ভবনের বিবরণ, মূল্য ও সময়সূচী */}
        <Card className="rounded-2xl border-border bg-card shadow-xs">
          <CardHeader className="border-b border-border/60 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Layers className="size-5" />
              </div>
              <div>
                <CardTitle className="text-base font-bold sm:text-lg">
                  ৩. ভবনের স্পেসিফিকেশন, মূল্য ও কিস্তি সুবিধা
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  ভবনের তলার সংখ্যা, প্রতি বর্গফুটের দাম, বুকিং স্ট্যাটাস ও হস্তান্তরের তারিখ।
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-5 pt-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="flat-floors"
                label="মোট তলার সংখ্যা *"
                errorId="flat-floors-error"
                errorMessage={errors.buildingTotalFloors?.message}
              >
                <Input
                  id="flat-floors"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={200}
                  placeholder="যেমন: ১০"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.buildingTotalFloors)}
                  aria-describedby={errors.buildingTotalFloors ? 'flat-floors-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('buildingTotalFloors', { valueAsNumber: true })}
                />
              </FormField>

              <FormField
                id="flat-price"
                label="প্রতি বর্গফুটের মূল্য *"
                errorId="flat-price-error"
                errorMessage={errors.pricePerSqft?.message}
              >
                <Input
                  id="flat-price"
                  placeholder="যেমন: ৭,৫০০ টাকা/বর্গফুট"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.pricePerSqft)}
                  aria-describedby={errors.pricePerSqft ? 'flat-price-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('pricePerSqft')}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="flat-status"
                label="প্রাপ্যতা / বর্তমান বুকিং অবস্থা *"
                errorId="flat-status-error"
                errorMessage={errors.status?.message}
              >
                <NativeSelect
                  id="flat-status"
                  className="w-full"
                  selectClassName={FIELD_CLASS_NAME}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.status)}
                  aria-describedby={errors.status ? 'flat-status-error' : undefined}
                  {...register('status')}
                >
                  {FLAT_STATUS_OPTIONS.map((option) => (
                    <NativeSelectOption key={option.value} value={option.value}>
                      {option.label}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </FormField>

              <FormField
                id="flat-construction"
                label="নির্মাণের বর্তমান অবস্থা *"
                errorId="flat-construction-error"
                errorMessage={errors.constructionStatus?.message}
              >
                <NativeSelect
                  id="flat-construction"
                  className="w-full"
                  selectClassName={FIELD_CLASS_NAME}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.constructionStatus)}
                  aria-describedby={
                    errors.constructionStatus ? 'flat-construction-error' : undefined
                  }
                  {...register('constructionStatus')}
                >
                  {FLAT_CONSTRUCTION_OPTIONS.map((option) => (
                    <NativeSelectOption key={option.value} value={option.value}>
                      {option.label}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="flat-handover"
                label="প্রত্যাশিত হস্তান্তর সময়সীমা"
                errorId="flat-handover-error"
                errorMessage={errors.handoverDate?.message}
              >
                <Input
                  id="flat-handover"
                  autoComplete="off"
                  placeholder="যেমন: ডিসেম্বর ২০২৭"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.handoverDate)}
                  aria-describedby={errors.handoverDate ? 'flat-handover-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('handoverDate')}
                />
              </FormField>

              <FormField
                id="flat-installment"
                label="কিস্তির সুবিধা"
                errorId="flat-installment-error"
                errorMessage={errors.installmentFacility?.message}
              >
                <Input
                  id="flat-installment"
                  placeholder="যেমন: ৩৬ মাসের সহজ কিস্তিতে পরিশোধের সুযোগ"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.installmentFacility)}
                  aria-describedby={
                    errors.installmentFacility ? 'flat-installment-error' : undefined
                  }
                  className={FIELD_CLASS_NAME}
                  {...register('installmentFacility')}
                />
              </FormField>
            </div>

            <FormField
              id="flat-offer"
              label="বিশেষ অফার (যদি থাকে)"
              errorId="flat-offer-error"
              errorMessage={errors.specialOffer?.message}
            >
              <Input
                id="flat-offer"
                placeholder="যেমন: এককালীন বুকিংয়ে ৫% বিশেষ নগদ মূল্যছাড়"
                autoComplete="off"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.specialOffer)}
                aria-describedby={errors.specialOffer ? 'flat-offer-error' : undefined}
                className={FIELD_CLASS_NAME}
                {...register('specialOffer')}
              />
            </FormField>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="flat-drive"
                label="গুগল ড্রাইভ ব্রোশিওর লিঙ্ক"
                errorId="flat-drive-error"
                errorMessage={errors.driveLink?.message}
                hint="প্রজেক্ট প্ল্যান বা ব্রোশিওর পিডিএফ-এর ড্রাইভ লিঙ্ক"
              >
                <Input
                  id="flat-drive"
                  type="url"
                  placeholder="যেমন: https://drive.google.com/file/d/..."
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.driveLink)}
                  aria-describedby={errors.driveLink ? 'flat-drive-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('driveLink')}
                />
              </FormField>

              <FormField
                id="flat-youtube"
                label="ইউটিউব ভিডিও লিঙ্ক"
                errorId="flat-youtube-error"
                errorMessage={errors.youtubeVideoUrl?.message}
                hint="প্রজেক্টের ভিডিও ট্যুর বা ইউটিউব লিঙ্ক"
              >
                <Input
                  id="flat-youtube"
                  type="url"
                  placeholder="যেমন: https://www.youtube.com/watch?v=..."
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.youtubeVideoUrl)}
                  aria-describedby={errors.youtubeVideoUrl ? 'flat-youtube-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('youtubeVideoUrl')}
                />
              </FormField>
            </div>
          </CardContent>
        </Card>

        {/* কার্ড ৪: সুযোগ-সুবিধা ও বিস্তারিত বিবরণ */}
        <Card className="rounded-2xl border-border bg-card shadow-xs">
          <CardHeader className="border-b border-border/60 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <FileText className="size-5" />
              </div>
              <div>
                <CardTitle className="text-base font-bold sm:text-lg">
                  ৪. সুযোগ-সুবিধা ও বিস্তারিত বিবরণ
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  প্রকল্পের সুযোগ-সুবিধাসমূহ এবং গ্রাহকের জানার মতো বিস্তারিত বিবরণ লিখুন।
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-6 pt-6">
            <FormField
              id="flat-facilities"
              label="বিশেষ সুযোগ-সুবিধাসমূহ"
              errorId="flat-facilities-error"
              errorMessage={errors.facilities?.message}
              hint="প্রতি লাইনে একটি করে সুবিধা লিখুন (Enter চেপে নতুন লাইন শুরু করুন)।"
            >
              <Textarea
                id="flat-facilities"
                placeholder={`যেমন:\nলিফট ও স্ট্যান্ডবাই জেনারেটর\n২৪ ঘণ্টা নিরাপত্তা ও সিসিটিভি ক্যামেরা\nপ্রশস্ত কার পার্কিং\nরুফটপ গার্ডেন ও কমিউনিটি হল`}
                rows={5}
                autoComplete="off"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.facilities)}
                aria-describedby={
                  errors.facilities
                    ? 'flat-facilities-error flat-facilities-hint'
                    : 'flat-facilities-hint'
                }
                className={FIELD_CLASS_NAME}
                value={facilities.join('\n')}
                onChange={handleFacilitiesChange}
              />
            </FormField>

            <FormField
              id="flat-description"
              label="বিস্তারিত বর্ণনা *"
              errorId="flat-description-error"
              errorMessage={errors.description?.message}
              hint="প্রকল্পের কাঠামো, ব্যবহৃত সামগ্রী, সুযোগ-সুবিধা ও পরিবেশের পূর্ণাঙ্গ বিবরণ"
            >
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <RichTextEditor
                    id="flat-description"
                    value={field.value}
                    onChange={field.onChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'flat-description-error' : undefined}
                  />
                )}
              />
            </FormField>
          </CardContent>
        </Card>

        {/* কার্ড ৫: ছবির গ্যালারি ও দৃশ্যমানতা */}
        <Card className="rounded-2xl border-border bg-card shadow-xs">
          <CardHeader className="border-b border-border/60 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <ImageIcon className="size-5" />
              </div>
              <div>
                <CardTitle className="text-base font-bold sm:text-lg">
                  ৫. ছবির গ্যালারি ও ওয়েবসাইটে দৃশ্যমানতা
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  প্রকল্পের ছবি আপলোড করুন এবং ওয়েবসাইটে প্রদর্শনের স্ট্যাটাস নির্ধারণ করুন।
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-6 pt-6">
            <ProjectImageField
              images={images}
              disabled={isSubmitting}
              errorMessage={readImageError(errors.images)}
              onImagesChange={handleImagesChange}
              uploaderRef={uploaderRef}
            />

            <fieldset className="flex flex-col gap-3.5 rounded-xl border border-border/80 bg-muted/20 p-4">
              <legend className="px-1 text-sm font-semibold text-foreground">
                দৃশ্যমানতা ও প্রাধান্য (Visibility & Highlight)
              </legend>

              <label className="flex cursor-pointer items-start gap-3 text-sm md:text-base">
                <input
                  type="checkbox"
                  className="mt-1 size-4 rounded-sm border-border text-primary focus:ring-primary"
                  disabled={isSubmitting}
                  {...register('published')}
                />
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">
                    ওয়েবসাইটে প্রকাশ করুন (Published)
                  </span>
                  <span className="text-xs text-muted-foreground md:text-sm">
                    চিহ্নিত করলে এই প্রকল্পটি সাধারণ দর্শনার্থীদের জন্য ওয়েবসাইটে দৃশ্যমান হবে।
                  </span>
                </div>
              </label>

              <label className="flex cursor-pointer items-start gap-3 text-sm md:text-base">
                <input
                  type="checkbox"
                  className="mt-1 size-4 rounded-sm border-border text-primary focus:ring-primary"
                  disabled={isSubmitting}
                  {...register('isFeatured')}
                />
                <div className="flex flex-col">
                  <span className="font-medium text-foreground">
                    হোমপেজে ফিচার্ড হিসেবে দেখান (Featured)
                  </span>
                  <span className="text-xs text-muted-foreground md:text-sm">
                    হোমপেজের বিশেষ সেকশনে সবার আগে দেখানোর জন্য নির্বাচন করুন (একবারে সর্বোচ্চ একটি
                    প্রকল্প)।
                  </span>
                </div>
              </label>
            </fieldset>
          </CardContent>
        </Card>

        {/* অ্যাকশন বাটন সেকশন */}
        <div className="flex flex-col-reverse items-center justify-end gap-3 pt-2 sm:flex-row">
          <Link
            href="/admin/flat-projects"
            className={cn(
              buttonVariants({ variant: 'outline' }),
              'min-h-11 w-full text-sm font-medium sm:w-auto',
              isSubmitting && 'pointer-events-none opacity-50'
            )}
          >
            বাতিল করুন
          </Link>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="min-h-11 w-full gap-2 text-sm font-semibold shadow-xs sm:w-auto"
          >
            {isSubmitting ? (
              <span>সংরক্ষণ হচ্ছে…</span>
            ) : (
              <>
                <CheckCircle2 className="size-4" />
                <span>
                  {props.mode === 'create' ? 'ফ্ল্যাট প্রকল্প যোগ করুন' : 'পরিবর্তন সংরক্ষণ করুন'}
                </span>
              </>
            )}
          </Button>
        </div>
      </form>
      <SaveSuccessDialog message={successMessage} onClose={handleSuccessClose} />
    </>
  );
}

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
import { createPlot, updatePlot } from '@/features/land-projects/actions';
import {
  PLOT_FORM_DEFAULTS,
  PLOT_STATUS_OPTIONS,
  plotFormSchema,
  type TPlotFieldErrors,
  type TPlotFormValues,
} from '@/features/land-projects/components/plot-form-schema';
import { cn } from '@/lib/utils';

const FIELD_CLASS_NAME = 'min-h-11 w-full text-base md:text-base';

type TPlotFormProps =
  | { mode: 'create'; defaultValues?: TPlotFormValues }
  | { mode: 'edit'; plotId: string; defaultValues: TPlotFormValues };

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

export function PlotForm(props: Readonly<TPlotFormProps>) {
  const defaultValues = props.defaultValues ?? PLOT_FORM_DEFAULTS;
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
  } = useForm<TPlotFormValues>({
    resolver: zodResolver(plotFormSchema),
    defaultValues,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
  const images = useWatch({ control, name: 'images' });
  const facilities = useWatch({ control, name: 'facilities' });

  function applyFieldErrors(fieldErrors: TPlotFieldErrors) {
    for (const field of Object.keys(fieldErrors) as (keyof TPlotFieldErrors)[]) {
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

  async function handleValidSubmit(values: TPlotFormValues) {
    setFormError(null);
    const images = await uploaderRef.current?.waitForUploads();

    if (!images) {
      setFormError('ছবি আপলোড করা সম্ভব হয়নি। অনুগ্রহ করে পুনরায় নির্বাচন করে সংরক্ষণ করুন।');
      return;
    }

    const nextValues = { ...values, images: [...images] };
    const result =
      props.mode === 'create'
        ? await createPlot(nextValues)
        : await updatePlot(props.plotId, nextValues);

    if (!result.ok && 'fieldErrors' in result) {
      applyFieldErrors(result.fieldErrors);
      return;
    }

    if (!result.ok) {
      setFormError(result.message);
      return;
    }

    if (props.mode === 'create') {
      reset(PLOT_FORM_DEFAULTS);
      setFormKey((currentKey) => currentKey + 1);
      setSuccessMessage('প্লট প্রকল্প সফলভাবে তৈরি হয়েছে।');
      return;
    }

    setSuccessMessage('প্লট প্রকল্পের তথ্য সফলভাবে আপডেট করা হয়েছে।');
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
                  প্লট প্রকল্পের নাম, মূল শিরোনাম, স্লাগ এবং সংক্ষিপ্ত পরিচিতি নির্ধারণ করুন।
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-5 pt-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="plot-name"
                label="প্রকল্পের নাম *"
                errorId="plot-name-error"
                errorMessage={errors.name?.message}
                hint="দাপ্তরিক ও ওয়েবসাইটে প্রদর্শনের জন্য নির্ধারিত নাম"
              >
                <Input
                  id="plot-name"
                  placeholder="যেমন: নজরুল গ্রিন সিটি"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'plot-name-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('name')}
                />
              </FormField>

              <FormField
                id="plot-slug"
                label="ইউআরএল স্লাগ *"
                errorId="plot-slug-error"
                errorMessage={errors.slug?.message}
                hint="ওয়েব অ্যাড্রেস তৈরি করতে ব্যবহৃত হবে (শুধুমাত্র ছোট হাতের ইংরেজি ও হাইফেন)"
              >
                <Input
                  id="plot-slug"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="যেমন: nazrul-green-city"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.slug)}
                  aria-describedby={errors.slug ? 'plot-slug-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('slug')}
                />
              </FormField>
            </div>

            <FormField
              id="plot-title"
              label="আকর্ষণীয় শিরোনাম *"
              errorId="plot-title-error"
              errorMessage={errors.title?.message}
              hint="লিস্টিং কার্ড ও মূল ব্যানারে প্রদর্শনের জন্য একটি আকর্ষণীয় শিরোনাম"
            >
              <Input
                id="plot-title"
                placeholder="যেমন: ঢাকা-মাওয়া এক্সপ্রেসওয়ে সংলগ্ন আধুনিক সুযোগ-সুবিধা সম্বলিত পরিকল্পিত প্লট প্রকল্প"
                autoComplete="off"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'plot-title-error' : undefined}
                className={FIELD_CLASS_NAME}
                {...register('title')}
              />
            </FormField>

            <FormField
              id="plot-intro"
              label="সংক্ষিপ্ত পরিচিতি"
              errorId="plot-intro-error"
              errorMessage={errors.shortIntro?.message}
              hint="কার্ড ভিউ ও সংক্ষেপে তুলে ধরার জন্য ১-২ বাক্যের বিবরণ"
            >
              <Input
                id="plot-intro"
                placeholder="যেমন: সম্পূর্ণ নির্ভেজাল ও নিষ্কণ্টক জমিতে নাগরিক জীবনের সেরা ঠিকানা"
                autoComplete="off"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.shortIntro)}
                aria-describedby={errors.shortIntro ? 'plot-intro-error' : undefined}
                className={FIELD_CLASS_NAME}
                {...register('shortIntro')}
              />
            </FormField>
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
              id="plot-address"
              label="পূর্ণাঙ্গ ঠিকানা *"
              errorId="plot-address-error"
              errorMessage={errors.address?.message}
            >
              <Input
                id="plot-address"
                placeholder="যেমন: সেক্টর #০৩, রোড #০২, নজরুল গ্রিন সিটি, কেরানীগঞ্জ"
                autoComplete="off"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'plot-address-error' : undefined}
                className={FIELD_CLASS_NAME}
                {...register('address')}
              />
            </FormField>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="plot-district"
                label="জেলা *"
                errorId="plot-district-error"
                errorMessage={errors.district?.message}
              >
                <Input
                  id="plot-district"
                  placeholder="যেমন: ঢাকা"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.district)}
                  aria-describedby={errors.district ? 'plot-district-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('district')}
                />
              </FormField>

              <FormField
                id="plot-landmark"
                label="নিকটবর্তী পরিচিত স্থান / ল্যান্ডমার্ক"
                errorId="plot-landmark-error"
                errorMessage={errors.landmark?.message}
              >
                <Input
                  id="plot-landmark"
                  placeholder="যেমন: পদ্মা সেতু সংযোগ সড়ক ও রাজউক ঝিলমিল প্রজেক্ট সংলগ্ন"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.landmark)}
                  aria-describedby={errors.landmark ? 'plot-landmark-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('landmark')}
                />
              </FormField>
            </div>

            <FormField
              id="plot-map"
              label="গুগল ম্যাপ এমবেড বা লোকেশন লিঙ্ক"
              errorId="plot-map-error"
              errorMessage={errors.mapEmbedLink?.message}
              hint="গুগল ম্যাপের শেয়ারযোগ্য লিঙ্ক বা এমবেড ইউআরএল (ঐচ্ছিক)"
            >
              <Input
                id="plot-map"
                type="url"
                placeholder="যেমন: https://maps.google.com/maps?q=..."
                autoComplete="off"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.mapEmbedLink)}
                aria-describedby={errors.mapEmbedLink ? 'plot-map-error' : undefined}
                className={FIELD_CLASS_NAME}
                {...register('mapEmbedLink')}
              />
            </FormField>
          </CardContent>
        </Card>

        {/* কার্ড ৩: জমির বিবরণ, মূল্য ও কিস্তি সুবিধা */}
        <Card className="rounded-2xl border-border bg-card shadow-xs">
          <CardHeader className="border-b border-border/60 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Layers className="size-5" />
              </div>
              <div>
                <CardTitle className="text-base font-bold sm:text-lg">
                  ৩. জমির স্পেসিফিকেশন, মূল্য ও কিস্তি সুবিধা
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  জমির পরিমাপ, প্রতি শতাংশ/কাঠার মূল্য, বুকিং স্ট্যাটাস ও পেমেন্ট সুবিধা।
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-5 pt-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="plot-area"
                label="জমির পরিমাণ / প্লটের আয়তন *"
                errorId="plot-area-error"
                errorMessage={errors.landAreaSize?.message}
              >
                <Input
                  id="plot-area"
                  placeholder="যেমন: ৩, ৫ ও ১০ কাঠা (অথবা ৫ শতাংশ)"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.landAreaSize)}
                  aria-describedby={errors.landAreaSize ? 'plot-area-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('landAreaSize')}
                />
              </FormField>

              <FormField
                id="plot-price"
                label="প্রতি শতাংশ / কাঠার মূল্য *"
                errorId="plot-price-error"
                errorMessage={errors.shotangshoPrice?.message}
              >
                <Input
                  id="plot-price"
                  placeholder="যেমন: ১২,৫০,০০০ টাকা/কাঠা"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.shotangshoPrice)}
                  aria-describedby={errors.shotangshoPrice ? 'plot-price-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('shotangshoPrice')}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="plot-status"
                label="প্রাপ্যতা / বর্তমান বুকিং অবস্থা *"
                errorId="plot-status-error"
                errorMessage={errors.status?.message}
              >
                <NativeSelect
                  id="plot-status"
                  className="w-full"
                  selectClassName={FIELD_CLASS_NAME}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.status)}
                  aria-describedby={errors.status ? 'plot-status-error' : undefined}
                  {...register('status')}
                >
                  {PLOT_STATUS_OPTIONS.map((option) => (
                    <NativeSelectOption key={option.value} value={option.value}>
                      {option.label}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </FormField>

              <FormField
                id="plot-installment"
                label="কিস্তির সুবিধা"
                errorId="plot-installment-error"
                errorMessage={errors.installmentFacility?.message}
              >
                <Input
                  id="plot-installment"
                  placeholder="যেমন: ৪৮ মাসের সহজ কিস্তিতে পরিশোধের সুযোগ"
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.installmentFacility)}
                  aria-describedby={
                    errors.installmentFacility ? 'plot-installment-error' : undefined
                  }
                  className={FIELD_CLASS_NAME}
                  {...register('installmentFacility')}
                />
              </FormField>
            </div>

            <FormField
              id="plot-offer"
              label="বিশেষ অফার (যদি থাকে)"
              errorId="plot-offer-error"
              errorMessage={errors.specialOffer?.message}
            >
              <Input
                id="plot-offer"
                placeholder="যেমন: এককালীন ক্রয়ে ১০% বিশেষ নগদ মূল্যছাড়"
                autoComplete="off"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.specialOffer)}
                aria-describedby={errors.specialOffer ? 'plot-offer-error' : undefined}
                className={FIELD_CLASS_NAME}
                {...register('specialOffer')}
              />
            </FormField>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                id="plot-drive"
                label="গুগল ড্রাইভ লেআউট / ব্রোশিওর লিঙ্ক"
                errorId="plot-drive-error"
                errorMessage={errors.driveLink?.message}
                hint="প্রজেক্ট লেআউট প্ল্যান বা ব্রোশিওর পিডিএফ-এর ড্রাইভ লিঙ্ক"
              >
                <Input
                  id="plot-drive"
                  type="url"
                  placeholder="যেমন: https://drive.google.com/file/d/..."
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.driveLink)}
                  aria-describedby={errors.driveLink ? 'plot-drive-error' : undefined}
                  className={FIELD_CLASS_NAME}
                  {...register('driveLink')}
                />
              </FormField>

              <FormField
                id="plot-youtube"
                label="ইউটিউব ভিডিও লিঙ্ক"
                errorId="plot-youtube-error"
                errorMessage={errors.youtubeVideoUrl?.message}
                hint="প্রজেক্টের ড্রোন ভিউ বা ভিডিও ট্যুর লিঙ্ক"
              >
                <Input
                  id="plot-youtube"
                  type="url"
                  placeholder="যেমন: https://www.youtube.com/watch?v=..."
                  autoComplete="off"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.youtubeVideoUrl)}
                  aria-describedby={errors.youtubeVideoUrl ? 'plot-youtube-error' : undefined}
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
                  প্রকল্পের নাগরিক সুযোগ-সুবিধাসমূহ এবং বিস্তারিত বিবরণ লিখুন।
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-6 pt-6">
            <FormField
              id="plot-facilities"
              label="বিশেষ সুযোগ-সুবিধাসমূহ"
              errorId="plot-facilities-error"
              errorMessage={errors.facilities?.message}
              hint="প্রতি লাইনে একটি করে সুবিধা লিখুন (Enter চেপে নতুন লাইন শুরু করুন)।"
            >
              <Textarea
                id="plot-facilities"
                placeholder={`যেমন:\n৪০ ও ৬০ ফুট প্রশস্ত পিচঢালা রাস্তা\nভূগর্ভস্থ বিদ্যুৎ, ওয়াসা ও গ্যাস লাইন সংযোগ\nপরিকল্পিত ড্রেনেজ ও বর্জ্য নিষ্কাশন ব্যবস্থা\nমসজিদ, পার্ক, খেলার মাঠ ও সার্বক্ষণিক নিরাপত্তা`}
                rows={5}
                autoComplete="off"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.facilities)}
                aria-describedby={
                  errors.facilities
                    ? 'plot-facilities-error plot-facilities-hint'
                    : 'plot-facilities-hint'
                }
                className={FIELD_CLASS_NAME}
                value={facilities.join('\n')}
                onChange={handleFacilitiesChange}
              />
            </FormField>

            <FormField
              id="plot-description"
              label="বিস্তারিত বর্ণনা *"
              errorId="plot-description-error"
              errorMessage={errors.description?.message}
              hint="জমির কাগজপত্র, অবস্থানগত সুবিধা ও ভবিষ্যৎ সম্ভাবনা সম্পর্কে পূর্ণাঙ্গ বিবরণ"
            >
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <RichTextEditor
                    id="plot-description"
                    value={field.value}
                    onChange={field.onChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'plot-description-error' : undefined}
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
            href="/admin/land-projects"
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
                  {props.mode === 'create' ? 'প্লট প্রকল্প যোগ করুন' : 'পরিবর্তন সংরক্ষণ করুন'}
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

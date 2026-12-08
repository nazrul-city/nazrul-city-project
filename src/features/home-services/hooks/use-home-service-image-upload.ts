import { useState } from 'react';
import { deleteProjectImageAction } from '@/actions/delete-project-image';
import { HOME_SERVICE_IMAGE_RATIO } from '@/features/home-services/constants';
import {
  canUploadProjectImages,
  isAllowedProjectImageUrl,
  isProjectImageFile,
} from '@/utils/project-image-url';
import { toBengaliDigits } from '@/utils/to-bengali-digits';
import { uploadImageToCloudinary } from '@/utils/upload-image-to-cloudinary';

const INVALID_FILE_MESSAGE = 'JPEG, PNG বা WebP ফরম্যাটের ৫ MB-এর কম ছবি ব্যবহার করুন।';
const UPLOAD_FAILED_MESSAGE = 'ছবিটি আপলোড করা সম্ভব হয়নি।';

const UNREADABLE_IMAGE_MESSAGE = 'ছবিটি পড়া যায়নি। অন্য একটি ছবি চেষ্টা করুন।';

type TUseHomeServiceImageUploadOptions = {
  /** The image currently saved in the database (never deleted from here). */
  savedImageUrl: string;
  onUploaded: (imageUrl: string) => void;
};

/**
 * Reads the photo's pixel size in the browser (before uploading) and returns an error
 * message when it is not 3:2, so a wrong-shaped photo never reaches the home page.
 */
async function readImageRatioError(file: File): Promise<string | null> {
  const bitmap = await createImageBitmap(file);
  const { width, height } = bitmap;
  bitmap.close();

  const expected = HOME_SERVICE_IMAGE_RATIO.width / HOME_SERVICE_IMAGE_RATIO.height;
  const difference = Math.abs(width / height - expected) / expected;

  if (difference <= HOME_SERVICE_IMAGE_RATIO.tolerance) {
    return null;
  }

  return `ছবির মাপ ৩:২ হতে হবে (যেমন ১২০০ × ৮০০)। এই ছবিটি ${toBengaliDigits(width)} × ${toBengaliDigits(height)} পিক্সেল — ৩:২ মাপে কেটে আবার দিন।`;
}

/**
 * If the admin uploads twice before saving, the first upload is no longer used:
 * delete it from Cloudinary so unused photos do not pile up.
 */
async function discardUnsavedUpload(previousUrl: string, savedImageUrl: string) {
  if (previousUrl === savedImageUrl || !isAllowedProjectImageUrl(previousUrl)) {
    return;
  }

  const result = await deleteProjectImageAction(previousUrl);

  if (!result.ok) {
    console.warn(`unsaved home service image was not deleted: ${result.message ?? 'unknown'}`);
  }
}

/** Uploads (or removes) the service photo; unused Cloudinary uploads are cleaned up. */
export function useHomeServiceImageUpload({
  savedImageUrl,
  onUploaded,
}: TUseHomeServiceImageUploadOptions) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function uploadFile(file: File, currentImageUrl: string) {
    setUploadError(null);

    if (!isProjectImageFile(file)) {
      setUploadError(INVALID_FILE_MESSAGE);
      return;
    }

    setIsUploading(true);

    try {
      const ratioError = await readImageRatioError(file).catch(() => UNREADABLE_IMAGE_MESSAGE);

      if (ratioError) {
        setUploadError(ratioError);
        return;
      }

      const imageUrl = await uploadImageToCloudinary(file);
      onUploaded(imageUrl);
      await discardUnsavedUpload(currentImageUrl, savedImageUrl);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : UPLOAD_FAILED_MESSAGE);
    } finally {
      setIsUploading(false);
    }
  }

  /**
   * Clears the field. An unsaved upload is deleted from Cloudinary right away;
   * the saved image is deleted by the save action once a new one replaces it,
   * so the live site never points to a missing photo.
   */
  async function removeImage(currentImageUrl: string, onRemoved: () => void) {
    setUploadError(null);
    onRemoved();
    await discardUnsavedUpload(currentImageUrl, savedImageUrl);
  }

  return {
    canUpload: canUploadProjectImages(),
    isUploading,
    uploadError,
    uploadFile,
    removeImage,
  };
}

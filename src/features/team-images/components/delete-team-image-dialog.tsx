'use client';

import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { deleteTeamImageAction } from '@/features/team-images/actions';
import type { TTeamImage } from '@/features/team-images/types/team-image';

type TDeleteTeamImageDialogProps = {
  image: TTeamImage;
  onDeleted: (id: string) => void;
};

export function DeleteTeamImageDialog({ image, onDeleted }: Readonly<TDeleteTeamImageDialogProps>) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleOpenChange(open: boolean) {
    if (isDeleting) {
      return;
    }

    setIsOpen(open);

    if (!open) {
      setErrorMessage(null);
    }
  }

  async function handleConfirmDelete() {
    setIsDeleting(true);
    setErrorMessage(null);

    const result = await deleteTeamImageAction(image.id);

    setIsDeleting(false);

    if (!result.ok) {
      setErrorMessage(result.message);
      return;
    }

    setIsOpen(false);
    onDeleted(image.id);
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger
        render={
          <Button type="button" variant="destructive" size="sm" disabled={isDeleting}>
            মুছুন
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>এই ফটোটি মুছে ফেলবেন?</AlertDialogTitle>
          <AlertDialogDescription>
            এটি Cloudinary এবং &ldquo;আমাদের সম্পর্কে&rdquo; পাতা থেকে ফটোটি স্থায়ীভাবে সরিয়ে
            দেবে। এই কাজটি পূর্বাবস্থায় ফেরানো যাবে না।
          </AlertDialogDescription>
        </AlertDialogHeader>

        {errorMessage ? (
          <p role="alert" className="text-base text-destructive">
            {errorMessage}
          </p>
        ) : null}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>বাতিল</AlertDialogCancel>
          <Button
            type="button"
            variant="destructive"
            disabled={isDeleting}
            onClick={handleConfirmDelete}
          >
            {isDeleting ? 'মুছছে…' : 'ফটো মুছুন'}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

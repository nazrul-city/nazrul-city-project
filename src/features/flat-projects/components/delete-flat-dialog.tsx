'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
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
import { deleteFlat } from '@/features/flat-projects/actions';

type TDeleteFlatDialogProps = {
  flatId: string;
  name: string;
};

export function DeleteFlatDialog({ flatId, name }: Readonly<TDeleteFlatDialogProps>) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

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
    const result = await deleteFlat(flatId);
    setIsDeleting(false);

    if (!result.ok) {
      setErrorMessage(
        'message' in result ? result.message : 'ফ্ল্যাট প্রকল্পটি মুছে ফেলা সম্ভব হয়নি।'
      );
      return;
    }

    setIsOpen(false);
    router.refresh();
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger
        render={
          <Button
            type="button"
            variant="destructive"
            size="sm"
            disabled={isDeleting}
            className="gap-1.5"
          >
            <Trash2 className="size-3.5" />
            <span>মুছুন</span>
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>এই ফ্ল্যাট প্রকল্পটি মুছে ফেলবেন?</AlertDialogTitle>
          <AlertDialogDescription>
            এটি স্থায়ীভাবে &ldquo;{name}&rdquo; মুছে ফেলবে এবং পাবলিক ওয়েবসাইট থেকে সরিয়ে দেবে।
            এই কাজটি পূর্বাবস্থায় ফেরানো যাবে না।
          </AlertDialogDescription>
        </AlertDialogHeader>
        {errorMessage ? (
          <p role="alert" className="text-sm text-destructive">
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
            {isDeleting ? 'মুছে ফেলা হচ্ছে…' : 'ফ্ল্যাট মুছুন'}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

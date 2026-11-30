'use client';

import { useState } from 'react';
import { AlertCircle, Loader2, Trash2 } from 'lucide-react';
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
import { deleteAdmin } from '@/features/admin-accounts/actions/delete-admin';
import type { TAdminAccount } from '@/features/admin-accounts/types/admin-account';

type TDeleteAdminDialogProps = {
  account: TAdminAccount;
};

export function DeleteAdminDialog({ account }: Readonly<TDeleteAdminDialogProps>) {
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

    const result = await deleteAdmin(account.id);

    setIsDeleting(false);

    if (!result.ok) {
      setErrorMessage(result.message);
      return;
    }

    setIsOpen(false);
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger
        render={
          <Button
            type="button"
            variant="destructive"
            size="sm"
            className="cursor-pointer gap-1.5 text-xs font-semibold"
          />
        }
      >
        <Trash2 className="size-3.5" />
        <span>মুছুন</span>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>অ্যাডমিন অ্যাকাউন্ট মুছবেন?</AlertDialogTitle>
          <AlertDialogDescription>
            {account.name} ({account.email}) অ্যাকাউন্টটি স্থায়ীভাবে মুছে ফেলা হবে। তারা আর
            অ্যাডমিন প্যানেলে প্রবেশ করতে পারবেন না। এই কাজটি পূর্বাবস্থায় ফেরানো যাবে না।
          </AlertDialogDescription>
        </AlertDialogHeader>

        {errorMessage ? (
          <div
            role="alert"
            className="flex items-center gap-1.5 rounded-xl border border-destructive/20 bg-destructive/10 p-2.5 text-xs text-destructive"
          >
            <AlertCircle className="size-3.5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        ) : null}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>বাতিল</AlertDialogCancel>
          <Button
            type="button"
            variant="destructive"
            disabled={isDeleting}
            onClick={handleConfirmDelete}
            className="gap-2"
          >
            {isDeleting ? (
              <>
                <Loader2 className="size-3.5 animate-spin" />
                <span>মুছে ফেলা হচ্ছে…</span>
              </>
            ) : (
              <>
                <Trash2 className="size-3.5" />
                <span>অ্যাকাউন্ট মুছুন</span>
              </>
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

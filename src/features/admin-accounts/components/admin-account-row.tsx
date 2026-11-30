'use client';

import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Power,
  Shield,
  ShieldCheck,
  User,
  UserX,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { updateAdminStatus } from '@/features/admin-accounts/actions/update-admin-status';
import { DeleteAdminDialog } from '@/features/admin-accounts/components/delete-admin-dialog';
import {
  ADMIN_ACCOUNT_ROLE_LABELS,
  type TAdminAccount,
} from '@/features/admin-accounts/types/admin-account';

type TAdminAccountRowProps = {
  account: TAdminAccount;
  isCurrentUser: boolean;
};

export function AdminAccountRow({ account, isCurrentUser }: Readonly<TAdminAccountRowProps>) {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const canManage = account.role === 'ADMIN' && !isCurrentUser;
  const isSuperAdmin = account.role === 'SUPER_ADMIN';

  async function handleToggleStatus() {
    setIsUpdating(true);
    setErrorMessage(null);

    const result = await updateAdminStatus({
      userId: account.id,
      isActive: !account.isActive,
    });

    setIsUpdating(false);

    if (!result.ok) {
      setErrorMessage(result.message);
    }
  }

  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-xs transition-all hover:border-border/80 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Left Info Section with Avatar */}
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            className={`flex size-11 shrink-0 items-center justify-center rounded-2xl font-bold ${
              isSuperAdmin
                ? 'border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                : 'border border-primary/20 bg-primary/10 text-primary'
            }`}
            aria-hidden="true"
          >
            {isSuperAdmin ? <ShieldCheck className="size-5" /> : <User className="size-5" />}
          </div>

          <div className="flex min-w-0 flex-col gap-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate text-sm font-bold text-foreground sm:text-base">
                {account.name}
              </p>

              {isCurrentUser ? (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                  আপনার অ্যাকাউন্ট
                </span>
              ) : null}
            </div>

            <p className="truncate font-mono text-xs text-muted-foreground">{account.email}</p>
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          {/* Role Badge */}
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              isSuperAdmin
                ? 'border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                : 'border border-primary/20 bg-primary/10 text-primary'
            }`}
          >
            {isSuperAdmin ? <ShieldCheck className="size-3" /> : <Shield className="size-3" />}
            {ADMIN_ACCOUNT_ROLE_LABELS[account.role]}
          </span>

          {/* Status Badge */}
          {account.isActive ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-3" />
              সক্রিয়
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-border/50 bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
              <UserX className="size-3" />
              নিষ্ক্রিয়
            </span>
          )}
        </div>
      </div>

      {/* Error Message */}
      {errorMessage ? (
        <div
          role="alert"
          className="flex items-center gap-1.5 rounded-lg bg-destructive/10 p-2 text-xs text-destructive"
        >
          <AlertCircle className="size-3.5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      {/* Action Controls for editable accounts */}
      {canManage ? (
        <div className="flex items-center justify-end gap-2 border-t border-border/60 pt-2.5">
          <Button
            type="button"
            variant={account.isActive ? 'outline' : 'secondary'}
            size="sm"
            disabled={isUpdating}
            onClick={handleToggleStatus}
            className="h-9 cursor-pointer gap-1.5 text-xs font-semibold"
          >
            {isUpdating ? (
              <>
                <Loader2 className="size-3.5 animate-spin" />
                <span>পরিবর্তন হচ্ছে…</span>
              </>
            ) : account.isActive ? (
              <>
                <Power className="size-3.5 text-destructive" />
                <span>নিষ্ক্রিয় করুন</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>সক্রিয় করুন</span>
              </>
            )}
          </Button>

          <DeleteAdminDialog account={account} />
        </div>
      ) : null}
    </li>
  );
}

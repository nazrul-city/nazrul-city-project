'use client';

import { useState } from 'react';
import { ShieldCheck, UserCheck, UserPlus, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AdminAccountList } from '@/features/admin-accounts/components/admin-account-list';
import { CreateAdminDialog } from '@/features/admin-accounts/components/create-admin-dialog';
import type { TAdminAccount } from '@/features/admin-accounts/types/admin-account';

type TAdminAccountsPanelProps = {
  accounts: readonly TAdminAccount[];
  currentUserId: string;
};

export function AdminAccountsPanel({
  accounts,
  currentUserId,
}: Readonly<TAdminAccountsPanelProps>) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const totalCount = accounts.length;
  const activeCount = accounts.filter((acc) => acc.isActive).length;
  const superAdminCount = accounts.filter((acc) => acc.role === 'SUPER_ADMIN').length;

  function handleOpenCreateModal() {
    setIsCreateOpen(true);
  }

  function handleCloseCreateModal() {
    setIsCreateOpen(false);
  }

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            অ্যাডমিন ও ইউজার ব্যবস্থাপনা
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            সিস্টেমের অ্যাডমিন অ্যাকাউন্ট নিয়ন্ত্রণ, নতুন অ্যাকাউন্ট তৈরি ও অ্যাক্সেস পরিচালনা
            করুন।
          </p>
        </div>

        {/* Primary Action Button: অ্যাডমিন যোগ করুন */}
        <Button
          type="button"
          onClick={handleOpenCreateModal}
          className="min-h-11 w-full gap-2 text-sm font-semibold shadow-xs sm:w-auto"
        >
          <UserPlus className="size-4" />
          <span>অ্যাডমিন যোগ করুন</span>
        </Button>
      </div>

      {/* Live Counters Section */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3.5 rounded-2xl border border-border bg-card p-4 shadow-xs">
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Users className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-muted-foreground">মোট অ্যাকাউন্ট</span>
            <span className="text-lg font-bold text-foreground">{totalCount} জন</span>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-2xl border border-emerald-500/20 bg-card p-4 shadow-xs">
          <div className="flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <UserCheck className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-muted-foreground">সক্রিয় অ্যাডমিন</span>
            <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {activeCount} জন
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-2xl border border-indigo-500/20 bg-card p-4 shadow-xs">
          <div className="flex size-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <ShieldCheck className="size-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-muted-foreground">সুপার অ্যাডমিন</span>
            <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
              {superAdminCount} জন
            </span>
          </div>
        </div>
      </div>

      {/* Full-width Accounts List */}
      <div className="w-full">
        <AdminAccountList accounts={accounts} currentUserId={currentUserId} />
      </div>

      {/* Create Admin Modal Dialog */}
      <CreateAdminDialog isOpen={isCreateOpen} onClose={handleCloseCreateModal} />
    </div>
  );
}

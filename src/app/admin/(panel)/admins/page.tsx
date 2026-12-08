import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AdminAccountsPanel } from '@/features/admin-accounts/components/admin-accounts-panel';
import { readActiveAdmin } from '@/lib/auth';

import { listAdminAccounts } from '@/features/admin-accounts/queries/list-admin-accounts';

export const metadata: Metadata = {
  title: 'অ্যাডমিন অ্যাকাউন্ট | অ্যাডমিন প্যানেল',
  description: 'Manage admin accounts for Nazrul City.',
  robots: { index: false, follow: false },
};

export default async function AdminsPage() {
  const admin = await readActiveAdmin();

  if (!admin || admin.role !== 'SUPER_ADMIN') {
    redirect('/admin');
  }

  const accounts = await listAdminAccounts();

  return (
    <section className="flex flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
      <AdminAccountsPanel accounts={accounts} currentUserId={admin.id} />
    </section>
  );
}

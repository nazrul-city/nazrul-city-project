import { Users } from 'lucide-react';
import { AdminAccountRow } from '@/features/admin-accounts/components/admin-account-row';
import type { TAdminAccount } from '@/features/admin-accounts/types/admin-account';

type TAdminAccountListProps = {
  accounts: readonly TAdminAccount[];
  currentUserId: string;
};

export function AdminAccountList({ accounts, currentUserId }: Readonly<TAdminAccountListProps>) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="size-5 text-primary" />
          <h2 className="text-base font-bold text-foreground sm:text-lg">সকল অ্যাডমিন তালিকা</h2>
        </div>
        <span className="text-xs text-muted-foreground sm:text-sm">
          মোট {accounts.length}টি অ্যাকাউন্ট
        </span>
      </div>

      {accounts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-12 text-center text-muted-foreground">
          <p className="text-sm md:text-base">কোনো অ্যাডমিন অ্যাকাউন্ট পাওয়া যায়নি।</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {accounts.map((account) => (
            <AdminAccountRow
              key={account.id}
              account={account}
              isCurrentUser={account.id === currentUserId}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

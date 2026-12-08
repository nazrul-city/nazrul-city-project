import { ArrowRight, Building2, FolderOpen, MapPin, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { PlotStatus } from '@/generated/prisma/client';
import type { TDashboardRecentProject } from '@/features/admin-dashboard/types/dashboard';

type TDashboardRecentActivityProps = {
  projects: readonly TDashboardRecentProject[];
};

const DATE_FORMATTER = new Intl.DateTimeFormat('bn-BD', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

function readStatusBadge(status: PlotStatus) {
  if (status === 'AVAILABLE') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-secondary/10 px-2 py-0.5 text-xs font-medium text-secondary">
        <span className="size-1.5 rounded-full bg-secondary" />
        উপলব্ধ
      </span>
    );
  }

  if (status === 'RESERVED') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-foreground">
        <span className="size-1.5 rounded-full bg-foreground/60" />
        সংরক্ষিত
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
      <span className="size-1.5 rounded-full bg-primary" />
      বিক্রিত
    </span>
  );
}

function formatDate(dateIso: string): string {
  const date = new Date(dateIso);

  // An invalid ISO string gives an "Invalid Date" object instead of throwing.
  if (Number.isNaN(date.getTime())) {
    return dateIso;
  }

  return DATE_FORMATTER.format(date);
}

export function DashboardRecentActivity({ projects }: Readonly<TDashboardRecentActivityProps>) {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border p-12 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <FolderOpen aria-hidden="true" className="size-6" />
        </span>
        <div className="flex flex-col gap-1">
          <p className="font-heading text-base font-semibold text-foreground">
            কোনো প্রকল্প পাওয়া যায়নি
          </p>
          <p className="text-sm text-muted-foreground">
            আপনার প্রথম জমি বা ফ্ল্যাট প্রকল্প তৈরি করে শুরু করুন।
          </p>
        </div>
        <div className="flex gap-2 pt-2">
          <Link href="/admin/land-projects/new" className={buttonVariants({ size: 'sm' })}>
            জমি প্রকল্প তৈরি করুন
          </Link>
          <Link
            href="/admin/flat-projects/new"
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
          >
            ফ্ল্যাট প্রকল্প তৈরি করুন
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs">
      <div className="flex flex-col gap-1 border-b border-border p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-heading text-base font-semibold text-foreground">
            সাম্প্রতিক কার্যক্রম
          </h2>
          <p className="text-xs text-muted-foreground">
            জমি ও ফ্ল্যাটে সর্বশেষ যোগ বা হালনাগাদ করা লিস্টিং
          </p>
        </div>
        <div className="flex gap-3 text-xs">
          <Link
            href="/admin/land-projects"
            className="inline-flex items-center gap-1 font-medium text-muted-foreground hover:text-foreground"
          >
            সকল প্লট <ArrowRight aria-hidden="true" className="size-3" />
          </Link>
          <Link
            href="/admin/flat-projects"
            className="inline-flex items-center gap-1 font-medium text-muted-foreground hover:text-foreground"
          >
            সকল ফ্ল্যাট <ArrowRight aria-hidden="true" className="size-3" />
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/40 text-xs font-semibold text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3">
                প্রকল্প
              </th>
              <th scope="col" className="px-4 py-3">
                ধরন
              </th>
              <th scope="col" className="px-4 py-3">
                অবস্থান
              </th>
              <th scope="col" className="px-4 py-3">
                স্ট্যাটাস
              </th>
              <th scope="col" className="px-4 py-3">
                দৃশ্যমানতা
              </th>
              <th scope="col" className="px-4 py-3">
                হালনাগাদ
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                অ্যাকশন
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {projects.map((project) => {
              const isPlot = project.category === 'PLOT';

              return (
                <tr key={`${project.category}-${project.id}`} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium text-foreground">
                    <div className="flex items-center gap-2">
                      <span className="truncate">{project.name}</span>
                      {project.isFeatured ? (
                        <span
                          title="হোমপেজে ফিচার্ড"
                          className="inline-flex items-center text-primary"
                        >
                          <Sparkles aria-hidden="true" className="size-3.5" />
                        </span>
                      ) : null}
                    </div>
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium',
                        isPlot ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
                      )}
                    >
                      {isPlot ? (
                        <MapPin aria-hidden="true" className="size-3" />
                      ) : (
                        <Building2 aria-hidden="true" className="size-3" />
                      )}
                      {isPlot ? 'জমি' : 'ফ্ল্যাট'}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-muted-foreground">{project.district}</td>

                  <td className="px-4 py-3">{readStatusBadge(project.status)}</td>

                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 text-xs font-medium',
                        project.published ? 'text-secondary' : 'text-muted-foreground'
                      )}
                    >
                      <span
                        className={cn(
                          'size-2 rounded-full',
                          project.published ? 'bg-secondary' : 'bg-muted-foreground/40'
                        )}
                      />
                      {project.published ? 'প্রকাশিত' : 'খসড়া'}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {formatDate(project.updatedAt)}
                  </td>

                  <td className="px-4 py-3 text-right">
                    <Link
                      href={project.editHref}
                      className={buttonVariants({ variant: 'outline', size: 'sm' })}
                    >
                      সম্পাদনা
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

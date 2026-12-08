import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionLayout } from '@/components/layout';
import { Reveal } from '@/components/shared/reveal';
import { buttonVariants } from '@/components/ui/button';
import { CardDescription, CardHeader } from '@/components/ui/card';
import type { THomeService } from '@/features/home-services';
import { LandingCard } from '@/features/landing-page/components/landing-card/landing-card';
import { cn } from '@/lib/utils';

type TServicesSectionProps = {
  /** The two admin-managed services (plot, flat). */
  services: readonly THomeService[];
  /** Home sections only pad their bottom; the first one after the hero also pads its top. */
  needTopPadding?: boolean;
};

export function ServicesSection({
  services,
  needTopPadding = true,
}: Readonly<TServicesSectionProps>) {
  return (
    <SectionLayout id="services" aria-labelledby="services-heading" needTopPadding={needTopPadding}>
      <Reveal>
        <h2 id="services-heading" className="text-center text-balance">
          আমাদের সেবা
        </h2>

        <div className="mx-auto mt-3 max-w-prose text-center">
          <p className="text-lg text-muted-foreground">
            নজরুল সিটিতে আপনি যেসব সেবা পাবেন — প্লট কেনা, রেজিস্ট্রি, নামজারি, দলিল, খাজনা প্রদানসহ
            আরও অনেক কিছু এক জায়গায়।
          </p>
        </div>
      </Reveal>

      <ul className="mt-8 grid list-none grid-cols-1 items-stretch gap-6 md:mt-10 md:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.kind} service={service} />
        ))}
      </ul>
    </SectionLayout>
  );
}

type TServiceCardProps = {
  service: THomeService;
};

function ServiceCard({ service }: Readonly<TServiceCardProps>) {
  return (
    <li className="flex min-w-0">
      <Reveal className="flex w-full">
        <LandingCard className="h-full w-full hover-lift">
          <div className="p-4 pb-0 md:p-6 md:pb-0">
            <div className="relative aspect-3/2 overflow-hidden rounded-md">
              <Image
                src={service.imageUrl}
                alt={service.imageAlt}
                fill
                sizes="(min-width: 768px) 36rem, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <CardHeader className="relative flex flex-1 flex-col items-start gap-2 overflow-hidden rounded-none p-4 md:p-6">
            <h3 className="relative z-10 text-balance">{service.title}</h3>
            <CardDescription className="relative z-10 text-base leading-relaxed">
              {service.description}
            </CardDescription>
            <Link
              href={service.href}
              className={cn(buttonVariants({ size: 'sm' }), 'relative z-10 mt-auto gap-1.5')}
            >
              {service.ctaText}
              <ArrowRight aria-hidden="true" />
            </Link>
            <ServiceCardAccent />
          </CardHeader>
        </LandingCard>
      </Reveal>
    </li>
  );
}

function ServiceCardAccent() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-16 size-40">
      <span className="absolute inset-0 rounded-full bg-primary/10" />
      <span className="absolute inset-6 rounded-full bg-primary/20" />
      <span className="absolute inset-12 rounded-full bg-primary/10" />
    </span>
  );
}

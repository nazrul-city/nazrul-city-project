import {
  ContactSection,
  FaqSection,
  HeroSection,
  HowWeWorkSection,
  PartnersSection,
  ServicesSection,
  buildHeroStatItems,
} from '@/features/landing-page';
import { getSiteContact } from '@/config/site-contact';
import { getFeaturedHeroProject } from '@/features/landing-page/queries';
import { getHeroStats, readYearsSinceFounding } from '@/features/hero-stats';
import { MediaOverviewSection } from '@/features/media';
import { getHomeMediaPreview } from '@/features/media/queries';
import { getSiteNotice } from '@/features/site-notice/queries';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [propertyCard, marqueeNotice, heroStats, mediaPreview, siteContact] = await Promise.all([
    getFeaturedHeroProject(),
    getSiteNotice(),
    getHeroStats(),
    getHomeMediaPreview(),
    getSiteContact(),
  ]);

  const stats = buildHeroStatItems({
    ...heroStats,
    yearsSinceFounding: readYearsSinceFounding(),
  });

  return (
    <div className="flex flex-col">
      <HeroSection
        propertyCard={propertyCard}
        marqueeNotice={marqueeNotice}
        stats={stats}
        callPhone={siteContact.primaryPhone}
      />

      <ServicesSection />

      <HowWeWorkSection />

      <MediaOverviewSection
        featuredPodcast={mediaPreview.featuredPodcast}
        photos={mediaPreview.photos}
      />

      <FaqSection />

      <PartnersSection />

      <ContactSection />
    </div>
  );
}

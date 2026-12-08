import {
  ContactSection,
  FaqSection,
  FeaturedProjectSection,
  HeroSection,
  HowWeWorkSection,
  PartnersSection,
  ServicesSection,
  buildHeroStatItems,
} from '@/features/landing-page';
import { getSiteContact } from '@/config/site-contact';
import { getFeaturedProject } from '@/features/landing-page/queries';
import { getHeroStats, readYearsSinceFounding } from '@/features/hero-stats';
import { getHomeServices } from '@/features/home-services';
import { MediaOverviewSection } from '@/features/media';
import { getHomeMediaPreview } from '@/features/media/queries';
import { getSiteNotice } from '@/features/site-notice/queries';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [marqueeNotice, heroStats, mediaPreview, siteContact, featuredProject, services] =
    await Promise.all([
      getSiteNotice(),
      getHeroStats(),
      getHomeMediaPreview(),
      getSiteContact(),
      getFeaturedProject(),
      getHomeServices(),
    ]);

  const stats = buildHeroStatItems({
    ...heroStats,
    yearsSinceFounding: readYearsSinceFounding(),
  });

  return (
    <div className="flex flex-col">
      <HeroSection
        marqueeNotice={marqueeNotice}
        stats={stats}
        callPhone={siteContact.primaryPhone}
      />

      <FeaturedProjectSection project={featuredProject} callPhone={siteContact.primaryPhone} />

      {/* Only the first section after the hero gets top padding, so the gap stays even. */}
      <ServicesSection services={services} needTopPadding={!featuredProject} />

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

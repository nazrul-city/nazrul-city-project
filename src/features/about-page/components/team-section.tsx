import { SectionLayout } from '@/components/layout';
import { Reveal } from '@/components/shared/reveal';
import { getTeamImages } from '@/features/team-images';
import { TeamCarousel } from './team-carousel';

export async function TeamSection() {
  const images = await getTeamImages();

  if (images.length === 0) {
    return null;
  }

  return (
    <SectionLayout aria-labelledby="team-heading">
      <Reveal className="flex flex-col items-center gap-3 text-center">
        <h2 id="team-heading">আমাদের টিম</h2>
      </Reveal>

      <Reveal>
        <TeamCarousel images={images} />
      </Reveal>
    </SectionLayout>
  );
}

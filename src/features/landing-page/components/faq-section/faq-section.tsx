import { SectionLayout } from '@/components/layout';
import { Reveal } from '@/components/shared/reveal';
import { getSiteContact } from '@/config/site-contact';
import { FaqTabs } from '@/features/landing-page/components/faq-section/faq-tabs';
import { buildFaqGroups } from '@/features/landing-page/constants/faqs';

export async function FaqSection() {
  const contact = await getSiteContact();
  const groups = buildFaqGroups(contact.primaryPhone);

  return (
    <SectionLayout id="faq" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h2 id="faq-heading" className="mt-2 text-center text-balance">
            সাধারণ প্রশ্নাবলী
          </h2>
          <p className="mt-2 text-center text-sm font-medium text-muted-foreground">
            আমাদের সার্ভিস ও সহযোগিতা সম্পর্কে সর্বাধিক জিজ্ঞাসিত কিছু প্রশ্নের উত্তর এখানে পাবেন।
          </p>
        </Reveal>
        <Reveal>
          <FaqTabs groups={groups} />
        </Reveal>
      </div>
    </SectionLayout>
  );
}

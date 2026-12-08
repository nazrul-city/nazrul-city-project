/** The two fixed services on the home page. Same values as the Prisma `HomeServiceKind` enum. */
export type THomeServiceKind = 'PLOT' | 'FLAT';

/** What admin can edit for one service. */
export type THomeServiceContent = {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  ctaText: string;
};

/** One service card on the home page: admin content plus its fixed link. */
export type THomeService = THomeServiceContent & {
  kind: THomeServiceKind;
  href: string;
};

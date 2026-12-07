/** One key fact of the featured project, e.g. "প্রতি শতাংশ — ১০ লাখ থেকে ২৫ লাখ". */
export type TFeaturedProjectFact = {
  id: string;
  label: string;
  value: string;
};

/** The single project marked Featured in admin, ready for the home spotlight. */
export type TFeaturedProject = {
  kind: 'plot' | 'flat';
  kindLabel: string;
  /** Sales status in Bangla only, e.g. "বুকিং চলছে". */
  statusLabel: string;
  name: string;
  href: string;
  district: string;
  shortIntro: string;
  specialOffer: string;
  /** Free text from admin (can be long), shown as its own line. Empty when not offered. */
  installmentFacility: string;
  imageUrl: string | null;
  /** The buyer's first question, shown largest. Null when admin left it empty. */
  price: TFeaturedProjectFact | null;
  /** Secondary facts; only filled ones. */
  facts: readonly TFeaturedProjectFact[];
  /** First few facilities, shown as chips. */
  facilities: readonly string[];
  /** How many facilities did not fit in the chips. */
  moreFacilityCount: number;
};

-- Home page "services" section: one row per kind (plot, flat).
-- Both rows are created here with the current text and images, so the section is never empty;
-- admin can only edit them afterwards.
CREATE TYPE "HomeServiceKind" AS ENUM ('PLOT', 'FLAT');

CREATE TABLE "home_services" (
    "kind" "HomeServiceKind" NOT NULL,
    "title" VARCHAR(60) NOT NULL,
    "description" VARCHAR(300) NOT NULL,
    "highlights" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "image_url" VARCHAR(2000) NOT NULL,
    "image_alt" VARCHAR(200) NOT NULL,
    "cta_text" VARCHAR(30) NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "home_services_pkey" PRIMARY KEY ("kind")
);

INSERT INTO "home_services" ("kind", "title", "description", "highlights", "image_url", "image_alt", "cta_text", "updated_at")
VALUES
(
    'PLOT',
    'প্লট বিক্রি',
    'নির্মাণের উপযোগী, বৈধ কাগজপত্রসহ পরিপাটি প্লট — নিজের বাড়ির প্রথম ধাপ।',
    ARRAY['৪, ৫, ১০ বা ২০ শতাংশ — পছন্দমতো মাপ', 'সকল বৈধ কাগজপত্রসহ প্লট হস্তান্তর', 'নির্মাণের উপযোগী পরিবেশ']::TEXT[],
    '/images/landing-page/our-services/plot.png',
    'ইটের দেয়াল দিয়ে ভাগ করা প্লটের মাঠ',
    'সব প্লট দেখুন',
    CURRENT_TIMESTAMP
),
(
    'FLAT',
    'ফ্ল্যাট বিক্রি',
    'আবাসিক বা বাণিজ্যিক — আধুনিক সুবিধার ফ্ল্যাট, নির্ধারিত বাজেটে।',
    ARRAY['আবাসিক ও বাণিজ্যিক — দুই ধরনের ফ্ল্যাট', 'জনপ্রিয় লোকেশনে, নির্ধারিত বাজেটে', 'আধুনিক সুবিধা ও ২৪ ঘণ্টা নিরাপত্তা', 'দ্রুত হস্তান্তর']::TEXT[],
    '/images/landing-page/our-services/flat.jpg',
    'বহুতল ফ্ল্যাট ভবন',
    'সব ফ্ল্যাট দেখুন',
    CURRENT_TIMESTAMP
);

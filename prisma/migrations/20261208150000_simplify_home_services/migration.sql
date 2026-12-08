-- The services section went back to the two-card design: no check list.
ALTER TABLE "home_services" DROP COLUMN "highlights";

-- Restore the original card text, but only where admin has not changed the seeded value.
UPDATE "home_services"
SET "description" = 'আপনার প্রয়োজন অনুযায়ী নির্ভরযোগ্য এবং পরিপাটি প্লট বিক্রয়। ৪, ৫, ১০ বা ২০ শতাংশ—যে কোনো আকার সহজেই বেছে নিতে পারেন। নির্মাণের উপযোগী পরিবেশ ও সকল বৈধ কাগজপত্র সহ প্লট হস্তান্তর নিশ্চিত করা হয়।',
    "updated_at" = CURRENT_TIMESTAMP
WHERE "kind" = 'PLOT'
  AND "description" = 'নির্মাণের উপযোগী, বৈধ কাগজপত্রসহ পরিপাটি প্লট — নিজের বাড়ির প্রথম ধাপ।';

UPDATE "home_services"
SET "description" = 'আধুনিক ও সুন্দর ফ্ল্যাট, আবাসিক অথবা বাণিজ্যিক—সব প্রকার চাহিদার জন্য। নির্ধারিত বাজেটে, জনপ্রিয় লোকেশনে, সকল উন্নত সুবিধা ও নিরাপত্তা সহ দ্রুত ফ্ল্যাট হস্তান্তর।',
    "updated_at" = CURRENT_TIMESTAMP
WHERE "kind" = 'FLAT'
  AND "description" = 'আবাসিক বা বাণিজ্যিক — আধুনিক সুবিধার ফ্ল্যাট, নির্ধারিত বাজেটে।';

UPDATE "home_services"
SET "cta_text" = 'প্লট দেখুন', "updated_at" = CURRENT_TIMESTAMP
WHERE "kind" = 'PLOT' AND "cta_text" = 'সব প্লট দেখুন';

UPDATE "home_services"
SET "cta_text" = 'ফ্ল্যাট দেখুন', "updated_at" = CURRENT_TIMESTAMP
WHERE "kind" = 'FLAT' AND "cta_text" = 'সব ফ্ল্যাট দেখুন';

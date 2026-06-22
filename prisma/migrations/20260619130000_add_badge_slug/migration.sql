ALTER TABLE "Badge" ADD COLUMN "slug" TEXT;
UPDATE "Badge" SET "slug" = LOWER(REGEXP_REPLACE(REGEXP_REPLACE("name", '[^[:alnum:]]+', '-', 'g'), '(^-|-$)', '', 'g')) WHERE "slug" IS NULL;
ALTER TABLE "Badge" ALTER COLUMN "slug" SET NOT NULL;
CREATE UNIQUE INDEX "Badge_slug_key" ON "Badge"("slug");

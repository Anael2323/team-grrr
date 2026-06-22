-- Add content fields needed to render real Chroniques from PostgreSQL.
ALTER TABLE "Chronicle" ADD COLUMN "category" TEXT NOT NULL DEFAULT 'Histoires';
ALTER TABLE "Chronicle" ADD COLUMN "coverImage" TEXT;

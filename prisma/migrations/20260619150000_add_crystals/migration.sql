CREATE TABLE "Crystal" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "symbolicPhrase" TEXT NOT NULL,
    "story" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "legacy" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "awardedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Crystal_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Crystal_slug_key" ON "Crystal"("slug");

ALTER TABLE "Crystal" ADD CONSTRAINT "Crystal_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

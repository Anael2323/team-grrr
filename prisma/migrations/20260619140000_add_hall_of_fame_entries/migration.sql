CREATE TABLE "HallOfFameEntry" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "quote" TEXT NOT NULL,
    "story" TEXT NOT NULL,
    "inductedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HallOfFameEntry_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "HallOfFameEntry_userId_key" ON "HallOfFameEntry"("userId");
CREATE UNIQUE INDEX "HallOfFameEntry_slug_key" ON "HallOfFameEntry"("slug");

ALTER TABLE "HallOfFameEntry" ADD CONSTRAINT "HallOfFameEntry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

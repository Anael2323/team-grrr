import { Rank } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export const reputationThresholds: Array<{ rank: Rank; minimum: number; label: string }> = [
  { rank: Rank.RECRUE, minimum: 0, label: "Recrue" },
  { rank: Rank.ECLAIREUR, minimum: 250, label: "Éclaireur" },
  { rank: Rank.CHASSEUR, minimum: 1000, label: "Chasseur" },
  { rank: Rank.TRAQUEUR, minimum: 5000, label: "Traqueur" },
  { rank: Rank.PREDATEUR, minimum: 25000, label: "Prédateur" },
  { rank: Rank.ALPHA, minimum: 100000, label: "Alpha" },
  { rank: Rank.LEGENDE, minimum: 500000, label: "Légende" },
];

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function getUniqueHallOfFameSlug(name: string) {
  const baseSlug = slugify(name) || "legende";
  let slug = baseSlug;
  let suffix = 2;

  while (await prisma.hallOfFameEntry.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  return slug;
}

async function ensureHallOfFameEntry(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      hallOfFameEntry: { select: { id: true } },
    },
  });

  if (!user || user.hallOfFameEntry) {
    return;
  }

  const displayName = user.name ?? user.email.split("@")[0] ?? "Légende";
  const slug = await getUniqueHallOfFameSlug(displayName);

  await prisma.hallOfFameEntry.create({
    data: {
      userId: user.id,
      slug,
      title: `Salle de ${displayName}`,
      quote: "Les histoires restent.",
      story: "Cette salle sera enrichie au fil de l’histoire de cette Légende.",
      inductedAt: new Date(),
    },
  });
}

export function getRankForReputation(reputation: number) {
  return reputationThresholds.reduce((currentRank, threshold) => {
    if (reputation >= threshold.minimum) {
      return threshold.rank;
    }

    return currentRank;
  }, Rank.RECRUE);
}

export function getRankLabel(rank: Rank) {
  return reputationThresholds.find((threshold) => threshold.rank === rank)?.label ?? "Recrue";
}

export async function updateUserReputation(userId: string, points: number) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { reputation: true },
  });

  if (!user) {
    throw new Error("Utilisateur introuvable pour la réputation.");
  }

  const reputation = Math.max(0, user.reputation + points);
  const rank = getRankForReputation(reputation);
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: { reputation, rank },
  });

  if (rank === Rank.LEGENDE) {
    await ensureHallOfFameEntry(userId);
  }

  return updatedUser;
}

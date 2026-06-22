import { prisma } from "@/lib/prisma";

export const LAUNCH_DATE = new Date(process.env.TEAM_GRRR_LAUNCH_DATE ?? "2026-06-19T00:00:00.000Z");

const DAY_ONE_WINDOW_IN_DAYS = 30;
const DAY_ONE_WINDOW_IN_MS = DAY_ONE_WINDOW_IN_DAYS * 24 * 60 * 60 * 1000;

type AutomaticBadgeDefinition = {
  slug: string;
  name: string;
  description: string;
  icon?: string;
};

export const automaticBadges = {
  firstChronicle: {
    slug: "premiere-chronique",
    name: "Première Chronique",
    description: "Attribué au membre qui publie sa première Chronique.",
    icon: "✍️",
  },
  tenChronicles: {
    slug: "10-chroniques",
    name: "10 Chroniques",
    description: "Attribué au membre qui publie dix Chroniques.",
    icon: "📜",
  },
  featuredChronicle: {
    slug: "chronique-mise-a-l-honneur",
    name: "Chronique mise à l’honneur",
    description: "Badge préparé pour les futures mises à l’honneur éditoriales.",
    icon: "✨",
  },
  originalWolf: {
    slug: "loup-originel",
    name: "Loup Originel",
    description: "Attribué aux membres présents avant la date de lancement Team Grrr.",
    icon: "🐺",
  },
  dayOne: {
    slug: "day-one",
    name: "DAY ONE",
    description: "Attribué aux membres arrivés dans les 30 jours suivant le lancement.",
    icon: "🌅",
  },
} satisfies Record<string, AutomaticBadgeDefinition>;

const automaticBadgesBySlug = Object.values(automaticBadges).reduce<Record<string, AutomaticBadgeDefinition>>((acc, badge) => {
  acc[badge.slug] = badge;
  return acc;
}, {});

export async function awardBadgeIfMissing(userId: string, badgeSlug: string) {
  const definition = automaticBadgesBySlug[badgeSlug];

  if (!definition) {
    throw new Error(`Badge automatique inconnu : ${badgeSlug}`);
  }

  const badge = await prisma.badge.upsert({
    where: { slug: definition.slug },
    update: {
      name: definition.name,
      description: definition.description,
      icon: definition.icon,
    },
    create: {
      slug: definition.slug,
      name: definition.name,
      description: definition.description,
      icon: definition.icon,
    },
  });

  const existingAward = await prisma.userBadge.findUnique({
    where: {
      userId_badgeId: {
        userId,
        badgeId: badge.id,
      },
    },
  });

  if (existingAward) {
    return existingAward;
  }

  return prisma.userBadge.create({
    data: {
      userId,
      badgeId: badge.id,
    },
  });
}

export async function checkChronicleBadges(userId: string) {
  const publishedChroniclesCount = await prisma.chronicle.count({
    where: {
      authorId: userId,
      published: true,
    },
  });

  if (publishedChroniclesCount >= 1) {
    await awardBadgeIfMissing(userId, automaticBadges.firstChronicle.slug);
  }

  if (publishedChroniclesCount >= 10) {
    await awardBadgeIfMissing(userId, automaticBadges.tenChronicles.slug);
  }
}

export async function checkFounderTimeBadges(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { createdAt: true },
  });

  if (!user) {
    throw new Error("Utilisateur introuvable pour les badges fondateurs.");
  }

  const launchTime = LAUNCH_DATE.getTime();
  const userCreatedAt = user.createdAt.getTime();

  if (userCreatedAt < launchTime) {
    await awardBadgeIfMissing(userId, automaticBadges.originalWolf.slug);
    return;
  }

  if (userCreatedAt <= launchTime + DAY_ONE_WINDOW_IN_MS) {
    await awardBadgeIfMissing(userId, automaticBadges.dayOne.slug);
  }
}

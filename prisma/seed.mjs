import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

const demoPasswordHash = await hash("teamgrrr123", 12);

const users = [
  {
    email: "maya@teamgrrr.local",
    name: "Maya Sol",
    bio: "Maya écrit sur les débuts, les traces et les petits moments qui méritent de rester dans la Meute.",
    passwordHash: demoPasswordHash,
  },
  {
    email: "noe@teamgrrr.local",
    name: "Noé Palm",
    bio: "Noé partage des créations et des guides simples pour aider la Meute à construire son identité.",
    passwordHash: demoPasswordHash,
  },
];

const coverImage = "radial-gradient(circle at 25% 20%, rgba(255,95,162,0.15), transparent 18rem), radial-gradient(circle at 82% 5%, rgba(255,138,107,0.24), transparent 24rem), linear-gradient(135deg, #fffaf1, #f3dfb4, #f4d7c7)";

const chronicles = [
  {
    title: "La première trace dans le sable",
    slug: "la-premiere-trace-dans-le-sable",
    excerpt: "Une première Chronique simple pour poser un début quelque part.",
    content: "Aujourd’hui, je publie ma première Chronique. Pas pour faire grand, pas pour impressionner, juste pour poser un début quelque part.\n\nJ’ai choisi une image claire, un titre simple, et quelques lignes qui racontent où j’en suis. C’est peut-être court, mais c’est à moi. C’est exactement ce que j’aime ici : chacun peut écrire à sa façon.\n\nSi tu lis ça et que tu hésites encore à publier, commence petit. Une Chronique peut être une histoire, une création, un guide, ou simplement un accomplissement que tu veux conserver.",
    category: "Histoires",
    authorEmail: "maya@teamgrrr.local",
  },
  {
    title: "Créer une bannière qui rassemble",
    slug: "creer-une-banniere-qui-rassemble",
    excerpt: "Quelques choix visuels pour créer une bannière qui donne envie de rester.",
    content: "Une bannière n’a pas besoin de tout dire. Elle doit donner une direction, une lumière, une sensation d’appartenance.\n\nPour Team Grrr, je pars toujours d’un fond clair, d’un doré doux et d’un détail rose discret. Le reste doit respirer.",
    category: "Créations",
    authorEmail: "noe@teamgrrr.local",
  },
  {
    title: "Guide doux pour publier sa première Chronique",
    slug: "guide-doux-pour-publier-sa-premiere-chronique",
    excerpt: "Un guide simple pour publier sans attendre que tout soit parfait.",
    content: "Commence par un titre clair. Ajoute une image qui donne le ton. Écris quelques paragraphes avec tes mots.\n\nUne Chronique n’est pas un examen. C’est une trace que tu choisis de laisser à la Meute.",
    category: "Guides",
    authorEmail: "noe@teamgrrr.local",
  },
  {
    title: "Mon premier badge, mon premier repère",
    slug: "mon-premier-badge-mon-premier-repere",
    excerpt: "Un badge peut devenir le souvenir d’un vrai moment de parcours.",
    content: "Je pensais qu’un badge serait juste une petite icône. Finalement, c’est devenu un repère.\n\nIl m’a rappelé que j’avais commencé, participé, et laissé une première trace visible.",
    category: "Accomplissements",
    authorEmail: "maya@teamgrrr.local",
  },
  {
    title: "Sous les néons de la Meute",
    slug: "sous-les-neons-de-la-meute",
    excerpt: "Une note lumineuse sur l’ambiance des premiers soirs Team Grrr.",
    content: "Il y a des soirs où tout semble plus simple : les couleurs, les idées, les messages que l’on ose envoyer.\n\nSous les néons discrets de la Meute, chacun peut trouver une place sans devoir forcer sa voix.",
    category: "Histoires",
    authorEmail: "maya@teamgrrr.local",
  },
];

const crystals = [
  {
    slug: "cristale-d-aurora",
    title: "Cristale d'Aurora",
    symbolicPhrase: "Une lumière qui a aidé la Meute à se souvenir de ses débuts.",
    story: "Cette Cristale conserve l’impact durable d’une présence qui a marqué les premiers récits de Team Grrr.",
    reason: "Elle honore une manière rare d’écrire, d’encourager et de transmettre sans chercher la lumière.",
    legacy: "Une trace claire : chaque membre peut commencer petit et laisser quelque chose qui reste.",
    message: "Continuez à écrire même quand l’histoire semble discrète.",
    userEmail: "maya@teamgrrr.local",
    awardedAt: new Date("2026-07-01T12:00:00.000Z"),
  },
  {
    slug: "cristale-de-solis",
    title: "Cristale de Solis",
    symbolicPhrase: "Un fragment calme pour celles et ceux qui construisent dans la durée.",
    story: "Cette Cristale rappelle les gestes patients qui renforcent la communauté sans bruit.",
    reason: "Elle récompense un impact continu sur les créations, les guides et l’identité visuelle de la Meute.",
    legacy: "Une culture de transmission simple, premium et lumineuse.",
    message: "La Meute grandit quand chacun rend le chemin plus clair pour les autres.",
    userEmail: "noe@teamgrrr.local",
    awardedAt: new Date("2026-07-12T12:00:00.000Z"),
  },
  {
    slug: "cristale-de-nova",
    title: "Cristale de Nova",
    symbolicPhrase: "Une mémoire suspendue pour les histoires qui deviennent éternelles.",
    story: "Cette Cristale est un exemple de sanctuaire : elle existe pour rappeler qu’un impact peut dépasser une seule Chronique.",
    reason: "Elle honore les contributions capables d’inspirer longtemps après leur publication.",
    legacy: "Un appel à protéger l’esprit de Team Grrr et les histoires qui rassemblent.",
    message: "Les histoires restent quand la Meute choisit de les porter.",
    userEmail: "maya@teamgrrr.local",
    awardedAt: new Date("2026-07-24T12:00:00.000Z"),
  },
];

for (const user of users) {
  await prisma.user.upsert({
    where: { email: user.email },
    update: user,
    create: user,
  });
}

for (const chronicle of chronicles) {
  const author = await prisma.user.findUniqueOrThrow({ where: { email: chronicle.authorEmail } });

  await prisma.chronicle.upsert({
    where: { slug: chronicle.slug },
    update: {
      title: chronicle.title,
      excerpt: chronicle.excerpt,
      content: chronicle.content,
      category: chronicle.category,
      coverImage,
      published: true,
      authorId: author.id,
    },
    create: {
      title: chronicle.title,
      slug: chronicle.slug,
      excerpt: chronicle.excerpt,
      content: chronicle.content,
      category: chronicle.category,
      coverImage,
      published: true,
      authorId: author.id,
    },
  });
}

for (const crystal of crystals) {
  const user = await prisma.user.findUniqueOrThrow({ where: { email: crystal.userEmail } });

  await prisma.crystal.upsert({
    where: { slug: crystal.slug },
    update: {
      title: crystal.title,
      symbolicPhrase: crystal.symbolicPhrase,
      story: crystal.story,
      reason: crystal.reason,
      legacy: crystal.legacy,
      message: crystal.message,
      awardedAt: crystal.awardedAt,
      userId: user.id,
    },
    create: {
      slug: crystal.slug,
      title: crystal.title,
      symbolicPhrase: crystal.symbolicPhrase,
      story: crystal.story,
      reason: crystal.reason,
      legacy: crystal.legacy,
      message: crystal.message,
      awardedAt: crystal.awardedAt,
      userId: user.id,
    },
  });
}

await prisma.$disconnect();

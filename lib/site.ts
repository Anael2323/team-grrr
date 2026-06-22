export const siteConfig = {
  name: "Team Grrr",
  slogan: "Écris ton histoire. Laisse ton héritage. Rejoins la Meute.",
  description:
    "Une communauté premium où les membres écrivent leur histoire, publient des Chroniques et construisent leur héritage.",
};

export const mainNav = [
  { href: "/", label: "Accueil" },
  { href: "/chroniques", label: "Chroniques" },
  { href: "/hall-of-fame", label: "Hall of Fame" },
  { href: "/cristales", label: "Cristales" },
  { href: "/boutique", label: "Boutique" },
  { href: "/constitution", label: "Constitution" },
];

export const ranks = [
  "Recrue",
  "Éclaireur",
  "Chasseur",
  "Traqueur",
  "Prédateur",
  "Alpha",
  "Légende",
] as const;

export const ADMIN_EMAILS = (process.env.TEAM_GRRR_ADMIN_EMAILS ?? "maya@teamgrrr.local")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

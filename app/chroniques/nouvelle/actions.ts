"use server";

import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { checkChronicleBadges } from "@/lib/badges";
import { updateUserReputation } from "@/lib/reputation";

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function getUniqueSlug(title: string) {
  const baseSlug = slugify(title) || "chronique";
  let slug = baseSlug;
  let suffix = 2;

  while (await prisma.chronicle.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  return slug;
}

export async function publishChronicle(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const coverImage = String(formData.get("coverImage") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  if (!title || !category || !content) {
    redirect("/chroniques/nouvelle?error=validation");
  }

  const session = await auth();

  if (!session?.user?.id) {
    redirect("/connexion?error=session");
  }

  const author = await prisma.user.findUnique({ where: { id: session.user.id } });

  if (!author) {
    redirect("/chroniques/nouvelle?error=no-author");
  }

  const slug = await getUniqueSlug(title);

  await prisma.chronicle.create({
    data: {
      title,
      slug,
      excerpt: excerpt || null,
      content,
      category,
      coverImage: coverImage || null,
      published: true,
      authorId: author.id,
    },
  });

  await updateUserReputation(author.id, 5);
  await checkChronicleBadges(author.id);

  redirect(`/chroniques/${slug}`);
}

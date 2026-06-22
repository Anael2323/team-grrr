"use server";

import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { ADMIN_EMAILS } from "@/lib/site";

async function assertAdmin() {
  const session = await auth();
  const email = session?.user?.email?.toLowerCase();

  if (!email || !ADMIN_EMAILS.includes(email)) {
    redirect("/admin?denied=1");
  }
}

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function getUniqueCrystalSlug(title: string) {
  const baseSlug = slugify(title) || "cristale";
  let slug = baseSlug;
  let suffix = 2;

  while (await prisma.crystal.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  return slug;
}

export async function deleteChronicle(formData: FormData) {
  await assertAdmin();

  const chronicleId = String(formData.get("chronicleId") ?? "").trim();

  if (chronicleId) {
    await prisma.chronicle.delete({ where: { id: chronicleId } });
  }

  redirect("/admin?status=chronicle-deleted");
}

export async function deleteComment(formData: FormData) {
  await assertAdmin();

  const commentId = String(formData.get("commentId") ?? "").trim();

  if (commentId) {
    await prisma.comment.delete({ where: { id: commentId } });
  }

  redirect("/admin?status=comment-deleted");
}

export async function createCrystal(formData: FormData) {
  await assertAdmin();

  const userId = String(formData.get("userId") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const symbolicPhrase = String(formData.get("symbolicPhrase") ?? "").trim();
  const story = String(formData.get("story") ?? "").trim();
  const reason = String(formData.get("reason") ?? "").trim();
  const legacy = String(formData.get("legacy") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!userId || !title || !symbolicPhrase || !story || !reason || !legacy || !message) {
    redirect("/admin?status=crystal-validation");
  }

  const slug = await getUniqueCrystalSlug(title);

  await prisma.crystal.create({
    data: {
      userId,
      slug,
      title,
      symbolicPhrase,
      story,
      reason,
      legacy,
      message,
    },
  });

  redirect("/admin?status=crystal-created");
}

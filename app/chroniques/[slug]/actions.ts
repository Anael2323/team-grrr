"use server";

import { ReactionType } from "@prisma/client";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { updateUserReputation } from "@/lib/reputation";

const reactionTypes = new Set<string>(Object.values(ReactionType));

export async function publishComment(formData: FormData) {
  const slug = String(formData.get("slug") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  if (!slug) {
    redirect("/chroniques");
  }

  if (!content) {
    redirect(`/chroniques/${slug}?comment=validation`);
  }

  const session = await auth();

  if (!session?.user?.id) {
    redirect(`/chroniques/${slug}?comment=session`);
  }

  const chronicle = await prisma.chronicle.findUnique({
    where: { slug },
    select: { id: true, authorId: true, published: true },
  });

  if (!chronicle || !chronicle.published) {
    redirect(`/chroniques/${slug}?comment=missing`);
  }

  await prisma.comment.create({
    data: {
      content,
      authorId: session.user.id,
      chronicleId: chronicle.id,
    },
  });

  await updateUserReputation(chronicle.authorId, 15);

  redirect(`/chroniques/${slug}?comment=published`);
}

export async function toggleReaction(formData: FormData) {
  const slug = String(formData.get("slug") ?? "").trim();
  const type = String(formData.get("type") ?? "").trim();

  if (!slug) {
    redirect("/chroniques");
  }

  if (!reactionTypes.has(type)) {
    redirect(`/chroniques/${slug}?reaction=invalid`);
  }

  const session = await auth();

  if (!session?.user?.id) {
    redirect(`/chroniques/${slug}?reaction=session`);
  }

  const chronicle = await prisma.chronicle.findUnique({
    where: { slug },
    select: { id: true, authorId: true, published: true },
  });

  if (!chronicle || !chronicle.published) {
    redirect(`/chroniques/${slug}?reaction=missing`);
  }

  const existingReaction = await prisma.reaction.findUnique({
    where: {
      userId_chronicleId: {
        userId: session.user.id,
        chronicleId: chronicle.id,
      },
    },
  });

  if (existingReaction?.type === type) {
    await prisma.reaction.delete({ where: { id: existingReaction.id } });
    await updateUserReputation(chronicle.authorId, -10);
    redirect(`/chroniques/${slug}?reaction=removed`);
  }

  if (existingReaction) {
    await prisma.reaction.update({
      where: { id: existingReaction.id },
      data: { type: type as ReactionType },
    });
    redirect(`/chroniques/${slug}?reaction=updated`);
  }

  await prisma.reaction.create({
    data: {
      type: type as ReactionType,
      userId: session.user.id,
      chronicleId: chronicle.id,
    },
  });

  await updateUserReputation(chronicle.authorId, 10);

  redirect(`/chroniques/${slug}?reaction=added`);
}

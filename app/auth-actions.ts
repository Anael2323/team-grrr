"use server";

import { AuthError } from "next-auth";
import { hash } from "bcryptjs";
import { redirect } from "next/navigation";

import { signIn, signOut } from "@/auth";
import { checkFounderTimeBadges } from "@/lib/badges";
import { prisma } from "@/lib/prisma";

export async function registerUser(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const pseudo = String(formData.get("pseudo") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const acceptedConstitution = formData.get("constitution") === "on";

  if (!email || !pseudo || !password || !acceptedConstitution) {
    redirect("/inscription?error=validation");
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    redirect("/inscription?error=exists");
  }

  const passwordHash = await hash(password, 12);

  const user = await prisma.user.create({
    data: {
      email,
      name: pseudo,
      passwordHash,
    },
  });

  await checkFounderTimeBadges(user.id);

  await signIn("credentials", {
    email,
    password,
    redirectTo: "/profil",
  });
}

export async function loginUser(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    redirect("/connexion?error=validation");
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/profil",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      redirect("/connexion?error=credentials");
    }

    throw error;
  }
}

export async function logoutUser() {
  await signOut({ redirectTo: "/" });
}

"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function upgradeToSeller() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  await prisma.user.update({
    where: { email: session.user.email },
    data: { role: "SELLER" }
  });

  redirect("/seller/dashboard");
}

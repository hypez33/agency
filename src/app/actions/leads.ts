"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { LeadStatus } from "@prisma/client";

export async function updateLeadStatus(id: string, status: LeadStatus) {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Nicht autorisiert");
  }

  await prisma.lead.update({
    where: { id },
    data: { status },
  });

  revalidatePath("/dashboard");
}

export async function deleteLead(id: string) {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Adminrechte erforderlich");
  }

  await prisma.lead.delete({ where: { id } });
  revalidatePath("/dashboard");
}

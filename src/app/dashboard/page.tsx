import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { DashboardLeadsTable, type DashboardLead } from "@/components/DashboardLeadsTable";
import { dashboardMetadata } from "@/lib/seo";

export const metadata: Metadata = dashboardMetadata;

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
  });

  const serialized: DashboardLead[] = leads.map((lead) => ({
    id: lead.id,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    service: lead.service,
    status: lead.status,
    createdAt: lead.createdAt.toISOString(),
  }));

  return (
    <Section background="muted" className="space-y-8">
      <Reveal>
        <h1 className="font-display text-4xl text-ivory">Lead-Dashboard</h1>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="text-sm text-slate-300">
          Überblick über aktuelle Anfragen. Aktualisieren Sie den Status direkt und behalten Sie Prioritäten im Blick.
        </p>
      </Reveal>
      <DashboardLeadsTable leads={serialized} isAdmin={session.user.role === "ADMIN"} />
    </Section>
  );
}

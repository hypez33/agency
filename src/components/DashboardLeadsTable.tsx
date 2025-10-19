"use client";

import { useTransition } from "react";
import { updateLeadStatus, deleteLead } from "@/app/actions/leads";
import type { LeadStatus } from "@prisma/client";

export type DashboardLead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  service: string;
  status: LeadStatus;
  createdAt: string;
};

const statusOptions: LeadStatus[] = ["NEW", "IN_PROGRESS", "WON", "LOST"];

export function DashboardLeadsTable({
  leads,
  isAdmin,
}: {
  leads: DashboardLead[];
  isAdmin: boolean;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="overflow-x-auto rounded-3xl border border-white/5 bg-slate-950/70">
      <table className="min-w-full divide-y divide-white/5 text-sm">
        <thead className="text-xs uppercase tracking-[0.3em] text-slate-500">
          <tr>
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-left">E-Mail</th>
            <th className="px-4 py-3 text-left">Service</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Eingang</th>
            {isAdmin ? <th className="px-4 py-3" /> : null}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 text-slate-200">
          {leads.length === 0 ? (
            <tr>
              <td colSpan={isAdmin ? 6 : 5} className="px-4 py-10 text-center text-slate-500">
                Noch keine Leads vorhanden.
              </td>
            </tr>
          ) : (
            leads.map((lead) => (
              <tr key={lead.id} className={pending ? "opacity-60" : undefined}>
                <td className="px-4 py-3">
                  <div className="font-semibold text-ivory">{lead.name}</div>
                  {lead.phone ? <div className="text-xs text-slate-400">{lead.phone}</div> : null}
                </td>
                <td className="px-4 py-3 text-slate-300">{lead.email}</td>
                <td className="px-4 py-3 uppercase tracking-[0.25em] text-slate-400">{lead.service}</td>
                <td className="px-4 py-3">
                  <select
                    className="focus-ring rounded-full border border-white/10 bg-slate-900/80 px-3 py-1 text-xs uppercase tracking-[0.3em]"
                    defaultValue={lead.status}
                    onChange={(event) =>
                      startTransition(() => updateLeadStatus(lead.id, event.target.value as LeadStatus))
                    }
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-slate-400">
                  {new Intl.DateTimeFormat("de-DE", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(lead.createdAt))}
                </td>
                {isAdmin ? (
                  <td className="px-4 py-3 text-right">
                    <button
                      className="rounded-full border border-red-500/60 px-3 py-1 text-xs uppercase tracking-[0.3em] text-red-400 transition hover:bg-red-500/10"
                      onClick={() => startTransition(() => deleteLead(lead.id))}
                    >
                      Löschen
                    </button>
                  </td>
                ) : null}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

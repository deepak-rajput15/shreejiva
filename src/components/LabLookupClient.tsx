"use client";

import React, { useState } from "react";
import { Search, CheckCircle2, FlaskConical } from "lucide-react";
import type { BatchReport } from "@/data/products";

export function LabLookupClient({ reports }: { reports: BatchReport[] }) {
  const [query, setQuery] = useState("");

  const filtered = reports.filter((r) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      r.batchCode.toLowerCase().includes(q) ||
      r.productName.toLowerCase().includes(q) ||
      r.labName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7a6d5a]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search batch code (e.g. SJ-GIR-2612A) or product..."
            aria-label="Search batch purity certificate"
            className="w-full rounded-full border border-[#d6c7a8] bg-white py-2.5 pr-4 pl-10 text-sm text-[#1e1b16] focus:border-[#c68b28] focus:outline-none"
          />
        </div>
        <p className="text-xs font-medium text-[#5c5346]">
          Showing {filtered.length} of {reports.length} NABL Certified Batches
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((report) => (
          <article
            key={report.batchCode}
            className="rounded-2xl border border-[#dfd2b9] bg-white p-6 shadow-xs"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#efe5d2] pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9e6914]">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  Batch {report.batchCode}
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#101914]">
                  {report.productName}
                </h2>
                <p className="text-xs text-[#6e6252]">
                  Mfg: {report.mfgDate} • {report.labName}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f3ea] px-3 py-1 text-xs font-bold text-[#1f5c36]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {report.status}
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs text-[#6e6252]">Reichert-Meissl (RM)</dt>
                <dd className="font-bold text-[#101914]">{report.rmValue}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6e6252]">Polenske Value</dt>
                <dd className="font-bold text-[#101914]">{report.polenskeValue}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6e6252]">Butyric Acid</dt>
                <dd className="font-bold text-[#101914]">{report.butyricAcid}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#6e6252]">Moisture Content</dt>
                <dd className="font-bold text-[#101914]">{report.moisture}</dd>
              </div>
            </dl>

            <div className="mt-4 rounded-xl bg-[#faf6ee] px-3.5 py-2.5 text-xs font-semibold text-[#2e6b43] border border-[#e7dbc2]">
              {report.a2Verified}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

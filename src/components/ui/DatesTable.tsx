"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Batch } from "@/data/types";
import { cn } from "@/lib/cn";

const INITIAL = 6;

// Next six batches up front; the rest of the year behind "Show all dates".
export function DatesTable({ batches, bookParam }: { batches: Batch[]; bookParam: string }) {
  const [all, setAll] = useState(false);
  const hasPrivate = batches.some((b) => b.private);
  const rows = all ? batches : batches.slice(0, INITIAL);
  return (
    <div>
      <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white">
        <table className="w-full text-left">
          <thead className="bg-navy text-sm tracking-[0.12em] text-white/80 uppercase">
            <tr>
              <th scope="col" className="px-4 py-3.5 short:py-2.5 font-normal sm:px-6">Dates</th>
              <th scope="col" className="px-4 py-3.5 short:py-2.5 font-normal">{hasPrivate ? "Shared" : "Fee"}</th>
              {hasPrivate && <th scope="col" className="px-4 py-3.5 short:py-2.5 font-normal">Private</th>}
              <th scope="col" className="hidden px-4 py-3.5 short:py-2.5 font-normal md:table-cell">Status</th>
              <th scope="col" className="w-px px-4 py-3.5 short:py-2.5 sm:px-6"><span className="sr-only">Book</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy/8">
            {rows.map((b) => {
              const few = /left|few|limited/i.test(b.status ?? "");
              const full = /full|closed|sold/i.test(b.status ?? "");
              return (
                <tr key={b.dates} className="transition-colors hover:bg-peach-soft">
                  <td className="px-4 py-3.5 short:py-2.5 text-[1.02rem] sm:px-6">{b.dates}</td>
                  <td className="px-4 py-3.5 short:py-2.5 font-display text-lg font-medium text-saffron-deep">{b.shared ?? "—"}</td>
                  {hasPrivate && <td className="px-4 py-3.5 short:py-2.5 font-display text-lg font-medium">{b.private ?? "—"}</td>}
                  <td className="hidden px-4 py-3.5 short:py-2.5 md:table-cell">
                    {b.status && (
                      <span className={cn("inline-flex rounded-full px-3 py-1 text-sm", full ? "bg-navy/10 text-ink-muted" : few ? "bg-peach text-saffron-deep" : "bg-sage text-leaf-deep")}>{b.status}</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 short:py-2.5 text-right sm:px-6">
                    {!full && (
                      <Link href={`/contact?course=${encodeURIComponent(bookParam)}&dates=${encodeURIComponent(b.dates)}`} className="inline-flex min-h-10 items-center rounded-full bg-navy px-5 font-display text-[0.95rem] text-white transition-colors hover:bg-saffron">
                        Book
                      </Link>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {batches.length > INITIAL && (
        <button type="button" onClick={() => setAll(!all)} aria-expanded={all} className="btn btn-outline mt-4">
          {all ? "Show fewer dates" : `Show all ${batches.length} dates`}
          <ChevronDown className={cn("size-4 transition-transform", all && "rotate-180")} aria-hidden />
        </button>
      )}
    </div>
  );
}

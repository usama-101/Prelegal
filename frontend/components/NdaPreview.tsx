"use client";

import type { NdaFormData } from "@/lib/nda-types";
import {
  bracket,
  confidentialityTermText,
  EMPTY_FIELD_PLACEHOLDER,
  getStandardTermsClauses,
  mndaTermText,
  PARTY_FIELD_ROWS,
  SOURCE_ATTRIBUTION,
} from "@/lib/nda-template";

export default function NdaPreview({ data }: { data: NdaFormData }) {
  const clauses = getStandardTermsClauses(data);

  return (
    <article className="mx-auto max-w-3xl space-y-8 bg-white p-8 font-serif text-sm leading-relaxed text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100">
      <header className="space-y-1 text-center">
        <h1 className="text-xl font-bold">Mutual Non-Disclosure Agreement</h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">Cover Page</p>
      </header>

      <section className="space-y-4">
        <div>
          <h3 className="font-semibold">Purpose</h3>
          <p>{bracket(data.purpose, "Purpose")}</p>
        </div>
        <div>
          <h3 className="font-semibold">Effective Date</h3>
          <p>{bracket(data.effectiveDate, "Effective Date")}</p>
        </div>
        <div>
          <h3 className="font-semibold">MNDA Term</h3>
          <p>{mndaTermText(data)}</p>
        </div>
        <div>
          <h3 className="font-semibold">Term of Confidentiality</h3>
          <p>{confidentialityTermText(data)}</p>
        </div>
        <div>
          <h3 className="font-semibold">Governing Law &amp; Jurisdiction</h3>
          <p>Governing Law: {bracket(data.governingLaw, "Governing Law")}</p>
          <p>Jurisdiction: {bracket(data.jurisdiction, "Jurisdiction")}</p>
        </div>
        {data.modifications.trim() && (
          <div>
            <h3 className="font-semibold">MNDA Modifications</h3>
            <p>{data.modifications}</p>
          </div>
        )}
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr>
              <th className="border border-zinc-300 p-2 dark:border-zinc-700" />
              <th className="border border-zinc-300 p-2 dark:border-zinc-700">
                Party 1
              </th>
              <th className="border border-zinc-300 p-2 dark:border-zinc-700">
                Party 2
              </th>
            </tr>
          </thead>
          <tbody>
            {PARTY_FIELD_ROWS.map(([label, field]) => (
              <tr key={field}>
                <td className="border border-zinc-300 p-2 font-medium dark:border-zinc-700">
                  {label}
                </td>
                <td className="border border-zinc-300 p-2 dark:border-zinc-700">
                  {data.party1[field] || EMPTY_FIELD_PLACEHOLDER}
                </td>
                <td className="border border-zinc-300 p-2 dark:border-zinc-700">
                  {data.party2[field] || EMPTY_FIELD_PLACEHOLDER}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="space-y-4">
        <h2 className="text-center text-lg font-bold">Standard Terms</h2>
        {clauses.map((clause) => (
          <p key={clause.number}>
            <span className="font-semibold">
              {clause.number}. {clause.title}.
            </span>{" "}
            {clause.body}
          </p>
        ))}
      </section>

      <footer className="border-t border-zinc-200 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        {SOURCE_ATTRIBUTION}
      </footer>
    </article>
  );
}

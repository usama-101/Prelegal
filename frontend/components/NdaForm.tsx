"use client";

import type { NdaFormData, PartyInfo, TermOption } from "@/lib/nda-types";

interface NdaFormProps {
  data: NdaFormData;
  onChange: (data: NdaFormData) => void;
}

const inputClasses =
  "w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";
const labelClasses =
  "mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300";
const fieldsetClasses = "space-y-4 border-t border-zinc-200 pt-6 dark:border-zinc-800 first:border-t-0 first:pt-0";
const legendClasses = "text-base font-semibold text-zinc-900 dark:text-zinc-50";

function TermRadioGroup({
  name,
  type,
  years,
  onTypeChange,
  onYearsChange,
}: {
  name: string;
  type: TermOption;
  years: string;
  onTypeChange: (type: TermOption) => void;
  onYearsChange: (years: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
        <input
          type="radio"
          name={name}
          checked={type === "expires"}
          onChange={() => onTypeChange("expires")}
        />
        Expires
        <input
          type="number"
          min="0"
          step="1"
          value={years}
          onChange={(e) => onYearsChange(e.target.value)}
          disabled={type !== "expires"}
          className={`${inputClasses} w-20 disabled:opacity-50`}
        />
        year(s) from Effective Date
      </label>
      <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
        <input
          type="radio"
          name={name}
          checked={type === "perpetual"}
          onChange={() => onTypeChange("perpetual")}
        />
        Continues until terminated / in perpetuity
      </label>
    </div>
  );
}

function PartyFields({
  legend,
  value,
  onChange,
}: {
  legend: string;
  value: PartyInfo;
  onChange: (value: PartyInfo) => void;
}) {
  const update = (field: keyof PartyInfo) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...value, [field]: e.target.value });

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
        {legend}
      </legend>
      <div>
        <label className={labelClasses}>
          Print Name
          <input className={inputClasses} value={value.name} onChange={update("name")} />
        </label>
      </div>
      <div>
        <label className={labelClasses}>
          Title
          <input className={inputClasses} value={value.title} onChange={update("title")} />
        </label>
      </div>
      <div>
        <label className={labelClasses}>
          Company
          <input className={inputClasses} value={value.company} onChange={update("company")} />
        </label>
      </div>
      <div>
        <label className={labelClasses}>
          Notice Address (email or postal)
          <input
            className={inputClasses}
            value={value.noticeAddress}
            onChange={update("noticeAddress")}
          />
        </label>
      </div>
    </fieldset>
  );
}

export default function NdaForm({ data, onChange }: NdaFormProps) {
  const set = <K extends keyof NdaFormData>(field: K, value: NdaFormData[K]) =>
    onChange({ ...data, [field]: value });

  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className={fieldsetClasses}>
        <label className="block">
          <span className={legendClasses}>Purpose</span>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            How Confidential Information may be used
          </p>
          <textarea
            className={`${inputClasses} mt-1`}
            rows={3}
            value={data.purpose}
            onChange={(e) => set("purpose", e.target.value)}
          />
        </label>
      </div>

      <div className={fieldsetClasses}>
        <label className="block">
          <span className={legendClasses}>Effective Date</span>
          <input
            type="date"
            className={`${inputClasses} mt-1`}
            value={data.effectiveDate}
            onChange={(e) => set("effectiveDate", e.target.value)}
          />
        </label>
      </div>

      <div className={fieldsetClasses}>
        <h2 className={legendClasses}>MNDA Term</h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          The length of this MNDA
        </p>
        <TermRadioGroup
          name="mndaTerm"
          type={data.mndaTermType}
          years={data.mndaTermYears}
          onTypeChange={(v) => set("mndaTermType", v)}
          onYearsChange={(v) => set("mndaTermYears", v)}
        />
      </div>

      <div className={fieldsetClasses}>
        <h2 className={legendClasses}>Term of Confidentiality</h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          How long Confidential Information is protected
        </p>
        <TermRadioGroup
          name="confidentialityTerm"
          type={data.confidentialityTermType}
          years={data.confidentialityTermYears}
          onTypeChange={(v) => set("confidentialityTermType", v)}
          onYearsChange={(v) => set("confidentialityTermYears", v)}
        />
      </div>

      <div className={fieldsetClasses}>
        <h2 className={legendClasses}>Governing Law &amp; Jurisdiction</h2>
        <div>
          <label className={labelClasses}>
            Governing Law (state)
            <input
              className={inputClasses}
              value={data.governingLaw}
              onChange={(e) => set("governingLaw", e.target.value)}
              placeholder="e.g. Delaware"
            />
          </label>
        </div>
        <div>
          <label className={labelClasses}>
            Jurisdiction (city/county and state)
            <input
              className={inputClasses}
              value={data.jurisdiction}
              onChange={(e) => set("jurisdiction", e.target.value)}
              placeholder="e.g. courts located in New Castle, DE"
            />
          </label>
        </div>
      </div>

      <div className={fieldsetClasses}>
        <label className="block">
          <span className={legendClasses}>MNDA Modifications</span>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            List any modifications to the MNDA (optional)
          </p>
          <textarea
            className={`${inputClasses} mt-1`}
            rows={2}
            value={data.modifications}
            onChange={(e) => set("modifications", e.target.value)}
          />
        </label>
      </div>

      <div className={fieldsetClasses}>
        <PartyFields
          legend="Party 1"
          value={data.party1}
          onChange={(v) => set("party1", v)}
        />
      </div>

      <div className={fieldsetClasses}>
        <PartyFields
          legend="Party 2"
          value={data.party2}
          onChange={(v) => set("party2", v)}
        />
      </div>
    </form>
  );
}

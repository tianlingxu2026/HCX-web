"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";

const boothSizes = [
  "9–18 sqm (Compact)",
  "18–72 sqm (Custom)",
  "72 sqm+ (Large-scale)",
  "Multi-market program",
  "Not sure yet",
];

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex h-full min-h-[420px] flex-col justify-center rounded-[28px] border border-white/10 bg-white/[0.04] px-8 py-12 text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-sky/40 bg-hcx/20">
          <Check className="h-5 w-5 text-sky" strokeWidth={1.75} />
        </div>
        <p className="font-serif text-2xl text-white">Thank you.</p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-silver">
          Our team will review your brief and follow up shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Field label="Name" name="name" autoComplete="name" required />
      <Field label="Company" name="company" autoComplete="organization" required />
      <Field
        label="Work Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        className="sm:col-span-2"
      />
      <Field label="Event / Exhibition" name="event" required />
      <Field label="City / Country" name="location" required />
      <label className="grid gap-2 sm:col-span-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-silver">
          Booth Size
        </span>
        <select
          name="size"
          required
          defaultValue=""
          className="h-12 rounded-xl border border-white/12 bg-white/[0.04] px-4 text-sm text-white outline-none transition focus:border-sky/50"
        >
          <option value="" disabled className="bg-navy text-charcoal">
            Select a scale
          </option>
          {boothSizes.map((size) => (
            <option key={size} value={size} className="bg-navy text-white">
              {size}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 sm:col-span-2">
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-silver">
          Project Brief
        </span>
        <textarea
          name="brief"
          required
          rows={5}
          placeholder="Objectives, brand direction, markets, timeline…"
          className="resize-none rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm leading-relaxed text-white outline-none transition placeholder:text-silver/40 focus:border-sky/50"
        />
      </label>
      <div className="sm:col-span-2 pt-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          Start a Project
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
};

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  className = "",
}: FieldProps) {
  return (
    <label className={`grid gap-2 ${className}`}>
      <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-silver">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="h-12 rounded-xl border border-white/12 bg-white/[0.04] px-4 text-sm text-white outline-none transition placeholder:text-silver/40 focus:border-sky/50"
      />
    </label>
  );
}

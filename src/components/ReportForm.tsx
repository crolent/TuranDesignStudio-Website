"use client";

import { useState } from "react";
import { REPORT } from "@/lib/content";
import Reveal from "./Reveal";

type FormState = {
  company: string;
  name: string;
  email: string;
  phone: string;
  note: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = {
  company: "",
  name: "",
  email: "",
  phone: "",
  note: "",
};

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (!values.company.trim()) errors.company = "Required";
  if (!values.name.trim()) errors.name = "Required";
  if (!values.email.trim()) {
    errors.email = "Required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email";
  }
  if (!values.phone.trim()) errors.phone = "Required";
  return errors;
}

export default function ReportForm() {
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [serverError, setServerError] = useState<string>("");

  const update =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus("submitting");
    setServerError("");

    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setValues(EMPTY);
    } catch {
      setStatus("error");
      setServerError("Something went wrong. Please try again.");
    }
  };

  const fields = REPORT.fields;

  return (
    <section id="free-report" className="scroll-mt-24">
      <div className="hairline" />
      <div className="mx-auto max-w-content px-6 py-28 md:px-10 md:py-40">
        <div className="grid gap-16 md:grid-cols-2 md:gap-20">
          {/* Left: copy */}
          <div>
            <Reveal>
              <p className="text-sm uppercase tracking-[0.2em] text-black/40">
                {REPORT.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 text-[clamp(1.4rem,3.5vw,2.63rem)] font-semibold leading-[1.05] tracking-tight">
                {REPORT.headline}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-black/50">
                {REPORT.subline}
              </p>
            </Reveal>
          </div>

          {/* Right: form */}
          <div>
            {status === "success" ? (
              <div
                className="flex min-h-[16rem] flex-col justify-center"
                role="status"
                aria-live="polite"
              >
                <div className="mb-6 h-8 w-8 border border-black">
                  <span className="block h-full w-full" />
                </div>
                <p className="text-[1.05rem] font-medium tracking-tight">
                  {REPORT.successMessage}
                </p>
              </div>
            ) : (
              <Reveal>
                <form onSubmit={handleSubmit} noValidate className="space-y-8">
                  <Field
                    id="company"
                    label={fields.company.label}
                    required={fields.company.required}
                    value={values.company}
                    onChange={update("company")}
                    error={errors.company}
                    autoComplete="organization"
                  />
                  <Field
                    id="name"
                    label={fields.name.label}
                    required={fields.name.required}
                    value={values.name}
                    onChange={update("name")}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <Field
                    id="email"
                    label={fields.email.label}
                    required={fields.email.required}
                    type="email"
                    value={values.email}
                    onChange={update("email")}
                    error={errors.email}
                    autoComplete="email"
                  />
                  <Field
                    id="phone"
                    label={fields.phone.label}
                    required={fields.phone.required}
                    type="tel"
                    value={values.phone}
                    onChange={update("phone")}
                    error={errors.phone}
                    autoComplete="tel"
                  />
                  <Field
                    id="note"
                    label={fields.note.label}
                    required={fields.note.required}
                    value={values.note}
                    onChange={update("note")}
                    error={errors.note}
                  />

                  {serverError && (
                    <p className="text-sm text-black/60" role="alert">
                      {serverError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full border border-black bg-black px-6 py-4 text-sm font-medium tracking-wide text-white transition-colors duration-300 hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                  >
                    {status === "submitting"
                      ? "Sending…"
                      : REPORT.submitLabel}
                  </button>
                </form>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Minimal hairline-underline input field with floating label. */
function Field({
  id,
  label,
  required,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm text-black/60"
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {!required && <span className="text-black/30"> (optional)</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 w-full border-0 border-b border-black/30 bg-transparent py-2 text-lg outline-none transition-colors focus:border-black"
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-black/60" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

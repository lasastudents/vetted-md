"use client";

import { useActionState, type ReactNode } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitBrandInquiry, submitClinicianInterest, type FormState } from "@/app/actions";

const initial: FormState = { status: "idle" };

const inputCls =
  "mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-verify focus:outline-none focus:ring-2 focus:ring-verify/20 aria-[invalid=true]:border-alert";

function Field({
  label,
  name,
  id,
  error,
  required,
  children,
  hint,
}: {
  label: string;
  name: string;
  /** Input id when it differs from name (e.g. two forms on one page). */
  id?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id ?? name} className="text-sm font-semibold text-ink">
        {label}
        {required ? <span className="text-verify"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {hint && !error ? <p className="mt-1.5 text-xs text-muted">{hint}</p> : null}
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="company_url_confirm" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

function Success({ message }: { message?: string }) {
  return (
    <div role="status" className="flex flex-col items-center rounded-2xl bg-verify-tint px-6 py-14 text-center">
      <CheckCircle2 className="size-10 text-verify" aria-hidden />
      <p className="mt-4 font-display text-2xl text-ink">Received.</p>
      <p className="mt-2 max-w-sm text-ink-soft">{message}</p>
    </div>
  );
}

function Submit({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-ink px-7 font-semibold text-white transition-colors hover:bg-verify-dark disabled:opacity-60 sm:w-auto"
    >
      {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
      {pending ? "Sending…" : children}
    </button>
  );
}

function ErrorBanner({ state }: { state: FormState }) {
  return state.status === "error" && state.message ? (
    <p role="alert" className="rounded-xl bg-alert-tint px-4 py-3 text-sm text-alert">
      {state.message}
    </p>
  ) : null;
}

const a = (state: FormState, name: string) => ({
  "aria-invalid": Boolean(state.fieldErrors?.[name]) || undefined,
  "aria-describedby": state.fieldErrors?.[name] ? `${name}-error` : undefined,
});

export function ClinicianForm() {
  const [state, action, pending] = useActionState(submitClinicianInterest, initial);
  if (state.status === "success") return <Success message={state.message} />;
  const e = state.fieldErrors ?? {};

  return (
    <form action={action} className="relative space-y-5">
      <Honeypot />
      <ErrorBanner state={state} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required error={e.name}>
          <input id="name" name="name" autoComplete="name" required className={inputCls} {...a(state, "name")} />
        </Field>
        <Field label="Email" name="email" required error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" required className={inputCls} {...a(state, "email")} />
        </Field>
        <Field label="Credential" name="credential" required error={e.credential}>
          <select id="credential" name="credential" required defaultValue="" className={inputCls} {...a(state, "credential")}>
            <option value="" disabled>Select…</option>
            {["MD", "DO", "DVM / VMD", "PharmD", "NP", "PA", "RD", "Other"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Specialty" name="specialty" required error={e.specialty}>
          <input id="specialty" name="specialty" placeholder="e.g. Internal Medicine" required className={inputCls} {...a(state, "specialty")} />
        </Field>
        <Field label="State(s) of licensure" name="state" required error={e.state}>
          <input id="state" name="state" placeholder="e.g. CA, NY" required className={inputCls} {...a(state, "state")} />
        </Field>
        <Field label="NPI number" name="npi" error={e.npi} hint="Speeds up credential verification">
          <input id="npi" name="npi" inputMode="numeric" className={inputCls} />
        </Field>
      </div>
      <fieldset>
        <legend className="text-sm font-semibold text-ink">I&apos;m interested in</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Reviewing products (paid)", "Free product samples", "Writing articles", "Advisory board"].map((i) => (
            <label key={i} className="cursor-pointer">
              <input type="checkbox" name="interests" value={i} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm text-ink-soft transition-colors peer-checked:border-verify peer-checked:bg-verify-tint peer-checked:text-verify-dark peer-focus-visible:ring-2 peer-focus-visible:ring-verify">
                {i}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Anything else?" name="message" error={e.message}>
        <textarea id="message" name="message" rows={4} className={inputCls} />
      </Field>
      <div>
        <label className="flex items-start gap-3 text-sm text-ink-soft">
          <input type="checkbox" name="consent" required className="mt-0.5 size-4 accent-[var(--color-verify)]" {...a(state, "consent")} />
          I agree to be contacted about the clinician network and understand my license will be verified.
        </label>
        {e.consent ? <p id="consent-error" className="mt-1.5 text-sm text-alert">{e.consent}</p> : null}
      </div>
      <Submit pending={pending}>Join the network</Submit>
    </form>
  );
}

export function BrandInquiryForm() {
  const [state, action, pending] = useActionState(submitBrandInquiry, initial);
  if (state.status === "success") return <Success message={state.message} />;
  const e = state.fieldErrors ?? {};

  return (
    <form action={action} className="relative space-y-5">
      <Honeypot />
      <ErrorBanner state={state} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" id="b-name" required error={e.name}>
          <input id="b-name" name="name" autoComplete="name" required className={inputCls} {...a(state, "name")} />
        </Field>
        <Field label="Work email" name="email" id="b-email" required error={e.email}>
          <input id="b-email" name="email" type="email" autoComplete="email" required className={inputCls} {...a(state, "email")} />
        </Field>
        <Field label="Company" name="company" required error={e.company}>
          <input id="company" name="company" autoComplete="organization" required className={inputCls} {...a(state, "company")} />
        </Field>
        <Field label="Website" name="website" error={e.website}>
          <input id="website" name="website" type="url" placeholder="https://" className={inputCls} />
        </Field>
        <Field label="Products" name="productType" required error={e.productType}>
          <select id="productType" name="productType" required defaultValue="" className={inputCls} {...a(state, "productType")}>
            <option value="" disabled>Select…</option>
            <option>Human supplements</option>
            <option>Pet supplements</option>
            <option>Both</option>
          </select>
        </Field>
        <Field label="Number of products (SKUs)" name="skuCount" error={e.skuCount}>
          <input id="skuCount" name="skuCount" inputMode="numeric" className={inputCls} />
        </Field>
      </div>
      <fieldset>
        <legend className="text-sm font-semibold text-ink">Interested in</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Product Review", "Claim Review", "Product Testing", "Full Certification"].map((i) => (
            <label key={i} className="cursor-pointer">
              <input type="checkbox" name="services" value={i} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm text-ink-soft transition-colors peer-checked:border-verify peer-checked:bg-verify-tint peer-checked:text-verify-dark peer-focus-visible:ring-2 peer-focus-visible:ring-verify">
                {i}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="What would you like to discuss?" name="message" id="b-message" error={e.message}>
        <textarea id="b-message" name="message" rows={4} className={inputCls} />
      </Field>
      <Submit pending={pending}>Send inquiry</Submit>
    </form>
  );
}

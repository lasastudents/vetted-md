"use server";

import { z } from "zod";
import { saveSubmission } from "@/lib/submissions";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

const clinicianSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.email("Please enter a valid email"),
  credential: z.enum(["MD", "DO", "DVM / VMD", "PharmD", "NP", "PA", "RD", "Other"], {
    error: "Please choose your credential",
  }),
  specialty: z.string().trim().min(2, "Please enter your specialty").max(120),
  state: z.string().trim().min(2, "Where are you licensed?").max(80),
  npi: z.string().trim().max(20).optional(),
  interests: z.array(z.string()).default([]),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal("on", { error: "Please confirm so we can contact you" }),
});

const brandSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.email("Please enter a valid work email"),
  company: z.string().trim().min(2, "Please enter your company"),
  website: z.string().trim().max(200).optional(),
  productType: z.enum(["Human supplements", "Pet supplements", "Both"], { error: "Please choose one" }),
  skuCount: z.string().trim().max(20).optional(),
  services: z.array(z.string()).default([]),
  message: z.string().trim().max(2000).optional(),
});

function toObject(formData: FormData) {
  const obj: Record<string, unknown> = {};
  for (const key of new Set(formData.keys())) {
    if (key.startsWith("$")) continue; // React internals
    const all = formData.getAll(key);
    obj[key] = key === "interests" || key === "services" ? all : all[0];
  }
  return obj;
}

async function handle(
  kind: "clinician_interest" | "brand_inquiry",
  schema: z.ZodType,
  formData: FormData,
  successMessage: string,
): Promise<FormState> {
  // Honeypot: real users never fill this hidden field.
  if (formData.get("company_url_confirm")) return { status: "success", message: successMessage };
  const raw = toObject(formData);
  delete raw.company_url_confirm;

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      fieldErrors[k] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  try {
    await saveSubmission(kind, parsed.data as Record<string, unknown>);
    return { status: "success", message: successMessage };
  } catch (err) {
    console.error("[forms] save failed", err);
    return { status: "error", message: "Something went wrong on our side. Please try again or email us directly." };
  }
}

export async function submitClinicianInterest(_prev: FormState, formData: FormData): Promise<FormState> {
  return handle(
    "clinician_interest",
    clinicianSchema,
    formData,
    "Thank you. We'll verify your credentials and be in touch within a few business days.",
  );
}

export async function submitBrandInquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  return handle(
    "brand_inquiry",
    brandSchema,
    formData,
    "Thanks! Our team will reply within one business day.",
  );
}

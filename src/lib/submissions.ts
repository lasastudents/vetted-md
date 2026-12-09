import "server-only";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { site } from "./site";

export type SubmissionKind = "clinician_interest" | "brand_inquiry";

/*
  Every form submission is (1) stored and (2) emailed.
  - Storage: Supabase table `form_submissions` when SUPABASE_URL is set,
    otherwise a local JSONL file in .data/ (development only).
  - Email: Resend when RESEND_API_KEY is set, otherwise logged to the console.
  Storage is the source of truth; an email failure never loses a submission.
*/
export async function saveSubmission(kind: SubmissionKind, data: Record<string, unknown>) {
  const record = { kind, data, created_at: new Date().toISOString() };

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (url && key) {
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const { error } = await supabase.from("form_submissions").insert({ kind, data });
    if (error) throw new Error(`Supabase insert failed: ${error.message}`);
  } else if (process.env.NODE_ENV !== "production") {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "submissions.jsonl"), JSON.stringify(record) + "\n");
  } else {
    throw new Error("No submission storage configured. Set SUPABASE_URL and SUPABASE_SECRET_KEY.");
  }

  try {
    await notify(kind, data);
  } catch (err) {
    console.error("[forms] email notification failed (submission was saved)", err);
  }
}

const labels: Record<SubmissionKind, string> = {
  clinician_interest: "New clinician network signup",
  brand_inquiry: "New brand inquiry",
};

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function notify(kind: SubmissionKind, data: Record<string, unknown>) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL_TO;
  const from = process.env.NOTIFY_EMAIL_FROM;
  const subject = `${labels[kind]}: ${String(data.name ?? data.company ?? "")}`.trim();

  if (!apiKey || !to || !from) {
    console.info(`[forms] ${subject}`, data);
    return;
  }

  const rows = Object.entries(data)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;color:#66727f;vertical-align:top">${escape(k)}</td><td style="padding:6px 12px">${escape(
          Array.isArray(v) ? v.join(", ") : String(v ?? ""),
        )}</td></tr>`,
    )
    .join("");

  const resend = new Resend(apiKey);
  const replyTo = typeof data.email === "string" ? data.email : undefined;
  const { error } = await resend.emails.send({
    from,
    to: to.split(",").map((s) => s.trim()),
    replyTo,
    subject,
    html: `<h2 style="font-family:Georgia,serif">${escape(subject)}</h2><table>${rows}</table><p style="color:#66727f;font-size:12px">Sent from the ${escape(site.name)} website.</p>`,
  });
  if (error) throw new Error(error.message);
}

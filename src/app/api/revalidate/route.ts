import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

/*
  Sanity webhook target. In sanity.io/manage → API → Webhooks, add:
    URL:    https://YOUR-DOMAIN/api/revalidate
    Trigger: create, update, delete   ·  Secret: SANITY_REVALIDATE_SECRET
  Every publish expires the "cms" cache tag so the site updates in seconds.
*/
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ message: "Revalidation secret not configured" }, { status: 500 });

  const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret);
  if (!isValidSignature) return NextResponse.json({ message: "Invalid signature" }, { status: 401 });

  revalidateTag("cms", { expire: 0 });
  return NextResponse.json({ revalidated: true, type: body?._type ?? null });
}

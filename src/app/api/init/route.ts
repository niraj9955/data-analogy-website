import { NextResponse } from "next/server";
import { getInitData } from "@/lib/init-data";

// Auto-seeds a fresh DB on first visit and returns the site's initial data.
// All seed/query/fallback logic lives in src/lib/init-data.ts — shared with
// the homepage server component (SSR), so both paths stay identical.
export async function GET() {
  const data = await getInitData();
  return NextResponse.json(data);
}

import { NextResponse } from "next/server";
import { isLeadStorageConfigured } from "@/lib/leads";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json(
    {
      onlineDelivery: isLeadStorageConfigured(),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

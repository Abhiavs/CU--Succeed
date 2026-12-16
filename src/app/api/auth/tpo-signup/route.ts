import { NextResponse } from "next/server";

export async function POST(req: Request) {
  return NextResponse.json(
    { error: "Public TPO registration is disabled. TPO accounts are provisioned exclusively by CU-SUCCEED Platform Administrators." },
    { status: 403 }
  );
}

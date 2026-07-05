import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as Record<string, string>;

  if (!body.email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  // Placeholder endpoint for demo and deployment. Swap this for a CRM, email,
  // or automation integration when moving into live lead handling.
  console.log("Cemimax lead received:", body);

  return NextResponse.json({
    ok: true
  });
}

import { NextResponse } from "next/server";
import { submitContact } from "@/app/actions/contact";

export async function POST(request: Request) {
  const payload = await request.json();
  const result = await submitContact(payload);
  if (!result.success) {
    return NextResponse.json(result, { status: 400 });
  }
  return NextResponse.json(result);
}

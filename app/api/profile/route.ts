import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    user: {
      id: (session.user as any)?.id,
      email: session.user?.email,
      name: session.user?.name,
      role: (session.user as any)?.role || "user",
    },
  });
}


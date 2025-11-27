import { NextResponse } from "next/server";
import { auth } from "@/auth";

const mockUsers = [
  {
    id: "1",
    email: "admin@example.com",
    name: "Admin User",
    role: "admin",
    createdAt: "2024-01-01",
  },
  {
    id: "2",
    email: "user@example.com",
    name: "Regular User",
    role: "user",
    createdAt: "2024-01-02",
  },
  {
    id: "3",
    email: "john@example.com",
    name: "John Doe",
    role: "user",
    createdAt: "2024-01-03",
  },
];

export async function GET() {
  const session = await auth();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userRole = (session.user as any)?.role || "user";
  if (userRole !== "admin") {
    return NextResponse.json(
      { error: "Forbidden - Admin access required" },
      { status: 403 }
    );
  }

  return NextResponse.json({ users: mockUsers });
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userRole = (session.user as any)?.role || "user";
  if (userRole !== "admin") {
    return NextResponse.json(
      { error: "Forbidden - Admin access required" },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const newUser = {
      id: String(mockUsers.length + 1),
      email: body.email,
      name: body.name,
      role: body.role || "user",
      createdAt: new Date().toISOString().split("T")[0],
    };

    mockUsers.push(newUser);

    return NextResponse.json({ user: newUser }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}


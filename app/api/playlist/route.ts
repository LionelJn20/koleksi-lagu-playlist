import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";

export async function GET() {
  const db = await getDB();
  const items = await db.all("SELECT * FROM playlist ORDER BY id DESC");
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const db = await getDB();
  const body = await req.json();
  const { title, artist } = body;

  await db.run(
    "INSERT INTO playlist (title, artist) VALUES (?, ?)",
    title,
    artist
  );

  return NextResponse.json({ message: "Created" });
}

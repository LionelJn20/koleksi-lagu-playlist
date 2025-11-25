import { NextResponse } from "next/server";
import { getDB } from "@/lib/db";

export async function GET(_, { params }) {
  const db = await getDB();
  const item = await db.get("SELECT * FROM playlist WHERE id = ?", params.id);
  return NextResponse.json(item);
}

export async function PUT(req: Request, { params }) {
  const db = await getDB();
  const body = await req.json();
  const { title, artist } = body;

  await db.run(
    "UPDATE playlist SET title=?, artist=? WHERE id=?",
    title,
    artist,
    params.id
  );

  return NextResponse.json({ message: "Updated" });
}

export async function DELETE(_, { params }) {
  const db = await getDB();
  await db.run("DELETE FROM playlist WHERE id=?", params.id);
  return NextResponse.json({ message: "Deleted" });
}

"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function DetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`/api/playlist/${id}`).then(async (res) => setItem(await res.json()));
  }, [id]);

  if (!item) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-3">Detail Lagu</h2>

      <div className="card p-4 shadow-sm">
        <h4>{item.title}</h4>
        <p className="text-muted">{item.artist}</p>
      </div>

      <Link href="/playlist" className="btn btn-secondary mt-3">← Kembali</Link>
    </div>
  );
}

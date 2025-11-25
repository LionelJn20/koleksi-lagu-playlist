"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function PlaylistPage() {
  const [items, setItems] = useState([]);

  const load = async () => {
    const res = await fetch("/api/playlist");
    setItems(await res.json());
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="container py-4">
      <h1 className="fw-bold mb-4">🎵 Playlist Lagu</h1>

      <Link href="/playlist/add" className="btn btn-primary mb-3">
        + Tambah Lagu
      </Link>

      {items.map((i) => (
        <div key={i.id} className="card mb-3">
          <div className="card-body d-flex justify-content-between">
            <div>
              <h5>{i.title}</h5>
              <p className="text-muted">{i.artist}</p>
            </div>
            <div>
              <Link href={`/playlist/${i.id}`} className="btn btn-sm btn-info me-2">Detail</Link>
              <Link href={`/playlist/${i.id}/edit`} className="btn btn-sm btn-warning me-2">Edit</Link>
              <Link href={`/playlist/${i.id}/delete`} className="btn btn-sm btn-danger">Delete</Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

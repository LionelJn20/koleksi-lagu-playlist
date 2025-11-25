"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await fetch("/api/playlist", {
      method: "POST",
      body: JSON.stringify({ title, artist }),
    });
    router.push("/playlist");
  };

  return (
    <div className="container py-4">
      <h2 className="mb-3">Tambah Lagu</h2>
      <form onSubmit={submit} className="card p-4 shadow-sm">
        <label className="form-label">Judul Lagu</label>
        <input className="form-control mb-3" value={title} onChange={(e)=>setTitle(e.target.value)} />

        <label className="form-label">Artist</label>
        <input className="form-control mb-3" value={artist} onChange={(e)=>setArtist(e.target.value)} />

        <button className="btn btn-primary">Simpan</button>
      </form>
    </div>
  );
}

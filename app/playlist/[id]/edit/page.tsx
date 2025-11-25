"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditPage() {
  const { id } = useParams();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");

  useEffect(() => {
    fetch(`/api/playlist/${id}`).then(async (res) => {
      const data = await res.json();
      setTitle(data.title);
      setArtist(data.artist);
    });
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await fetch(`/api/playlist/${id}`, {
      method: "PUT",
      body: JSON.stringify({ title, artist }),
    });
    router.push("/playlist");
  };

  return (
    <div className="container py-4">
      <h2>Edit Lagu</h2>
      <form onSubmit={submit} className="card p-4">
        <label className="form-label">Judul Lagu</label>
        <input className="form-control mb-3" value={title} onChange={(e)=>setTitle(e.target.value)} />

        <label className="form-label">Artist</label>
        <input className="form-control mb-3" value={artist} onChange={(e)=>setArtist(e.target.value)} />

        <button className="btn btn-warning">Update</button>
      </form>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5 text-center">
              <h1 className="fw-bold mb-3">🎵 Playlist Lagu App</h1>
              <p className="fs-5 fw-semibold">Nama: Lionel Justin</p>
              <p className="fs-5 fw-semibold">NIM: 535240055</p>
              <p className="fs-5 fw-semibold">Topik: Aplikasi Playlist Lagu</p>
              <a href="/playlist" className="btn btn-primary mt-3 px-4 py-2">
                Mulai Aplikasi
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

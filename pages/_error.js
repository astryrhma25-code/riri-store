export default function ErrorPage() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f0f9ff",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "40px", color: "#1e40af" }}>Oops!</h1>
      <p style={{ color: "#64748b" }}>Halaman tidak ditemukan</p>
      <a href="/">
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            background: "#3b82f6",
            border: "none",
            borderRadius: "10px",
            color: "white",
            cursor: "pointer",
          }}
        >
          Kembali ke Home
        </button>
      </a>
    </div>
  );
}
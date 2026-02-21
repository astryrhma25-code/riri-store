import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading />;

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        background: "linear-gradient(135deg, #e0f2fe, #f0f9ff)",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* Sparkle layer */}
      <div className="sparkle"></div>

      {/* Floating Background Emojis */}
      <FloatingUp emoji="🌸" left="10%" size="36px" duration={12} delay={0} />
      <FloatingUp emoji="✨" left="25%" size="30px" duration={10} delay={2} />
      <FloatingUp emoji="🌈" left="40%" size="38px" duration={14} delay={1} />
      <FloatingUp emoji="⭐" left="60%" size="32px" duration={11} delay={3} />
      <FloatingUp emoji="💫" left="75%" size="34px" duration={13} delay={0} />
      <FloatingUp emoji="🌼" left="88%" size="36px" duration={15} delay={2} />

      {/* WRAPPER TENGAH */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          justifyContent: "center",
          padding: "60px 20px",
        }}
      >
        {/* BOX (INI YANG DITAMBAHKAN) */}
        <div
          style={{
            width: "100%",
            maxWidth: "1200px",
            background: "#dbeafe", // biru pastel
            borderRadius: "28px",
            padding: "60px 50px",
            boxShadow: "0 25px 60px rgba(59,130,246,0.18)",
            border: "2px solid #bfdbfe",
          }}
        >
          {/* HERO (ISI KAMU — TIDAK DIUBAH) */}
          <div
            style={{
              position: "relative",
              zIndex: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
            }}
          >
            {/* LEFT TEXT */}
            <div style={{ maxWidth: "520px" }}>
              <p style={{ color: "#2563eb", fontWeight: "600" }}>
                Welcome to Riri Store
              </p>

              <h1
                style={{
                  fontFamily: "'Pacifico', cursive",
                  fontSize: "52px",
                  color: "#1e3a8a",
                  margin: "15px 0",
                  lineHeight: "1.2",
                }}
              >
                🐼 Riri Store
              </h1>

              <p
                style={{
                  color: "#475569",
                  marginBottom: "30px",
                  fontSize: "18px",
                }}
              >
                Discover beauty, fashion, and lifestyle products.
              </p>

              <a href="/products">
                <button
                  style={{
                    padding: "14px 35px",
                    background: "#3b82f6",
                    border: "none",
                    borderRadius: "14px",
                    color: "white",
                    fontSize: "16px",
                    cursor: "pointer",
                    boxShadow: "0 15px 35px rgba(59,130,246,0.35)",
                    transition: "0.3s",
                  }}
                >
                  Shop Now
                </button>
              </a>
            </div>

            {/* RIGHT IMAGE */}
            <div style={{ marginTop: "30px" }}>
              <div className="image-frame">
                <img
                  src="/shopping-girl.jpg"
                  alt="shopping girl"
                  className="hero-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Floating emoji naik ke atas */
function FloatingUp({ emoji, left, size, duration, delay }) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: "-50px",
        left,
        fontSize: size,
        opacity: 0.25,
        animation: `floatUp ${duration}s linear infinite`,
        animationDelay: `${delay}s`,
        pointerEvents: "none",
      }}
    >
      {emoji}
    </div>
  );
}

/* Loading */
function Loading() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f0f9ff",
        fontSize: "22px",
        color: "#1e40af",
        fontFamily: "Poppins",
      }}
    >
      loading riri store 🐼...
    </div>
  );
}
import { useContext, useState } from "react";
import { useRouter } from "next/router";
import { ProductContext } from "../context/ProductContext";

export default function Detail() {
  const { selectedProduct } = useContext(ProductContext);
  const router = useRouter();
  const [showNotif, setShowNotif] = useState(false);

  const handleBuy = () => {
    setShowNotif(true);
    setTimeout(() => {
      setShowNotif(false);
    }, 2000);
  };

  if (!selectedProduct) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "100px 20px",
          fontFamily: "'Fredoka', sans-serif",
        }}
      >
        <h2>Produk tidak ditemukan</h2>
        <button
          onClick={() => router.push("/products")}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            borderRadius: "12px",
            border: "none",
            background: "#3b82f6",
            color: "white",
            cursor: "pointer",
          }}
        >
          Kembali ke Produk
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Notifikasi */}
      {showNotif && (
        <div
          style={{
            position: "fixed",
            top: "30px",
            right: "30px",
            background: "#3b82f6",
            color: "white",
            padding: "15px 25px",
            borderRadius: "15px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
            zIndex: 999,
            fontFamily: "'Fredoka', sans-serif",
          }}
        >
          ✅ Produk berhasil dibeli!
        </div>
      )}

      {/* Glass Card */}
      <div
        style={{
          maxWidth: "1000px",
          width: "100%",
          background: "rgba(255,255,255,0.7)",
          backdropFilter: "blur(18px)",
          borderRadius: "25px",
          padding: "40px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.1)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
        }}
      >
        {/* Image */}
        <div style={{ textAlign: "center" }}>
          <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
            style={{
              width: "100%",
              maxWidth: "350px",
              height: "350px",
              objectFit: "contain",
              borderRadius: "20px",
              background: "white",
              padding: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              transition: "0.3s",
            }}
          />
        </div>

        {/* Info */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            fontFamily: "'Fredoka', sans-serif",
          }}
        >
          <h2 style={{ color: "#1e3a8a", fontSize: "28px" }}>
            {selectedProduct.title}
          </h2>

          <p style={{ color: "#6b7280", margin: "10px 0" }}>
            Kategori: {selectedProduct.category}
          </p>

          <h3 style={{ color: "#3b82f6", fontSize: "26px" }}>
            ${selectedProduct.price.toFixed(2)}
          </h3>

          <p
            style={{
              marginTop: "15px",
              lineHeight: "1.6",
              color: "#374151",
            }}
          >
            {selectedProduct.description}
          </p>

          {/* Buttons */}
          <div style={{ marginTop: "30px", display: "flex", gap: "15px" }}>
            <button
              onClick={handleBuy}
              style={{
                padding: "12px 25px",
                borderRadius: "15px",
                border: "none",
                background: "linear-gradient(135deg, #60a5fa, #93c5fd)",
                color: "white",
                fontSize: "16px",
                cursor: "pointer",
                boxShadow: "0 8px 20px rgba(59,130,246,0.3)",
                transition: "0.3s",
              }}
            >
              Beli Sekarang
            </button>

            <button
              onClick={() => router.push("/products")}
              style={{
                padding: "12px 25px",
                borderRadius: "15px",
                border: "none",
                background: "#e0f2fe",
                color: "#1e3a8a",
                fontSize: "16px",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useContext } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { ProductContext } from "../context/ProductContext";

const ProductCard = dynamic(() => import("../components/ProductCard"), {
  loading: () => <p>Loading card...</p>,
});

export default function Products({ products }) {
  const router = useRouter();
  const { setSelectedProduct } = useContext(ProductContext);

  const handleClick = (product) => {
    setSelectedProduct(product);
    router.push("/detail");
  };

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "auto",
        padding: "40px 20px",
        position: "relative",
        zIndex: 1,
      }}
    >
      <h1
        style={{
            textAlign: "center",
            color: "#1e3a8a",
            fontFamily: "'Pacifico', cursive",
            fontSize: "42px",
            marginBottom: "10px",
        }}
        >
         Riri Product Store✨
      </h1>

      <p style={{ textAlign: "center", color: "#3f91df" }}>
        Klik produk untuk melihat detail
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px",
        }}
      >
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onClick={handleClick} />
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  return {
    props: { products },
    revalidate: 60, // update tiap 60 detik
  };
}
import "../styles/globals.css";
import FloatingBackground from "../components/FloatingBackground";
import { ProductProvider } from "../context/ProductContext";

export default function App({ Component, pageProps }) {
  return (
    <ProductProvider>
      <FloatingBackground />
      <Component {...pageProps} />
    </ProductProvider>
  );
}
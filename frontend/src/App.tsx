import { useCallback, useEffect, useState } from "react";
import { fetchProductDetail } from "./api/client";
import type { ProductDetail } from "./types";
import { ProductDetailPage } from "./components/ProductDetailPage";

const PRODUCT_ID = "prod-elaria-headphones";

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [product, setProduct] = useState<ProductDetail | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const p = await fetchProductDetail(PRODUCT_ID);
      setProduct(p);
    } catch (e) {
      setProduct(null);
      setError(e instanceof Error ? e.message : "加载失败");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <>
      <header className="app-header">
        <h1>演示商城 · 商品详情</h1>
        <span className="cart-badge" aria-live="polite">
          购物车 <strong>{cartCount}</strong> 件
        </span>
      </header>

      {loading && (
        <div className="state-panel">
          <div className="spinner" aria-hidden />
          <p>正在加载商品…</p>
        </div>
      )}

      {!loading && error && (
        <div className="state-panel">
          <p className="toast error" style={{ display: "inline-block" }}>
            {error}
          </p>
          <p>
            <button type="button" className="primary-btn" style={{ width: "auto", marginTop: "1rem" }} onClick={() => void load()}>
              重试
            </button>
          </p>
        </div>
      )}

      {!loading && product && <ProductDetailPage product={product} onCartCountChange={setCartCount} />}
    </>
  );
}

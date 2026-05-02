import { useEffect, useMemo, useState } from "react";
import type { ProductDetail } from "../types";
import { postAddToCart } from "../api/client";
import { findSku, formatPrice } from "../lib/sku";
import { trackAddToCart } from "../lib/analytics";
import { ProductImage } from "./ProductImage";

type Props = {
  product: ProductDetail;
  onCartCountChange: (n: number) => void;
};

export function ProductDetailPage({ product, onCartCountChange }: Props) {
  const [colorId, setColorId] = useState(product.colors[0]?.id ?? "");
  const [sizeId, setSizeId] = useState(product.sizes[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const sku = useMemo(() => findSku(product, colorId, sizeId), [product, colorId, sizeId]);
  const stock = sku?.stock ?? 0;
  const outOfStock = stock === 0;

  useEffect(() => {
    if (!sku) return;
    if (sku.stock <= 0) {
      setQuantity(1);
      return;
    }
    setQuantity((q) => Math.min(Math.max(1, q), sku.stock));
  }, [sku]);

  const changeColor = (id: string) => {
    setColorId(id);
    setToast(null);
  };

  const changeSize = (id: string) => {
    setSizeId(id);
    setToast(null);
  };

  const decQty = () => setQuantity((q) => Math.max(1, q - 1));
  const incQty = () => setQuantity((q) => Math.min(stock, q + 1));

  const handleAddToCart = async () => {
    if (!sku || outOfStock) return;
    setSubmitting(true);
    setToast(null);
    try {
      const res = await postAddToCart({ skuId: sku.id, quantity });
      if (!res.ok) {
        setToast({ type: "error", text: res.message ?? "加入购物车失败" });
        return;
      }
      onCartCountChange(res.cartItemCount);
      trackAddToCart({
        productId: product.id,
        skuId: sku.id,
        quantity,
        priceCents: sku.priceCents,
      });
      setToast({ type: "success", text: "已加入购物车" });
    } catch {
      setToast({ type: "error", text: "请求失败，请稍后重试" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pdp">
      <div className="card product-gallery">
        {sku ? (
          <ProductImage src={sku.imageUrl} alt={product.name} />
        ) : (
          <p className="muted">未找到对应规格</p>
        )}
      </div>

      <div>
        <div className="card">
          <h2 style={{ margin: "0 0 0.25rem", fontSize: "1.35rem" }}>{product.name}</h2>
          {sku ? (
            <>
              <p className="price">{formatPrice(sku.priceCents, sku.currency)}</p>
              <p className={outOfStock ? "stock-out" : "stock-ok"}>
                {outOfStock ? "暂时缺货" : `有货 · 库存 ${stock} 件`}
              </p>
            </>
          ) : (
            <p className="muted">请选择完整规格</p>
          )}

          <div className="variant-group">
            <h3>颜色</h3>
            <div className="chips" role="list">
              {product.colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="chip"
                  aria-pressed={colorId === c.id}
                  onClick={() => changeColor(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="variant-group">
            <h3>规格 / 套装</h3>
            <div className="chips" role="list">
              {product.sizes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="chip"
                  aria-pressed={sizeId === s.id}
                  onClick={() => changeSize(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="qty-row">
            <label htmlFor="qty">数量</label>
            <div className="qty-controls">
              <button type="button" onClick={decQty} disabled={outOfStock || quantity <= 1}>
                −
              </button>
              <span id="qty">{quantity}</span>
              <button type="button" onClick={incQty} disabled={outOfStock || quantity >= stock}>
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            className="primary-btn"
            disabled={!sku || outOfStock || submitting}
            onClick={handleAddToCart}
          >
            {submitting ? "处理中…" : outOfStock ? "缺货无法购买" : "加入购物车"}
          </button>

          {toast && (
            <div className={`toast ${toast.type === "success" ? "success" : "error"}`} role="status">
              {toast.text}
            </div>
          )}

          <p className="hint">调试：在 URL 加 <code>?apiError=1</code> 可模拟商品接口错误（需刷新）。</p>
        </div>

        <div className="card description" style={{ marginTop: "1rem" }}>
          <h3 style={{ marginTop: 0 }}>商品描述</h3>
          <div dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
        </div>
      </div>
    </div>
  );
}

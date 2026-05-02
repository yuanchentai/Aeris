/** 极简分析埋点（可替换为 Segment / GA4 等） */
export function trackAddToCart(payload: {
  productId: string;
  skuId: string;
  quantity: number;
  priceCents: number;
}): void {
  const event = {
    name: "add_to_cart",
    ts: Date.now(),
    ...payload,
  };
  if (import.meta.env.DEV) {
    console.info("[analytics]", event);
  }
  window.dispatchEvent(new CustomEvent("analytics:add_to_cart", { detail: event }));
}

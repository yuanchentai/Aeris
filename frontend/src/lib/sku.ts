import type { ProductDetail, Sku } from "../types";

export function findSku(product: ProductDetail, colorId: string, sizeId: string): Sku | undefined {
  return product.skus.find((s) => s.colorId === colorId && s.sizeId === sizeId);
}

export function formatPrice(cents: number, currency: string): string {
  const value = cents / 100;
  try {
    return new Intl.NumberFormat("zh-CN", { style: "currency", currency }).format(value);
  } catch {
    return `${currency} ${value.toFixed(2)}`;
  }
}

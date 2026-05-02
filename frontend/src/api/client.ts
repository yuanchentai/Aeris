import type { AddToCartPayload, AddToCartResponse, ProductDetail } from "../types";

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

function shouldSimulateProductError(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("apiError") === "1";
}

/** 模拟：商品详情 API */
export async function fetchProductDetail(productId: string): Promise<ProductDetail> {
  await delay(450);
  if (shouldSimulateProductError()) {
    throw new Error("模拟网络或服务器错误，请去掉 URL 中的 apiError=1 后重试。");
  }
  const res = await fetch(`/mock/product.json`);
  if (!res.ok) throw new Error(`加载失败 (${res.status})`);
  const data = (await res.json()) as ProductDetail;
  if (data.id !== productId) {
    // 演示用 JSON 固定一份数据；真实场景按 productId 路由
    return { ...data, id: productId };
  }
  return data;
}

let mockCartCount = 0;

/** 模拟：加入购物车 API */
export async function postAddToCart(payload: AddToCartPayload): Promise<AddToCartResponse> {
  await delay(320);
  if (payload.quantity < 1) {
    return { ok: false, cartItemCount: mockCartCount, message: "数量无效" };
  }
  mockCartCount += payload.quantity;
  return { ok: true, cartItemCount: mockCartCount };
}

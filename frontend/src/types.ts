export type VariantDimension = "color" | "size";

export interface VariantOption {
  id: string;
  label: string;
  dimension: VariantDimension;
}

export interface Sku {
  id: string;
  colorId: string;
  sizeId: string;
  priceCents: number;
  currency: string;
  stock: number;
  imageUrl: string;
}

export interface ProductDetail {
  id: string;
  name: string;
  descriptionHtml: string;
  colors: VariantOption[];
  sizes: VariantOption[];
  skus: Sku[];
}

export interface AddToCartPayload {
  skuId: string;
  quantity: number;
}

export interface AddToCartResponse {
  ok: boolean;
  cartItemCount: number;
  message?: string;
}

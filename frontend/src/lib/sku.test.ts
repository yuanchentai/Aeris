import { describe, expect, it } from "vitest";
import { findSku, formatPrice } from "./sku";
import type { ProductDetail } from "../types";

const sample: ProductDetail = {
  id: "p1",
  name: "Test",
  descriptionHtml: "",
  colors: [
    { id: "c1", label: "黑", dimension: "color" },
    { id: "c2", label: "白", dimension: "color" },
  ],
  sizes: [
    { id: "s1", label: "M", dimension: "size" },
    { id: "s2", label: "L", dimension: "size" },
  ],
  skus: [
    {
      id: "sku-c1-s1",
      colorId: "c1",
      sizeId: "s1",
      priceCents: 1000,
      currency: "CNY",
      stock: 0,
      imageUrl: "/a.png",
    },
    {
      id: "sku-c1-s2",
      colorId: "c1",
      sizeId: "s2",
      priceCents: 2000,
      currency: "CNY",
      stock: 5,
      imageUrl: "/b.png",
    },
  ],
};

describe("findSku", () => {
  it("returns matching sku", () => {
    expect(findSku(sample, "c1", "s2")?.id).toBe("sku-c1-s2");
  });
  it("returns undefined when no match", () => {
    expect(findSku(sample, "c2", "s1")).toBeUndefined();
  });
});

describe("formatPrice", () => {
  it("formats cents to currency", () => {
    const s = formatPrice(129900, "CNY");
    expect(s).toContain("299");
    expect(s.length).toBeGreaterThan(3);
  });
});

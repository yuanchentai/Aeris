import { memo } from "react";

type Props = {
  alt: string;
  src: string;
};

/** 使用原生 lazy loading 降低首屏外图片成本 */
function ProductImageInner({ alt, src }: Props) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" width={800} height={800} />;
}

export const ProductImage = memo(ProductImageInner);

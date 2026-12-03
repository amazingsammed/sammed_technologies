import type { Metadata } from "next";
import { ProductLanding } from "@/components/product-landing";
import { miniPos } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: miniPos.metaTitle,
  description: miniPos.metaDescription,
  path: miniPos.detailPath,
});

export default function MiniPosPage() {
  return <ProductLanding product={miniPos} />;
}

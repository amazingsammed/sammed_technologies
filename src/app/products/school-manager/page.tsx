import type { Metadata } from "next";
import { ProductLanding } from "@/components/product-landing";
import { schoolManager } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: schoolManager.metaTitle,
  description: schoolManager.metaDescription,
  path: schoolManager.detailPath,
});

export default function SchoolManagerPage() {
  return <ProductLanding product={schoolManager} />;
}

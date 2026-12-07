import type { Metadata } from "next";
import WidgetClient from "@/components/WidgetClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Inchi Tape Embeddable Fit Widget",
  description:
    "Embeddable zero-server clothing size recommendation widget for fashion product pages.",
  path: "/widget",
  noIndex: true,
});

export default function WidgetPage() {
  return <WidgetClient />;
}

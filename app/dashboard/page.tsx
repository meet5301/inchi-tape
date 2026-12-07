import type { Metadata } from "next";
import DashboardClient from "@/components/DashboardClient";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Size Chart Studio — Test Any Garment Spec Chart Live",
  description:
    "Edit custom garment chest, shoulder, and waist measurements (S–XXL) and test shopper body fits live in your browser.",
  path: "/dashboard",
  keywords: [
    "custom clothing size chart builder",
    "garment spec chart tester",
    "apparel grading fit tester",
  ],
});

export default function DashboardPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Custom Size Chart Studio", path: "/dashboard" },
        ])}
      />
      <DashboardClient />
    </>
  );
}

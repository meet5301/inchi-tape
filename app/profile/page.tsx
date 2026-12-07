import type { Metadata } from "next";
import ProfileClient from "@/components/ProfileClient";
import JsonLd from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildHowToSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Measurement Studio — Create Your Universal Clothing Size Profile",
  description:
    "Create your private, browser-only clothing size profile in 60 seconds. Use the Quick Estimator (height, weight & build) or 8-point tape measurements in inches or cm with zero login.",
  path: "/profile",
  keywords: [
    "body measurement calculator",
    "clothing size profile India",
    "height weight to shirt size calculator",
    "how to measure chest waist shoulder for clothes",
    "inches to cm clothing size profile",
  ],
});

export default function ProfilePage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Measurement Studio", path: "/profile" },
          ]),
          buildHowToSchema(),
        ]}
      />
      <ProfileClient />
    </>
  );
}

import type { Metadata } from "next";
import Legal from "@/components/Legal";

export const metadata: Metadata = {
  title: "Politique de confidentialité – Istanbul Kebab",
  alternates: { canonical: "/politique.html" },
};

export default function Page() {
  return <Legal file="politique.html" />;
}

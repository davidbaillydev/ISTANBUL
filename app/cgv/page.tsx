import type { Metadata } from "next";
import Legal from "@/components/Legal";

export const metadata: Metadata = {
  title: "Conditions générales – Istanbul Kebab",
  alternates: { canonical: "/cgv.html" },
};

export default function Page() {
  return <Legal file="cgv.html" />;
}

import type { Metadata } from "next";
import Finale from "@/components/Finale";
import Header from "@/components/Header";
import Menu from "@/components/Menu";
import SmoothScroll from "@/components/SmoothScroll";
import Wheel from "@/components/Wheel";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main>
        <Wheel />
        <Menu />
      </main>
      <Finale />
    </>
  );
}

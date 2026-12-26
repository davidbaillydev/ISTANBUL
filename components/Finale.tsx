import { site } from "@/lib/site";
import FooterLine from "./FooterLine";

export default function Finale() {
  return (
    <footer id="infos" className="px-5 pt-20 text-center">
      <h2 className="font-display text-7xl uppercase leading-none md:text-9xl">
        Une petite <span className="text-ember">faim&nbsp;?</span>
      </h2>
      <a href={site.order} className="cta mt-10 text-lg">
        Commander en ligne
      </a>
      <FooterLine />
    </footer>
  );
}

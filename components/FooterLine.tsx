import { site } from "@/lib/site";

export default function FooterLine() {
  return (
    <div className="mt-24 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-white/10 pb-24 pt-7 text-sm text-white/65">
      <a href={site.maps} target="_blank" rel="noopener noreferrer" className="hover:text-white">
        {site.address}
      </a>
      <a href={site.tel} className="hover:text-white">
        {site.phone}
      </a>
      <span>
        Tous les jours {site.open}h – {site.close}h
      </span>
      <a href="/cgv.html" className="hover:text-white">
        Conditions générales
      </a>
      <a href="/politique.html" className="hover:text-white">
        Politique de confidentialité
      </a>
      <span>Site propulsé par LC Digitale · Visuels d&apos;illustration</span>
    </div>
  );
}

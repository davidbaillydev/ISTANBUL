import { site } from "@/lib/site";

export default function Header({ base = "" }: { base?: string }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-linear-to-b from-ink/90 to-transparent">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5">
        <a href={`${base}#top`} aria-label={site.name}>
          <img src="/img/logo.webp" alt="" className="h-14 w-auto" />
        </a>
        <nav className="flex gap-5 whitespace-nowrap text-sm text-white/70 md:gap-8">
          <a href={`${base}#carte`} className="hover:text-white">
            La carte
          </a>
          <a href={`${base}#infos`} className="hover:text-white">
            Infos
          </a>
        </nav>
        <a
          href={site.order}
          className="rounded-full border border-ember/60 bg-ink/50 px-5 py-2 text-sm font-semibold backdrop-blur-md hover:bg-ember hover:text-ink"
        >
          Commander
        </a>
      </div>
    </header>
  );
}

import { menu, site } from "@/lib/site";

export default function Menu() {
  return (
    <section id="carte" className="mx-auto max-w-5xl px-5 py-28">
      <h2 className="font-display text-6xl uppercase md:text-8xl">Et aussi</h2>
      <ul className="mt-10">
        {menu.map((entry) => (
          <li key={entry.name} className="border-t border-white/10 last:border-b">
            <a href={site.order} className="group flex items-center gap-4 py-6 md:gap-8">
              <img
                src={entry.image}
                alt=""
                loading="lazy"
                className="float-shadow size-24 shrink-0 object-contain transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6 md:size-36"
              />
              <div className="grow">
                <h3 className="font-display text-2xl uppercase group-hover:text-ember md:text-4xl">{entry.name}</h3>
                <p className="mt-1 text-sm text-white/65">{entry.items}</p>
              </div>
              <span aria-hidden className="text-3xl text-ember transition-transform group-hover:translate-x-2">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

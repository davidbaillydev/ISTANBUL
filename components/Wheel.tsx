"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site, slides } from "@/lib/site";

export default function Wheel() {
  const root = useRef<HTMLElement>(null);
  const [status, setStatus] = useState("Ouvert tous les jours · 11h – 23h");

  useEffect(() => {
    const hour = Number(
      new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Europe/Paris" }).format(),
    );
    const open = hour >= site.open && hour < site.close;
    setStatus(open ? `Ouvert maintenant · jusqu'à ${site.close}h` : `Fermé · ouvre à ${site.open}h`);

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference) and (min-height: 560px)", () => {
      const [dishes, words, texts, tints] = [".dish", ".word", ".copy", ".tint"].map((c) =>
        gsap.utils.toArray<HTMLElement>(c),
      );
      gsap.set(dishes, { rotation: (i) => i * 90 });
      gsap.set([words.slice(1), texts.slice(1), tints.slice(1)], { autoAlpha: 0 });

      const timeline = gsap.timeline({
        defaults: { duration: 1, ease: "power2.inOut" },
        scrollTrigger: {
          trigger: ".stage",
          start: "top top",
          end: `+=${(slides.length - 1) * 100}%`,
          pin: true,
          scrub: 0.8,
          snap: { snapTo: "labels", inertia: false, duration: { min: 0.3, max: 0.8 } },
        },
      });

      timeline.addLabel("s0", 0);
      for (let i = 1; i < slides.length; i++) {
        const at = i - 1;
        timeline
          .to(dishes, { rotation: (j) => (j - i) * 90 }, at)
          .to(words[i - 1], { autoAlpha: 0, xPercent: -25, duration: 0.5 }, at)
          .fromTo(words[i], { xPercent: 25 }, { autoAlpha: 1, xPercent: 0, duration: 0.5 }, at + 0.5)
          .to(texts[i - 1], { autoAlpha: 0, y: -30, duration: 0.35 }, at)
          .fromTo(texts[i], { y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35 }, at + 0.65)
          .to(tints[i], { autoAlpha: 1 }, at)
          .addLabel(`s${i}`, i);
      }
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="top" aria-label="Nos spécialités">
      <div className="stage">
        {slides.map((slide, i) => (
          <article key={slide.word} className="slide">
            <div
              className="tint"
              style={{ background: `radial-gradient(circle at 50% 42%, ${slide.tint}, #0a0706 70%)` }}
            />
            <p aria-hidden className="word giant">
              {slide.word}
            </p>
            <div className="dish">
              <div className="plate">
                <div className="glow" />
                <img
                  src={slide.image}
                  alt={slide.alt}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  className="float-shadow relative h-full w-full object-contain"
                />
              </div>
            </div>
            <div className="copy">
              {i === 0 ? (
                <>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-ember sm:tracking-[0.3em]">{status}</p>
                  <h1 className="headline">{slide.title}</h1>
                </>
              ) : (
                <h2 className="headline">{slide.title}</h2>
              )}
              <p className="mx-auto mt-3 max-w-md text-white/65">{slide.text}</p>
              <a href={site.order} className="cta mt-5">
                Commander en ligne
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

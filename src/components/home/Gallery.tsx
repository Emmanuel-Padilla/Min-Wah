import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "../../i18n/I18nContext";
import { photos, photoUrl, photoSrcSet } from "../../data/photos";
import { Reveal } from "../Reveal";
import { Section, SectionHead } from "../Section";

const order = [
  photos.chowMein, photos.mesaPlatillos, photos.sopaCuchara, photos.costillasPalillos, photos.muralMesera,
  photos.polloAgridulcePalillos, photos.rollosWontons, photos.coctelServido, photos.agridulceSalsa, photos.tazaTe,
  photos.fideosMural, photos.gyozaSalsa, photos.bartender, photos.polloNuezSopa, photos.playeraBebidas,
  photos.resBrocoli, photos.lamparaMural, photos.costillasGyozas, photos.sopaCucharaMujer, photos.tazonAcero,
  photos.arrozBrocoliPollo, photos.meseraCharola, photos.sopaDetalle, photos.lamparaCuadro, photos.sopaSilla, photos.koi,
];

const Chevron = ({ dir }: { dir: "l" | "r" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

export function Gallery() {
  const { t, lang } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const es = lang === "es";

  const scrollByPage = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && el.scrollLeft <= 8) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => scrollByPage(1), 4000);
    return () => window.clearInterval(id);
  }, [paused, scrollByPage]);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  const btn =
    "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line-base bg-base-raised/90 text-fg-base shadow-card backdrop-blur transition hover:scale-105 hover:bg-gold hover:text-black focus-visible:outline-2 focus-visible:outline-gold";

  return (
    <Section tone="base">
      <SectionHead eyebrow={t("gallery_eyebrow")} title={t("gallery_title")} description={t("gallery_note")} />
      <Reveal>
        <div
          className="relative"
          role="region"
          aria-roledescription="carousel"
          aria-label={es ? "Galería de fotos" : "Photo gallery"}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          <button type="button" onClick={() => scrollByPage(-1)} aria-label={es ? "Anterior" : "Previous"} className={`${btn} left-2 sm:-left-3`}>
            <Chevron dir="l" />
          </button>
          <button type="button" onClick={() => scrollByPage(1)} aria-label={es ? "Siguiente" : "Next"} className={`${btn} right-2 sm:-right-3`}>
            <Chevron dir="r" />
          </button>

          <div
            ref={trackRef}
            onScroll={onScroll}
            tabIndex={0}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {order.map((img) => {
              const landscape = img.w > img.h;
              return (
                <figure
                  key={img.name}
                  className={`relative h-[min(70vh,520px)] shrink-0 snap-center overflow-hidden rounded-[24px] border border-line-base photo-overlay ${landscape ? "aspect-[3/2]" : "aspect-[2/3]"} max-w-[88vw]`}
                >
                  <img
                    src={photoUrl(img)}
                    srcSet={photoSrcSet(img)}
                    sizes="(max-width: 640px) 80vw, 480px"
                    alt={img.alt}
                    width={img.w}
                    height={img.h}
                    loading="lazy"
                    draggable={false}
                    className="size-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </figure>
              );
            })}
          </div>

          <div className="mx-auto mt-2 h-1 w-40 overflow-hidden rounded-full bg-line-base" aria-hidden="true">
            <div className="h-full w-1/4 rounded-full bg-gold transition-[margin] duration-200" style={{ marginLeft: `${progress * 75}%` }} />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

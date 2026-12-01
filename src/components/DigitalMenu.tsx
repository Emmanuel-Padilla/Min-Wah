import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import type { TranslationKey } from "../i18n/translations";

const pages: { n: number; label: TranslationKey }[] = [
  { n: 1, label: "dm_p1" },
  { n: 2, label: "dm_p2" },
  { n: 3, label: "dm_p3" },
  { n: 4, label: "dm_p4" },
  { n: 5, label: "dm_p5" },
  { n: 6, label: "dm_p6" },
  { n: 7, label: "dm_p7" },
  { n: 8, label: "dm_p8" },
];

const src = (n: number) => `/assets/menu/menu-${n}.webp`;

/** Menú digital: miniaturas + visor a pantalla completa (<dialog>) con navegación. */
export function DigitalMenu() {
  const { t } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  const [idx, setIdx] = useState(0);

  const open = (i: number) => {
    setIdx(i);
    ref.current?.showModal();
  };
  const prev = () => setIdx((i) => (i + pages.length - 1) % pages.length);
  const next = () => setIdx((i) => (i + 1) % pages.length);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (!d.open) return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const btn =
    "flex size-11 items-center justify-center rounded-full bg-black/60 text-2xl font-bold text-white backdrop-blur transition hover:bg-red focus-visible:outline-2 focus-visible:outline-gold";

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {pages.map((p, i) => (
          <li key={p.n}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`${t("dm_open")}: ${t(p.label)}`}
              className="group block w-full overflow-hidden rounded-[20px] border border-line-base bg-base-raised text-left shadow-card transition hover:-translate-y-1 hover:border-gold/60"
            >
              <img
                src={src(p.n)}
                alt={`${t("dm_alt")} — ${t(p.label)}`}
                width={1000}
                height={1280}
                loading="lazy"
                className="aspect-[1000/1280] w-full object-cover"
              />
              <span className="block px-3 py-2 font-display text-sm font-bold">{t(p.label)}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        aria-label={t("dm_title")}
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-black/90 p-0 backdrop:bg-black/80"
      >
        <div className="relative flex h-full items-center justify-center p-4 sm:p-8">
          <img src={src(pages[idx].n)} alt={`${t("dm_alt")} — ${t(pages[idx].label)}`} className="max-h-full max-w-full rounded-lg object-contain" />
          <button type="button" onClick={() => ref.current?.close()} aria-label={t("dm_close")} className={`${btn} absolute top-4 right-4`}>
            ×
          </button>
          <button type="button" onClick={prev} aria-label={t("dm_prev")} className={`${btn} absolute left-3 top-1/2 -translate-y-1/2`}>
            ‹
          </button>
          <button type="button" onClick={next} aria-label={t("dm_next")} className={`${btn} absolute right-3 top-1/2 -translate-y-1/2`}>
            ›
          </button>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-sm font-semibold text-white">
            {idx + 1} / {pages.length}
          </span>
        </div>
      </dialog>
    </>
  );
}

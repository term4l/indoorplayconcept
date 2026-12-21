"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import type { GalleryImage } from "@/data/content/projects/types";
import type { UiStrings } from "@/data/i18n/types";
import { fmt } from "@/lib/fmt";
import styles from "./Project.module.css";

type Props = {
  images: GalleryImage[];
  /** ui.project z języka strony: szablon „Powiększ: {alt}” i przyciski lightboxa. */
  labels: Pick<UiStrings["project"], "zoom" | "gallery">;
};

/**
 * Galeria wizualizacji z lightboxem (zamiennik lightboxa Elementora).
 * Miniatura jest zwykłym linkiem do pełnego pliku – bez JS działa jak w oryginale.
 */
export function ProjectGallery({ images, labels }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const count = images.length;
  const step = useCallback((dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + count) % count)), [count]);

  useEffect(() => {
    if (index === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  function open(e: MouseEvent<HTMLAnchorElement>, i: number) {
    // Ctrl/⌘-klik otwiera plik w nowej karcie jak zwykły link.
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setIndex(i);
  }

  const current = index === null ? null : images[index];

  // Przy pustym alt (oryginały w innych językach) etykieta bez końcowego „: ”.
  const zoomLabel = (alt: string) => (alt ? fmt(labels.zoom, { alt }) : fmt(labels.zoom, { alt: "" }).replace(/[\s:]+$/, ""));

  return (
    <>
      <div className={styles.gallery}>
        {images.map((img, i) => (
          <figure key={img.full} className={styles.galleryItem}>
            <a href={img.full} onClick={(e) => open(e, i)} aria-label={zoomLabel(img.alt)}>
              <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(max-width: 767px) 100vw, 95vw" />
            </a>
          </figure>
        ))}
      </div>

      {current && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={current.alt}>
          <div className={styles.lightboxOverlay} onClick={close} />
          <button type="button" className={styles.lightboxClose} aria-label={labels.gallery.close} onClick={close} autoFocus>
            ×
          </button>
          {count > 1 && (
            <>
              <button type="button" className={styles.lightboxPrev} aria-label={labels.gallery.prev} onClick={() => step(-1)}>
                ‹
              </button>
              <button type="button" className={styles.lightboxNext} aria-label={labels.gallery.next} onClick={() => step(1)}>
                ›
              </button>
            </>
          )}
          <div className={styles.lightboxMedia}>
            <Image src={current.full} alt={current.alt} fill sizes="100vw" />
          </div>
        </div>
      )}
    </>
  );
}

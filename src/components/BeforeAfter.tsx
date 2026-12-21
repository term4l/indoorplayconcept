"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { UiStrings } from "@/data/i18n/types";
import { fmt } from "@/lib/fmt";
import styles from "./BeforeAfter.module.css";

type Picture = { src: string; alt: string };

type Props = {
  /** Obraz „przed” – widoczny po lewej stronie suwaka. */
  before: Picture;
  /** Obraz „po” – widoczny po prawej stronie suwaka. */
  after: Picture;
  /** Atrybut `sizes` dla next/image (obrazy wypełniają kontener). */
  sizes?: string;
  className?: string;
  /** aria-label suwaka i szablon aria-valuetext (ui.beforeAfter z języka strony). */
  labels: UiStrings["beforeAfter"];
};

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/**
 * Porównanie „przed / po” jak w prototypie klienta (CodeSandbox, sekcja Case Studies): dwa obrazy jeden na drugim,
 * obraz „przed” przycięty `clip-path` do pozycji suwaka, pionowa linia (mix-blend-mode: difference) i biały uchwyt.
 * W prototypie suwak reaguje tylko na przeciąganie (nie na najechanie ani klik) – tak samo tutaj; dodatkowo strzałki z klawiatury.
 */
export function BeforeAfter({ before, after, sizes = "100vw", className, labels }: Props) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect?.width) return;
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    update(e.clientX);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (dragging.current) update(e.clientX);
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    dragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const step = e.shiftKey ? 10 : 2;
    const next = { ArrowLeft: pos - step, ArrowRight: pos + step, Home: 0, End: 100 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setPos(clamp(next));
  }

  const value = Math.round(pos);

  return (
    <div
      ref={ref}
      className={[styles.root, className].filter(Boolean).join(" ")}
      role="slider"
      aria-label={labels.label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-valuetext={fmt(labels.valueText, { before: value, after: 100 - value })}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    >
      <Image src={after.src} alt={after.alt} fill sizes={sizes} draggable={false} className={styles.img} />
      <Image
        src={before.src}
        alt={before.alt}
        fill
        sizes={sizes}
        draggable={false}
        className={`${styles.img} ${styles.imgBefore}`}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <div className={styles.line} style={{ left: `calc(${pos}% - 1px)` }} aria-hidden="true" />
      <div className={styles.handle} style={{ left: `${pos}%` }} aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l-6-6 6-6" />
          <path d="M15 6l6 6-6 6" />
        </svg>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { AppLink } from "@/components/AppLink";
import { Form } from "@/components/forms/Form";
import { ConsentCheckbox, TextArea, TextField } from "@/components/forms/Fields";
import type { FormTexts } from "@/components/forms/Form";
import type { FormsViewContent } from "@/data/content/forms-view";
import type { CatalogLabels } from "@/data/content/projekty-3d-view";
import type { Project } from "@/data/content/sale-zabaw-projekty-3d";
import { fmt, fmtNodes } from "@/lib/fmt";
import type { Lang } from "@/lib/locale";
import { Modal } from "./Modal";
import { ProjectCard, projectDims } from "./ProjectCard";
import { RangeField, snapToStep, type Range } from "./RangeField";
import styles from "./Projects.module.css";

const PER_PAGE = 9;
const MAX_COMPARE = 5;
const UNIT = "m";

type Dim = "length" | "width" | "height";
type Ranges = Record<Dim, Range>;
type Sort = "default" | "sizeAsc" | "sizeDesc";
type ScaleKey = "s" | "m" | "xl";

const LIMITS: Record<Dim, Range> = { length: [0, 40], width: [0, 30], height: [0, 10] };

// Skala projektu wynika z przedrostka kodu (życzenie klienta z 24.11.2026): PM = mały → S,
// PS = średni → M, PD = duży → XL. Suwaki po wybraniu skali pokazują przedział wymiarów (min–max)
// wszystkich projektów tej skali. URL może wymusić skalę przez ?ipc_scale=s|m|xl.
const SCALE_PREFIX: Record<ScaleKey, string> = { s: "PM", m: "PS", xl: "PD" };
const SCALE_KEYS = Object.keys(SCALE_PREFIX) as ScaleKey[];
const isScaleKey = (k: string): k is ScaleKey => k in SCALE_PREFIX;
const scaleOf = (p: Project): ScaleKey | null => SCALE_KEYS.find((k) => p.code.toUpperCase().startsWith(SCALE_PREFIX[k])) ?? null;

/** Przedział wymiarów projektów danej skali (w granicach suwaków). */
function scaleRanges(list: Project[], key: ScaleKey): Ranges {
  const items = list.filter((p) => scaleOf(p) === key);
  const span = (dim: Dim): Range => {
    if (!items.length) return LIMITS[dim];
    const vals = items.map((p) => p[dim]);
    const lo = Math.max(LIMITS[dim][0], Math.min(...vals));
    const hi = Math.min(LIMITS[dim][1], Math.max(...vals));
    return [snapToStep(lo, 0.1), snapToStep(hi, 0.1)];
  };
  return { length: span("length"), width: span("width"), height: span("height") };
}

const SORTS: Sort[] = ["default", "sizeAsc", "sizeDesc"];

const fullRanges = (): Ranges => ({ length: LIMITS.length, width: LIMITS.width, height: LIMITS.height });

const area = (p: Project) => p.length * p.width;

function filterProjects(list: Project[], q: string, ranges: Ranges, sort: Sort, scale: ScaleKey | null): Project[] {
  const needle = q.trim().toLowerCase();
  const inRange = (v: number, [a, b]: Range) => v >= a && v <= b;
  const out = list.filter(
    (p) =>
      (!scale || scaleOf(p) === scale) &&
      inRange(p.length, ranges.length) &&
      inRange(p.width, ranges.width) &&
      inRange(p.height, ranges.height) &&
      (!needle || [p.title, p.description, p.code, p.category, ...p.badges].join(" ").toLowerCase().includes(needle)),
  );
  if (sort === "sizeAsc") out.sort((x, y) => area(x) - area(y));
  if (sort === "sizeDesc") out.sort((x, y) => area(y) - area(x));
  return out;
}

type Inquiry = { heading: string; product: string; dims: string; titles: string };

/** Dane formularza zapytania w języku strony: język, teksty wspólne (formsView), zgoda RODO i adres polityki prywatności. */
export type CatalogFormProps = { lang: Lang; texts: FormTexts; consent: FormsViewContent["consent"]; privacyHref?: string };

type Props = {
  projects: Project[];
  /** Teksty katalogu (getSite(lang).projekty3dView.catalog). */
  labels: CatalogLabels;
  form: CatalogFormProps;
  /**
   * "grid" – pełny katalog z filtrem i porównaniem (strona Projekty 3D).
   * "slider" – poziomy pasek kart ze strzałkami, bez filtra (tryb .ipc-wrap--slider ze strony głównej).
   */
  variant?: "grid" | "slider";
  /** Tylko w trybie slider: łagodne automatyczne przewijanie o jedną kartę (strona główna). */
  autoplay?: boolean;
};

/** Odstęp automatycznego przewijania slidera (ms). */
const AUTOPLAY_MS = 5000;

/*
 * Powrót z pełnego opisu (uwaga klienta #16). WordPress z bfcache wracał „wstecz” do strony z otwartym podglądem
 * projektu i paskiem przewiniętym do jego karty. Tu zapamiętujemy projekt przy kliknięciu „Zobacz pełny opis”
 * i odtwarzamy go tylko wtedy, gdy strona wraca przyciskiem „wstecz” (popstate albo pełne wczytanie typu
 * back_forward), a nie przy zwykłym wejściu z menu.
 */
const RETURN_KEY = "ipc:return-project";
let lastPopstateAt = 0;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    lastPopstateAt = Date.now();
  });
}

function rememberReturn(id: string) {
  try {
    window.sessionStorage.setItem(RETURN_KEY, JSON.stringify({ id, path: window.location.pathname }));
  } catch {
    /* prywatny tryb bez storage – bez powrotu */
  }
}

function takeReturn(): string | null {
  try {
    const raw = window.sessionStorage.getItem(RETURN_KEY);
    if (!raw) return null;
    const { id, path } = JSON.parse(raw) as { id?: string; path?: string };
    // Katalog na innej stronie (np. „podobne projekty” na stronie pełnego opisu) nie zużywa wpisu.
    if (!id || path !== window.location.pathname) return null;
    window.sessionStorage.removeItem(RETURN_KEY);
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const cameBack = Date.now() - lastPopstateAt < 3000 || nav?.type === "back_forward";
    return cameBack ? id : null;
  } catch {
    return null;
  }
}

export function ProjectsCatalog({ projects, labels, form, variant = "grid", autoplay = false }: Props) {
  const isSlider = variant === "slider";
  const [q, setQ] = useState("");
  const [ranges, setRanges] = useState<Ranges>(fullRanges);
  const [sort, setSort] = useState<Sort>("default");
  const [scale, setScale] = useState<ScaleKey | null>(null);
  const [shown, setShown] = useState(PER_PAGE);
  const [compare, setCompare] = useState<string[]>([]);
  const [product, setProduct] = useState<Project | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const [inquiry, setInquiry] = useState<Inquiry | null>(null);
  const [filtersCollapsed, setFiltersCollapsed] = useState(false);

  const gridRef = useRef<HTMLDivElement>(null);
  const results = useMemo(() => filterProjects(projects, q, ranges, sort, scale), [projects, q, ranges, sort, scale]);
  const visible = isSlider ? results : results.slice(0, shown);
  const remaining = results.length - visible.length;
  const byId = useMemo(() => new Map(projects.map((p) => [p.id, p])), [projects]);
  const compared = compare.map((id) => byId.get(id)).filter((p): p is Project => Boolean(p));

  // Każda zmiana filtrów zaczyna listę od pierwszej strony.
  const resetPaging = () => setShown(PER_PAGE);

  // Preset z adresu (?ipc_scale=…) i deep link do projektu (#ipc-project-ID).
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const key = (sp.get("ipc_scale") || sp.get("scale") || "").toLowerCase();
    if (isScaleKey(key)) {
      setScale(key);
      setRanges(scaleRanges(projects, key));
    }
    const openFromHash = () => {
      const m = window.location.hash.match(/^#ipc-project-(\d+)$/);
      const p = m ? byId.get(m[1]) : undefined;
      if (p) setProduct(p);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);

    // Powrót „wstecz” z pełnego opisu: ten sam podgląd co przed wyjściem, pasek przewinięty do jego karty.
    const returnId = window.location.hash ? null : takeReturn();
    const returned = returnId ? byId.get(returnId) : undefined;
    if (returned) {
      setProduct(returned);
      const grid = gridRef.current;
      const card = grid?.querySelector<HTMLElement>(`[data-project-id="${CSS.escape(returned.id)}"]`);
      if (grid && card) grid.scrollLeft += card.getBoundingClientRect().left - grid.getBoundingClientRect().left;
    }
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [byId, projects]);

  function setDim(dim: Dim, v: Range) {
    setRanges((r) => ({ ...r, [dim]: v }));
    resetPaging();
  }

  function applyScale(key: ScaleKey) {
    setScale(key);
    setRanges(scaleRanges(projects, key));
    resetPaging();
  }

  function reset() {
    setRanges(fullRanges());
    setQ("");
    setSort("default");
    setScale(null);
    resetPaging();
  }

  function toggleCompare(id: string) {
    if (compare.includes(id)) {
      setCompare((c) => c.filter((x) => x !== id));
    } else if (compare.length >= MAX_COMPARE) {
      window.alert(labels.maxCompare);
    } else {
      setCompare((c) => [...c, id]);
    }
  }

  const closeProduct = useCallback(() => setProduct(null), []);
  const closeCompare = useCallback(() => setCompareOpen(false), []);
  const closeInquiry = useCallback(() => setInquiry(null), []);

  function askAboutProduct(p: Project) {
    setProduct(null);
    setInquiry({ heading: labels.inquiry.single, product: p.title, dims: projectDims(p, UNIT), titles: "" });
  }

  function askAboutSelected() {
    if (!compared.length) return;
    const titles = compared.map((p) => p.title);
    setCompareOpen(false);
    setInquiry({ heading: labels.inquiry.selected, product: titles.join(", "), dims: "", titles: titles.join("\n") });
  }

  return (
    <div className={styles.wrap} data-variant={variant}>
      {!isSlider && (
        <aside className={styles.sidebar} data-collapsed={filtersCollapsed || undefined}>
          <div className={styles.head}>
            <button
              type="button"
              className={styles.headToggle}
              aria-expanded={!filtersCollapsed}
              onClick={() => setFiltersCollapsed((c) => !c)}
            >
              <span className={styles.filterIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
                  <path d="M3 4h18l-7 8v6l-4 2v-8L3 4z" />
                </svg>
              </span>
              <span className={styles.filterText}>{labels.quickFilter}</span>
            </button>
            <button type="button" className={styles.reset} onClick={reset}>
              {labels.reset}
            </button>
          </div>
  
          <div className={styles.sidebarBody}>
            <div className={styles.search}>
              <input
                type="text"
                aria-label={labels.searchAria}
                placeholder={labels.searchPlaceholder}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  resetPaging();
                }}
              />
            </div>
  
            <div className={styles.scale}>
              {(["s", "m", "xl"] as const).map((k) => (
                <button key={k} type="button" data-active={scale === k || undefined} onClick={() => applyScale(k)}>
                  {fmtNodes(labels.scale, { k: k.toUpperCase() })}
                </button>
              ))}
            </div>
  
            {(Object.keys(LIMITS) as Dim[]).map((dim) => (
              <RangeField
                key={dim}
                label={labels.dims[dim]}
                min={LIMITS[dim][0]}
                max={LIMITS[dim][1]}
                unit={UNIT}
                value={ranges[dim]}
                onChange={(v) => setDim(dim, v)}
                labels={labels.range}
              />
            ))}
  
            <div className={styles.sort}>
              {SORTS.map((s) => (
                <button key={s} type="button" data-active={sort === s || undefined} onClick={() => setSort(s)}>
                  {labels.sorts[s]}
                </button>
              ))}
            </div>
  
            <div className={styles.counter} aria-live="polite">
              {fmtNodes(labels.results, { shown: visible.length, total: results.length })}
            </div>
  
            <div className={styles.tray}>
              <div className={styles.trayHdr}>
                <span>{labels.compare}</span>
                <span className={styles.trayCount}>{compare.length}</span>
              </div>
              <div>
                {compared.map((p) => (
                  <div key={p.id} className={styles.trayRow}>
                    <span className={styles.trayTitle}>{p.title}</span>
                    <span className={styles.trayPrice}>{p.price}</span>
                    <button type="button" className={styles.trayX} aria-label={labels.remove} onClick={() => toggleCompare(p.id)}>
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <div className={styles.trayActions}>
                <button type="button" onClick={() => setCompare([])}>
                  {labels.clear}
                </button>
                <button type="button" onClick={() => setCompareOpen(true)}>
                  {labels.compare}
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      <div className={styles.results}>
        {isSlider && (
          <SliderArrows
            gridRef={gridRef}
            autoplay={autoplay ? AUTOPLAY_MS : 0}
            paused={Boolean(product) || compareOpen || Boolean(inquiry)}
            labels={{ prev: labels.prevProjects, next: labels.nextProjects }}
          />
        )}
        <div className={styles.grid} ref={gridRef}>
          {visible.map((p) =>
            isSlider ? (
              <ProjectCard key={p.id} project={p} variant="slider" onOpen={() => setProduct(p)} labels={labels.card} />
            ) : (
              <ProjectCard
                key={p.id}
                project={p}
                compared={compare.includes(p.id)}
                onOpen={() => setProduct(p)}
                onToggleCompare={() => toggleCompare(p.id)}
                labels={labels.card}
              />
            ),
          )}
          {results.length === 0 && <div className={styles.empty}>{labels.empty}</div>}
        </div>
        {!isSlider && remaining > 0 && (
          <div className={styles.loadMore}>
            <button type="button" onClick={() => setShown((n) => n + PER_PAGE)}>
              {fmtNodes(labels.showMore, { n: remaining })}
            </button>
          </div>
        )}
      </div>

      {/* Pływający przycisk porównania (widoczny, gdy są pozycje) */}
      {!isSlider && compare.length > 0 && (
        <button type="button" className={styles.floatCompare} aria-label={labels.openCompare} onClick={() => setCompareOpen(true)}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span className={styles.floatCount}>{compare.length}</span>
        </button>
      )}

      {/* Modal produktu */}
      <Modal open={Boolean(product)} onClose={closeProduct} label={product?.title ?? labels.product.label} closeLabel={labels.modalClose} variant="product">
        {product && (
          <div className={styles.productDialog}>
            <div className={styles.productMain}>
              <div className={styles.productMedia}>
                <Image src={product.image} alt={product.title} width={1024} height={576} sizes="(max-width: 900px) 98vw, 1000px" />
              </div>
              <div className={styles.productInfo}>
                <h3 className={styles.productTitle}>{product.title}</h3>
                <p className={styles.productDesc}>{product.description}</p>
                <div className={styles.productMeta}>
                  <span>{fmtNodes(labels.product.category, { category: product.category })}</span>
                  <span className={styles.sep}>•</span>
                  <span>{fmtNodes(labels.product.dims, { dims: projectDims(product, UNIT) })}</span>
                </div>
              </div>
            </div>
            <div className={styles.productSide}>
              <div>
                <div className={styles.priceLabel}>{labels.product.priceLabel}</div>
                <div className={styles.priceMain}>
                  <span className={styles.priceFrom}>{labels.product.from}</span>
                  <span className={styles.priceValue}>{product.price}</span>
                </div>
                <p className={styles.priceNote}>{labels.product.priceNote}</p>
              </div>
              <div className={styles.productActions}>
                {product.fullDescUrl && (
                  <AppLink href={product.fullDescUrl} className={styles.btnDark} onClick={() => rememberReturn(product.id)}>
                    {labels.product.fullDescription}
                  </AppLink>
                )}
                <button type="button" className={styles.btnLight} onClick={() => askAboutProduct(product)}>
                  {labels.product.ask}
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal porównania */}
      <Modal open={compareOpen} onClose={closeCompare} label={labels.comparison.label} closeLabel={labels.modalClose} variant="compare">
        <h3 className={styles.compareTitle}>{labels.comparison.title}</h3>
        <div className={styles.cmpGrid}>
          {compared.length === 0 && <div className={styles.cmpEmpty}>{labels.comparison.empty}</div>}
          {compared.map((p) => (
            <div key={p.id} className={styles.cmpCard}>
              <div className={styles.cmpMedia}>
                <Image src={p.image} alt="" width={1024} height={576} sizes="320px" />
              </div>
              <div className={styles.cmpTitle}>{p.title}</div>
              <div className={styles.cmpPrice}>{p.price}</div>
              <div className={styles.cmpMeta}>
                <div>
                  <span className={styles.k}>{labels.comparison.category}</span> <span>{p.category}</span>
                </div>
                <div>
                  <span className={styles.k}>{labels.comparison.dims}</span> <span>{projectDims(p, UNIT)}</span>
                </div>
              </div>
              <div className={styles.cmpDesc}>{p.description}</div>
              {p.badges.length > 0 && (
                <div className={styles.cmpTags}>
                  <div className={styles.k}>{labels.comparison.tags}</div>
                  <div className={styles.badges}>
                    {p.badges.map((b) => (
                      <span key={b} className={styles.badge}>
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className={styles.cmpActions}>
                <button
                  type="button"
                  onClick={() => {
                    setCompareOpen(false);
                    setProduct(p);
                  }}
                >
                  {labels.comparison.preview}
                </button>
                <button type="button" data-remove onClick={() => toggleCompare(p.id)}>
                  {labels.comparison.remove}
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.cmpFoot}>
          <button type="button" className={styles.btnLight} disabled={compared.length === 0} onClick={askAboutSelected}>
            {labels.comparison.askSelected}
          </button>
          <button type="button" className={styles.btnOutline} onClick={closeCompare}>
            {labels.comparison.close}
          </button>
        </div>
      </Modal>

      {/* Modal kontaktowy */}
      <Modal open={Boolean(inquiry)} onClose={closeInquiry} label={inquiry?.heading ?? labels.inquiry.single} closeLabel={labels.modalClose} variant="contact">
        {inquiry && (
          <div className={styles.contactBody}>
            <h3 className={styles.contactTitle}>{inquiry.heading}</h3>
            <div className={styles.contactSub}>
              <span>{inquiry.product}</span>
              {inquiry.dims && (
                <>
                  <span className={styles.sep}> • </span>
                  <span>{fmtNodes(labels.inquiry.dims, { dims: inquiry.dims })}</span>
                </>
              )}
            </div>
            <Form
              formId="projekty-3d"
              lang={form.lang}
              texts={form.texts}
              submitLabel={labels.inquiry.submit}
              successMessage={labels.inquiry.success}
              className={styles.contactForm}
            >
              <input type="hidden" name="project_title" value={inquiry.product} readOnly />
              <input type="hidden" name="project_dims" value={inquiry.dims} readOnly />
              <input type="hidden" name="project_titles" value={inquiry.titles} readOnly />
              <TextArea name="message" label={labels.inquiry.message.label} required placeholder={labels.inquiry.message.placeholder} />
              <TextField name="name" label={labels.inquiry.name.label} required placeholder={labels.inquiry.name.placeholder} autoComplete="name" />
              <TextField name="email" type="email" label={labels.inquiry.email.label} required placeholder={labels.inquiry.email.placeholder} autoComplete="email" />
              <TextField name="phone" type="tel" label={labels.inquiry.phone.label} placeholder={labels.inquiry.phone.placeholder} autoComplete="tel" />
              <TextField name="location" label={labels.inquiry.location.label} placeholder={labels.inquiry.location.placeholder} />
              <ConsentCheckbox texts={form.consent} privacyHref={form.privacyHref} />
            </Form>
            <div className={styles.contactCancel}>
              <button type="button" className={styles.btnOutline} onClick={closeInquiry}>
                {labels.inquiry.cancel}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

/**
 * Strzałki trybu slider: przewijają pasek o jedną kartę (+ odstęp), blokują się na końcach (jak w ipc.js).
 * Z `autoplay` (ms) pasek sam przesuwa się o kartę, a z końca wraca na początek. Pauza, gdy kursor albo fokus jest
 * na sliderze, po interakcji użytkownika, przy otwartym modalu (`paused`), w ukrytej karcie i przy prefers-reduced-motion.
 */
function SliderArrows({
  gridRef,
  autoplay = 0,
  paused = false,
  labels,
}: {
  gridRef: RefObject<HTMLDivElement | null>;
  autoplay?: number;
  paused?: boolean;
  labels: { prev: string; next: string };
}) {
  const [state, setState] = useState({ scrollable: false, atStart: true, atEnd: false });
  const lastUserActionRef = useRef(0);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const update = () => {
      const max = Math.max(0, grid.scrollWidth - grid.clientWidth);
      const x = grid.scrollLeft;
      setState({ scrollable: max > 2, atStart: x <= 2, atEnd: x >= max - 2 });
    };
    update();
    grid.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      grid.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [gridRef]);

  const step = useCallback(
    (dir: 1 | -1) => {
      const grid = gridRef.current;
      if (!grid) return;
      const card = grid.firstElementChild;
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      const amount = card ? card.getBoundingClientRect().width + gap : Math.max(220, grid.clientWidth * 0.9);
      grid.scrollBy({ left: dir * amount, behavior: "smooth" });
    },
    [gridRef],
  );

  useEffect(() => {
    const grid = gridRef.current;
    if (!autoplay || !grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = grid.parentElement ?? grid;
    const flags = { hover: false, focus: false };
    const onEnter = () => (flags.hover = true);
    const onLeave = () => (flags.hover = false);
    const onFocusIn = () => (flags.focus = true);
    const onFocusOut = (e: FocusEvent) => {
      if (!host.contains(e.relatedTarget as Node | null)) flags.focus = false;
    };
    const onUser = () => (lastUserActionRef.current = Date.now());
    host.addEventListener("mouseenter", onEnter);
    host.addEventListener("mouseleave", onLeave);
    host.addEventListener("focusin", onFocusIn);
    host.addEventListener("focusout", onFocusOut);
    host.addEventListener("click", onUser);
    grid.addEventListener("pointerdown", onUser, { passive: true });
    grid.addEventListener("wheel", onUser, { passive: true });
    const id = window.setInterval(() => {
      if (paused || document.hidden || flags.hover || flags.focus) return;
      if (Date.now() - lastUserActionRef.current < autoplay) return;
      const max = grid.scrollWidth - grid.clientWidth;
      if (max <= 2) return;
      if (grid.scrollLeft >= max - 2) grid.scrollTo({ left: 0, behavior: "smooth" });
      else step(1);
    }, autoplay);
    return () => {
      window.clearInterval(id);
      host.removeEventListener("mouseenter", onEnter);
      host.removeEventListener("mouseleave", onLeave);
      host.removeEventListener("focusin", onFocusIn);
      host.removeEventListener("focusout", onFocusOut);
      host.removeEventListener("click", onUser);
      grid.removeEventListener("pointerdown", onUser);
      grid.removeEventListener("wheel", onUser);
    };
  }, [autoplay, paused, gridRef, step]);

  return (
    <div className={styles.sliderTop}>
      <div className={styles.sliderArrows} hidden={!state.scrollable}>
        <button type="button" className={styles.sliderArrow} aria-label={labels.prev} disabled={state.atStart} onClick={() => step(-1)}>
          ‹
        </button>
        <button type="button" className={styles.sliderArrow} aria-label={labels.next} disabled={state.atEnd} onClick={() => step(1)}>
          ›
        </button>
      </div>
    </div>
  );
}

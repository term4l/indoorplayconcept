"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { Form, type FormTexts } from "@/components/forms/Form";
import type { ServiceFormLabels } from "@/data/content/zgloszenie-serwisowe-view";
import { fmt, fmtNodes } from "@/lib/fmt";
import type { Lang } from "@/lib/locale";
import { AccessMap, type AccessPoints, type AccessType, type LatLng, type MapView } from "./AccessMap";
import { LucideIcon, type LucideName } from "./LucideIcon";
import styles from "./ServiceForm.module.css";

// Limity z konfiguracji wtyczki (IPC_SF): 12 plików, maks. 10 MB każdy.
const MAX_FILES = 12;
/** Vercel przyjmuje ciało żądania do ok. 4,5 MB – stąd łączny limit załączników 4 MB (tak samo sprawdza serwer). */
const MAX_FILE_SIZE = 4 * 1024 * 1024;
const MAX_TOTAL_FILES_SIZE = 4 * 1024 * 1024;
const DEFAULT_VIEW: MapView = { center: { lat: 52.1, lng: 19.4 }, zoom: 6 };
const EMPTY_POINTS: AccessPoints = { parking: null, wejscie: null };

const formatCoord = (p: LatLng | null) => (p ? `${p.lat.toFixed(5)}, ${p.lng.toFixed(5)}` : "—");
const humanMB = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

function Card({ icon, title, children, className }: { icon?: LucideName; title?: string; children: ReactNode; className?: string }) {
  return (
    <div className={[styles.card, className].filter(Boolean).join(" ")}>
      {title && (
        <h3 className={styles.cardTitle}>
          {icon && <LucideIcon name={icon} />} {title}
        </h3>
      )}
      {children}
    </div>
  );
}

function Field({ label, icon, wide, children }: { label: string; icon?: LucideName; wide?: boolean; children: ReactNode }) {
  return (
    <label className={styles.field} data-wide={wide || undefined}>
      <span className={styles.label}>
        {icon && <LucideIcon name={icon} />}
        {label}
      </span>
      {children}
    </label>
  );
}

type Props = {
  lang: Lang;
  /** Etykiety formularza (zgloszenieSerwisoweView.form z języka strony). */
  labels: ServiceFormLabels;
  /** Teksty wspólne formularzy (formsView). */
  formTexts: FormTexts;
  /** Linki WhatsApp / mail / telefon (zgloszenieSerwisoweView.links). */
  links: { whatsapp: string; mail: string; phone: string };
};

export function ServiceForm({ lang, labels, formTexts, links }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const addressRefs = useRef<Record<"address" | "postalCode" | "city" | "country", HTMLInputElement | null>>({
    address: null,
    postalCode: null,
    city: null,
    country: null,
  });
  const geocodeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [mode, setMode] = useState<AccessType>("parking");
  const [points, setPoints] = useState<AccessPoints>(EMPTY_POINTS);
  const [view, setView] = useState<MapView>(DEFAULT_VIEW);
  const [files, setFiles] = useState<File[]>([]);
  const [filesNote, setFilesNote] = useState("");

  // Formularz po udanej wysyłce robi form.reset() – czyścimy wtedy też pinezki i listę plików.
  useEffect(() => {
    const form = rootRef.current?.closest("form");
    if (!form) return;
    const onReset = () => {
      setFiles([]);
      setPoints(EMPTY_POINTS);
      setMode("parking");
    };
    form.addEventListener("reset", onReset);
    return () => form.removeEventListener("reset", onReset);
  }, []);

  useEffect(() => () => {
    if (geocodeTimer.current) clearTimeout(geocodeTimer.current);
  }, []);

  /** Po wpisaniu adresu centrujemy mapę na obiekcie (Nominatim, jak w oryginale; debounce 600 ms). */
  const geocode = useCallback(() => {
    if (geocodeTimer.current) clearTimeout(geocodeTimer.current);
    geocodeTimer.current = setTimeout(async () => {
      const { address, postalCode, city, country } = addressRefs.current;
      const query = [address, postalCode, city, country]
        .map((el) => el?.value.trim() ?? "")
        .filter(Boolean)
        .join(" ");
      if (!query) return;
      try {
        const url = new URL("https://nominatim.openstreetmap.org/search");
        url.searchParams.set("format", "jsonv2");
        url.searchParams.set("limit", "1");
        url.searchParams.set("q", query);
        const res = await fetch(url, { headers: { "Accept-Language": "en" } });
        if (!res.ok) return;
        const data = (await res.json()) as { lat?: string; lon?: string }[];
        const lat = parseFloat(data[0]?.lat ?? "");
        const lng = parseFloat(data[0]?.lon ?? "");
        if (Number.isFinite(lat) && Number.isFinite(lng)) setView({ center: { lat, lng }, zoom: 17 });
      } catch {
        // brak geokodowania nie blokuje formularza
      }
    }, 600);
  }, []);

  function syncFileInput(list: File[]) {
    const input = fileInput.current;
    if (!input) return;
    const dt = new DataTransfer();
    list.forEach((f) => dt.items.add(f));
    input.files = dt.files;
  }

  function onFilesChange(e: ChangeEvent<HTMLInputElement>) {
    const picked: File[] = [];
    let total = 0;
    let skipped = 0;
    for (const f of Array.from(e.target.files ?? [])) {
      if (picked.length >= MAX_FILES || f.size > MAX_FILE_SIZE || total + f.size > MAX_TOTAL_FILES_SIZE) {
        skipped++;
        continue;
      }
      picked.push(f);
      total += f.size;
    }
    setFilesNote(skipped ? fmt(labels.files.skipped, { skipped, max: MAX_FILES }) : "");
    setFiles(picked);
    syncFileInput(picked);
  }

  function removeFile(index: number) {
    const next = files.filter((_, i) => i !== index);
    setFiles(next);
    syncFileInput(next);
  }

  const placePoint = useCallback((type: AccessType, latLng: LatLng) => setPoints((p) => ({ ...p, [type]: latLng })), []);
  const clearPoint = (type: AccessType) => setPoints((p) => ({ ...p, [type]: null }));

  const addressInput = (name: keyof typeof addressRefs.current) => ({
    name,
    ref: (el: HTMLInputElement | null) => {
      addressRefs.current[name] = el;
    },
    onInput: geocode,
  });

  return (
    <Form formId="zgloszenie-serwisowe" lang={lang} texts={formTexts} submitLabel={labels.submit} successMessage={labels.success} className={styles.form}>
      <div className={styles.main} ref={rootRef}>
        <Card icon="user" title={labels.contact.heading}>
          <div className={styles.grid}>
            <Field label={labels.contact.name.label}>
              <input required type="text" name="name" className={styles.control} placeholder={labels.contact.name.placeholder} autoComplete="name" />
            </Field>
            <Field label={labels.contact.phone.label}>
              <input required type="tel" name="phone" className={styles.control} placeholder={labels.contact.phone.placeholder} autoComplete="tel" />
            </Field>
            <Field label={labels.contact.email.label} wide>
              <input required type="email" name="email" className={styles.control} placeholder={labels.contact.email.placeholder} autoComplete="email" />
            </Field>
          </div>
        </Card>

        <Card icon="building" title={labels.venue.heading}>
          <div className={styles.grid}>
            <Field label={labels.venue.venue.label}>
              <input required type="text" name="venue" className={styles.control} placeholder={labels.venue.venue.placeholder} />
            </Field>
            <Field label={labels.venue.city.label}>
              <input required type="text" {...addressInput("city")} className={styles.control} placeholder={labels.venue.city.placeholder} autoComplete="address-level2" />
            </Field>
            <Field label={labels.venue.postalCode.label}>
              <input type="text" {...addressInput("postalCode")} className={styles.control} placeholder={labels.venue.postalCode.placeholder} autoComplete="postal-code" />
            </Field>
            <Field label={labels.venue.country.label}>
              <input type="text" {...addressInput("country")} className={styles.control} placeholder={labels.venue.country.placeholder} autoComplete="country-name" />
            </Field>
            <Field label={labels.venue.address.label} wide>
              <span className={styles.withIcon}>
                <LucideIcon name="mapPin" />
                <input type="text" {...addressInput("address")} className={styles.control} placeholder={labels.venue.address.placeholder} autoComplete="street-address" />
              </span>
            </Field>
          </div>
        </Card>

        <Card>
          <Card icon="mapPin" title={labels.map.heading}>
            <div className={styles.mapGrid}>
              <div className={styles.mapSide}>
                <div className={styles.mapHelp}>{labels.map.help}</div>
                <div className={styles.mapHint}>{labels.map.hint}</div>
                <div className={styles.buttons}>
                  <button type="button" className={styles.mode} data-active={mode === "parking"} aria-pressed={mode === "parking"} onClick={() => setMode("parking")}>
                    <LucideIcon name="parking" />{` ${labels.map.parking}`}
                  </button>
                  <button type="button" className={styles.mode} data-active={mode === "wejscie"} aria-pressed={mode === "wejscie"} onClick={() => setMode("wejscie")}>
                    <LucideIcon name="door" />{` ${labels.map.entrance}`}
                  </button>
                </div>
                <div className={styles.buttons}>
                  <button type="button" className={styles.clear} onClick={() => clearPoint("parking")}>
                    {labels.map.clearParking}
                  </button>
                  <button type="button" className={styles.clear} onClick={() => clearPoint("wejscie")}>
                    {labels.map.clearEntrance}
                  </button>
                </div>
                <div className={styles.status}>
                  <div>{fmtNodes(labels.map.current, { mode: <strong>{mode}</strong> })}</div>
                  <div>{fmtNodes(labels.map.parkingStatus, { value: formatCoord(points.parking) })}</div>
                  <div>{fmtNodes(labels.map.entranceStatus, { value: formatCoord(points.wejscie) })}</div>
                </div>
                <input type="hidden" name="access_points_json" value={JSON.stringify(points)} readOnly />
              </div>
              <div className={styles.mapBox}>
                <AccessMap
                  view={view}
                  onViewChange={setView}
                  points={points}
                  onPlace={(latLng) => placePoint(mode, latLng)}
                  onPinMove={placePoint}
                  labels={labels.map}
                />
              </div>
            </div>
          </Card>
        </Card>

        <Card icon="alert" title={labels.issue.heading}>
          <div className={styles.grid}>
            <Field label={labels.issue.issue.label} wide>
              <textarea required name="issue" rows={5} className={styles.control} placeholder={labels.issue.issue.placeholder} />
            </Field>
            <Field label={labels.issue.priority.label}>
              <select required name="priority" className={styles.control} defaultValue="standard">
                {labels.issue.priority.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
            <div className={styles.dateTime}>
              <Field label={labels.issue.date} icon="calendar">
                <input type="date" name="date" className={styles.control} />
              </Field>
              <Field label={labels.issue.time} icon="clock">
                <input type="time" name="time" className={styles.control} />
              </Field>
            </div>
          </div>
        </Card>

        <Card icon="camera" title={labels.files.heading}>
          <div className={styles.files}>
            <div className={styles.buttons}>
              <label className={styles.outline}>
                <LucideIcon name="upload" />
                <span>{labels.files.add}</span>
                <input ref={fileInput} type="file" name="media" multiple accept="image/*,video/*" className="sr-only" onChange={onFilesChange} />
              </label>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.outline}>
                <LucideIcon name="message" />{` ${labels.files.whatsapp}`}
              </a>
              <a href={links.mail} className={styles.outline}>
                <LucideIcon name="mail" />{` ${labels.files.mail}`}
              </a>
            </div>
            {files.length > 0 && (
              <div className={styles.fileList}>
                {files.map((f, i) => (
                  <div key={`${f.name}-${f.size}-${i}`} className={styles.fileCard}>
                    <LucideIcon name="paperclip" className={styles.fileIcon} />
                    <div className={styles.fileMeta}>
                      <div className={styles.fileName}>{f.name}</div>
                      <div className={styles.fileSize}>{humanMB(f.size)}</div>
                    </div>
                    <button type="button" className={styles.fileRemove} onClick={() => removeFile(i)}>
                      {labels.files.remove}
                    </button>
                  </div>
                ))}
              </div>
            )}
            {filesNote && (
              <p className={styles.small} role="status">
                {filesNote}
              </p>
            )}
            <p className={styles.small}>{labels.files.note}</p>
          </div>
        </Card>

        <Card className={styles.consentCard}>
          <div className={styles.consent}>
            <input id="ipc-sf-rodo" name="consent" value="tak" type="checkbox" required />
            <label htmlFor="ipc-sf-rodo">{labels.consent}</label>
          </div>
          <div className={styles.buttons}>
            <a href={links.phone} className={styles.outline}>
              <LucideIcon name="phone" />{` ${labels.call}`}
            </a>
          </div>
        </Card>
      </div>

      <aside className={styles.aside}>
        <h3 className={styles.asideTitle}>{labels.aside.heading}</h3>
        <ul className={styles.checklist}>
          {labels.aside.checklist.map((item) => (
            <li key={item}>
              <LucideIcon name="checkCircle" className={styles.check} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className={styles.note}>{labels.aside.note}</div>
      </aside>
    </Form>
  );
}

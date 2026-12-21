"use client";

import { createContext, useContext, useMemo, useState, type KeyboardEvent, type ReactNode } from "react";
import { errorMessage, type ApiError, type FormTexts } from "@/components/forms/errorMessage";
import type { RoiCalculatorLabels } from "@/data/content/kalkulator-roi-view";
import { fmt, fmtNodes } from "@/lib/fmt";
import { EMAIL_MAX_LENGTH, EMAIL_RE } from "@/lib/forms";
import type { Lang } from "@/lib/locale";
import {
  CITY_MAX_LENGTH,
  ROI_LIMITS,
  ROI_VALUE_MAX_LENGTH,
  calculateRoi,
  emptyRoiInputs,
  formatRoiResults,
  normalizeRoiValue,
  sanitizeCity,
  sanitizeRoiValue,
  type RoiField,
  type RoiInputs,
} from "./calc";
import styles from "./RoiCalculator.module.css";

/* ---------- Wspólny stan formularza i wyników (dwie osobne sekcje strony) ---------- */

type RoiState = {
  inputs: RoiInputs;
  setField: (k: RoiField, v: string) => void;
  city: string;
  setCity: (v: string) => void;
  /** Etykiety kalkulatora w języku strony (kalkulatorRoiView.calculator). */
  labels: RoiCalculatorLabels;
  lang: Lang;
  /** Adres polityki prywatności w języku strony (brak = sam tekst). */
  privacyHref?: string;
  /** Komunikaty błędów API po kodzie (formsView). */
  formTexts: Pick<FormTexts, "errors">;
};

const RoiContext = createContext<RoiState | null>(null);

function useRoi(): RoiState {
  const ctx = useContext(RoiContext);
  if (!ctx) throw new Error("RoiForm/RoiResults muszą być wewnątrz <RoiProvider>.");
  return ctx;
}

type ProviderProps = Pick<RoiState, "labels" | "lang" | "privacyHref" | "formTexts"> & { children: ReactNode };

export function RoiProvider({ labels, lang, privacyHref, formTexts, children }: ProviderProps) {
  const [inputs, setInputs] = useState<RoiInputs>(emptyRoiInputs);
  const [city, setCity] = useState("");
  const value = useMemo<RoiState>(
    () => ({ inputs, setField: (k, v) => setInputs((prev) => ({ ...prev, [k]: v })), city, setCity, labels, lang, privacyHref, formTexts }),
    [inputs, city, labels, lang, privacyHref, formTexts],
  );
  return <RoiContext.Provider value={value}>{children}</RoiContext.Provider>;
}

/* ---------- Formularz ---------- */

/**
 * Pole liczbowe jako <input type="text" inputmode="numeric|decimal">: wpis jest czyszczony przy każdej zmianie
 * (tylko cyfry i separator, bez „e”/„-”, limit miejsc po przecinku, górna granica z ROI_LIMITS), a po opuszczeniu
 * pola doprowadzany do zakresu. Zakresy są też sprawdzane na serwerze.
 */
function NumberInput({ field }: { field: RoiField }) {
  const { inputs, setField, labels } = useRoi();
  const { min, max, decimals } = ROI_LIMITS[field];
  const def = labels.fields[field];
  const num = (n: number) => n.toLocaleString(labels.format.locale);
  return (
    <label>
      {def.label}{" "}
      <input
        type="text"
        inputMode={decimals ? "decimal" : "numeric"}
        autoComplete="off"
        spellCheck={false}
        id={`ipc-${field.replace(/_/g, "-")}`}
        placeholder={def.placeholder}
        maxLength={ROI_VALUE_MAX_LENGTH}
        pattern={decimals ? "[0-9]*[.,]?[0-9]*" : "[0-9]*"}
        title={fmt(labels.rangeTitle, { min: num(min), max: num(max) })}
        value={inputs[field]}
        onChange={(e) => setField(field, sanitizeRoiValue(field, e.target.value))}
        onBlur={(e) => setField(field, normalizeRoiValue(field, e.target.value))}
      />
    </label>
  );
}

const pair = (a: RoiField, b: RoiField) => (
  <div className={styles.grid2}>
    <NumberInput field={a} />
    <NumberInput field={b} />
  </div>
);

export function RoiForm() {
  const { city, setCity, labels } = useRoi();
  return (
    <div className={styles.form}>
      <div className={styles.card}>
        <h2>{labels.investment.heading}</h2>
        <label>
          {labels.investment.city.label}{" "}
          <input
            type="text"
            id="ipc-investment-city"
            placeholder={labels.investment.city.placeholder}
            autoComplete="address-level2"
            maxLength={CITY_MAX_LENGTH}
            value={city}
            onChange={(e) => setCity(sanitizeCity(e.target.value))}
            onBlur={(e) => setCity(sanitizeCity(e.target.value).trim())}
          />
        </label>
        <p className={styles.help}>{labels.investment.cityHelp}</p>
      </div>

      <div className={styles.card}>
        <h2>{labels.revenue.heading}</h2>
        <NumberInput field="population" />
        {pair("visitors_percent", "ticket_price")}
        <NumberInput field="additional_revenue" />
      </div>

      <div className={styles.card}>
        <h2>{labels.birthdays.heading}</h2>
        <p className={styles.helpText}>{labels.birthdays.help}</p>
        {pair("parties_per_month", "kids_per_party")}
        {pair("birthday_ticket", "birthday_upsell")}
      </div>

      <div className={styles.card}>
        <h2>{labels.costs.heading}</h2>
        {pair("area", "rent_per_m2")}
        {pair("staff_hourly", "daily_hours")}
        {pair("employees", "working_days")}
        <NumberInput field="utilities" />
        {pair("equipment_cost", "lease_months")}
        <NumberInput field="annual_interest" />
      </div>
    </div>
  );
}

/* ---------- Wyniki + wysyłka na e-mail ---------- */

type EmailStatus = { text: string; variant: "success" | "error" | "info" } | null;

export function RoiResults() {
  const { inputs, city, labels, lang, privacyHref, formTexts } = useRoi();
  const results = useMemo(() => calculateRoi(inputs), [inputs]);
  const out = formatRoiResults(results, labels.format);
  const msg = labels.email;

  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  // Czas otwarcia kalkulatora – serwer odrzuca zgłoszenia wysłane szybciej niż w 3 s (boty).
  const [startedAt] = useState(() => Date.now());
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<EmailStatus>(null);

  async function sendEmail(input: HTMLInputElement | null) {
    const value = email.trim();
    if (!value || value.length > EMAIL_MAX_LENGTH || !EMAIL_RE.test(value) || (input && !input.checkValidity())) {
      setStatus({ text: msg.invalid, variant: "error" });
      return;
    }
    if (!consent) {
      setStatus({ text: msg.noConsent, variant: "error" });
      return;
    }
    const body = new FormData();
    body.set("email", value);
    body.set("investment_city", city);
    body.set("page_url", window.location.href);
    body.set("inputs", JSON.stringify({ investment_city: city, ...inputs }));
    body.set("results", JSON.stringify(results));
    body.set("consent", "tak");
    body.set("ts", String(startedAt));
    body.set("lang", lang);

    setSending(true);
    setStatus({ text: msg.sending, variant: "info" });
    try {
      const res = await fetch("/api/forms/kalkulator-roi/", { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as ApiError;
      if (!res.ok) throw new Error(errorMessage(data, { errors: formTexts.errors, sendFailed: msg.failed }));
      setStatus({ text: msg.sent, variant: "success" });
    } catch (err) {
      setStatus({ text: err instanceof Error && err.message ? err.message : msg.failed, variant: "error" });
    } finally {
      setSending(false);
    }
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      void sendEmail(e.currentTarget);
    }
  }

  return (
    <div className={styles.results}>
      <div className={`${styles.grid2} ${styles.resultsGrid}`}>
        <div className={`${styles.card} ${styles.cardResult}`}>
          <div className={styles.block}>
            <span className={styles.label}>{labels.results.visitors}</span>
            <span className={styles.value}>{out.monthlyVisitors}</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.block}>
            <span className={styles.label}>{labels.results.revenue}</span>
            <span className={styles.value}>{out.monthlyRevenue}</span>
          </div>
          <p className={styles.small}>{fmtNodes(labels.results.birthdays, { value: <span>{out.monthlyBirthdayRevenue}</span> })}</p>
        </div>
        <div className={`${styles.card} ${styles.cardResult}`}>
          <div className={styles.block}>
            <span className={styles.label}>{labels.results.costs}</span>
            <span className={styles.value}>{out.totalMonthlyCost}</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.block}>
            <span className={styles.label}>{labels.results.profit}</span>
            <span className={styles.value} data-profit={out.profitNegative ? "negative" : "positive"}>
              {out.monthlyProfit}
            </span>
          </div>
        </div>
      </div>

      <div className={`${styles.card} ${styles.cardCenter}`}>
        <span className={styles.label}>{labels.results.payback}</span>
        <span className={styles.valueBig}>{out.payback}</span>
      </div>

      <div className={`${styles.card} ${styles.cardCenter}`}>
        <span className={styles.label}>{msg.heading}</span>
        <div className={styles.emailRow}>
          <input
            id="ipc-roi-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={msg.placeholder}
            aria-label={msg.aria}
            maxLength={EMAIL_MAX_LENGTH}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <button
            type="button"
            className={styles.emailBtn}
            disabled={sending}
            onClick={() => void sendEmail(document.getElementById("ipc-roi-email") as HTMLInputElement | null)}
          >
            {msg.send}
          </button>
        </div>
        <label className={styles.consent}>
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>
            {msg.consent.text} {privacyHref ? <a href={privacyHref}>{msg.consent.linkLabel}</a> : msg.consent.linkLabel}
            {msg.consent.suffix}
          </span>
        </label>
        <div className={styles.status} aria-live="polite" data-variant={status?.variant}>
          {status?.text}
        </div>
      </div>
    </div>
  );
}

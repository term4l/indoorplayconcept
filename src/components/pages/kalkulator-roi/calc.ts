/**
 * Kalkulator ROI – czysta logika przeniesiona 1:1 z wtyczki ipc-roi-calculator.js
 * (te same wzory, zaokrąglenia i formatowanie wyników).
 */

export const ROI_FIELDS = [
  "population",
  "visitors_percent",
  "ticket_price",
  "additional_revenue",
  "parties_per_month",
  "kids_per_party",
  "birthday_ticket",
  "birthday_upsell",
  "area",
  "rent_per_m2",
  "staff_hourly",
  "daily_hours",
  "employees",
  "working_days",
  "utilities",
  "equipment_cost",
  "lease_months",
  "annual_interest",
] as const;

export type RoiField = (typeof ROI_FIELDS)[number];

/** Surowe wartości pól (string z <input type="number">, pusty = 0). */
export type RoiInputs = Record<RoiField, string>;

export type RoiResults = {
  monthlyVisitors: number;
  monthlyRevenue: number;
  monthlyBirthdayRevenue: number;
  totalMonthlyCost: number;
  monthlyProfit: number;
  /** Infinity, gdy wynik miesięczny <= 0. */
  paybackPeriodMonths: number;
};

export const emptyRoiInputs = (): RoiInputs =>
  Object.fromEntries(ROI_FIELDS.map((k) => [k, ""])) as RoiInputs;

/* ---------- Zakresy i czyszczenie wpisów (te same reguły w przeglądarce i na serwerze) ---------- */

export type RoiLimit = { min: number; max: number; decimals: 0 | 2 };

/** Górne granice to wartości, powyżej których wynik nie ma sensu (ochrona przed śmieciami i przepełnieniem). */
export const ROI_LIMITS: Record<RoiField, RoiLimit> = {
  population: { min: 0, max: 50_000_000, decimals: 0 },
  visitors_percent: { min: 0, max: 100, decimals: 2 },
  ticket_price: { min: 0, max: 10_000, decimals: 2 },
  additional_revenue: { min: 0, max: 10_000, decimals: 2 },
  parties_per_month: { min: 0, max: 1_000, decimals: 0 },
  kids_per_party: { min: 0, max: 500, decimals: 0 },
  birthday_ticket: { min: 0, max: 10_000, decimals: 2 },
  birthday_upsell: { min: 0, max: 10_000, decimals: 2 },
  area: { min: 0, max: 100_000, decimals: 0 },
  rent_per_m2: { min: 0, max: 10_000, decimals: 2 },
  staff_hourly: { min: 0, max: 10_000, decimals: 2 },
  daily_hours: { min: 0, max: 24, decimals: 0 },
  employees: { min: 0, max: 1_000, decimals: 0 },
  working_days: { min: 0, max: 31, decimals: 0 },
  utilities: { min: 0, max: 10_000_000, decimals: 2 },
  equipment_cost: { min: 0, max: 1_000_000_000, decimals: 0 },
  lease_months: { min: 1, max: 600, decimals: 0 },
  annual_interest: { min: 0, max: 100, decimals: 2 },
};

/** Najdłuższy sensowny wpis (cyfry + kropka) przy powyższych zakresach. */
export const ROI_VALUE_MAX_LENGTH = 14;

/**
 * Czyści wpis w trakcie pisania: tylko cyfry i jeden separator dziesiętny (przecinek → kropka),
 * bez „e”, „+”, „-” i spacji, z limitem miejsc po przecinku i górnej granicy. Pusty wpis = brak wartości (0).
 */
export function sanitizeRoiValue(field: RoiField, raw: string): string {
  const { max, decimals } = ROI_LIMITS[field];
  let s = raw.replace(/,/g, ".").replace(/[^\d.]/g, "");
  const dot = s.indexOf(".");
  if (dot !== -1) {
    const int = s.slice(0, dot);
    const frac = s.slice(dot + 1).replace(/\./g, "").slice(0, decimals);
    s = decimals === 0 ? int : `${int}.${frac}`;
  }
  s = s.replace(/^0+(?=\d)/, "").slice(0, ROI_VALUE_MAX_LENGTH);
  if (s === "") return "";
  if (s === ".") return "0.";
  const n = Number(s);
  if (!Number.isFinite(n)) return "";
  return n > max ? String(max) : s;
}

/** Po opuszczeniu pola: bez kropki na końcu, poniżej minimum → puste, powyżej maksimum → maksimum. */
export function normalizeRoiValue(field: RoiField, raw: string): string {
  const s = sanitizeRoiValue(field, raw).replace(/\.$/, "");
  if (s === "") return "";
  const { min, max } = ROI_LIMITS[field];
  const n = Number(s);
  if (n < min) return "";
  return String(Math.min(n, max));
}

/**
 * Serwer: dane z przeglądarki (obiekt z JSON) → zweryfikowane pola. `null`, gdy to nie obiekt, ma nieznany klucz
 * albo wartość spoza zakresu – takie zgłoszenie jest odrzucane. Zero w polu z minimum > 0 traktujemy jak puste.
 */
export function parseRoiInputs(value: unknown): RoiInputs | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const out = emptyRoiInputs();
  for (const [key, v] of Object.entries(value as Record<string, unknown>)) {
    if (key === "investment_city") continue;
    if (!(ROI_FIELDS as readonly string[]).includes(key)) return null;
    const field = key as RoiField;
    const raw = typeof v === "number" ? String(v) : typeof v === "string" ? v.trim() : null;
    if (raw === null || raw.length > ROI_VALUE_MAX_LENGTH) return null;
    if (raw === "") continue;
    if (!/^\d+(\.\d{1,2})?$/.test(raw)) return null;
    const n = Number(raw);
    const { min, max, decimals } = ROI_LIMITS[field];
    if (!Number.isFinite(n) || n > max || (decimals === 0 && !Number.isInteger(n))) return null;
    if (n === 0) continue;
    if (n < min) return null;
    out[field] = String(n);
  }
  return out;
}

/** Miasto: litery, cyfry, spacje i podstawowa interpunkcja, maks. 80 znaków (jak w oryginale). */
export const CITY_MAX_LENGTH = 80;

export function sanitizeCity(raw: string): string {
  return raw
    .replace(/[^\p{L}\p{N}\s.,'’()\-]/gu, "")
    .replace(/\s+/g, " ")
    .slice(0, CITY_MAX_LENGTH);
}

export function toNumber(v: string | number): number {
  let value: string | number = v;
  if (typeof value === "string") {
    value = value.trim();
    if (value === "") return 0;
  }
  const n = Number(value);
  return isFinite(n) ? n : 0;
}

export function calculateRoi(inputs: RoiInputs): RoiResults {
  const n = (k: RoiField) => toNumber(inputs[k]);

  const pop = n("population");
  const perc = n("visitors_percent");
  const price = n("ticket_price");
  const add = n("additional_revenue");

  const ppm = n("parties_per_month");
  const kpp = n("kids_per_party");
  const bt = n("birthday_ticket");
  const bupk = n("birthday_upsell");

  const a = n("area");
  const rent = n("rent_per_m2");
  const wage = n("staff_hourly");
  const hours = n("daily_hours");
  const emp = n("employees");
  const days = n("working_days");
  const utils = n("utilities");

  const equip = n("equipment_cost");
  const months = n("lease_months");
  const interest = n("annual_interest");

  const monthlyVisitors = pop * (perc / 100);
  const monthlyRevenueBase = monthlyVisitors * (price + add);

  const revenuePerParty = kpp * (bt + bupk);
  const monthlyBirthdayRevenue = ppm * revenuePerParty;

  const monthlyRevenue = monthlyRevenueBase + monthlyBirthdayRevenue;

  const rentCost = a * rent;
  const staffCost = wage * hours * emp * days;

  // Rata leasingu (annuitet); bez oprocentowania – równe raty.
  let monthlyLease = 0;
  if (months > 0 && interest > 0) {
    const r = interest / 12 / 100;
    monthlyLease = (equip * r) / (1 - Math.pow(1 + r, -months));
  } else if (months > 0) {
    monthlyLease = equip / months;
  }

  const totalMonthlyCost = rentCost + staffCost + utils + monthlyLease;
  const monthlyProfit = monthlyRevenue - totalMonthlyCost;
  const paybackPeriodMonths = monthlyProfit > 0 ? equip / monthlyProfit : Infinity;

  return {
    monthlyVisitors,
    monthlyRevenue,
    monthlyBirthdayRevenue,
    totalMonthlyCost,
    monthlyProfit,
    paybackPeriodMonths,
  };
}

/** Formatowanie wyników w języku strony (kalkulatorRoiView.calculator.format); wartości PL = oryginalny skrypt. */
export type RoiFormat = { locale: string; paybackUnavailable: string; monthsSuffix: string };

export const PAYBACK_UNAVAILABLE = "Niedostępny (ujemny wynik)";
export const MONTHS_SUFFIX = "miesięcy";
export const DEFAULT_ROI_FORMAT: RoiFormat = { locale: "pl-PL", paybackUnavailable: PAYBACK_UNAVAILABLE, monthsSuffix: MONTHS_SUFFIX };

export function formatInt(n: number, locale = DEFAULT_ROI_FORMAT.locale): string {
  return Math.round(n).toLocaleString(locale);
}

export function formatFloat(n: number, digits: number): string {
  if (!isFinite(n)) return "—";
  return n.toFixed(digits);
}

export function formatPayback(months: number, format: RoiFormat = DEFAULT_ROI_FORMAT): string {
  return months === Infinity ? format.paybackUnavailable : `${formatFloat(months, 1)} ${format.monthsSuffix}`;
}

/** Teksty wyników dokładnie tak, jak wyświetlał je oryginalny skrypt. */
export function formatRoiResults(r: RoiResults, format: RoiFormat = DEFAULT_ROI_FORMAT) {
  return {
    monthlyVisitors: formatInt(r.monthlyVisitors, format.locale),
    monthlyRevenue: formatInt(r.monthlyRevenue, format.locale),
    monthlyBirthdayRevenue: formatInt(r.monthlyBirthdayRevenue, format.locale),
    totalMonthlyCost: formatInt(r.totalMonthlyCost, format.locale),
    monthlyProfit: formatInt(r.monthlyProfit, format.locale),
    payback: formatPayback(r.paybackPeriodMonths, format),
    profitNegative: r.monthlyProfit < 0,
  };
}

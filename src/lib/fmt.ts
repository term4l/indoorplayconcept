import { Fragment, createElement, isValidElement, type ReactNode } from "react";

/** Wstawia wartości w szablon: fmt("Strona {n} z {total}", { n: 2, total: 3 }) → "Strona 2 z 3". */
export const fmt = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, k: string) => (k in values ? String(values[k]) : `{${k}}`));

/**
 * Jak fmt(), ale zwraca listę węzłów (tekst, wartość, tekst…) zamiast jednego ciągu – do treści JSX.
 * React renderuje każdy fragment jako osobny węzeł tekstowy, dokładnie tak jak `Wyniki: {n} / {total}` zapisane
 * wprost w JSX, więc HTML nie zmienia się po wyniesieniu tekstu do danych. Wartością może być też element React
 * (dostaje klucz, żeby lista nie generowała ostrzeżeń).
 */
export function fmtNodes(template: string, values: Record<string, ReactNode>): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\{(\w+)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(template))) {
    if (m.index > last) out.push(template.slice(last, m.index));
    const v = m[1] in values ? values[m[1]] : m[0];
    out.push(isValidElement(v) ? createElement(Fragment, { key: out.length }, v) : v);
    last = m.index + m[0].length;
  }
  if (last < template.length) out.push(template.slice(last));
  return out;
}

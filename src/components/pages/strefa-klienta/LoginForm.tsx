"use client";

import type { FormEvent, MouseEvent } from "react";
import type { StrefaKlientaViewContent } from "@/data/i18n/types";
import styles from "./StrefaKlienta.module.css";

/**
 * Panel logowania 1:1 z widżetu Elementor Pro „Login” (pola bez etykiet, „Remember Me”, „Log In”, „Lost your password?”).
 * Zgodnie z ustaleniem z klientem (23.11.2026) po wysłaniu nic się nie dzieje – nie ma zaplecza logowania.
 */
export function LoginForm({ labels }: { labels: StrefaKlientaViewContent["form"] }) {
  const noop = (e: FormEvent | MouseEvent) => e.preventDefault();

  return (
    <form className={styles.form} aria-label={labels.aria} onSubmit={noop}>
      <div>
        <label htmlFor="login-user" className="sr-only">
          {labels.email}
        </label>
        <input id="login-user" name="log" type="text" autoComplete="username" className={styles.input} />
      </div>
      <div>
        <label htmlFor="login-password" className="sr-only">
          {labels.password}
        </label>
        <input id="login-password" name="pwd" type="password" autoComplete="current-password" className={styles.input} />
      </div>
      <label className={styles.remember}>
        <input type="checkbox" name="rememberme" value="forever" />
        {labels.remember}
      </label>
      <div>
        <button type="submit" className={styles.button}>
          {labels.submit}
        </button>
      </div>
      <a href="#" className={styles.lost} onClick={noop}>
        {labels.lost}
      </a>
    </form>
  );
}

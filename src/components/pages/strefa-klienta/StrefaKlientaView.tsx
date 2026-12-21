import { getSite } from "@/data/i18n";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { LoginForm } from "./LoginForm";
import styles from "./StrefaKlienta.module.css";

/** Strefa klienta w języku `lang` – teksty z getSite(lang).strefaKlientaView. */
export function StrefaKlientaView({ lang = DEFAULT_LANG }: { lang?: Lang }) {
  const { strefaKlientaView: view } = getSite(lang);
  if (!view) return null;
  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <h1 className={styles.title}>{view.title}</h1>
        <p className={styles.lead}>{view.lead}</p>
        <LoginForm labels={view.form} />
      </div>
    </section>
  );
}

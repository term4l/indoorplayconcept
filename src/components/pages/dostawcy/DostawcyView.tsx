import { Form } from "@/components/forms/Form";
import { Checkbox, TextArea, TextField } from "@/components/forms/Fields";
import type { DostawcyCard } from "@/data/content/dostawcy-view";
import { getSite } from "@/data/i18n";
import { DEFAULT_LANG, type Lang } from "@/lib/locale";
import { PageIntro } from "../o-nas/PageIntro";
import styles from "./Dostawcy.module.css";

function Cards({ items }: { items: DostawcyCard[] }) {
  return (
    <div className={styles.cards}>
      {items.map(({ title, text }) => (
        <div key={title} className={styles.card}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

/** Strona „Dostawcy” w języku `lang` – cała treść z getSite(lang).dostawcyView, teksty formularza z formsView. */
export function DostawcyView({ lang = DEFAULT_LANG }: { lang?: Lang }) {
  const { dostawcyView: view, formsView } = getSite(lang);
  if (!view || !formsView) return null;

  return (
    <>
      <PageIntro kicker={view.intro.kicker} title={view.intro.title} lead={view.intro.lead} image={view.intro.image} />

      <section className={`${styles.section} ${styles.first}`}>
        <h2 className={styles.h2}>{view.why.heading}</h2>
        <Cards items={view.why.items} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>{view.steps.heading}</h2>
        <Cards items={view.steps.items} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>{view.invite.heading}</h2>
        <div className={`${styles.card} ${styles.invite}`}>
          <h3>{view.invite.title}</h3>
          <p>{view.invite.text}</p>
          <ul>
            {view.invite.interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.formSection}>
        <div className={`${styles.card} ${styles.formCard}`}>
          <h2 className={`${styles.h2} ${styles.center}`}>{view.form.heading}</h2>
          <Form
            formId="dostawcy"
            lang={lang}
            texts={formsView}
            submitLabel={view.form.submit}
            successMessage={view.form.success}
            className={styles.form}
            compact
          >
            {view.form.textFields.map(({ name, label, type = "text", autoComplete, full }) => (
              <TextField key={name} label={label} name={name} type={type} placeholder={label} autoComplete={autoComplete} full={full} required />
            ))}
            <TextArea label={view.form.capabilities.label} name="capabilities" rows={4} placeholder={view.form.capabilities.placeholder} required />
            <TextArea label={view.form.message.label} name="message" rows={4} placeholder={view.form.message.placeholder} required />
            <Checkbox name="consent" required label={view.form.consent} />
          </Form>
          <p className={styles.formNote}>{view.form.note}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.last}`}>
        <h2 className={styles.h2}>{view.faq.heading}</h2>
        <Cards items={view.faq.items} />
      </section>
    </>
  );
}

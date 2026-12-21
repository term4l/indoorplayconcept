import { AppLink as Link } from "./AppLink";
import Image from "next/image";
import { getSite } from "@/data/i18n";
import type { Lang } from "@/lib/locale";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";
import { LucideIcon } from "./LucideIcon";
import styles from "./Header.module.css";

export function Header({ lang = "pl" }: { lang?: Lang }) {
  const {
    navigation: { mainNav, consultationCta },
    ui,
  } = getSite(lang);
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href={`/${lang}/`} className={styles.logo} plain>
          <Image src="/images/logo.svg" alt={ui.nav.logoAlt} width={305} height={105} priority />
        </Link>

        <DesktopNav items={mainNav} labels={ui.nav} />

        {/* Zielony przycisk z ikonami jak w kodzie klienta (IPCNavbar): gradient, box + strzałka przesuwana na hover. */}
        <Link href={consultationCta.href} className={styles.cta}>
          <LucideIcon name="box" size={16} className={styles.ctaIcon} />
          <span>{consultationCta.label}</span>
          <LucideIcon name="arrow-right" size={16} className={styles.ctaArrow} />
        </Link>

        <MobileMenu items={mainNav} cta={consultationCta} labels={ui.nav} homeHref={`/${lang}/`} />
      </div>
    </header>
  );
}

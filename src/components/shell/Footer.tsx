"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ROUTES } from "@/lib/routes";
import { SITE, mail, wa } from "@/lib/site";
import { useI18n } from "@/i18n/I18nProvider";
import { SplitTitle } from "@/components/motion/SplitTitle";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { CopyField } from "@/components/ui/CopyField";
import { Logo } from "@/components/ui/Logo";
import { ReviewQuote } from "@/components/ui/ReviewQuote";
import { TLink } from "@/components/transition/TLink";
import { ContactWizard } from "@/components/contact/ContactWizard";
import { LocaleSelector } from "./LocaleSelector";
import type { ShellLinks } from "@/lib/shellLinks";
import styles from "./Footer.module.css";

function GamePlaceholder() {
  const { t } = useI18n();
  return (
    <div className={styles.gamePlaceholder} role="status">
      {t.common.loading}
    </div>
  );
}

const BreakoutGame = dynamic(() => import("@/components/footer/BreakoutGame").then((m) => m.BreakoutGame), {
  ssr: false,
  loading: GamePlaceholder,
});

function DeferredGame() {
  const slot = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={slot} className={styles.gameSlot}>
      {near ? <BreakoutGame /> : <div className={styles.gamePlaceholder} aria-hidden="true" />}
    </div>
  );
}

export function Footer({ links }: { links: ShellLinks }) {
  const { t } = useI18n();
  const c = t.contact;
  const f = t.footer;
  const root = useRef<HTMLElement>(null);

  return (
    <footer ref={root} className={styles.footer}>
      {/* Contacto conversacional (reemplaza al antiguo "¿Hacemos git init?") */}
      <section id="contacto" className="wrap" aria-labelledby="contact-title">
        <p className={styles.path}>
          <span>●</span> {c.path}
        </p>
        <SplitTitle as="h2" id="contact-title" className={styles.title}>
          {c.title}
        </SplitTitle>
        <p className={`lead ${styles.lead}`}>{c.lead}</p>

        <div className={styles.grid}>
          <Reveal>
            <ContactWizard />
          </Reveal>
          <Reveal className={styles.direct} stagger={0.08}>
            <p className={styles.directLabel}>{c.direct}</p>
            <Magnetic strength={0.12} className={styles.waWrap}>
              <a className={styles.wa} href={wa(t.wa.default)} target="_blank" rel="noopener noreferrer" data-stick>
                <span>WhatsApp</span>
                <span className={styles.go} aria-hidden="true">
                  →
                </span>
              </a>
            </Magnetic>
            <CopyField label={t.common.email} value={SITE.email} />
            {/* data-nosnippet: que Google no use este aviso como texto del resultado. */}
            <p className={styles.directNote}>
              <span data-nosnippet>{c.noInterns}</span>
            </p>
            <CopyField label={t.common.phone} value={SITE.phone} />
            <ReviewQuote review={links.review} />
          </Reveal>
        </div>
      </section>

      {/* Juego */}
      <section className={`wrap ${styles.gameRow}`} aria-labelledby="game-title">
        <div className={styles.gameCopy}>
          <p className={styles.path}>
            <span>●</span> {f.game.path}
          </p>
          <h2 id="game-title" className={`display ${styles.gameTitle}`}>
            {f.game.title}
          </h2>
          <p className="lead">{f.game.lead}</p>
        </div>
        <DeferredGame />
      </section>

      {/* Columnas */}
      <div className={`wrap ${styles.cols}`}>
        <div className={styles.brand}>
          <Logo className={styles.logo} />
          <p>{f.tagline}</p>
          <LocaleSelector up />
        </div>
        <nav aria-label={f.nav} className={styles.col}>
          <p className={styles.colTitle}>{f.nav}</p>
          {ROUTES.map((r) => (
            <TLink key={r.key} href={r.href}>
              {t.nav[r.nav]}
            </TLink>
          ))}
        </nav>
        <div className={styles.col}>
          <p className={styles.colTitle}>{f.contact}</p>
          <a href={mail(c.mailQuote)}>{SITE.email}</a>
          <span className="muted" data-nosnippet>
            {c.noInterns}
          </span>
          <a href={wa(t.wa.default)} target="_blank" rel="noopener noreferrer">
            {SITE.phone}
          </a>
          <span className="muted">
            {SITE.city}, {SITE.region}, {SITE.country}
          </span>
        </div>
        <div className={styles.col}>
          <p className={styles.colTitle}>{f.social}</p>
          {SITE.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer me">
              {s.label} <span className="muted">{s.handle}</span>
            </a>
          ))}
        </div>
        <div className={styles.col}>
          <p className={styles.colTitle}>{f.legal}</p>
          <TLink href="/politica-de-privacidad">{f.privacy}</TLink>
          <TLink href="/preguntas-frecuentes">{t.landing.faq}</TLink>
          <TLink href="/testimonios">{t.landing.testimonials.title}</TLink>
        </div>
      </div>

      {/* Mapa de servicios: enlaces internos para buscadores y visitantes */}
      <div className={`wrap ${styles.map}`}>
        <nav aria-label={t.nav.services}>
          <p className={styles.colTitle}>
            <TLink href="/servicios">{t.nav.services}</TLink>
          </p>
          {links.services.map((l) => (
            <TLink key={l.href} href={l.href}>
              {l.label}
            </TLink>
          ))}
        </nav>
        {links.industries.length > 0 && (
          <nav aria-label={t.nav.industries}>
            <p className={styles.colTitle}>
              <TLink href="/industrias">{t.nav.industries}</TLink>
            </p>
            {links.industries.map((l) => (
              <TLink key={l.href} href={l.href}>
                {l.label}
              </TLink>
            ))}
          </nav>
        )}
        <nav aria-label={t.landing.hubs.ciudades.title}>
          <p className={styles.colTitle}>{t.landing.hubs.ciudades.title}</p>
          {links.cities.map((l) => (
            <TLink key={l.href} href={l.href}>
              {l.label}
            </TLink>
          ))}
        </nav>
        {links.countries.length > 0 && (
          <nav aria-label={t.landing.hubs.paises.title}>
            <p className={styles.colTitle}>{t.landing.hubs.paises.title}</p>
            {links.countries.map((l) => (
              <TLink key={l.href} href={l.href}>
                {l.label}
              </TLink>
            ))}
          </nav>
        )}
        <nav aria-label={t.nav.pricing}>
          <p className={styles.colTitle}>
            <TLink href="/precios">{t.nav.pricing}</TLink>
          </p>
          {links.guides.map((l) => (
            <TLink key={l.href} href={l.href}>
              {l.label}
            </TLink>
          ))}
        </nav>
      </div>

      <div className={`wrap ${styles.foot}`}>
        <span>{f.rights}</span>
        <span className={styles.made}>{f.made}</span>
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { cx, vars } from "@/lib/utils";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/motion/Reveal";
import styles from "./WhyUs.module.css";

/** Por qué elegirnos: comparador "plantilla vs. hecha a tu medida" y cuatro razones en lenguaje simple. */
export function WhyUs() {
  const { t } = useI18n();
  const w = t.home.why;
  const c = w.compare;
  const [pos, setPos] = useState(50);

  return (
    <section className={cx("band", styles.section)} aria-labelledby="h-why">
      <div className="wrap">
        <SectionHead id="h-why" path={w.path} title={w.title} lead={w.lead} />
        <div className={styles.grid}>
          <Reveal className={styles.compareWrap}>
            <div className={styles.compare} style={vars({ "--pos": `${pos}%` })}>
              {/* Capa 1: plantilla genérica, como las que comparten miles de negocios */}
              <div className={cx(styles.layer, styles.tpl)} aria-hidden="true">
                <div className={styles.tplNav}>
                  <b>{c.tplLogo}</b>
                  {c.tplNav.map((n) => (
                    <span key={n}>{n}</span>
                  ))}
                </div>
                <div className={styles.tplHero}>
                  <svg className={styles.tplPhoto} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="4" width="18" height="16" rx="1" />
                    <circle cx="9" cy="10" r="2" />
                    <path d="m3 18 6-5 4 3 3-2 5 4" />
                  </svg>
                  <b>{c.tplTitle}</b>
                  <p>{c.tplText}</p>
                  <span className={styles.tplCta}>{c.tplCta}</span>
                </div>
                <div className={styles.tplCards}>
                  {[1, 2, 3].map((n) => (
                    <p key={n}>
                      <i />
                      {c.tplCard} {n}
                    </p>
                  ))}
                </div>
              </div>
              {/* Capa 2: captura real de un proyecto (se descubre al arrastrar) */}
              <div className={cx(styles.layer, styles.ours)}>
                <img className={styles.shot} src="/shots/ecg-construction-card.jpg" alt={c.oursAlt} width={800} height={500} loading="lazy" decoding="async" />
              </div>
              <span className={styles.handle} aria-hidden="true">
                <i>↔</i>
              </span>
              <span className={cx(styles.side, styles.sideL)} aria-hidden="true">
                {c.left}
              </span>
              <span className={cx(styles.side, styles.sideR)} aria-hidden="true">
                {c.right}
              </span>
              {/* El control real es un range invisible: funciona con mouse, dedo y teclado. */}
              <input className={styles.range} type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={c.aria} />
            </div>
            <p className={styles.hint}>
              {c.hint} {c.credit}
            </p>
          </Reveal>

          <Reveal as="ul" stagger={0.08} className={styles.items}>
            {w.items.map((it, i) => (
              <li key={it.t} className={styles.item}>
                <span className={styles.num}>{i + 1}</span>
                <div>
                  <h3 className={cx("display", styles.itemTitle)}>{it.t}</h3>
                  <p>{it.d}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

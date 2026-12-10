"use client";

import { ArrowRight } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { ESTIMATE_DEFAULTS, ESTIMATE_LIMITS, estimate, type EstimateInput } from "@/lib/estimate";
import { NUMBER_LOCALE, pick, type Locale } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { t } from "@/lib/texts";
import styles from "./Estimator.module.css";

/**
 * Automation estimator (D-012). The math (src/lib/estimate.ts) runs in the browser; nothing is sent.
 * Without JavaScript the fields and the result for the default numbers still show.
 */
export function Estimator({ lang, compact = false }: { lang: Locale; compact?: boolean }) {
  const id = useId();
  const [values, setValues] = useState<EstimateInput>(ESTIMATE_DEFAULTS);
  const result = useMemo(() => estimate(values), [values]);
  const n = new Intl.NumberFormat(NUMBER_LOCALE[lang], { maximumFractionDigits: 0 });
  const money = new Intl.NumberFormat(NUMBER_LOCALE[lang], { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

  const fields: { key: Exclude<keyof EstimateInput, "share">; label: string }[] = [
    { key: "people", label: pick(t.estPeople, lang) },
    { key: "minutes", label: pick(t.estMinutes, lang) },
    { key: "timesPerWeek", label: pick(t.estTimes, lang) },
    { key: "hourlyCost", label: pick(t.estCost, lang) },
  ];
  const set = (key: keyof EstimateInput, raw: string) => setValues((v) => ({ ...v, [key]: raw === "" ? 0 : Number(raw) }));

  return (
    <div className={`${styles.tool} ${compact ? styles.compact : ""}`}>
      <div className={styles.fields}>
        {fields.map(({ key, label }) => (
          <div key={key} className={styles.field}>
            <label htmlFor={`${id}-${key}`}>{label}</label>
            <input
              id={`${id}-${key}`}
              type="number"
              inputMode="decimal"
              min={ESTIMATE_LIMITS[key].min}
              max={ESTIMATE_LIMITS[key].max}
              step={ESTIMATE_LIMITS[key].step}
              value={values[key] === 0 ? "" : values[key]}
              onChange={(e) => set(key, e.target.value)}
            />
          </div>
        ))}
        <div className={`${styles.field} ${styles.range}`}>
          <label htmlFor={`${id}-share`}>{pick(t.estShare, lang)}</label>
          <div className={styles.rangeLine}>
            <input
              id={`${id}-share`}
              type="range"
              min={ESTIMATE_LIMITS.share.min}
              max={ESTIMATE_LIMITS.share.max}
              step={ESTIMATE_LIMITS.share.step}
              value={values.share}
              onChange={(e) => set("share", e.target.value)}
            />
            <output htmlFor={`${id}-share`}>{values.share}%</output>
          </div>
        </div>
      </div>
      <div className={styles.result} aria-live="polite">
        <div className={styles.big}>
          <b>{n.format(result.hoursPerMonth)}</b>
          <span>{pick(t.estHoursMonth, lang)}</span>
        </div>
        <div className={styles.big}>
          <b>{money.format(result.costPerMonth)}</b>
          <span>{pick(t.estPerMonth, lang)}</span>
        </div>
        <div className={styles.big}>
          <b>{n.format(result.hoursPerYear)}</b>
          <span>{pick(t.estHoursYear, lang)}</span>
        </div>
        <p className="note">{pick(t.estNote, lang)}</p>
        <a className={`btn btn-main ${styles.cta}`} href={pathOf("help", lang)}>
          {pick(t.estCta, lang)} <ArrowRight aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { dict, type Locale } from "@/lib/i18n";

/** Hora atual na Bahia, atualizada a cada 30s. Vazio até montar (evita erro de hidratação). */
export function BrazilTime({ locale }: { locale: Locale }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "America/Bahia",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [locale]);

  if (!time) return null;
  return (
    <>
      <span aria-hidden>・</span>
      <span>{dict[locale].home.time_in_brazil(time)}</span>
    </>
  );
}

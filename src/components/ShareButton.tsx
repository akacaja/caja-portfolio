"use client";
import { useState } from "react";
import { dict, type Locale } from "@/lib/i18n";

export function ShareButton({ locale, url }: { locale: Locale; url?: string }) {
  const t = dict[locale].writing;
  const [copied, setCopied] = useState(false);

  const onClick = async () => {
    const link = url ?? (typeof window !== "undefined" ? window.location.href : "");
    try {
      await navigator.clipboard.writeText(link);
      // Persist count locally just for fun (briefing requested it)
      try {
        const k = "share-count";
        const n = Number(localStorage.getItem(k) ?? "0") + 1;
        localStorage.setItem(k, String(n));
      } catch {}
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <button type="button" onClick={onClick}>
      {copied ? t.shareCopied : t.shareCopy}
    </button>
  );
}

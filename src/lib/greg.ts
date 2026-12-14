/* ====================================================================
   Greg — o sidekick de IA. Camada de transporte e textos.

   Separado do componente de propósito: a UI não sabe o que é SSE, e o
   transporte não sabe o que é React. Trocar o backend ou o provedor de
   modelo não encosta em nenhum .tsx.
   ==================================================================== */

import type { Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";

export const GREG_ENDPOINT =
  process.env.NEXT_PUBLIC_GREG_ENDPOINT ?? "http://localhost:8787/api/chat";

export const GREG_MAX_CHARS = 1500;
export const GREG_MAX_TURNS = 16;

export type GregRole = "user" | "assistant";
export interface GregMessage { role: GregRole; content: string }

/** Recuperável: avisa e deixa tentar de novo. */
export type GregNote = "rate_limited" | "overloaded" | "upstream" | "timeout" | "rede" | "vazio" | "unknown";
/** Interrompido: desliga o campo e oferece a saída. */
export type GregHalt = "quota_exhausted" | "auth" | "model_not_found" | "long";

/* --------------------------------------------------------------------
   OS EDGE CASES.
   A pessoa entende que o funcionamento normal foi interrompido, mas nunca
   lê "cota", "API", "modelo" ou "limite diário". Nada aqui é mentira — o
   Greg está de fato indisponível; só não explicamos a encanação.
   -------------------------------------------------------------------- */

export const gregCopy = {
  pt: {
    launcher: "Pergunte ao Greg",
    title: "Greg",
    subtitle: "sidekick da Carolina",
    close: "Fechar",
    send: "Enviar",
    placeholder: "Pergunte sobre o trabalho dela…",
    opening:
      "Oi! Eu conto sobre o trabalho da Carolina. Um exemplo: ela automatizou um processo de 2 dias na Questrade que hoje o cliente resolve sozinho em segundos. O que você quer saber?",
    chips: [
      "Me conta do projeto mais recente",
      "Como ela mede o resultado do trabalho dela?",
      "Em que ela trabalha hoje?",
    ],
    disclaimer: "O Greg é um assistente e pode errar.",
    emailCta: "Falar com a Carolina",
    restart: "Começar de novo",
    halt: {
      quota_exhausted: {
        title: "O Greg já falou bastante hoje.",
        body: "Ele recarrega durante a noite e volta amanhã. A Carolina, por outro lado, responde a qualquer hora.",
      },
      auth: {
        title: "O Greg saiu sem avisar.",
        body: "Deve ser coisa rápida, mas por enquanto ele não está atendendo. A Carolina já vai dar falta dele.",
      },
      model_not_found: {
        title: "O Greg saiu sem avisar.",
        body: "Deve ser coisa rápida, mas por enquanto ele não está atendendo. A Carolina já vai dar falta dele.",
      },
      long: {
        title: "Essa conversa ficou longa.",
        body: "O Greg perde o fio depois de um tempo. Começa uma nova e ele volta do zero.",
      },
    } satisfies Record<GregHalt, { title: string; body: string }>,
    note: {
      rate_limited: "Calma lá! O Greg não consegue acompanhar esse ritmo. Dá uns segundos e pergunta de novo.",
      overloaded: "O Greg se perdeu no meio da frase. Pergunta de novo?",
      upstream: "O Greg tropeçou. Tenta de novo?",
      timeout: "O Greg pensou demais e esqueceu a pergunta. Pode repetir?",
      rede: "Não consegui falar com o Greg. Confere sua conexão?",
      vazio: "O Greg abriu a boca e não saiu nada. Pergunta de novo?",
      unknown: "Algo deu errado do lado do Greg. Tenta de novo?",
    } satisfies Record<GregNote, string>,
  },

  en: {
    launcher: "Ask Greg",
    title: "Greg",
    subtitle: "Carolina's sidekick",
    close: "Close",
    send: "Send",
    placeholder: "Ask about her work…",
    opening:
      "Hi! I can tell you about Carolina's work. One example: she automated a 2-day process at Questrade that clients now finish on their own in seconds. What would you like to know?",
    chips: [
      "Tell me about her most recent project",
      "How does she measure the impact of her work?",
      "What is she working on now?",
    ],
    disclaimer: "Greg is an assistant and can get things wrong.",
    emailCta: "Email Carolina",
    restart: "Start over",
    halt: {
      quota_exhausted: {
        title: "Greg has done enough talking today.",
        body: "He recharges overnight and will be back tomorrow. Carolina, on the other hand, answers any time.",
      },
      auth: {
        title: "Greg stepped out without telling anyone.",
        body: "Probably nothing serious, but he's not taking questions right now. Carolina will notice he's gone.",
      },
      model_not_found: {
        title: "Greg stepped out without telling anyone.",
        body: "Probably nothing serious, but he's not taking questions right now. Carolina will notice he's gone.",
      },
      long: {
        title: "This conversation got long.",
        body: "Greg loses the thread after a while. Start a fresh one and he'll pick it up again.",
      },
    } satisfies Record<GregHalt, { title: string; body: string }>,
    note: {
      rate_limited: "Easy there! Greg can't keep up with that pace. Give it a few seconds.",
      overloaded: "Greg lost his train of thought. Ask again?",
      upstream: "Greg tripped over something. Try again?",
      timeout: "Greg overthought it and forgot the question. Mind repeating?",
      rede: "Couldn't reach Greg. Check your connection?",
      vazio: "Greg opened his mouth and nothing came out. Ask again?",
      unknown: "Something went wrong on Greg's end. Try again?",
    } satisfies Record<GregNote, string>,
  },
} as const;

export type GregCopy = (typeof gregCopy)[Locale];

/* --------------------------------------------------------------------
   Renderização segura.

   O texto vem de um modelo de linguagem e vai para dangerouslySetInnerHTML.
   Duas travas: escapa HTML primeiro, e SÓ vira link o que aponta para o
   próprio site ou para o e-mail dela. Sem isso, uma injection bem-sucedida
   poderia renderizar um link de phishing dentro do portfólio.
   -------------------------------------------------------------------- */

const MAILTO = `mailto:${SITE.email}`;
const CAMINHO_OK = /^\/[A-Za-z0-9/_-]*$/;

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string
  );
}

function safeLink(href: string, label: string) {
  const h = href.trim();
  if (h.startsWith("mailto:")) {
    return h === MAILTO ? `<a href="${MAILTO}">${label}</a>` : label;
  }
  const rel = h
    .replace(/^https?:\/\/(www\.)?caja\.work/i, "")
    .replace(/^(www\.)?caja\.work/i, "");
  return CAMINHO_OK.test(rel) ? `<a href="${rel}">${label}</a>` : label;
}

/** Markdown mínimo → HTML, com destinos restritos. */
export function gregToHtml(texto: string): string {
  let t = escapeHtml(texto.trim());
  t = t.replace(/\[([^\]]{1,120})\]\(([^)\s]{1,200})\)/g, (_, l, h) => safeLink(h, l));
  t = t.replace(/`(\/[A-Za-z0-9/_-]*)`/g, (_, p) => safeLink(p, p));
  t = t.replace(/(^|[\s(])(\/[a-z0-9][a-z0-9/_-]*)/g, (_, pre, p) => pre + safeLink(p, p));
  t = t.replace(/\b((?:https?:\/\/)?(?:www\.)?caja\.work(\/[A-Za-z0-9/_-]*)?)/gi, (m) =>
    safeLink(m, m.replace(/^https?:\/\//, ""))
  );
  t = t.replace(/\*\*([^*]{1,200})\*\*/g, "<strong>$1</strong>");
  return t
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/\n/g, "<br/>")}</p>`)
    .join("");
}

/* --------------------------------------------------------------------
   Transporte: consome o SSE do Worker e entrega pedaços de texto.
   -------------------------------------------------------------------- */

export interface GregStreamHandlers {
  onDelta: (texto: string) => void;
  onHalt: (code: GregHalt) => void;
  onNote: (code: GregNote) => void;
}

export async function streamGreg(
  messages: GregMessage[],
  locale: Locale,
  h: GregStreamHandlers,
  signal?: AbortSignal
): Promise<string> {
  let acumulado = "";
  let res: Response;

  try {
    res = await fetch(GREG_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages, lang: locale }),
      signal,
    });
  } catch {
    h.onNote("rede");
    return "";
  }

  if (res.status === 429) { h.onNote("rate_limited"); return ""; }
  if (!res.ok || !res.body) {
    let code = "unknown";
    try { code = ((await res.json()) as { error?: string }).error ?? "unknown"; } catch {}
    if (code === "conversa longa demais") h.onHalt("long");
    else if (isHalt(code)) h.onHalt(code);
    else h.onNote(isNote(code) ? code : "unknown");
    return "";
  }

  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });

    let i: number;
    while ((i = buf.search(/\r?\n\r?\n/)) !== -1) {
      const bloco = buf.slice(0, i);
      buf = buf.slice(i).replace(/^\r?\n\r?\n/, "");
      for (const linha of bloco.split(/\r?\n/)) {
        if (!linha.startsWith("data:")) continue;
        let ev: { type?: string; text?: string; code?: string };
        try { ev = JSON.parse(linha.slice(5).trim()); } catch { continue; }

        if (ev.type === "delta" && ev.text) {
          acumulado += ev.text;
          h.onDelta(acumulado);
        } else if (ev.type === "error") {
          const code = ev.code ?? "unknown";
          if (isHalt(code)) h.onHalt(code);
          else h.onNote(isNote(code) ? code : "unknown");
        }
      }
    }
  }

  if (!acumulado.trim()) h.onNote("vazio");
  return acumulado;
}

const HALTS: readonly string[] = ["quota_exhausted", "auth", "model_not_found", "long"];
const NOTES: readonly string[] = ["rate_limited", "overloaded", "upstream", "timeout", "rede", "vazio", "unknown"];
function isHalt(c: string): c is GregHalt { return HALTS.includes(c); }
function isNote(c: string): c is GregNote { return NOTES.includes(c); }

/* Rota descartável só para inspecionar o Greg no design NOVO.

   Os tokens abaixo são os de project/assets/styles.css (o handoff).
   Estão escopados aqui porque o globals.css do next-app ainda tem a paleta
   antiga — quando o HANDOFF/01 for aplicado, este bloco <style> some e o
   componente passa a herdar do :root normalmente.

   Tipografia: o design pede Geist, que ainda não está carregada (HANDOFF/02).
   Cai no system-ui — serve pra julgar cor, espaço e hierarquia, não o desenho
   da letra. */
import { GregSidekick } from "@/components/GregSidekick";

export const metadata = { title: "Greg — preview" };

const TOKENS_DO_DESIGN_NOVO = `
  .greg-preview {
    --bg: #FAFAF7;
    --ink: #0F0F0F;
    --ink-soft: #1A1A1A;
    --mid: #6B6B6B;
    --rule: #E8E8E5;
    --rule-strong: #D4D4D0;
    --hover: #2A2A2A;
    --accent: #0F0F0F;
    --font-display: "Geist", system-ui, sans-serif;
    --font-body: "Geist", system-ui, sans-serif;
    --font-mono: "Geist Mono", ui-monospace, monospace;
    --fs-h1: clamp(40px, 5vw, 72px);
    --fs-h3: clamp(22px, 1.8vw, 28px);
    --fs-body: 17px;
    --fs-small: 14px;
    --fs-micro: 12px;
    --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
    --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
    --gutter: clamp(20px, 4vw, 64px);
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font-body);
    min-height: 100vh;
  }
  .greg-preview .eyebrow {
    font-family: var(--font-mono); font-size: var(--fs-micro);
    letter-spacing: .06em; text-transform: uppercase; color: var(--mid);
  }
  .greg-preview h1 {
    font-family: var(--font-display); font-size: var(--fs-h1);
    font-weight: 500; line-height: 1.03; letter-spacing: -0.02em;
    margin: 14px 0 28px; color: var(--ink);
  }
  .greg-preview p.lead { font-size: var(--fs-body); line-height: 1.6; color: var(--mid); max-width: 58ch; }
  .greg-preview hr { border: 0; border-top: 1px solid var(--rule); margin: 56px 0; }
`;

export default function GregPreview() {
  return (
    <div className="greg-preview">
      <style dangerouslySetInnerHTML={{ __html: TOKENS_DO_DESIGN_NOVO }} />
      <main style={{ maxWidth: 1000, margin: "0 auto", padding: "120px var(--gutter) 160px" }}>
        <p className="eyebrow">preview · design novo</p>
        <h1>Desenhando ferramentas que as pessoas realmente usam.</h1>
        <p className="lead">
          Nos últimos 9 anos venho desenhando produtos para times de SaaS e fintech — do
          zero‑a‑um a plataformas maduras que precisam de um segundo fôlego.
        </p>
        <hr />
        <p className="eyebrow">o Greg abre no canto inferior direito</p>
      </main>
      <GregSidekick locale="pt" />
    </div>
  );
}

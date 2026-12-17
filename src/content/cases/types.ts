/* Template das páginas de case (Figma "Index / EN", nó 50:6640).
   Todo case usa a mesma estrutura: cabeçalho, ficha (papel, time…),
   imagem de destaque e seções numeradas (01 · …) feitas de blocos.
   Cada case escolhe quais blocos usar dentro de cada seção. */

/** Imagem ou vídeo. Sem src nem video, vira um placeholder cinza
    (útil enquanto a imagem final não existe). */
export interface CaseMedia {
  src?: string;
  video?: string;
  videoWebm?: string;
  poster?: string;
  /** Legenda exibida abaixo da mídia */
  caption?: string;
  /** Texto alternativo; se faltar, usa a legenda */
  alt?: string;
  /** Proporção, ex.: "1920 / 1080" (padrão) ou "3576 / 2933" */
  aspectRatio?: string;
  /** Mostra a imagem como foi exportada (a moldura já vem no arquivo),
      sem a borda branca, a sombra e o fundo do template */
  bare?: boolean;
  /** Vídeo em retrato (gravado no celular) */
  portrait?: boolean;
}

/** Texto corrido. Parágrafos separados por linha em branco;
    linhas que começam com "- " viram itens de lista. */
export interface TextBlock {
  type: "text";
  body: string;
}

/** Uma mídia (largura total) ou várias lado a lado */
export interface MediaBlock {
  type: "media";
  items: CaseMedia[];
  /** "phones": telas de celular estreitas, centralizadas.
      "portrait": vídeos em retrato, um por coluna, sem fundo */
  layout?: "phones" | "portrait";
}

/** Destaque: rótulo pequeno + frase grande em serifada */
export interface TakeawayBlock {
  type: "takeaway";
  label: string;
  text: string;
  /** Texto menor abaixo do destaque (ex.: a tradução de uma citação) */
  note?: string;
}

/** Subtítulo (DM Sans 20) + texto */
export interface SubsectionBlock {
  type: "subsection";
  title: string;
  body: string;
}

/** Cartões de métricas lado a lado */
export interface MetricsBlock {
  type: "metrics";
  items: { label: string; value: string }[];
}

/** Duas imagens sobrepostas com um divisor para arrastar (ex.: template × página final) */
export interface CompareBlock {
  type: "compare";
  left: CaseMedia;
  right: CaseMedia;
  leftLabel?: string;
  rightLabel?: string;
  caption?: string;
}

export type CaseBlock = TextBlock | MediaBlock | TakeawayBlock | SubsectionBlock | MetricsBlock | CompareBlock;

export interface CaseSection {
  /** Sem o número: "Context and stakes" vira "01 · Context and stakes" */
  title: string;
  blocks: CaseBlock[];
}

export interface CaseContent {
  /** Linha de tags acima do título: categoria • ano */
  category: string;
  /** Empresa e tipo de projeto (tags do topo do case) */
  company?: string;
  projectType?: string;
  year: string;
  client: string;
  title: string;
  /** Frase abaixo do título */
  subtitle: string;
  /** Ficha do projeto: Role, Team, Timeline, Platform… */
  meta: { label: string; value: string }[];
  hero: CaseMedia;
  sections: CaseSection[];
  /** Slugs dos cases em "More projects" (padrão: os outros cases) */
  related?: string[];
}

/* Site-level constants. Pull contact info from here, not hardcoded strings. */

export const SITE = {
  name: "Cajá",
  fullName: "Carolina Cajazeira",
  role: "Product Designer",
  email: "cajadesigner@gmail.com",
  emailAlt: "hi@caja.work",
  domain: "caja.work",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://caja.work",
  linkedin: "https://www.linkedin.com/in/carolinacajazeira/",
  whatsapp: "https://wa.me/5575991873532",
  whatsappLabel: "+55 75 9 9187-3532",
  x: "https://x.com/fyicarol",
  readcv: "https://read.cv/cajazeira",
  medium: "https://medium.com/@carolinacajazeira",
  github: "https://github.com/akacaja",
  // imagem de compartilhamento (LinkedIn etc.). Ao trocar a imagem, mude também o
  // nome do arquivo: as redes guardam a antiga em cache pelo endereço
  defaultOgImage: "/og-v2.png",
};

/** Imagem de compartilhamento padrão, para o openGraph de qualquer página */
export const OG_IMAGES = [{ url: SITE.defaultOgImage, width: 1200, height: 630, alt: `${SITE.fullName} — ${SITE.role}` }];

export const EXPERIENCE = [
  { role: "Product Designer", co: "Wave by Bemobi", period: "2026 — atual / present", tag: "BRAZIL · TELECOM", current: true },
  { role: "Freelance Partner Designer", co: "MapBiomas", period: "2024 — atual / present", tag: "BRAZIL · GEO", current: true, side: true },
  { role: "Product Designer", co: "Questrade Financial Group", period: "2022 — 2026", tag: "CANADA · FINTECH" },
  { role: "Product Designer", co: "Vizir Software Studio", period: "2021 — 2022", tag: "BRAZIL · AGENCY" },
  { role: "UI/UX Designer", co: "App2Sales", period: "2019 — 2021", tag: "BRAZIL · AGENCY" },
  { role: "UI/UX Designer", co: "Gerenciagram", period: "2018 — 2019", tag: "BRAZIL · SAAS" },
  { role: "UI/UX Designer Junior", co: "App2Sales", period: "2017 — 2018", tag: "BRAZIL · AGENCY" },
];

export const HOBBIES_PT = [
  { icon: "🏋️", name: "Musculação", body: "Disciplina semanal, ferro e progresso.", img: undefined as string | undefined },
  { icon: "🧘", name: "Pilates", body: "Corpo equilibrado, mente atenta.", img: undefined as string | undefined },
  { icon: "🚴", name: "Ciclismo", body: "Quilômetros de clareza.", img: undefined as string | undefined },
  { icon: "🐱", name: "Gatos", body: "Dois supervisores felinos.", img: undefined as string | undefined },
  { icon: "📚", name: "Leitura", body: "Ficção e ensaios sobre design, sempre.", img: undefined as string | undefined },
  { icon: "🍳", name: "Culinária", body: "Comida boa, mesa cheia, gente perto.", img: undefined as string | undefined },
];

export const HOBBIES_EN = [
  { icon: "🏋️", name: "Weight Training", body: "Weekly discipline, iron, progress.", img: undefined as string | undefined },
  { icon: "🧘", name: "Pilates", body: "Balanced body, attentive mind.", img: undefined as string | undefined },
  { icon: "🚴", name: "Cycling", body: "Kilometres of clarity.", img: undefined as string | undefined },
  { icon: "🐱", name: "Cats", body: "Two feline supervisors.", img: undefined as string | undefined },
  { icon: "📚", name: "Reading", body: "Fiction and design essays, always.", img: undefined as string | undefined },
  { icon: "🍳", name: "Cooking", body: "Good food, full table, people near.", img: undefined as string | undefined },
];

export const PRINCIPLES_PT = [
  { num: "01", title: "Visão estratégica", body: "Entender o problema antes de desenhar a solução." },
  { num: "02", title: "Execução técnica", body: "Pixel, código e sistema andam juntos." },
  { num: "03", title: "Comunicação", body: "Design é também a clareza de explicar o porquê." },
];

export const PRINCIPLES_EN = [
  { num: "01", title: "Strategic vision", body: "Understand the problem before designing the solution." },
  { num: "02", title: "Technical execution", body: "Pixel, code and system move together." },
  { num: "03", title: "Communication", body: "Design is also the clarity to explain why." },
];

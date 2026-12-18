/**
 * Todo o conteúdo da página fica aqui.
 * Para trocar um texto, link ou foto, edite só este arquivo.
 */

/**
 * Caminho em que a bio é publicada. Vazio = raiz do domínio.
 * Se for publicar em algo como site.com.br/bio, troque para "/bio":
 * todo arquivo de public/ passa a precisar deste prefixo (já é usado abaixo).
 */
export const basePath = "";

export const profile = {
  name: "Everton Mota",
  /** Prévia no WhatsApp e nas redes (a mesma foto do CPPEM). */
  photo: `${basePath}/everton.jpg`,
  description:
    "Mentor de futuros policiais. Colégio CPPEM, CPPEM Concursos, Mentoria Individual e o e-book gratuito Domínio Financeiro em um só lugar.",
};

/**
 * Rastreamento fixo da campanha, igual em todos os links da bio.
 * Os dados de cada visitante (fbclid, gclid, fbp, sck, external_id, nome, e-mail...)
 * não ficam aqui: são repassados no navegador, na hora do clique (ver lib/tracking.ts).
 */
export const campaignParams: Record<string, string> = {
  utm_source: "ig",
  utm_medium: "social",
  utm_campaign: "VENDAS | EVENTOS",
  utm_content: "link_in_bio",
  utm_term: "Instagram_Feed",
  utm_id: "120258756025160777",
  src: "v-victor",
};

/** Junta os parâmetros da campanha ao link de destino. */
function track(url: string) {
  const u = new URL(url);
  for (const [key, value] of Object.entries(campaignParams)) u.searchParams.set(key, value);
  return u.toString();
}

export type Network =
  | "instagram"
  | "youtube"
  | "tiktok"
  | "threads"
  | "facebook"
  | "linkedin"
  | "whatsapp";

export type FooterLink = {
  network: Network;
  label: string;
  handle: string;
  href: string;
};

export type Banner = {
  /** Nome do clique no Vercel Analytics. */
  event: string;
  /** Visual do card: Colégio (papel, azul e amarelo), CPPEM (preto e dourado) ou Domínio Financeiro (verde). */
  theme: "colegio" | "dark" | "financeiro";
  /** Logo do card. Quadrada: fica ao lado do nome; larga: fica acima dele. */
  logo?: { src: string; alt: string; width: number; height: number };
  /** Nome do produto, grande e em destaque. */
  brand?: string;
  eyebrow?: string;
  /** Cada item vira uma linha do título. */
  title: string[];
  text?: string;
  /** Etiquetas abaixo do título. */
  tags?: string[];
  cta: string;
  icon: "arrow" | "download";
  href: string;
  /** Uma foto; no estilo "mosaic", a primeira é a grande e as outras ficam ao lado. */
  photos: string[];
  /** "person": foto à direita, sumindo para a esquerda. "book": capa em pé, como um livro. "mosaic": 3 fotos. */
  photoStyle: "person" | "book" | "mosaic";
};

export type Hero = {
  event: string;
  badge: string;
  eyebrow: string;
  title: string;
  /** Trecho do título em dourado. */
  highlight: string;
  text: string;
  /** Aparecem do tablet para cima. */
  stats: { value: string; label: string }[];
  cta: string;
  href: string;
  photo: string;
};

/**
 * Banner largo do topo: a Mentoria Individual.
 * Textos e números tirados de individual.cppem.com.br.
 */
export const hero: Hero = {
  event: "mentoria_individual",
  badge: "Vagas limitadas",
  eyebrow: "Mentoria individual",
  title: "Vista a farda",
  highlight: "com direção.",
  text: "Um mentor ao vivo, todo mês, guiando o seu estudo até a aprovação.",
  stats: [
    { value: "15", label: "Concursos aprovados" },
    { value: "14K+", label: "Alunos aprovados" },
  ],
  cta: "Quero vestir a farda",
  href: track("https://individual.cppem.com.br/"),
  photo: `${basePath}/everton-mentoria-hero.jpg`,
};

/** Os cards da página. A ordem aqui é a ordem na página. */
export const banners: Banner[] = [
  {
    event: "colegio_cppem",
    theme: "colegio",
    logo: { src: `${basePath}/brasao-colegio.png`, alt: "", width: 160, height: 160 },
    brand: "Colégio CPPEM",
    // Chamada que está no ar no site do Colégio. Quando as matrículas fecharem, troque aqui.
    eyebrow: "Matrículas 2027 abertas",
    // Os pilares do colégio, como estão no site (colegio.cppem.com.br/sobre).
    title: ["Fé Cristã.", "Disciplina.", "Estabilidade.", "Liberdade."],
    cta: "Conheça o Colégio",
    icon: "arrow",
    href: track(
      "https://api.whatsapp.com/send/?phone=5581997076388&text=Ol%C3%A1%2C+gostaria+de+falar+sobre+o+Col%C3%A9gio+Cppem&type=phone_number&app_absent=0",
    ),
    photos: [`${basePath}/everton-colegio.jpg`],
    photoStyle: "person",
  },
  {
    event: "cppem_concursos",
    theme: "dark",
    logo: { src: `${basePath}/logo-cppem.png`, alt: "CPPEM", width: 420, height: 143 },
    brand: "Concursos Policiais",
    title: ["Sua farda começa", "na preparação."],
    cta: "Quero ser aprovado",
    icon: "arrow",
    href: track("https://pxa.cppem.com.br/lt/everton-contato-instagram"),
    photos: [`${basePath}/everton-concursos.jpg`],
    photoStyle: "person",
  },
  {
    event: "turmas_presenciais",
    theme: "dark",
    logo: { src: `${basePath}/leao-cppem.png`, alt: "", width: 140, height: 163 },
    brand: "Presencial",
    eyebrow: "Caruaru-PE",
    title: ["Estude presencial", "e vista a farda."],
    tags: ["Carreiras Policiais", "PMPE"],
    cta: "Ver turmas",
    icon: "arrow",
    href: track("https://cppem.com.br/presencial"),
    // A aula, a turma cheia e um aluno aprovado na formatura da PM.
    photos: [
      `${basePath}/presencial-aula.jpg`,
      `${basePath}/presencial-turma.jpg`,
      `${basePath}/presencial-aprovado.jpg`,
    ],
    photoStyle: "mosaic",
  },
  {
    event: "dominio_financeiro",
    theme: "financeiro",
    eyebrow: "E-book gratuito",
    title: ["Domínio", "Financeiro"],
    text: "Saia das dívidas, organize suas finanças e comece a construir patrimônio, mesmo ganhando pouco.",
    cta: "Baixar grátis",
    icon: "download",
    // Abre o e-book direto na página de materiais gratuitos do site (id do material no Notion).
    href: track("https://cppem.com.br/materiais-gratuitos?material=3aabbae8-074c-8082-bdc8-dc7547d1946b"),
    photos: [`${basePath}/ebook-dominio-financeiro.jpg`],
    photoStyle: "book",
  },
];

/** Assinatura do grupo no rodapé (logo branca com fundo transparente). */
export const group = {
  name: "Grupo Mota",
  logo: `${basePath}/grupo-mota.png`,
  logoWidth: 873,
  logoHeight: 225,
};

/**
 * Redes do rodapé. O Everton só tem Instagram próprio;
 * as demais são as do CPPEM (as mesmas do link.cppem.com.br/cppem).
 */
export const footerSocials: FooterLink[] = [
  {
    network: "instagram",
    label: "Instagram",
    handle: "@prof.evertonmota",
    href: track("https://www.instagram.com/prof.evertonmota/"),
  },
  {
    network: "youtube",
    label: "YouTube do CPPEM",
    handle: "@cppemconcursos",
    href: track("https://www.youtube.com/@cppemconcursos"),
  },
  {
    network: "tiktok",
    label: "TikTok do CPPEM",
    handle: "@cppemconcursos",
    href: track("https://www.tiktok.com/@cppemconcursos"),
  },
  {
    network: "threads",
    label: "Threads do CPPEM",
    handle: "@cppemconcursos",
    href: track("https://www.threads.net/@cppemconcursos"),
  },
  {
    network: "facebook",
    label: "Facebook do CPPEM",
    handle: "CPPEM Cursos Preparatórios",
    href: track("https://www.facebook.com/people/Cppem-Cursos-preparat%C3%B3rios/61550943416378/"),
  },
  {
    network: "linkedin",
    label: "LinkedIn do CPPEM",
    handle: "CPPEM",
    href: track("https://www.linkedin.com/company/cppem"),
  },
  {
    network: "whatsapp",
    label: "WhatsApp do CPPEM",
    handle: "(81) 7310-5354",
    href: track("https://wa.me/558173105354?text=Ol%C3%A1%21%20Vim%20pela%20bio%20do%20Everton%20Mota"),
  },
];

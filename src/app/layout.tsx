import type { Metadata, Viewport } from "next";
import { Manrope, Marcellus_SC, Mr_Dafoe } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { basePath, profile } from "@/data/links";
import "./globals.css";

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

/** Assinatura do topo: rubrica a pincel, marcada e inclinada. */
const signature = Mr_Dafoe({
  variable: "--font-signature-src",
  subsets: ["latin"],
  weight: "400",
});

/**
 * Fonte do nome "CPPEM" no rodapé: a gratuita mais próxima da fonte da marca.
 * Quando houver o arquivo oficial, coloque em src/fonts/ e use next/font/local
 * apontando a variável "--font-brand" do globals.css para ela.
 */
const brand = Marcellus_SC({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
});

const title = `${profile.name} | Links`;

/** Domínio da bio, para a prévia no WhatsApp achar a foto. Na Vercel vem sozinho. */
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: profile.description,
  openGraph: {
    title,
    description: profile.description,
    type: "profile",
    locale: "pt_BR",
    images: [{ url: profile.photo, width: 720, height: 720, alt: profile.name }],
  },
  twitter: {
    card: "summary",
    title,
    description: profile.description,
    images: [profile.photo],
  },
  icons: { icon: `${basePath}/icon.png`, apple: `${basePath}/icon.png` },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${signature.variable} ${brand.variable} antialiased`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

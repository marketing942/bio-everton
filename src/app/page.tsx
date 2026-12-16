import { NetworkIcon } from "@/components/NetworkIcon";
import { HeroBanner } from "@/components/HeroBanner";
import { PhotoBanner } from "@/components/PhotoBanner";
import { TrackedLink } from "@/components/TrackedLink";
import { banners, footerSocials, group, hero, profile } from "@/data/links";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      {/* Cabeçalho preto só com a assinatura, como no modelo de referência */}
      <header className="bg-black px-4 pb-3 pt-3 text-center">
        <h1 className="relative inline-block font-signature text-[42px] leading-none text-white sm:text-[50px]">
          {profile.name}
          {/* risco da rubrica, em dourado, cruzando por baixo do nome */}
          <svg
            aria-hidden
            viewBox="0 0 300 20"
            preserveAspectRatio="none"
            className="absolute -bottom-2 left-[4%] h-3 w-[96%] text-[#c9a86a]"
          >
            <path
              d="M2 15 C 70 8, 160 4, 298 2 L 296 6 C 170 8, 80 12, 4 18 Z"
              fill="currentColor"
            />
          </svg>
        </h1>
      </header>

      <main className="flex-1 bg-[linear-gradient(0deg,#5f5951_0%,#2a2723_38%,#090807_72%,#000_100%)] px-4 pb-14 pt-6 sm:px-6 sm:pt-10">
        <div className="mx-auto grid w-full max-w-[440px] gap-4 md:max-w-[1000px] md:grid-cols-2 md:gap-5">
          {/* Mentoria Individual: banner largo, ocupa a linha inteira */}
          <div className="rise md:col-span-2">
            <HeroBanner hero={hero} />
          </div>

          {banners.map((banner, i) => (
            <div
              key={banner.event}
              className="rise"
              style={{ animationDelay: `${80 + i * 70}ms` }}
            >
              <PhotoBanner banner={banner} preload={i < 2} />
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-black px-4 pb-8 pt-10 text-center">
        <nav aria-label="Redes sociais" className="flex flex-wrap justify-center gap-2.5 sm:gap-4">
          {footerSocials.map((link) => (
            <TrackedLink
              key={link.network}
              href={link.href}
              event={`footer_${link.network}`}
              aria-label={`${link.label}: ${link.handle}`}
              title={link.label}
              className="grid size-10 place-items-center sm:size-12 rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white hover:text-black active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <NetworkIcon network={link.network} className="size-5" />
            </TrackedLink>
          ))}
        </nav>
        <div className="mt-10 flex items-center justify-center gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-white/70">
            Grupo
          </span>
          <span aria-hidden className="h-8 w-px bg-white/30" />
          <span className="font-brand text-[30px] leading-none tracking-[0.02em] text-white [-webkit-text-stroke:0.6px_white]">
            {group.name}
          </span>
        </div>
        <p className="mt-5 text-xs text-white/45">
          © {group.name} · Todos os direitos reservados
        </p>
      </footer>
    </div>
  );
}

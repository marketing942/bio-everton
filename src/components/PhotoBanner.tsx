import Image from "next/image";
import { FaArrowRight, FaDownload } from "react-icons/fa6";
import type { Banner } from "@/data/links";
import { TrackedLink } from "./TrackedLink";

const themes = {
  /** Papel claro com azul-marinho e amarelo, como o site do Colégio. */
  colegio: {
    card: "bg-[linear-gradient(120deg,#f7f4ec_0%,#e9eef8_100%)] ring-[#f2b705]/70 hover:ring-[#0b1e4a]/60",
    fade: "from-[#0b1e4a]/20",
    eyebrow: "text-[#0b1e4a] bg-[#f6b90f] rounded-full px-2.5 py-1 self-start whitespace-nowrap tracking-[0.1em]!",
    brand: "text-[#0b1e4a]",
    title: "text-[#0b1e4a]",
    text: "text-[#334155]",
    tag: "bg-white/70 text-[#0b1e4a] ring-[#0b1e4a]/15",
    cta: "bg-gradient-to-b from-[#0f2a66] to-[#0b1e4a] text-[#ffd257] shadow-[0_6px_18px_-6px_rgba(11,30,74,.7)]",
  },
  /** Preto com dourado, a identidade do CPPEM. */
  dark: {
    card: "bg-[#0d0c0b] ring-[#c9a86a]/40 hover:ring-[#c9a86a]/80",
    fade: "from-black/60",
    eyebrow: "text-[#d8b878]",
    brand: "bg-gradient-to-b from-[#f6e2b3] to-[#c9a35b] bg-clip-text text-transparent",
    title: "text-white",
    text: "text-white/80",
    tag: "bg-black/40 text-[#f0dcb0] ring-[#c9a86a]/45",
    cta: "bg-gradient-to-b from-[#f0d391] to-[#c9a35b] text-[#1a1408] shadow-[0_6px_18px_-6px_rgba(201,163,91,.8)]",
  },
  /** Verde da capa do e-book Domínio Financeiro. */
  financeiro: {
    card: "bg-[radial-gradient(70%_90%_at_85%_50%,rgba(120,255,170,.22),transparent_70%),linear-gradient(120deg,#06301b_0%,#0b4a2a_50%,#14814a_100%)] ring-[#2fbf6c]/50 hover:ring-[#2fbf6c]",
    fade: "from-black/25",
    eyebrow: "text-[#0b4a2a] bg-white rounded-full px-2.5 py-1 self-start",
    brand: "text-white",
    title: "text-white",
    text: "text-white/85",
    tag: "bg-white/10 text-white ring-white/25",
    cta: "bg-white text-[#0b4a2a] shadow-[0_6px_18px_-6px_rgba(0,0,0,.6)]",
  },
};

/** Banner com foto à direita, texto e botão à esquerda. */
export function PhotoBanner({
  banner,
  preload = false,
}: {
  banner: Banner;
  preload?: boolean;
}) {
  const t = themes[banner.theme];
  const Icon = banner.icon === "download" ? FaDownload : FaArrowRight;
  const squareLogo = banner.logo ? banner.logo.width / banner.logo.height < 1.3 : false;
  const brandName = banner.brand && (
    <p
      className={`font-extrabold uppercase leading-[0.95] tracking-[0.03em] ${squareLogo ? "text-[19px] sm:text-[26px]" : "text-[18px] sm:text-[24px]"} ${t.brand}`}
    >
      {banner.brand}
    </p>
  );

  return (
    <TrackedLink
      href={banner.href}
      event={banner.event}
      aria-label={`${banner.brand ? banner.brand + ": " : ""}${banner.title.join(" ")} ${banner.cta}`}
      className={`group relative block h-[250px] overflow-hidden rounded-3xl shadow-[0_18px_40px_-14px_rgba(0,0,0,.85)] ring-1 transition duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-[290px] md:h-[310px] ${t.card}`}
    >
      {banner.photoStyle === "mosaic" ? (
        /* 3 fotos: a grande à esquerda e duas empilhadas à direita, sumindo para o texto */
        <div className="absolute inset-y-0 right-0 grid w-[60%] grid-cols-[1.35fr_1fr] grid-rows-2 gap-1 [mask-image:linear-gradient(to_right,transparent_0%,black_32%)]">
          {banner.photos.slice(0, 3).map((src, i) => (
            <div
              key={src}
              className={`relative overflow-hidden ${i === 0 ? "row-span-2" : ""}`}
            >
              <Image
                src={src}
                alt=""
                fill
                preload={preload}
                sizes={i === 0 ? "(min-width: 768px) 200px, 35vw" : "(min-width: 768px) 150px, 25vw"}
                className="object-cover transition duration-500 group-hover:scale-[1.05]"
              />
            </div>
          ))}
        </div>
      ) : banner.photoStyle === "person" ? (
        <div className="absolute inset-y-0 right-0 w-[58%] [mask-image:linear-gradient(to_right,transparent_0%,black_40%)]">
          <Image
            src={banner.photos[0]}
            alt=""
            fill
            preload={preload}
            sizes="(min-width: 768px) 300px, 58vw"
            className="object-cover object-[center_15%] transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div className="absolute right-[6%] top-1/2 aspect-[493/662] w-[33%] max-w-[170px] -translate-y-1/2 rotate-[4deg] overflow-hidden rounded-r-lg rounded-l-sm shadow-[-10px_18px_36px_rgba(0,0,0,.55)] ring-1 ring-white/15 transition duration-300 group-hover:rotate-[1deg] group-hover:scale-[1.03]">
          <Image
            src={banner.photos[0]}
            alt=""
            fill
            preload={preload}
            sizes="170px"
            className="object-cover"
          />
          {/* lombada do livro */}
          <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.35)_0,rgba(255,255,255,.18)_3%,transparent_8%)]" />
        </div>
      )}
      <div
        className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${t.fade}`}
      />

      <div className="relative flex h-full max-w-[64%] flex-col justify-center p-5 sm:max-w-[60%] sm:p-7">
        {/* Logo quadrada + nome lado a lado; logo larga fica em cima do nome */}
        {banner.logo && squareLogo ? (
          <div className="mb-2 flex items-center gap-2.5">
            <Image
              src={banner.logo.src}
              alt={banner.logo.alt}
              width={banner.logo.width}
              height={banner.logo.height}
              className="h-10 w-auto shrink-0 sm:h-14"
            />
            {brandName}
          </div>
        ) : (
          <>
            {banner.logo && (
              <Image
                src={banner.logo.src}
                alt={banner.logo.alt}
                width={banner.logo.width}
                height={banner.logo.height}
                className="mb-1.5 h-5 w-auto self-start sm:h-7"
              />
            )}
            {brandName && <div className="mb-2">{brandName}</div>}
          </>
        )}
        {banner.eyebrow && (
          <p
            className={`text-[10px] font-bold uppercase tracking-[0.18em] sm:text-xs ${t.eyebrow}`}
          >
            {banner.eyebrow}
          </p>
        )}
        <p
          className={`mt-2 text-pretty font-extrabold leading-[1.06] tracking-tight ${banner.title.length > 3 ? "text-[21px] sm:text-[27px]" : "text-[23px] sm:text-[30px]"} ${t.title}`}
        >
          {banner.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        {banner.text && (
          <p
            className={`mt-2 text-pretty text-[12.5px] leading-snug sm:text-[14px] ${t.text}`}
          >
            {banner.text}
          </p>
        )}
        {banner.tags && (
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {banner.tags.map((tag) => (
              <li
                key={tag}
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 sm:text-[11px] ${t.tag}`}
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        <span
          className={`mt-3.5 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-[11.5px] font-extrabold uppercase tracking-wide transition group-hover:brightness-110 sm:text-sm ${t.cta}`}
        >
          {banner.cta}
          <Icon aria-hidden className="size-3" />
        </span>
      </div>
    </TrackedLink>
  );
}

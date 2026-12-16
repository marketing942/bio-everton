import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";
import type { Hero } from "@/data/links";
import { TrackedLink } from "./TrackedLink";

/**
 * Banner largo do topo (Mentoria Individual), no formato do banner principal do Itallo:
 * horizontal, foto à direita sumindo em degradê para o texto à esquerda.
 */
export function HeroBanner({ hero }: { hero: Hero }) {
  return (
    <TrackedLink
      href={hero.href}
      event={hero.event}
      aria-label={`${hero.eyebrow}: ${hero.title} ${hero.highlight} ${hero.cta}`}
      className="group relative block h-[250px] overflow-hidden rounded-3xl bg-[#0d0c0b] shadow-[0_18px_40px_-14px_rgba(0,0,0,.85)] ring-1 ring-[#c9a86a]/40 transition duration-200 hover:ring-[#c9a86a]/80 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-[290px] md:h-[320px]"
    >
      <div className="absolute inset-y-0 right-0 w-[60%] [mask-image:linear-gradient(to_right,transparent_0%,black_40%)] md:w-[46%]">
        <Image
          src={hero.photo}
          alt=""
          fill
          preload
          sizes="(min-width: 768px) 460px, 60vw"
          className="object-cover object-[center_12%] transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      <div className="relative flex h-full max-w-[60%] flex-col justify-center p-5 sm:max-w-[60%] sm:p-8 md:max-w-[58%]">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#c9a86a] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#1a1408] sm:text-[10px]">
          <span className="size-1.5 animate-pulse rounded-full bg-[#7a1d12]" />
          {hero.badge}
        </span>
        {/* o nome do produto, grande e dourado, para ser a primeira coisa lida */}
        <p className="mt-2 bg-gradient-to-b from-[#f6e2b3] to-[#c9a35b] bg-clip-text text-[17px] font-extrabold uppercase leading-none tracking-[0.06em] text-transparent sm:text-[24px] md:text-[28px]">
          {hero.eyebrow}
        </p>

        <p className="mt-2 text-pretty text-[23px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[32px]">
          {hero.title}{" "}
          <span className="bg-gradient-to-b from-[#f6e2b3] to-[#c9a35b] bg-clip-text text-transparent">
            {hero.highlight}
          </span>
        </p>
        <p className="mt-2 text-pretty text-[13px] leading-snug text-white/80 sm:text-[15px]">
          {hero.text}
        </p>

        {/* números da mentoria: só a partir do tablet, para o card continuar baixo no celular */}
        <dl className="mt-3 hidden gap-5 sm:flex">
          {hero.stats.map((s) => (
            <div key={s.label} className="flex items-baseline gap-1.5">
              <dd className="bg-gradient-to-b from-[#f6e2b3] to-[#c9a35b] bg-clip-text text-[20px] font-extrabold leading-none text-transparent">
                {s.value}
              </dd>
              <dt className="text-[10px] font-semibold uppercase leading-tight tracking-wide text-white/55">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>

        <span className="mt-4 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-[#f0d391] to-[#c9a35b] px-3.5 py-2 text-[11.5px] font-extrabold uppercase tracking-wide text-[#1a1408] shadow-[0_6px_18px_-6px_rgba(201,163,91,.8)] transition group-hover:brightness-110 sm:text-sm">
          {hero.cta}
          <FaArrowRight aria-hidden className="size-3" />
        </span>
      </div>
    </TrackedLink>
  );
}

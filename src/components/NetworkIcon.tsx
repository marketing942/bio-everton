import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaThreads,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import type { Network } from "@/data/links";

const icons: Record<Network, IconType> = {
  instagram: FaInstagram,
  youtube: FaYoutube,
  tiktok: FaTiktok,
  threads: FaThreads,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  whatsapp: FaWhatsapp,
};

export function NetworkIcon({
  network,
  className,
}: {
  network: Network;
  className?: string;
}) {
  const Icon = icons[network];
  return <Icon aria-hidden className={className} />;
}

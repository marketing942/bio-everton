"use client";

import { track } from "@vercel/analytics";
import type { ComponentProps } from "react";

type Props = ComponentProps<"a"> & { event: string };

/** Link externo que registra o clique no Vercel Analytics. */
export function TrackedLink({ event, onClick, ...props }: Props) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      onClick={(e) => {
        track("link_click", { link: event });
        onClick?.(e);
      }}
    />
  );
}

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

function bersihkan(path: string): string {
  const tanpaHash = path.split("#")[0].split("?")[0];
  if (!tanpaHash) return "";
  return tanpaHash.length > 1 ? tanpaHash.replace(/\/+$/, "") : tanpaHash;
}

/**
 * Link internal yang memberi sinyal ke PageTransition lewat event kustom
 * sebelum navigasi. Tetap <a href> asli, jadi modifier key, klik tengah,
 * copy link, dan prefetch tetap bekerja.

 */
export function TransitionLink({ href, onClick, ...rest }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === "_blank"
    ) {
      return;
    }
    if (!href.startsWith("/") || href.startsWith("//")) return;

    const tujuan = bersihkan(href) || bersihkan(pathname);
    if (tujuan === bersihkan(pathname)) return; // anchor / halaman sama: biarkan native

    window.dispatchEvent(new CustomEvent("page-transition:start"));
    router.push(href);
    event.preventDefault();
  };

  return <Link href={href} onClick={handleClick} {...rest} />;
}
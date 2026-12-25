"use client";

import { usePathname } from "next/navigation";
import { TransitionLink } from "./link-transition";

/**
 * Peta rute ID <-> EN. Segmen rute berbeda:
 * /karya <-> /en/work, /catatan <-> /en/notes, /sertifikat <-> /en/certificates.

 */
function pasangan(pathname: string, en: boolean): string {
  if (en) {
    const rest = pathname.replace(/^\/en(?=\/|$)/, "");
    if (rest === "" || rest === "/") return "/";
    if (rest === "/work") return "/karya";
    if (rest === "/notes") return "/catatan";
    if (rest === "/certificates") return "/sertifikat";
    if (rest.startsWith("/work/")) return `/karya/${rest.slice("/work/".length)}`;
    return rest;
  }
  if (pathname === "/" || pathname === "") return "/en";
  if (pathname === "/karya") return "/en/work";
  if (pathname.startsWith("/karya/")) return `/en/work/${pathname.slice("/karya/".length)}`;
  if (pathname === "/catatan") return "/en/notes";
  if (pathname === "/sertifikat") return "/en/certificates";
  return `/en${pathname}`;
}

export function LangToggle() {
  const pathname = usePathname();
  const en = pathname === "/en" || pathname.startsWith("/en/");
  const counterpart = pasangan(pathname, en);

  return (
    <div
      role="group"
      aria-label="Bahasa / Language"
      className="flex items-center rounded-full border border-line p-1"
    >
      <TransitionLink
        href={en ? counterpart : pathname}
        hrefLang="id"
        lang="id"
        aria-current={!en ? "page" : undefined}
        className={`meta-label grid h-9 min-w-11 place-items-center rounded-full px-3 transition-colors duration-[160ms] ease-out ${
          !en ? "bg-surface-2 text-text" : "text-muted hover:text-text"
        }`}
      >
        ID
      </TransitionLink>
      <TransitionLink
        href={en ? pathname : counterpart}
        hrefLang="en"
        lang="en"
        aria-current={en ? "page" : undefined}
        className={`meta-label grid h-9 min-w-11 place-items-center rounded-full px-3 transition-colors duration-[160ms] ease-out ${
          en ? "bg-surface-2 text-text" : "text-muted hover:text-text"
        }`}
      >
        EN
      </TransitionLink>
    </div>
  );
}
"use client";

import { usePathname } from "next/navigation";

export function LangToggle() {
  const pathname = usePathname();
  const en = pathname === "/en" || pathname.startsWith("/en/");
  // Route detail berbeda per bahasa: ID /karya/<slug> <-> EN /en/work/<slug>.
  const counterpart = en
    ? pathname.replace(/^\/en\/work(?=\/|$)/, "/karya").replace(/^\/en(?=\/|$)/, "") || "/"
    : pathname.startsWith("/karya/")
      ? `/en/work/${pathname.slice("/karya/".length)}`
      : `/en${pathname === "/" ? "" : pathname}`;
  return <div role="group" aria-label="Bahasa / Language" className="flex items-center rounded-full border border-line p-1"><a href={en ? counterpart : pathname} aria-current={!en ? "page" : undefined} className={`meta-label grid h-9 min-w-11 place-items-center rounded-full px-3 ${!en ? "bg-surface-2 text-text" : "text-muted"}`}>ID</a><a href={en ? pathname : counterpart} aria-current={en ? "page" : undefined} className={`meta-label grid h-9 min-w-11 place-items-center rounded-full px-3 ${en ? "bg-surface-2 text-text" : "text-muted"}`}>EN</a></div>;
}

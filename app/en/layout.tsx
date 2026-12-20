import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getSite } from "@/lib/content";

export function generateMetadata(): Metadata {
  const site = getSite();
  return {
    title: { default: `${site.name} — ${site.role}`, template: `%s — ${site.name}` },
    description: site.positioning.en,
  };
}

export default function EnLayout({ children }: { children: ReactNode }) {
  return children;
}

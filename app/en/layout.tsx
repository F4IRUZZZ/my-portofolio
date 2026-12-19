import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { getSite } from "@/lib/content";

export function generateMetadata(): Metadata {
  const site = getSite();
  return {
    title: { default: `${site.name} — ${site.role}`, template: `%s — ${site.name}` },
    description: site.positioning.en,
  };
}

export default function EnLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header locale="en" />
      <main id="konten">{children}</main>
    </>
  );
}

import { Hero } from "@/components/hero";
import { HomeSections } from "@/components/home-sections";
import { getProjects, getSite } from "@/lib/content";

export default function EnglishHome() {
  const site = getSite();
  return <><Hero site={site} locale="en" /><HomeSections site={site} proyek={getProjects()} locale="en" /></>;
}

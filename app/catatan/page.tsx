import { NotesPage } from "@/components/resource-pages";
import { getProjects } from "@/lib/content";

export default function NotesRoute() {
  return <NotesPage projects={getProjects()} locale="id" />;
}

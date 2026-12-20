import { NotesPage } from "@/components/resource-pages";
import { getProjects } from "@/lib/content";

export default function EnglishNotesRoute() {
  return <NotesPage projects={getProjects()} locale="en" />;
}

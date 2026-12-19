import ProjectPage from "../../../karya/[slug]/page";
export default function EnglishProjectPage(props: { params: { slug: string } }) { return <ProjectPage {...props} searchParams={{ locale: "en" }} />; }

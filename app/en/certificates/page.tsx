import { CertificatesPage } from "@/components/resource-pages";
import { getSite } from "@/lib/content";

export default function EnglishCertificatesRoute() {
  return <CertificatesPage site={getSite()} locale="en" />;
}

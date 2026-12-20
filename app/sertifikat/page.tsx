import { CertificatesPage } from "@/components/resource-pages";
import { getSite } from "@/lib/content";

export default function CertificatesRoute() {
  return <CertificatesPage site={getSite()} locale="id" />;
}

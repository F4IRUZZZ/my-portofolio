const TECH = ['FULLSTACK WEB', 'NEXT.JS & TYPESCRIPT', 'PHP & MYSQL CRUD', 'AI CLASSIFICATION', 'SMKN 10 SURABAYA', '2× LKS AI SURABAYA 2026', 'ITS & PT. DAKSA INTERN'];
const PROJECTS = ['LAYANAN KTM ITS', 'FAMVAULT FINANCE', 'IZIN SATSET', 'DEV CENTER', 'KEDAI SERUNI', 'BENTENG NUSANTARA 3D', 'ULAR TANGGA 3D', 'MOTION REEL 3D', 'OPEN TO PART-TIME & INTERNSHIPS', 'SURABAYA, ID'];

export default function Marquee({ variant }: { variant: 'tech' | 'projects' }) {
  const tech = variant === 'tech';
  const items = tech ? TECH : PROJECTS;
  return (
    <div className={`border-b border-dark-outline-variant ${tech ? 'bg-dark-surface-low' : 'bg-dark-surface'} py-3 overflow-hidden marquee-wrap`}>
      <div className={`${tech ? 'marquee-track' : 'marquee-track-reverse'} flex items-center gap-8 font-mono text-mono-sm uppercase text-dark-outline`}>
        {[...items, ...items].flatMap((item, i) => [
          <span key={`item-${i}`} className="marquee-item">{item}</span>,
          <span key={`dot-${i}`} className="marquee-dot text-dark-accent">•</span>,
        ])}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [displayPath, setDisplayPath] = useState(pathname);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (pathname !== displayPath) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setDisplayPath(pathname);
        setIsTransitioning(false);
      }, 320);
      return () => clearTimeout(timer);
    }
  }, [pathname, displayPath]);

  return (
    <div className={`page-transition-wrapper ${isTransitioning ? "is-exiting" : "is-entering"}`}>
      {children}
    </div>
  );
}

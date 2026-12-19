import { ArrowUpRight } from "lucide-react";

export function ArrowLink({ href, children, secondary = false }: Readonly<{ href: string; children: React.ReactNode; secondary?: boolean }>) {
  return (
    <a className={`cta-link${secondary ? " cta-link--secondary" : ""}`} href={href === "#contact" ? "/inquiry" : href}>
      <span>{children}</span>
      <span className="cta-link__icon" aria-hidden="true"><ArrowUpRight /></span>
    </a>
  );
}

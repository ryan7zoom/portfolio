import { ArrowUpRight, FileText, Github } from "lucide-react";
import { LINKS } from "@/lib/constants";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="wrap nav">
        <a className="brand" href="#top" aria-label="Yeasin Mehadhi, back to top">
          Yeasin Mehadhi
        </a>

        <nav className="nav-links" aria-label="Section links">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="icon-link"
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <Github size={18} aria-hidden="true" />
          </a>
          <a
            className="nav-cv"
            href={LINKS.cv}
            target="_blank"
            rel="noreferrer"
          >
            <FileText size={14} aria-hidden="true" />
            CV
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Info, Calendar, Handshake, Users, Briefcase, ChevronRight, Menu, X } from "lucide-react";
import useIntroDone from "./useIntroDone";
import s from "./Chrome.module.css";

// Add Gallery here once app/gallery exists.
const LINKS = [
  ["Home", "/", Home], ["About", "/about", Info], ["Events", "/events", Calendar],
  ["Sponsors", "/sponsors", Handshake], ["Teams", "/teams", Users], ["IAM", "/iam", Briefcase],
];

export default function Navbar() {
  const path = usePathname();
  const done = useIntroDone(path);
  const [open, setOpen] = useState(false);
  if (!done) return null;

  return (
    <>
      <button className={s.burger} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open && <div className={s.scrim} onClick={() => setOpen(false)} />}
      <nav className={s.rail} data-open={open} aria-label="Main">
        <div className={s.links}>
          {LINKS.map(([name, href, Icon]) => (
            <Link key={href} href={href} title={name} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>
              <Icon size={20} />
              <span>{name}</span>
            </Link>
          ))}
        </div>
        <button className={s.expand} aria-label={open ? "Collapse menu" : "Expand menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <ChevronRight size={18} />
        </button>
      </nav>
    </>
  );
}

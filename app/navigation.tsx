"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Brand, Icon, SocialLink } from "./ui";

const links = [["/", "Início"], ["/processo", "Como funciona"], ["/orcamento", "Orçamento"], ["/contato", "Contato"]];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return <header className="topbar">
    <Brand />
    <button type="button" className="menu-toggle" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}><Icon name="menu" /></button>
    <nav id="site-navigation" aria-label="Navegação principal" className={open ? "nav open" : "nav"}>
      {links.map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
    <SocialLink className="social-nav"><Icon name="instagram" /> Instagram</SocialLink>
  </header>;
}

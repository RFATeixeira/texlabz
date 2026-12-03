import type { Metadata } from "next";
import Navigation from "./navigation";
import { Brand, brandLogo, delivery, Icon, SocialLink } from "./ui";
import "@fontsource-variable/comfortaa";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: { url: brandLogo, type: "image/svg+xml", sizes: "any" } },
  title: { default: "TexLabz — Estúdio de impressão 3D", template: "%s | TexLabz" },
  description: "Conheça a TexLabz, explore ideias para impressão 3D e saiba como solicitar um orçamento.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="pt-BR">
    <body>
      <div className="ambient" aria-hidden="true"><i /><i /><i /></div>
      <div className="shell">
        <Navigation />
        {children}
        <footer className="footer">
          <Brand />
          <span className="delivery"><Icon name="pin" /> {delivery}</span>
          <SocialLink className="social-nav"><Icon name="instagram" /> @texlabz</SocialLink>
        </footer>
      </div>
    </body>
  </html>;
}

import Image from "next/image";
import Link from "next/link";

export const brandLogo = "/logo-tex-ciano.svg";

export const instagram = "https://www.instagram.com/texlabz/";
export const delivery = "Entrega somente em Umuarama-PR";
export const direct = "https://ig.me/m/texlabz";

const paths = {
  cube: "M12 2 21 7v10l-9 5-9-5V7l9-5Zm0 10 9-5M12 12 3 7m9 5v10M7.5 4.5l9 5",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01",
  external: "M6 18 18 6M8 6h10v10",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  layers: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5",
  message: "M20 11.5a8 8 0 0 1-8 8H4l1.6-3.2A8 8 0 1 1 20 11.5Z",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Zm-8-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  close: "M6 6l12 12M18 6 6 18",
  menu: "M4 7h16M4 12h16M4 17h16",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

export function Brand() {
  return <Link className="brand" href="/" aria-label="TexLabz, início"><span className="brand-mark"><Image src={brandLogo} alt="" width={29} height={33} unoptimized /></span><span>Tex<span>Labz</span></span></Link>;
}

export function SocialLink({ children, href = instagram, className = "button secondary" }: { children: React.ReactNode; href?: string; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<Icon name="external" /></a>;
}

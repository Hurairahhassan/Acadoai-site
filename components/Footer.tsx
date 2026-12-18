import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { fill, getNav, site } from "../content/pages";
import { href, t } from "../content/request";
import { FooterMascot } from "./FooterMascot";
import { PlatformIcon, stores } from "./ui";

const iconLink = "grid size-10 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition-colors hover:bg-sky hover:text-night focus-visible:outline-sky";

const socialIcons = {
  linkedin: { Icon: Linkedin, label: "LinkedIn" },
  facebook: { Icon: Facebook, label: "Facebook" },
  instagram: { Icon: Instagram, label: "Instagram" },
};
const socialName = (url: string) => new URL(url).hostname.replace(/^www\./, "").split(".")[0] as keyof typeof socialIcons;

export const Footer = () => {
  const c = t();
  const { common, footer } = c.ui;
  const nav = getNav(c);
  const columns = [
    { title: common.product, links: nav.product },
    { title: common.solutions, links: nav.solutions },
    {
      title: common.company,
      links: [
        { name: common.pricing, href: "/pricing" },
        { name: common.about, href: "/about" },
        { name: common.contact, href: "/contact" },
      ],
    },
  ];
  const legal = [
    { name: footer.privacy, href: "/privacy-policy" },
    { name: footer.terms, href: "/terms-and-conditions" },
    { name: footer.deleteAccount, href: "/delete-account" },
  ];
  return (
  <footer id="footer" className="bg-night text-white">
    <div className="container-x relative grid gap-12 pt-20 pb-8 lg:grid-cols-[1.2fr_repeat(3,1fr)] lg:pb-20">
      <div className="max-w-xs lg:rtl:pb-64">
        <Link href={href("/")} aria-label={common.homeLabel}>
          <Image src="/images/acado-edu-sys.svg" alt="AcadoAI" width={180} height={48} className="h-10 w-auto brightness-0 invert" />
        </Link>
        <p className="mt-6 leading-7 text-white/60">{footer.tagline}</p>
        <address className="mt-6 space-y-1 text-sm not-italic text-white/60">
          <a href={`mailto:${site.email}`} className="link-underline block w-fit hover:text-white">
            {site.email}
          </a>
          <a href={site.phoneHref} dir="ltr" className="link-underline block w-fit hover:text-white">
            {site.phone}
          </a>
        </address>
        <ul className="mt-6 flex flex-wrap gap-3 lg:gap-2 xl:gap-3">
          {site.socials.map((url) => {
            const { Icon, label } = socialIcons[socialName(url)];
            return (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={fill(footer.social, { network: label })}
                  className={`${iconLink} text-white/80`}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden />
                </a>
              </li>
            );
          })}
          {(["android", "ios"] as const).map((os) => {
            const store = stores[os];
            const label = `AcadoAI · ${store.platform} · ${c.ui.stores[store.top]} ${store.name}`;
            return (
              <li key={os}>
                <a
                  href={store.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={`${iconLink} ${os === "android" ? "text-[#3ddc84]" : "text-white"}`}
                >
                  <PlatformIcon os={os} className="size-6" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      {columns.map((col) => (
        <nav key={col.title} aria-label={col.title} className="max-lg:last-of-type:min-h-40 max-lg:last-of-type:pr-28">
          <p className="eyebrow mb-5 text-sky">{col.title}</p>
          <ul className="space-y-3 text-[15px] text-white/70">
            {col.links.map((l) => (
              <li key={l.href}>
                <Link href={href(l.href)} className="link-underline hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
      <FooterMascot />
    </div>
    <div className="border-t border-white/10">
      <div className="container-x flex flex-col gap-4 pt-8 pb-24 text-sm text-white/50 md:flex-row md:items-center md:justify-between min-[1720px]:pb-8">
        <p>© {new Date().getFullYear()} AcadoAI. {footer.rights}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {legal.map((l) => (
            <li key={l.href}>
              <Link href={href(l.href)} className="link-underline hover:text-white">
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </footer>
  );
};

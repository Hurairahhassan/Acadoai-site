import Image from "next/image";
import { ArrowUpRight, ScanLine } from "lucide-react";
import { t } from "../content/request";
import { PlatformIcon, stores } from "./ui";

function DownloadPhone({ os }: { os: keyof typeof stores }) {
  const store = stores[os];
  const android = os === "android";
  return (
    <a
      href={store.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`AcadoAI · ${store.platform} · ${t().ui.stores[store.top]} ${store.name}`}
      className="group relative w-full max-w-[260px] rounded-[2rem] bg-linear-to-br from-white via-steel to-sky p-[2px] shadow-[0_22px_44px_-12px_#02082f] focus-visible:outline-sky focus-visible:outline-offset-8 sm:rounded-[2.625rem]"
    >
      <div className="rounded-[inherit] bg-[#080d22] p-1 sm:p-1.5">
        <div className="flex flex-col items-center rounded-[1.625rem] bg-white px-2 pt-2 pb-2 sm:rounded-[2.125rem] sm:px-4 sm:pt-3">
          <span aria-hidden className={`h-2.5 rounded-full bg-[#080d22] sm:h-3 ${android ? "aspect-square" : "w-1/3"}`} />
          <span dir="ltr" className="my-3 flex items-center gap-1.5 font-display text-lg font-semibold text-ink sm:my-5 sm:gap-2 sm:text-2xl">
            <PlatformIcon os={os} className={`size-6 sm:size-8 ${android ? "text-[#20b870]" : ""}`} />
            {store.platform}
          </span>
          <div className={`relative w-full ${android ? "text-emerald-500" : "text-brand"}`}>
            <Image src={`/images/${os}-qr.svg`} alt="" width={216} height={216} unoptimized className="h-auto w-full" />
            <Image src="/images/acado-icon.svg" alt="" width={48} height={48} unoptimized className="absolute top-1/2 left-1/2 w-[22%] -translate-1/2 rounded-[20%] bg-white p-[1%]" />
            <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 w-full fill-none stroke-current" strokeWidth="1.6" strokeLinecap="round">
              <path d="M1 11V6Q1 1 6 1H11 M89 1H94Q99 1 99 6V11 M99 89V94Q99 99 94 99H89 M11 99H6Q1 99 1 94V89" />
            </svg>
          </div>
          <span className="mt-4 flex min-h-10 w-full items-center justify-center gap-1 rounded-xl bg-night text-xs font-semibold text-white transition-colors group-hover:bg-royal group-focus-visible:bg-royal sm:mt-6 sm:min-h-12 sm:gap-2 sm:text-base">
            {store.name}
            <ArrowUpRight aria-hidden className="size-4 transition-transform motion-safe:group-hover:-translate-y-0.5 sm:size-5" />
          </span>
          <span aria-hidden className="mt-3 h-1 w-1/3 rounded-full bg-night/80 sm:mt-4" />
        </div>
      </div>
    </a>
  );
}

export function MobileDownloads() {
  const c = t().ui.mobileDownloads;
  return (
    <section id="download" aria-labelledby="download-title" className="overflow-hidden bg-night py-16 text-white lg:py-20">
      <div className="container-x grid max-w-[84rem] items-center justify-items-center gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div className="relative z-10 max-w-lg text-center lg:text-start">
          <p dir="ltr" className="eyebrow inline-flex items-center gap-2 text-sky">
            <ScanLine aria-hidden className="size-5" /> Android &amp; iOS
          </p>
          <h2 id="download-title" className="mt-4 text-4xl leading-[1.06] font-semibold sm:text-5xl lg:text-6xl">{c.title}</h2>
          <p className="mt-5 text-lg leading-8 text-white/80 lg:max-w-sm">{c.lead}</p>
        </div>
        <div className="relative isolate flex w-full max-w-[712px] flex-col items-center gap-16 sm:flex-row sm:justify-between sm:gap-24">
          <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 h-[140%] w-[165%] -translate-1/2 rounded-full bg-[radial-gradient(ellipse,#354fc9_0%,transparent_70%)] sm:aspect-square sm:h-auto" />
          <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 aspect-square w-full -translate-1/2 rounded-full border border-sky/20 shadow-[0_0_0_52px_#90ceff0a,0_0_0_104px_#90ceff08]" />
          <DownloadPhone os="android" />
          <DownloadPhone os="ios" />
        </div>
      </div>
    </section>
  );
}

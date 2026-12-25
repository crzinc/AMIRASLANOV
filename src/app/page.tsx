"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { dict, getInitialLocale, localeLabels, locales, type Locale } from "@/lib/i18n";

const WA = "https://wa.me/994506590423";
const TG = "https://t.me/amramrslnv";
const EMAIL = "amramrslnv@gmail.com";
const SOCIAL = [
  ["Telegram", "https://t.me/amiraslanovdev"],
  ["Instagram", "https://www.instagram.com/amiraslanovdev/"],
  ["YouTube", "https://www.youtube.com/@amiraslanovdev"],
  ["TikTok", "https://www.tiktok.com/@amiraslanovdev"],
  ["Threads", "https://www.threads.com/@amiraslanovdev"],
  ["X", "https://x.com/amiraslanovdev"],
];

const PROJECTS = [
  {
    k: "moto",
    name: "YoldashMoto",
    href: "https://play.google.com/store/apps/details?id=app.yoldashmoto",
    img: { src: "/yoldashmoto.png", width: 432, height: 746 },
    tone: "bg-[#feca03] text-[#050a1e]",
    btn: "bg-[#050a1e] text-white",
    phone: true,
  },
  {
    k: "aca",
    name: "Control Academy",
    href: "https://control-academy.vercel.app",
    img: { src: "/control-academy.jpg", width: 1000, height: 1250 },
    tone: "bg-[#1746d1] text-white",
    btn: "bg-white text-[#0a1a4d]",
    phone: false,
  },
  {
    k: "agon",
    name: "Agon",
    href: null,
    img: { src: "/agon.png", width: 450, height: 902 },
    tone: "bg-[#d99a5b] text-[#1a1108]",
    btn: "",
    phone: true,
  },
];

export default function Home() {
  const [locale, setLocale] = useState<Locale>("ru");

  // Read saved/browser locale only after hydration so server HTML
  // and first client render always match ("ru").
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocale(getInitialLocale());
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const pick = (l: Locale) => {
    setLocale(l);
    try {
      window.localStorage.setItem("locale", l);
    } catch {}
  };

  const t = (k: string) => dict[locale][k] ?? k;
  const wa = `${WA}?text=${encodeURIComponent(t("msg"))}`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-[#fafaf9]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#top" className="text-[17px] font-extrabold tracking-tight">AMIRASLANOV</a>
          <nav className="hidden gap-7 text-[15px] font-medium text-neutral-700 md:flex">
            <a href="#projects" className="hover:text-black">{t("nav.projects")}</a>
            <a href="#orders" className="hover:text-black">{t("nav.orders")}</a>
            <a href="#contact" className="hover:text-black">{t("nav.contact")}</a>
          </nav>
          <div className="flex gap-1">
            {locales.map((l) => (
              <button
                key={l}
                onClick={() => pick(l)}
                aria-pressed={locale === l}
                className={`min-h-10 min-w-10 rounded-full text-[13px] font-bold ${
                  locale === l ? "bg-neutral-950 text-white" : "text-neutral-600 hover:text-black"
                }`}
              >
                {localeLabels[l]}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:pb-24 md:pt-24">
          <h1 className="display-tight max-w-4xl text-balance text-[46px] font-extrabold sm:text-[76px] lg:text-[96px]">
            {t("hero.title")}
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-[18px] leading-relaxed text-neutral-700 md:text-[21px]">
            {t("hero.sub")}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={wa} target="_blank" rel="noreferrer" className="rounded-full bg-neutral-950 px-7 py-4 text-center text-[16px] font-bold text-white hover:bg-neutral-800">
              {t("write")}
            </a>
            <a href="#projects" className="rounded-full border border-neutral-950 px-7 py-4 text-center text-[16px] font-bold hover:bg-neutral-950 hover:text-white">
              {t("hero.projects")}
            </a>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5">
          <h2 className="text-[32px] font-extrabold tracking-tight md:text-[44px]">{t("p.title")}</h2>
          <div className="mt-8 space-y-5">
            {PROJECTS.map((p) => (
              <article key={p.k} className={`grid overflow-hidden rounded-3xl md:h-[480px] md:grid-cols-2 ${p.tone}`}>
                <div className="flex flex-col items-start p-7 md:p-11">
                  <p className="text-[17px] font-bold">{p.name}</p>
                  <h3 className="mt-3 text-balance text-[30px] font-extrabold leading-[1.08] tracking-tight md:text-[40px]">{t(`${p.k}.t`)}</h3>
                  <p className="mt-4 max-w-md text-pretty text-[16.5px] leading-relaxed">{t(`${p.k}.d`)}</p>
                  <p className="mt-4 text-[15px] font-semibold">{t(`${p.k}.by`)}</p>
                  {p.href && (
                    <a href={p.href} target="_blank" rel="noreferrer" className={`mt-6 rounded-full px-6 py-3.5 text-[15px] font-bold hover:opacity-85 md:mt-auto ${p.btn}`}>
                      {t(`${p.k}.cta`)}
                    </a>
                  )}
                </div>
                <div className="flex h-[340px] justify-center overflow-hidden md:h-full md:pt-11">
                  <Image
                    {...p.img}
                    alt={p.name}
                    className={
                      p.phone
                        ? "h-auto w-[270px] self-start rounded-t-[36px] border-[8px] border-b-0 border-[#0b0d12] md:w-[310px]"
                        : "ml-7 h-auto w-full self-start rounded-tl-2xl md:ml-0"
                    }
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="orders" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:py-28">
          <h2 className="text-[32px] font-extrabold tracking-tight md:text-[44px]">{t("o.title")}</h2>
          <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-neutral-700">{t("o.sub")}</p>
          <ul className="mt-9 border-t border-stone-300">
            {[1, 2, 3].map((n) => (
              <li key={n} className="grid gap-1.5 border-b border-stone-300 py-6 md:grid-cols-[1.2fr_1.3fr_240px] md:items-baseline md:gap-8">
                <h3 className="text-[20px] font-bold">{t(`o.${n}.t`)}</h3>
                <p className="text-[16px] text-neutral-700">{t(`o.${n}.d`)}</p>
                <p className={n === 1 ? "text-[22px] font-extrabold md:text-right" : "text-[15px] text-neutral-700 md:text-right"}>{t(`o.${n}.p`)}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 text-[20px] font-bold">{t("o.terms.t")}</h3>
          <ul className="mt-3 space-y-2 text-[16px] leading-relaxed text-neutral-700">
            {[1, 2, 3].map((n) => (
              <li key={n}>{t(`o.terms.${n}`)}</li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className="scroll-mt-16 bg-neutral-950 text-white">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
          <div>
            <h2 className="display-tight text-balance text-[40px] font-extrabold md:text-[60px]">{t("c.title")}</h2>
            <p className="mt-5 text-[17px] text-neutral-300">{t("c.sub")}</p>
            <div className="mt-8 flex flex-wrap gap-3 text-[15px] font-bold">
              <a href={wa} target="_blank" rel="noreferrer" className="rounded-full bg-white px-6 py-3.5 text-black hover:bg-stone-200">WhatsApp</a>
              <a href={TG} target="_blank" rel="noreferrer" className="rounded-full bg-white px-6 py-3.5 text-black hover:bg-stone-200">Telegram</a>
              <a href={`mailto:${EMAIL}`} className="rounded-full border border-neutral-500 px-6 py-3.5 hover:bg-white hover:text-black">{EMAIL}</a>
            </div>
          </div>
          <div>
            <h2 className="text-[20px] font-bold">{t("f.title")}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6">
              {SOCIAL.map(([name, href]) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noreferrer" className="block py-2.5 text-[17px] text-neutral-300 hover:text-white">{name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CURRENCIES, FOOTER_PAGES, LANGUAGES } from "@/lib/footerLinks";

const SUPPORT = ["help-centre", "safety", "aircover", "anti-discrimination", "disability-support", "cancellation", "neighbourhood"];
const HOSTING = ["host-home", "host-hotel", "host-experience", "host-service", "aircover-hosts", "hosting-resources", "community", "hosting-responsibly", "hosting-class", "co-host", "refer-host"];
const AIRBNB = ["summer-release", "newsroom", "careers", "investors", "refer-experiences", "refer-services", "emergency-stays"];

function pages(slugs: string[]) {
  return slugs.map((slug) => FOOTER_PAGES.find((page) => page.slug === slug)!);
}

export default function Footer() {
  const [dialog, setDialog] = useState<"language" | "currency" | null>(null);
  const [locale, setLocale] = useState("English (IN)");
  const [currency, setCurrency] = useState("₹ INR");

  useEffect(() => {
    setLocale(localStorage.getItem("airbnb-locale") || "English (IN)");
    setCurrency(localStorage.getItem("airbnb-currency") || "₹ INR");
  }, []);

  useEffect(() => {
    if (!dialog) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setDialog(null);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [dialog]);

  function chooseLocale(language: string, region: string) {
    const label = region === "India" && language === "English" ? "English (IN)" : `${language} · ${region}`;
    localStorage.setItem("airbnb-locale", label);
    setLocale(label);
    setDialog(null);
  }

  function chooseCurrency(symbol: string, code: string) {
    const label = `${symbol} ${code}`;
    localStorage.setItem("airbnb-currency", label);
    setCurrency(label);
    setDialog(null);
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-cols">
          <FooterColumn title="Support" slugs={SUPPORT} />
          <FooterColumn title="Hosting" slugs={HOSTING} />
          <FooterColumn title="Airbnb" slugs={AIRBNB} />
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">
            <span>© 2026 Airbnb, Inc.</span>
            <span className="footer-dot" aria-hidden="true">·</span>
            <Link href="/info/privacy">Privacy</Link>
            <span className="footer-dot" aria-hidden="true">·</span>
            <Link href="/info/terms">Terms</Link>
            <span className="footer-dot" aria-hidden="true">·</span>
            <Link href="/info/company-details">Company details</Link>
          </div>
          <div className="footer-locale">
            <button type="button" className="footer-locale-btn" onClick={() => setDialog("language")}>
              <GlobeIcon />
              {locale}
            </button>
            <button type="button" className="footer-locale-btn" onClick={() => setDialog("currency")}>
              {currency}
            </button>
            <a href="https://www.facebook.com/AirbnbIndia" target="_blank" rel="noreferrer" aria-label="Navigate to Facebook"><FacebookIcon /></a>
            <a href="https://twitter.com/airbnb_in" target="_blank" rel="noreferrer" aria-label="Navigate to Twitter"><XIcon /></a>
            <a href="https://instagram.com/airbnb" target="_blank" rel="noreferrer" aria-label="Navigate to Instagram"><InstagramIcon /></a>
          </div>
        </div>
      </div>
      {dialog ? (
        <div className="locale-layer" onClick={() => setDialog(null)}>
          <div className="locale-dialog" role="dialog" aria-modal="true" aria-label={dialog === "language" ? "Language and region" : "Currency"} onClick={(event) => event.stopPropagation()}>
            <button type="button" className="locale-close" onClick={() => setDialog(null)} aria-label="Close">×</button>
            {dialog === "language" ? (
              <>
                <h2>Suggested languages and regions</h2>
                <div className="locale-grid">
                  {LANGUAGES.slice(0, 5).map((item) => (
                    <LocaleButton key={`${item.language}-${item.region}`} language={item.language} region={item.region} onClick={() => chooseLocale(item.language, item.region)} />
                  ))}
                </div>
                <h2>Choose a language and region</h2>
                <div className="locale-grid">
                  {LANGUAGES.map((item) => (
                    <LocaleButton key={`all-${item.language}-${item.region}`} language={item.language} region={item.region} onClick={() => chooseLocale(item.language, item.region)} />
                  ))}
                </div>
              </>
            ) : (
              <>
                <h2>Choose a currency</h2>
                <div className="locale-grid">
                  {CURRENCIES.map((item) => (
                    <button key={item.code} type="button" className="locale-option" onClick={() => chooseCurrency(item.symbol, item.code)}>
                      <strong>{item.name}</strong>
                      <span>{item.code} – {item.symbol}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      ) : null}
    </footer>
  );
}

function FooterColumn({ title, slugs }: { title: string; slugs: string[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {pages(slugs).map((page) => (
          <li key={page.slug}>
            <Link href={`/info/${page.slug}`}>{page.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LocaleButton({ language, region, onClick }: { language: string; region: string; onClick: () => void }) {
  return (
    <button type="button" className="locale-option" onClick={onClick}>
      <strong>{language}</strong>
      <span>{region}</span>
    </button>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="8" cy="8" rx="3" ry="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M1.5 8h13M2.4 4.6h11.2M2.4 11.4h11.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path fill="currentColor" d="M9.3 16V8.7h2.4l.4-2.8H9.3V4.1c0-.8.2-1.4 1.4-1.4H12V.1C11.7.1 10.8 0 9.8 0 7.6 0 6.1 1.3 6.1 3.8v2.1H3.6v2.8h2.5V16h3.2Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path fill="currentColor" d="M9.3 6.8 14.7 1h-1.3L8.7 5.9 5.2 1H1l5.7 8.1L1 15h1.3l5-5.6L10.8 15H15L9.3 6.8Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path fill="currentColor" d="M8 1.8c2.1 0 2.4 0 3.2.1.8 0 1.2.2 1.5.3.4.1.6.3.9.6.3.3.5.5.6.9.1.3.2.7.3 1.5.1.8.1 1.1.1 3.2s0 2.4-.1 3.2c0 .8-.2 1.2-.3 1.5-.1.4-.3.6-.6.9-.3.3-.5.5-.9.6-.3.1-.7.2-1.5.3-.8.1-1.1.1-3.2.1s-2.4 0-3.2-.1c-.8 0-1.2-.2-1.5-.3-.4-.1-.6-.3-.9-.6-.3-.3-.5-.5-.6-.9-.1-.3-.2-.7-.3-1.5C1.8 10.4 1.8 10.1 1.8 8s0-2.4.1-3.2c0-.8.2-1.2.3-1.5.1-.4.3-.6.6-.9.3-.3.5-.5.9-.6.3-.1.7-.2 1.5-.3.8-.1 1.1-.1 3.2-.1ZM8 .3C5.8.3 5.5.3 4.7.4c-.9.1-1.5.2-2 .4-.6.2-1 .5-1.5 1S.6 2.7.4 3.3c-.2.5-.3 1.1-.4 2C-.1 6.1-.1 6.4-.1 8s0 1.9.1 2.7c.1.9.2 1.5.4 2 .2.6.5 1 1 1.5s.9.8 1.5 1 1.1.3 2 .4c.8.1 1.1.1 3.3.1s2.5 0 3.3-.1c.9-.1 1.5-.2 2-.4.6-.2 1-.5 1.5-1s.8-.9 1-1.5.3-1.1.4-2c.1-.8.1-1.1.1-3.3s0-2.5-.1-3.3c-.1-.9-.2-1.5-.4-2-.2-.6-.5-1-1-1.5S13.1.6 12.5.4c-.5-.2-1.1-.3-2-.4C10.5.3 10.2.3 8 .3Zm0 3.6a4.1 4.1 0 1 0 .1 8.2 4.1 4.1 0 0 0-.1-8.2Zm0 6.8a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Zm4.3-6.9a1 1 0 1 1-1.9 0 1 1 0 0 1 1.9 0Z" />
    </svg>
  );
}

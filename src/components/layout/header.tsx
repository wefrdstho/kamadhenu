"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type CSSProperties } from "react";
import { BrandLockup } from "@/components/brand/brand";
import { Arrow } from "@/components/ui/arrow";
import { booking, navigation } from "@/data/studio";

const desktopViewport = "(min-width: 1100px)";

export function Header() {
  const pathname = usePathname().replace(/\/$/, "");
  const dialog = useRef<HTMLDialogElement>(null);
  const home = useRef<HTMLAnchorElement>(null);

  const current = (href: string) => {
    const destination = href.replace(/\/$/, "");
    if (pathname === destination) return "page";
    if (href === "/portfolio/" && pathname.startsWith("/portfolio/") &&
        !navigation.some((item) => item.href.replace(/\/$/, "") === pathname)) return "location";
  };

  useEffect(() => {
    const desktop = window.matchMedia(desktopViewport);
    function closeForHistory() {
      dialog.current?.close();
    }
    function closeForDesktop() {
      if (!desktop.matches || !dialog.current?.open) return;
      dialog.current.close();
      home.current?.focus();
    }
    desktop.addEventListener("change", closeForDesktop);
    window.addEventListener("popstate", closeForHistory);
    return () => {
      desktop.removeEventListener("change", closeForDesktop);
      window.removeEventListener("popstate", closeForHistory);
    };
  }, []);

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  return (
    <>
      <div className="demo-banner" role="region" aria-label="Demo disclosure">
        DESIGN DEMO <span>— Stock imagery & concept content. Not studio work.</span>
      </div>
      <header className="site-header shell">
        <Link ref={home} href="/" className="wordmark" aria-label="Kamadhenu Photography Studio home">
          <BrandLockup />
        </Link>
        <nav aria-label="Main navigation" className="desktop-nav">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} aria-current={current(item.href)}>{item.label}</Link>
          ))}
        </nav>
        <button type="button" className="menu-toggle" aria-haspopup="dialog"
          aria-controls="mobile-menu" onClick={() => dialog.current?.showModal()}>
          Menu <span aria-hidden="true">+</span>
        </button>
        <Link className="header-cta" href={booking.href} aria-current={current(booking.href)}>
          {booking.label}<Arrow diagonal />
        </Link>
        <dialog ref={dialog} id="mobile-menu" className="mobile-menu" aria-label="Site menu">
          <div className="mobile-menu-inner shell">
            <div className="mobile-menu-heading">
              <Link href="/" className="wordmark" aria-label="Kamadhenu Photography Studio home"
                onNavigate={() => dialog.current?.close()}>
                <BrandLockup />
              </Link>
              <button type="button" autoFocus className="menu-toggle" onClick={() => dialog.current?.close()}>
                Close <span aria-hidden="true">×</span>
              </button>
            </div>
            <nav aria-label="Mobile navigation" id="mobile-navigation">
              {[...navigation, booking].map((item, index) => (
                <Link key={item.href} href={item.href} aria-current={current(item.href)}
                  className={item === booking ? "menu-booking" : undefined}
                  style={{ "--menu-order": index } as CSSProperties}
                  onNavigate={() => dialog.current?.close()}>
                  {item.label}<Arrow diagonal={item === booking} />
                </Link>
              ))}
            </nav>
          </div>
        </dialog>
      </header>
    </>
  );
}

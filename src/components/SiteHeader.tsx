"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BRAND, CONTACT, routes } from "@/lib/site";
import { isActive, mainNav, type NavEntry } from "@/lib/nav";
import { ChevronIcon, CloseIcon, Icon, Mark, MenuIcon, PhoneIcon, type IconName } from "./Icons";

const PANEL_ICON: Record<string, IconName> = {
  [routes.newPlans.path]: "building",
  [routes.subdivision.path]: "split",
  [routes.community.path]: "community",
  [routes.reallocation.path]: "scale",
};

const OPEN_DELAY = 120;
const CLOSE_DELAY = 220;

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="brand" aria-label={`${BRAND.name}, valuers since ${BRAND.since}, home`} onClick={onClick}>
      <Mark className="brand__mark" />
      <span className="brand__text">
        <span className="brand__name">{BRAND.name}</span>
        <span className="brand__since">Valuers since {BRAND.since}</span>
      </span>
    </Link>
  );
}

function ServicesMenu({ entry, pathname }: { entry: Extract<NavEntry, { type: "group" }>; pathname: string }) {
  const [open, setOpen] = useState(false);
  const [byHover, setByHover] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    // Close after navigating (render-phase reset, no effect needed).
    setLastPath(pathname);
    setOpen(false);
  }
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector<HTMLButtonElement>(".nav__toggle")?.focus();
      }
    };
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDoc);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDoc);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const active = isActive(entry, pathname);
  return (
    <li
      ref={ref}
      className={`nav__item nav__item--group${active ? " nav__item--active" : ""}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        window.clearTimeout(timer.current);
        if (!open)
          timer.current = window.setTimeout(() => {
            setOpen(true);
            setByHover(true);
          }, OPEN_DELAY);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        window.clearTimeout(timer.current);
        if (open) timer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls={`nav-${entry.id}`}
        onClick={() => {
          window.clearTimeout(timer.current);
          if (open && byHover) {
            setByHover(false); // a click pins a menu that hover opened
            return;
          }
          setByHover(false);
          setOpen(!open);
        }}
      >
        {entry.label}
        <ChevronIcon className="nav__chev" />
      </button>
      <div className="mega" id={`nav-${entry.id}`} hidden={!open}>
        <ul className="mega__row">
          {entry.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="mega-tile" aria-current={pathname === l.href ? "page" : undefined}>
                <span className="mega-tile__top">
                  <span className="mega-tile__icon">
                    <Icon name={PANEL_ICON[l.href] ?? "file"} />
                  </span>
                  <TileArrow />
                </span>
                <span className="mega-tile__title">{l.label}</span>
                <span className="mega-tile__text">{l.note}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href={routes.contact.path} className="mega-tile mega-tile--dark" aria-current={pathname === routes.contact.path ? "page" : undefined}>
              <span className="mega-tile__top">
                <Mark className="mega-tile__mark" light />
                <TileArrow />
              </span>
              <span className="mega-tile__title">Request a valuation</span>
              <span className="mega-tile__text">Send the draft plan or call {CONTACT.phone.replace(/ /g, "\u00a0")}.</span>
            </Link>
          </li>
        </ul>
      </div>
    </li>
  );
}

function TileArrow() {
  return (
    <svg className="mega-tile__arrow" width="16" height="16" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path d="M3 9h11M10 4.5 14.5 9 10 13.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MobileMenu({ pathname }: { pathname: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  return (
    <>
      <button type="button" className="menu-button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <MenuIcon />
        Menu
      </button>
      <dialog ref={dialog} className="drawer" aria-label="Site menu">
        <div className="wrap">
          <div className="drawer__top">
            <Brand onClick={close} />
            <button type="button" className="menu-button" onClick={close}>
              <CloseIcon />
              Close
            </button>
          </div>
          <nav aria-label="Main">
            <ul className="drawer__list">
              {mainNav.map((entry) =>
                entry.type === "link" ? (
                  <li key={entry.href}>
                    <Link href={entry.href} onClick={close} aria-current={pathname === entry.href ? "page" : undefined}>
                      {entry.label}
                    </Link>
                  </li>
                ) : (
                  <li key={entry.id}>
                    <details open={isActive(entry, pathname) || undefined}>
                      <summary className="drawer__summary">
                        {entry.label}
                        <ChevronIcon className="drawer__chev" />
                      </summary>
                      <ul className="drawer__sub">
                        <li>
                          <Link href={entry.href} onClick={close} aria-current={pathname === entry.href ? "page" : undefined}>
                            All services
                          </Link>
                        </li>
                        {entry.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} onClick={close} aria-current={pathname === l.href ? "page" : undefined}>
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="drawer__actions">
            <Link className="btn btn--primary" href={routes.contact.path} onClick={close}>
              Request a valuation
            </Link>
            <a className="btn btn--ghost" href={CONTACT.phoneHref}>
              <PhoneIcon />
              Call {CONTACT.phone}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  return (
    <>
    <div className="topbar">
      <div className="wrap topbar__inner">
        <p>Qualified Valuers for NSW strata and community title plans</p>
        <ul>
          <li>{CONTACT.hours}</li>
          <li>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </li>
        </ul>
      </div>
    </div>
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Brand />
        <nav className="nav" aria-label="Main">
          <ul className="nav__list">
            {mainNav
              .filter((e) => !(e.type === "link" && e.key === "contact"))
              .map((entry) =>
                entry.type === "link" ? (
                  <li key={entry.href}>
                    <Link className="nav__link" href={entry.href} aria-current={isActive(entry, pathname) && pathname === entry.href ? "page" : undefined}>
                      {entry.label}
                    </Link>
                  </li>
                ) : (
                  <ServicesMenu key={entry.id} entry={entry} pathname={pathname} />
                ),
              )}
          </ul>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={CONTACT.phoneHref}>
            <span className="header-phone__icon">
              <PhoneIcon />
            </span>
            <span className="header-phone__text">
              <small>Call a valuer</small>
              {CONTACT.phone}
            </span>
          </a>
          <Link className="btn btn--primary" href={routes.contact.path} aria-current={pathname === routes.contact.path ? "page" : undefined}>
            Contact us
          </Link>
        </div>
        <MobileMenu pathname={pathname} />
      </div>
    </header>
    </>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import CategoriesMenu from "./CategoriesMenu";
import CompanyMenu from "./CompanyMenu";
import ResourcesMenu from "./ResourcesMenu";
import SolutionsMenu from "./SolutionsMenu";
import TrustSafetyMenu from "./TrustSafetyMenu";
import {
  categoryMenu,
  companyMenu,
  headerCta,
  navItems,
  resourcesMenu,
  siteConfig,
  solutionsMenu,
  trustSafetyMenu,
} from "@/lib/site";

type DropdownName = "solutions" | "categories" | "trust-safety" | "resources" | "company";

// Nav items that open a dropdown panel.
const dropdowns: Record<string, DropdownName> = {
  Solutions: "solutions",
  Categories: "categories",
  "Trust & Safety": "trust-safety",
  Resources: "resources",
  Company: "company",
};

type SearchEntry = {
  title: string;
  section: string;
  href: string;
};

function getDefaultMenu(pathname: string): DropdownName | null {
  if (pathname === "/navbar-solutions") return "solutions";
  if (pathname === "/navbar-categories") return "categories";
  if (pathname === "/navbar-trust-safety") return "trust-safety";
  if (pathname === "/navbar-resources") return "resources";
  if (pathname === "/navbar-company") return "company";
  return null;
}

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(pathname === "/navbar-solutions");
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(pathname === "/navbar-categories");
  const [mobileTrustSafetyOpen, setMobileTrustSafetyOpen] = useState(pathname === "/navbar-trust-safety");
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(pathname === "/navbar-resources");
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(pathname === "/navbar-company");
  const defaultMenu = getDefaultMenu(pathname);
  const [menuState, setMenuState] = useState<{ path: string; name: DropdownName | null }>({
    path: pathname,
    name: defaultMenu,
  });
  const menu = menuState.path === pathname ? menuState.name : defaultMenu;
  const setMenu = useCallback(
    (next: DropdownName | null | ((current: DropdownName | null) => DropdownName | null)) => {
      setMenuState((prev) => {
        const base = prev.path === pathname ? prev.name : defaultMenu;
        return {
          path: pathname,
          name: typeof next === "function" ? next(base) : next,
        };
      });
    },
    [pathname, defaultMenu],
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const searchEntries = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [
      { title: "How It Works", section: "Platform", href: "/how-the-platform-works" },
      { title: "Trust & Safety", section: "Governance", href: "/trust-and-safety" },
      { title: "Request Enterprise Demo", section: "Contact", href: headerCta.href },
      { title: solutionsMenu.hero.link.label, section: "Solutions", href: solutionsMenu.hero.link.href },
      { title: solutionsMenu.promo.ctaLabel, section: "Solutions", href: solutionsMenu.promo.ctaHref },
      ...solutionsMenu.groups.flatMap((group) =>
        group.links.map((link) => ({
          title: link.titleLines.join(" "),
          section: `Solutions · ${group.title}`,
          href: link.href,
        })),
      ),
      { title: categoryMenu.hero.link.label, section: "Categories", href: categoryMenu.hero.link.href },
      { title: categoryMenu.promo.ctaLabel, section: "Categories", href: categoryMenu.promo.ctaHref },
      ...categoryMenu.groups.flatMap((group) =>
        group.links.map((link) => ({
          title: link.titleLines.join(" "),
          section: `Categories · ${group.titleLines.join(" ")}`,
          href: link.href,
        })),
      ),
      { title: trustSafetyMenu.hero.link.label, section: "Trust & Safety", href: trustSafetyMenu.hero.link.href },
      { title: trustSafetyMenu.promo.ctaLabel, section: "Trust & Safety", href: trustSafetyMenu.promo.ctaHref },
      ...trustSafetyMenu.groups.flatMap((group) =>
        group.links.map((link) => ({
          title: link.titleLines.join(" "),
          section: `Trust & Safety · ${group.titleLines.join(" ")}`,
          href: link.href,
        })),
      ),
      { title: resourcesMenu.hero.link.label, section: "Resources", href: resourcesMenu.hero.link.href },
      { title: resourcesMenu.promo.ctaLabel, section: "Resources", href: resourcesMenu.promo.ctaHref },
      ...resourcesMenu.groups.flatMap((group) =>
        group.links.map((link) => ({
          title: link.titleLines.join(" "),
          section: `Resources · ${group.title}`,
          href: link.href,
        })),
      ),
      { title: companyMenu.hero.link.label, section: "Company", href: companyMenu.hero.link.href },
      { title: companyMenu.promo.ctaLabel, section: "Company", href: companyMenu.promo.ctaHref },
      ...companyMenu.groups.flatMap((group) =>
        group.links.map((link) => ({
          title: link.title,
          section: `Company · ${group.title}`,
          href: link.href,
        })),
      ),
    ];

    const seen = new Set<string>();
    return entries.filter((entry) => {
      const key = `${entry.title}:${entry.href}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, []);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchEntries.slice(0, 8);
    return searchEntries.filter(
      (entry) => entry.title.toLowerCase().includes(q) || entry.section.toLowerCase().includes(q),
    );
  }, [query, searchEntries]);

  // Close open dropdown on Escape or click outside header.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menu, setMenu]);

  // Focus input and handle Escape when search dialog is open.
  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const toggleMenu = (name: DropdownName) => {
    cancelClose();
    setMobileOpen(false);
    setMenu((current) => (current === name ? null : name));
  };

  // Desktop hover: open on mouse-over, close shortly after leaving both trigger and panel.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const scheduleClose = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    cancelClose();
    closeTimer.current = setTimeout(() => setMenu(null), 200);
  };
  const hoverOpen = (name: DropdownName) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    cancelClose();
    setMenu(name);
  };
  useEffect(() => cancelClose, []);

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 border-b border-[#DCE4EA] bg-white px-4 font-[family-name:var(--font-figtree)] sm:px-5 print:hidden"
      >
        <div className="relative mx-auto flex h-[76px] w-full max-w-[1400px] items-center justify-between gap-4 lg:justify-start lg:gap-4 xl:gap-[23px] xl:px-[37.44px]">
          <Link href="/" aria-label={`${siteConfig.name} home`} className="shrink-0">
            <Image
              src="/images/header/zoiko-surplus-logo.webp"
              alt={siteConfig.name}
              width={151}
              height={50}
              priority
              className="h-[40px] w-auto md:h-[50px] md:w-[151.11px]"
            />
          </Link>

          <nav aria-label="Main" className="hidden flex-1 items-center lg:flex xl:pr-[15.05px]">
            <ul className="flex items-stretch gap-4 xl:gap-[24.5px]">
              {navItems.map((item) => {
                const dropdown = dropdowns[item.label];
                const isActive = Boolean(dropdown && menu === dropdown);

                return (
                  <li key={item.label} className="flex items-stretch">
                    {dropdown ? (
                      <button
                        type="button"
                        aria-haspopup="true"
                        aria-expanded={isActive}
                        aria-controls={`${dropdown}-menu`}
                        onClick={() => toggleMenu(dropdown)}
                        onPointerEnter={hoverOpen(dropdown)}
                        onPointerLeave={scheduleClose}
                        className={`flex h-[76px] cursor-pointer items-center gap-[5px] border-y-[3px] border-t-transparent text-[15.5px] leading-[1.5] font-semibold whitespace-nowrap transition-colors ${
                          isActive
                            ? "border-b-[#17C3AD] text-[#08695F]"
                            : "border-b-transparent text-[#0B2340] hover:text-[#08695F]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <Image
                          src={
                            isActive
                              ? "/images/header/chevron-down-active.svg"
                              : "/images/header/chevron-down-navy.svg"
                          }
                          alt=""
                          width={15}
                          height={15}
                          className={`size-[15px] shrink-0 transition-transform ${isActive ? "rotate-180" : ""}`}
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className="flex h-[76px] items-center gap-[5px] border-y-[3px] border-transparent text-[15.5px] leading-[1.5] font-semibold whitespace-nowrap text-[#0B2340] transition-colors hover:text-[#08695F]"
                      >
                        <span>{item.label}</span>
                        {item.menu && (
                          <Image
                            src="/images/header/chevron-down-navy.svg"
                            alt=""
                            width={15}
                            height={15}
                            className="size-[15px] shrink-0"
                          />
                        )}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop right actions */}
          <div className="hidden items-center gap-3 lg:flex xl:gap-[23px]">
            <button
              type="button"
              aria-label="Search surplus inventory and categories"
              onClick={() => {
                setMenu(null);
                setSearchOpen(true);
              }}
              className="flex h-[44px] shrink-0 cursor-pointer items-center gap-[9px] rounded-full border border-[#8696A5] bg-white px-[16px] transition-colors hover:border-[#0B2340]"
            >
              <Image
                src="/images/header/search-icon.svg"
                alt=""
                width={20}
                height={20}
                className="size-[20px] shrink-0"
              />
              <span className="text-[14.5px] leading-[1.5] font-normal whitespace-nowrap text-[#4A5C70]">
                Search surplus
              </span>
            </button>

            <Link
              href={headerCta.href}
              className="flex h-[44px] shrink-0 items-center justify-center rounded-full bg-[#D49A35] px-[22px] pt-[9.5px] pb-[10.5px] text-[16px] leading-[1.5] font-semibold whitespace-nowrap text-[#021E3A] transition-colors hover:bg-[#c58d2d]"
            >
              {headerCta.label}
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              aria-label="Search surplus inventory and categories"
              onClick={() => {
                setMenu(null);
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              className="flex size-[42px] items-center justify-center rounded-full border border-[#8696A5] bg-white"
            >
              <Image src="/images/header/search-icon.svg" alt="" width={20} height={20} className="size-5" />
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => {
                setMenu(null);
                setMobileOpen((v) => !v);
              }}
              className="flex size-[42px] shrink-0 items-center justify-center rounded-lg border border-[#DCE4EA] bg-white"
            >
              <Image src="/images/header/menu.svg" alt="" width={22} height={22} />
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="mx-auto max-h-[calc(100dvh-84px)] overflow-y-auto border-t border-[#DCE4EA] bg-white py-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const dropdown = dropdowns[item.label];

                if (dropdown === "solutions") {
                  return (
                    <div key={item.label} className="border-b border-[#EDF1F4] pb-2">
                      <button
                        type="button"
                        aria-expanded={mobileSolutionsOpen}
                        onClick={() => setMobileSolutionsOpen((v) => !v)}
                        className="flex w-full items-center justify-between px-2 py-3 text-[15.5px] font-semibold text-[#08695F]"
                      >
                        <span>{item.label}</span>
                        <Image
                          src="/images/header/chevron-down-active.svg"
                          alt=""
                          width={15}
                          height={15}
                          className={`size-[15px] transition-transform ${mobileSolutionsOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {mobileSolutionsOpen && (
                        <div className="mt-1 flex flex-col gap-3 px-2 pb-2">
                          <div className="rounded-xl bg-[linear-gradient(147deg,#021E3A_0%,#07455A_100%)] p-4 text-white">
                            <p className="text-[16px] font-bold">{solutionsMenu.hero.title}</p>
                            <p className="mt-1 text-[13.5px] leading-[1.45] text-white/90">
                              {solutionsMenu.hero.descriptionLines.join(" ")}
                            </p>
                            <Link
                              href={solutionsMenu.hero.link.href}
                              onClick={() => setMobileOpen(false)}
                              className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#7FE6D7]"
                            >
                              {solutionsMenu.hero.link.label}
                              <Image
                                src="/images/header/solutions/all-solutions-arrow.svg"
                                alt=""
                                width={16}
                                height={16}
                              />
                            </Link>
                          </div>

                          {solutionsMenu.groups.map((group) => (
                            <div key={group.title} className="flex flex-col gap-1.5 pt-1">
                              <div className="flex items-center gap-2">
                                <span className="flex size-7 items-center justify-center rounded-md bg-[#E2F6F2]">
                                  <Image src={group.icon} alt="" width={16} height={16} />
                                </span>
                                <span className="text-[15px] font-bold text-[#0B2340]">{group.title}</span>
                              </div>
                              <ul className="flex flex-col divide-y divide-[#EDF1F4]">
                                {group.links.map((link) => (
                                  <li key={link.titleLines.join(" ")}>
                                    <Link
                                      href={link.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="flex items-center gap-2.5 py-2.5 text-[14.5px] font-medium text-[#0B2340]"
                                    >
                                      <Image src={link.icon} alt="" width={18} height={18} className="shrink-0" />
                                      <span className="flex-1">{link.titleLines.join(" ")}</span>
                                      <Image
                                        src="/images/header/solutions/item-arrow-right.svg"
                                        alt=""
                                        width={14}
                                        height={14}
                                      />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}

                          <Link
                            href={solutionsMenu.promo.ctaHref}
                            onClick={() => setMobileOpen(false)}
                            className="flex h-[42px] items-center justify-center gap-2 rounded-full border border-[#DCE4EA] bg-[#F8FAFC] text-[14px] font-semibold text-[#1E2126]"
                          >
                            {solutionsMenu.promo.ctaLabel}
                            <Image
                              src="/images/header/solutions/explore-platform-arrow.svg"
                              alt=""
                              width={16}
                              height={16}
                            />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                if (dropdown === "categories") {
                  return (
                    <div key={item.label} className="border-b border-[#EDF1F4] pb-2">
                      <button
                        type="button"
                        aria-expanded={mobileCategoriesOpen}
                        onClick={() => setMobileCategoriesOpen((v) => !v)}
                        className="flex w-full items-center justify-between px-2 py-3 text-[15.5px] font-semibold text-[#08695F]"
                      >
                        <span>{item.label}</span>
                        <Image
                          src="/images/header/chevron-down-active.svg"
                          alt=""
                          width={15}
                          height={15}
                          className={`size-[15px] transition-transform ${mobileCategoriesOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {mobileCategoriesOpen && (
                        <div className="mt-1 flex flex-col gap-3 px-2 pb-2">
                          <div className="rounded-xl bg-[linear-gradient(144deg,#021E3A_0%,#07455A_100%)] p-4 text-white">
                            <p className="text-[16px] font-bold">{categoryMenu.hero.title}</p>
                            <p className="mt-1 text-[13.5px] leading-[1.45] text-white/90">
                              {categoryMenu.hero.descriptionLines.join(" ")}
                            </p>
                            <Link
                              href={categoryMenu.hero.link.href}
                              onClick={() => setMobileOpen(false)}
                              className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#7FE6D7]"
                            >
                              {categoryMenu.hero.link.label}
                              <Image
                                src="/images/header/categories/all-categories-arrow.svg"
                                alt=""
                                width={16}
                                height={16}
                              />
                            </Link>
                          </div>

                          {categoryMenu.groups.map((group) => (
                            <div key={group.titleLines.join(" ")} className="flex flex-col gap-1.5 pt-1">
                              <div className="flex items-center gap-2">
                                <span className="flex size-7 items-center justify-center rounded-md bg-[#E2F6F2]">
                                  <Image src={group.icon} alt="" width={16} height={16} />
                                </span>
                                <span className="text-[15px] font-bold text-[#0B2340]">
                                  {group.titleLines.join(" ")}
                                </span>
                              </div>
                              <ul className="flex flex-col divide-y divide-[#EDF1F4]">
                                {group.links.map((link) => (
                                  <li key={link.titleLines.join(" ")}>
                                    <Link
                                      href={link.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="flex items-center gap-2.5 py-2.5 text-[14.2px] font-medium text-[#0B2340]"
                                    >
                                      <Image src={link.icon} alt="" width={18} height={18} className="shrink-0" />
                                      <span className="flex-1">{link.titleLines.join(" ")}</span>
                                      <Image
                                        src="/images/header/categories/item-arrow-right.svg"
                                        alt=""
                                        width={14}
                                        height={14}
                                      />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}

                          <Link
                            href={categoryMenu.promo.ctaHref}
                            onClick={() => setMobileOpen(false)}
                            className="flex h-[42px] items-center justify-center gap-2 rounded-full border border-[#DCE4EA] bg-[#F8FAFC] text-[14px] font-semibold text-[#1E2126]"
                          >
                            {categoryMenu.promo.ctaLabel}
                            <Image
                              src="/images/header/categories/search-inventory-arrow.svg"
                              alt=""
                              width={16}
                              height={16}
                            />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                if (dropdown === "trust-safety") {
                  return (
                    <div key={item.label} className="border-b border-[#EDF1F4] pb-2">
                      <button
                        type="button"
                        aria-expanded={mobileTrustSafetyOpen}
                        onClick={() => setMobileTrustSafetyOpen((v) => !v)}
                        className="flex w-full items-center justify-between px-2 py-3 text-[15.5px] font-semibold text-[#08695F]"
                      >
                        <span>{item.label}</span>
                        <Image
                          src="/images/header/chevron-down-active.svg"
                          alt=""
                          width={15}
                          height={15}
                          className={`size-[15px] transition-transform ${mobileTrustSafetyOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {mobileTrustSafetyOpen && (
                        <div className="mt-1 flex flex-col gap-3 px-2 pb-2">
                          <div className="rounded-xl bg-[linear-gradient(142deg,#021E3A_0%,#07455A_100%)] p-4 text-white">
                            <p className="text-[16px] font-bold">{trustSafetyMenu.hero.titleLines.join(" ")}</p>
                            <p className="mt-1 text-[13.5px] leading-[1.45] text-white/90">
                              {trustSafetyMenu.hero.descriptionLines.join(" ")}
                            </p>
                            <Link
                              href={trustSafetyMenu.hero.link.href}
                              onClick={() => setMobileOpen(false)}
                              className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#7FE6D7]"
                            >
                              {trustSafetyMenu.hero.link.label}
                              <Image
                                src="/images/header/trust-safety/overview-arrow.svg"
                                alt=""
                                width={16}
                                height={16}
                              />
                            </Link>
                          </div>

                          {trustSafetyMenu.groups.map((group) => (
                            <div key={group.titleLines.join(" ")} className="flex flex-col gap-1.5 pt-1">
                              <div className="flex items-center gap-2">
                                <span className="flex size-7 items-center justify-center rounded-md bg-[#E2F6F2]">
                                  <Image src={group.icon} alt="" width={16} height={16} />
                                </span>
                                <span className="text-[15px] font-bold text-[#0B2340]">
                                  {group.titleLines.join(" ")}
                                </span>
                              </div>
                              <ul className="flex flex-col divide-y divide-[#EDF1F4]">
                                {group.links.map((link) => (
                                  <li key={link.titleLines.join(" ")}>
                                    <Link
                                      href={link.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="flex items-center gap-2.5 py-2.5 text-[14.2px] font-medium text-[#0B2340]"
                                    >
                                      <Image src={link.icon} alt="" width={18} height={18} className="shrink-0" />
                                      <span className="flex-1">{link.titleLines.join(" ")}</span>
                                      <Image
                                        src="/images/header/trust-safety/item-arrow-right.svg"
                                        alt=""
                                        width={14}
                                        height={14}
                                      />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}

                          <Link
                            href={trustSafetyMenu.promo.ctaHref}
                            onClick={() => setMobileOpen(false)}
                            className="flex h-[42px] items-center justify-center gap-2 rounded-full border border-[#DCE4EA] bg-[#F8FAFC] text-[14px] font-semibold text-[#1E2126]"
                          >
                            {trustSafetyMenu.promo.ctaLabel}
                            <Image
                              src="/images/header/trust-safety/see-how-arrow.svg"
                              alt=""
                              width={16}
                              height={16}
                            />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                if (dropdown === "resources") {
                  return (
                    <div key={item.label} className="border-b border-[#EDF1F4] pb-2">
                      <button
                        type="button"
                        aria-expanded={mobileResourcesOpen}
                        onClick={() => setMobileResourcesOpen((v) => !v)}
                        className="flex w-full items-center justify-between px-2 py-3 text-[15.5px] font-semibold text-[#08695F]"
                      >
                        <span>{item.label}</span>
                        <Image
                          src="/images/header/chevron-down-active.svg"
                          alt=""
                          width={15}
                          height={15}
                          className={`size-[15px] transition-transform ${mobileResourcesOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {mobileResourcesOpen && (
                        <div className="mt-1 flex flex-col gap-3 px-2 pb-2">
                          <div className="rounded-xl bg-[linear-gradient(144deg,#021E3A_0%,#07455A_100%)] p-4 text-white">
                            <p className="text-[16px] font-bold">{resourcesMenu.hero.title}</p>
                            <p className="mt-1 text-[13.5px] leading-[1.45] text-white/90">
                              {resourcesMenu.hero.descriptionLines.join(" ")}
                            </p>
                            <Link
                              href={resourcesMenu.hero.link.href}
                              onClick={() => setMobileOpen(false)}
                              className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#7FE6D7]"
                            >
                              {resourcesMenu.hero.link.label}
                              <Image
                                src="/images/header/resources/all-guides-arrow.svg"
                                alt=""
                                width={16}
                                height={16}
                              />
                            </Link>
                          </div>

                          {resourcesMenu.groups.map((group) => (
                            <div key={group.title} className="flex flex-col gap-1.5 pt-1">
                              <div className="flex items-center gap-2">
                                <span className="flex size-7 items-center justify-center rounded-md bg-[#E2F6F2]">
                                  <Image src={group.icon} alt="" width={16} height={16} />
                                </span>
                                <span className="text-[15px] font-bold text-[#0B2340]">{group.title}</span>
                              </div>
                              <ul className="flex flex-col divide-y divide-[#EDF1F4]">
                                {group.links.map((link) => (
                                  <li key={link.titleLines.join(" ")}>
                                    <Link
                                      href={link.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="flex items-center gap-2.5 py-2.5 text-[14.2px] font-medium text-[#0B2340]"
                                    >
                                      <Image src={link.icon} alt="" width={18} height={18} className="shrink-0" />
                                      <span className="flex-1">{link.titleLines.join(" ")}</span>
                                      <Image
                                        src="/images/header/resources/item-arrow-right.svg"
                                        alt=""
                                        width={14}
                                        height={14}
                                      />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}

                          <Link
                            href={resourcesMenu.promo.ctaHref}
                            onClick={() => setMobileOpen(false)}
                            className="flex h-[42px] items-center justify-center gap-2 rounded-full border border-[#DCE4EA] bg-[#F8FAFC] text-[14px] font-semibold text-[#1E2126]"
                          >
                            {resourcesMenu.promo.ctaLabel}
                            <Image
                              src="/images/header/resources/start-here-arrow.svg"
                              alt=""
                              width={16}
                              height={16}
                            />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                if (dropdown === "company") {
                  return (
                    <div key={item.label} className="border-b border-[#EDF1F4] pb-2">
                      <button
                        type="button"
                        aria-expanded={mobileCompanyOpen}
                        onClick={() => setMobileCompanyOpen((v) => !v)}
                        className="flex w-full items-center justify-between px-2 py-3 text-[15.5px] font-semibold text-[#08695F]"
                      >
                        <span>{item.label}</span>
                        <Image
                          src="/images/header/chevron-down-active.svg"
                          alt=""
                          width={15}
                          height={15}
                          className={`size-[15px] transition-transform ${mobileCompanyOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      {mobileCompanyOpen && (
                        <div className="mt-1 flex flex-col gap-3 px-2 pb-2">
                          <div className="rounded-xl bg-[linear-gradient(148deg,#021E3A_0%,#07455A_100%)] p-4 text-white">
                            <p className="text-[16px] font-bold">{companyMenu.hero.title}</p>
                            <p className="mt-1 text-[13.5px] leading-[1.45] text-white/90">
                              {companyMenu.hero.descriptionLines.join(" ")}
                            </p>
                            <Link
                              href={companyMenu.hero.link.href}
                              onClick={() => setMobileOpen(false)}
                              className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#7FE6D7]"
                            >
                              {companyMenu.hero.link.label}
                              <Image
                                src="/images/header/company/about-us-arrow.svg"
                                alt=""
                                width={16}
                                height={16}
                              />
                            </Link>
                          </div>

                          {companyMenu.groups.map((group) => (
                            <div key={group.title} className="flex flex-col gap-1.5 pt-1">
                              <div className="flex items-center gap-2">
                                <span className="flex size-7 items-center justify-center rounded-md bg-[#E2F6F2]">
                                  <Image src={group.icon} alt="" width={16} height={16} />
                                </span>
                                <span className="text-[15px] font-bold text-[#0B2340]">{group.title}</span>
                              </div>
                              <ul className="flex flex-col divide-y divide-[#EDF1F4]">
                                {group.links.map((link) => (
                                  <li key={link.title}>
                                    <Link
                                      href={link.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="flex items-center gap-2.5 py-2.5 text-[14.5px] font-medium text-[#0B2340]"
                                    >
                                      <Image src={link.icon} alt="" width={18} height={18} className="shrink-0" />
                                      <span className="flex-1">{link.title}</span>
                                      <Image
                                        src="/images/header/company/item-arrow-right.svg"
                                        alt=""
                                        width={14}
                                        height={14}
                                      />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}

                          <Link
                            href={companyMenu.promo.ctaHref}
                            onClick={() => setMobileOpen(false)}
                            className="flex h-[42px] items-center justify-center gap-2 rounded-full border border-[#DCE4EA] bg-[#F8FAFC] text-[14px] font-semibold text-[#1E2126]"
                          >
                            {companyMenu.promo.ctaLabel}
                            <Image
                              src="/images/header/company/operating-model-arrow.svg"
                              alt=""
                              width={16}
                              height={16}
                            />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                return dropdown ? (
                  <button
                    key={item.label}
                    type="button"
                    aria-haspopup="true"
                    aria-controls={`${dropdown}-menu`}
                    onClick={() => toggleMenu(dropdown)}
                    className="flex items-center justify-between px-2 py-3 text-[15.5px] font-semibold text-[#0B2340]"
                  >
                    <span>{item.label}</span>
                    <Image src="/images/header/chevron-down-navy.svg" alt="" width={15} height={15} />
                  </button>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between px-2 py-3 text-[15.5px] font-semibold text-[#0B2340]"
                  >
                    <span>{item.label}</span>
                    {item.menu && <Image src="/images/header/chevron-down-navy.svg" alt="" width={15} height={15} />}
                  </Link>
                );
              })}

              <Link
                href={headerCta.href}
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex h-[44px] items-center justify-center rounded-full bg-[#D49A35] px-[22px] text-[15.5px] font-semibold text-[#021E3A]"
              >
                {headerCta.label}
              </Link>
            </div>
          </nav>
        )}

        {/* Desktop dropdown panels */}
        <div onPointerEnter={(e) => e.pointerType === "mouse" && cancelClose()} onPointerLeave={scheduleClose}>
          {menu === "solutions" && <SolutionsMenu onNavigate={() => setMenu(null)} />}
          {menu === "categories" && <CategoriesMenu onNavigate={() => setMenu(null)} />}
          {menu === "trust-safety" && <TrustSafetyMenu onNavigate={() => setMenu(null)} />}
          {menu === "resources" && <ResourcesMenu onNavigate={() => setMenu(null)} />}
          {menu === "company" && <CompanyMenu onNavigate={() => setMenu(null)} />}
        </div>
      </header>

      {/* Search modal dialog */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search surplus inventory and categories"
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-[60] flex items-start justify-center bg-[#021E3A]/45 px-4 pt-20 font-[family-name:var(--font-figtree)] backdrop-blur-[2px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-[#DCE4EA] bg-white shadow-[0_28px_60px_0_rgba(2,30,58,0.26)]"
          >
            <div className="flex items-center gap-3 border-b border-[#EDF1F4] px-4 py-3">
              <Image src="/images/header/search-icon.svg" alt="" width={20} height={20} className="size-5 shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search solutions, categories, or resources..."
                className="w-full text-[15px] text-[#0B2340] placeholder:text-[#4A5C70] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-md px-2 py-1 text-[12.5px] font-semibold text-[#4A5C70] hover:bg-[#EDF1F4]"
              >
                ESC
              </button>
            </div>
            <ul className="max-h-[340px] divide-y divide-[#EDF1F4] overflow-y-auto p-2">
              {filteredEntries.length > 0 ? (
                filteredEntries.map((entry) => (
                  <li key={`${entry.title}-${entry.href}`}>
                    <Link
                      href={entry.href}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery("");
                      }}
                      className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-[#E2F6F2]/50"
                    >
                      <span className="text-[14.5px] font-medium text-[#0B2340]">{entry.title}</span>
                      <span className="text-[12.5px] text-[#4A5C70]">{entry.section}</span>
                    </Link>
                  </li>
                ))
              ) : (
                <li className="px-3 py-6 text-center text-[14px] text-[#4A5C70]">
                  No matching pages found for &ldquo;{query}&rdquo;.
                </li>
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

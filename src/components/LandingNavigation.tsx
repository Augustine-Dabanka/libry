"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import Icon from "@/components/Icon";
import LandingThemeToggle from "@/components/LandingThemeToggle";
import styles from "./LandingNavigation.module.css";

const menus = [
  {
    label: "Explore",
    description: "Find a world worth getting lost in.",
    links: [
      { label: "Stories & books", detail: "Novels, serials and new voices", href: "/catalog", icon: "book-open" as const },
      { label: "LYBRY Universe", detail: "Explore story worlds and reader communities", href: "/worlds", icon: "compass" as const },
      { label: "Comics", detail: "Visual stories, frame by frame", href: "/comics", icon: "image" as const },
      { label: "Interactive fiction", detail: "Stories shaped by your choices", href: "/catalog?type=Interactive", icon: "git-branch" as const },
      { label: "Events & activities", detail: "Reading circles, launches and workshops", href: "/events", icon: "calendar-days" as const },
    ],
  },
  {
    label: "Create",
    description: "Bring the story only you can tell.",
    links: [
      { label: "Creator studio", detail: "Your space to write and publish", href: "/creator", icon: "pen-line" as const },
      { label: "Start creating", detail: "Make a place for your ideas", href: "/onboarding", icon: "sparkles" as const },
    ],
  },
  {
    label: "Community",
    description: "Find readers and creators around the stories you love.",
    links: [
      { label: "Explore communities", detail: "Discover shared interests and story worlds", href: "/communities", icon: "users" as const },
      { label: "LYBRY journal", detail: "News, product notes and creator stories", href: "/news", icon: "newspaper" as const },
    ],
  },
];

function MenuLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {menus.map((menu) => (
        <details className={styles.menu} key={menu.label}>
          <summary className={styles.menuTrigger}>
            <span>{menu.label}</span>
            <ChevronDown size={14} className={styles.chevron} aria-hidden="true" />
          </summary>
          <div className={styles.dropdown}>
            <p className={styles.dropdownEyebrow}>{menu.label}</p>
            <p className={styles.dropdownDescription}>{menu.description}</p>
            <div className={styles.dropdownLinks}>
              {menu.links.map((link) => (
                <a href={link.href} className={styles.dropdownLink} key={link.label} onClick={onNavigate}>
                  <span className={styles.linkIcon}><Icon name={link.icon} size={17} /></span>
                  <span className={styles.linkCopy}>
                    <strong>{link.label}</strong>
                    <small>{link.detail}</small>
                  </span>
                  <ChevronRight size={15} className={styles.linkArrow} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </details>
      ))}
    </>
  );
}

export default function LandingNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setMenuOpen(false);
        navRef.current?.querySelectorAll("details[open]").forEach((item) => item.removeAttribute("open"));
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav ref={navRef} className={styles.nav} aria-label="Main navigation">
      <div className={styles.inner}>
        <a href="/" aria-label="LYBRY home" className={styles.brand} onClick={closeMenu}>
          <BrandMark size={34} />
        </a>

        <div className={styles.desktopMenus}>
          <MenuLinks />
        </div>

        <div className={styles.desktopActions}>
          <LandingThemeToggle />
          <a href="/login" className={styles.login}>Log in</a>
          <a href="/onboarding" className={styles.join}>Join LYBRY <span aria-hidden="true">↗</span></a>
        </div>

        <div className={styles.mobileControls}>
          <LandingThemeToggle />
          <button
            type="button"
            className={styles.mobileToggle}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="lybry-mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      <div
        id="lybry-mobile-navigation"
        
        className={styles.mobilePanel}
        hidden={!menuOpen}
      >
        <div className={styles.mobileMenuGroups}>
          <MenuLinks onNavigate={closeMenu} />
        </div>
        <div className={styles.mobileActions}>
          <a href="/login" className={styles.mobileLogin} onClick={closeMenu}>Log in</a>
          <a href="/onboarding" className={styles.mobileJoin} onClick={closeMenu}>Join LYBRY <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </nav>
  );
}

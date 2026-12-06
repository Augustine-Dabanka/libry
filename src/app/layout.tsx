import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import AppFooter from "@/components/AppFooter";
import LybryCompanion from "@/components/LybryCompanion";
import CookieBanner from "@/components/CookieBanner";
import AppSplash from "@/components/AppSplash";
import SoundFX from "@/components/SoundFX";
import AmbienceHost from "@/components/AmbienceHost";
import { getThemeSchedule } from "@/lib/themeSchedule";
import { themeBootScript } from "@/lib/themes";

export const metadata: Metadata = {
  title: "LYBRY — Stories begin here. Worlds unfold.",
  description:
    "Discover books, comics and interactive stories. Read, create and share new worlds with LYBRY.",
  applicationName: "LYBRY",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "LYBRY" },
};

// Literary Ivory app chrome + safe-area-aware viewport so the installed PWA feels native.
export const viewport: Viewport = {
  themeColor: "#F3F0E9",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const seasons = await getThemeSchedule();
  // Light is the default look; dark is opt-in (Settings or the theme toggle).
  // suppressHydrationWarning: the inline script below sets data-theme on <html>
  // from localStorage before React hydrates, so the server/client attributes
  // differ by design — without this React 19 treats it as an unpatchable root
  // mismatch and can blank the page.
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var r=document.documentElement;var t=localStorage.getItem('libry-theme')||'light';var d=t==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t;r.setAttribute('data-theme',d==='dark'?'dark':'light');var ac=localStorage.getItem('leep-accent');if(ac&&ac!=='laterite')r.setAttribute('data-accent',ac);var u=localStorage.getItem('leep-ui');if(u&&u!=='classic')r.setAttribute('data-ui',u);var ic=localStorage.getItem('leep-icons');if(ic&&ic!=='line')r.setAttribute('data-icons',ic);var fo=localStorage.getItem('leep-font');if(fo&&fo!=='classic')r.setAttribute('data-font',fo);var ts=localStorage.getItem('leep-text');if(ts&&ts!=='100')r.style.fontSize=ts+'%';if(localStorage.getItem('leep-motion')==='reduce')r.setAttribute('data-motion','reduce');}catch(e){}try{if(document.cookie.indexOf('leep_splash=1')>-1){document.documentElement.classList.add('leep-splash');document.cookie='leep_splash=; Max-Age=0; Path=/';}else if(!localStorage.getItem('lybry-intro-seen')){localStorage.setItem('lybry-intro-seen','1');document.documentElement.classList.add('leep-splash');}}catch(e){}`,
          }}
        />
        {/* Genre look + seasonal theme (by date, from the admin schedule). */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript(seasons) }} />
        <AppSplash />
        <SoundFX />
        <AmbienceHost />
        {children}
        <AppFooter />
        <LybryCompanion />
        <CookieBanner />
      </body>
    </html>
  );
}

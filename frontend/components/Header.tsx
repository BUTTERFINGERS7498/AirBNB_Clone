"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import AuthModal from "./AuthModal";
import { GUEST_ACCOUNT, HOST_ACCOUNT, readSession, writeSession, type SessionUser } from "@/lib/session";
import AirbnbLogo from "./AirbnbLogo";
import SearchPill from "./SearchPill";

type ExploreTab = "all" | "homes" | "experiences" | "services";

const TAB_PATH: Record<ExploreTab, string> = {
  all: "/",
  homes: "/homes",
  experiences: "/experiences",
  services: "/services",
};

function tabFromPath(path: string): ExploreTab {
  if (path === "/homes") return "homes";
  if (path === "/experiences") return "experiences";
  if (path === "/services") return "services";
  return "all";
}

const ExploreTabContext = createContext<{ tab: ExploreTab; selectTab: (tab: ExploreTab) => void } | null>(null);

export function ExploreTabs({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [tab, setTab] = useState<ExploreTab>(tabFromPath(pathname));

  useEffect(() => {
    setTab(tabFromPath(pathname));
  }, [pathname]);

  useEffect(() => {
    function onPop() {
      setTab(tabFromPath(window.location.pathname));
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function selectTab(next: ExploreTab) {
    const path = TAB_PATH[next];
    if (window.location.pathname !== path) {
      // Next.js replaces history.pushState and turns it into a route compile. Call the native one.
      History.prototype.pushState.call(window.history, null, "", path);
    }
    setTab(next);
    window.scrollTo(0, 0);
  }

  return <ExploreTabContext.Provider value={{ tab, selectTab }}>{children}</ExploreTabContext.Provider>;
}

export function useExploreTab() {
  return useContext(ExploreTabContext);
}

type HeaderProps = {
  compact?: boolean;
  initialWhere?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
};

const TABS: { key: ExploreTab; label: string; still: string }[] = [
  { key: "all", label: "All", still: "/airbnb/tab-all-still.png" },
  { key: "homes", label: "Homes", still: "/airbnb/tab-homes-still.png" },
  { key: "experiences", label: "Experiences", still: "/airbnb/tab-experiences-still.png" },
  { key: "services", label: "Services", still: "/airbnb/tab-services-still.png" },
];

export default function Header({
  compact = false,
  initialWhere = "",
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = 0,
}: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const explore = useExploreTab();
  const tab: ExploreTab = explore?.tab ?? tabFromPath(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const isExplore = pathname === "/" || pathname === "/homes" || pathname === "/experiences" || pathname === "/services";
  const hosting = user?.role === "host";
  const showFull = isExplore && !compact && !hosting;
  const bare = !hosting && (pathname === "/trips" || pathname === "/wishlists" || pathname === "/messages");

  function enterRole(role: "guest" | "host") {
    const next = role === "host" ? HOST_ACCOUNT : GUEST_ACCOUNT;
    writeSession(next);
    setUser(next);
    setMenuOpen(false);
    router.push(role === "host" ? "/host" : "/");
    router.refresh();
  }

  useEffect(() => {
    setUser(readSession());
  }, []);

  function openAuth() {
    setMenuOpen(false);
    setAuthOpen(true);
  }

  useEffect(() => {
    if (!showFull) return;
    const onScroll = () => setCollapsed(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [showFull]);

  return (
    <div className={`header-shell ${showFull ? "header-shell-home" : ""} ${showFull && collapsed ? "is-collapsed" : ""}`}>
      <header className={`site-header ${showFull ? "site-header-home" : "site-header-compact"}`}>
        <div className={`header-top ${bare ? "header-top-bare" : ""}`}>
          <AirbnbLogo onHome={explore ? () => explore.selectTab("all") : undefined} />

          {hosting ? (
            <nav className="host-nav" aria-label="Hosting">
              <Link href="/host/today" className={pathname === "/host/today" ? "on" : ""}>Today</Link>
              <Link href="/host/calendar" className={pathname === "/host/calendar" ? "on" : ""}>Calendar</Link>
              <Link href="/host" className={pathname === "/host" ? "on" : ""}>Listings</Link>
              <Link href="/messages" className={pathname === "/messages" ? "on" : ""}>Messages</Link>
            </nav>
          ) : showFull ? (
            <div className="header-center">
              <nav className="header-tabs" aria-label="Search categories" role="tablist">
                {TABS.map(({ key, label, still }) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={tab === key}
                    className={`header-tab header-tab-${key} ${tab === key ? "active" : ""}`}
                    onClick={() => explore?.selectTab(key)}
                  >
                    <span className="tab-icon-slot">
                      <span className="tab-icon-scale">
                        <img src={still} alt="" width={36} height={36} />
                      </span>
                    </span>
                    <span>{label}</span>
                  </button>
                ))}
              </nav>
            </div>
          ) : bare ? null : (
            <div className="header-center-compact">
              <SearchPill
                compact
                initialWhere={initialWhere}
                initialCheckIn={initialCheckIn}
                initialCheckOut={initialCheckOut}
                initialGuests={initialGuests}
              />
            </div>
          )}

          <div className="header-right">
            {!bare && !showFull && !hosting ? <div id="header-filters-slot" /> : null}
            {hosting ? null : (
              <Link href="/host" className="header-link">
                Become a host
              </Link>
            )}
            <button type="button" className="header-round" aria-label="Account" onClick={() => (user ? setMenuOpen((v) => !v) : openAuth())}>
              <span className="avatar-circle" aria-hidden="true" />
            </button>
            <div className="profile-menu-wrap">
              <button
                type="button"
                className="header-round"
                aria-label="Main navigation menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
              >
                <svg viewBox="0 0 32 32" width="16" height="16" aria-hidden="true">
                  <path d="M4 8h24M4 16h24M4 24h24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
              </button>
              {menuOpen && (
                <div className="profile-dropdown" role="menu">
                  {user ? (
                    <div className="profile-user">
                      {user.name}
                      <span>{hosting ? "Hosting" : "Traveling"}</span>
                    </div>
                  ) : null}
                  {hosting ? (
                    <button type="button" role="menuitem" onClick={() => enterRole("guest")}>Switch to traveling</button>
                  ) : (
                    <>
                      <Link href="/trips" role="menuitem" onClick={() => setMenuOpen(false)}>Trips</Link>
                      <Link href="/wishlists" role="menuitem" onClick={() => setMenuOpen(false)}>Wishlists</Link>
                      <Link href="/messages" role="menuitem" onClick={() => setMenuOpen(false)}>Messages</Link>
                      <hr />
                      <button type="button" role="menuitem" onClick={() => enterRole("host")}>Switch to hosting</button>
                    </>
                  )}
                  {user ? (
                    <Link href="/account/identity" role="menuitem" onClick={() => setMenuOpen(false)}>Identity verification</Link>
                  ) : null}
                  {user ? (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        writeSession(null);
                        setUser(null);
                        setMenuOpen(false);
                        router.push("/");
                        router.refresh();
                      }}
                    >
                      Log out
                    </button>
                  ) : (
                    <button type="button" role="menuitem" onClick={openAuth}>Log in or sign up</button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {showFull && (
        <div className="header-search-row">
          <SearchPill
            serviceMode={tab === "services"}
            initialWhere={initialWhere}
            initialCheckIn={initialCheckIn}
            initialCheckOut={initialCheckOut}
            initialGuests={initialGuests}
          />
        </div>
      )}
      {authOpen ? (
        <AuthModal
          onClose={() => setAuthOpen(false)}
          onSuccess={(next) => {
            setUser(next);
            setAuthOpen(false);
            router.push(next.role === "host" ? "/host" : "/trips");
            router.refresh();
          }}
        />
      ) : null}
    </div>
  );
}

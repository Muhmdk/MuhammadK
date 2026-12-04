"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { GitHubIcon, LinkedInIcon, FileIcon } from "./icons";
import { navItems, profile } from "./content";

// Must match the max-width breakpoint in globals.css where the sidebar becomes a slide-in menu.
const MOBILE_QUERY = "(max-width: 991px)";

function subscribeToMobile(onChange: () => void) {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const isMobileViewport = () => window.matchMedia(MOBILE_QUERY).matches;

function focusableIn(container: HTMLElement | null) {
  return Array.from(container?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
}

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(navItems[0].id);
  // On the server and during hydration this is false, so the sidebar is never inert on desktop.
  const isMobile = useSyncExternalStore(subscribeToMobile, isMobileViewport, () => false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  // The closed slide-in menu is off screen: keep it out of the tab order and the accessibility tree.
  const hidden = isMobile && !open;

  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  };

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the menu if the window grows past the breakpoint while it is open.
  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const onChange = () => {
      if (!media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    focusableIn(sidebarRef.current)[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      // Keep Tab inside the open menu and its close button.
      const items = focusableIn(sidebarRef.current);
      const last = items[items.length - 1];
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        buttonRef.current?.focus();
      } else if (event.shiftKey && document.activeElement === buttonRef.current) {
        event.preventDefault();
        last?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // After picking a section from the mobile menu, move focus to that section so it isn't left on a hidden link.
  const navigate = (id: string) => {
    setOpen(false);
    if (!isMobile) return;
    const target = document.getElementById(id);
    if (!target) return;
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`menu-button${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-controls="site-sidebar"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
      </button>

      <button
        type="button"
        className={`sidebar-scrim${open ? " is-open" : ""}`}
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => close(true)}
      />

      <header
        ref={sidebarRef}
        id="site-sidebar"
        className={`sidebar${open ? " is-open" : ""}`}
        inert={hidden}
        aria-hidden={hidden || undefined}
      >
        <div>
          <a className="brand" href="#home" onClick={() => navigate("home")}>
            {profile.name}.
          </a>
          <nav className="side-nav" aria-label="Sections">
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={active === item.id ? "is-active" : undefined}
                    aria-current={active === item.id ? "location" : undefined}
                    onClick={() => navigate(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="sidebar-foot">
          <a className="sidebar-email" href={`mailto:${profile.email}`}>
            {profile.email.split("@")[0]}
            <wbr />@{profile.email.split("@")[1]}
          </a>
          <ul className="social-links">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GitHubIcon />
              </a>
            </li>
            <li>
              <a href={profile.resume} target="_blank" rel="noreferrer" aria-label="Résumé (PDF)">
                <FileIcon />
              </a>
            </li>
          </ul>
          <p className="sidebar-note">{profile.location}</p>
        </div>
      </header>
    </>
  );
}

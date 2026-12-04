"use client";

import { useEffect, useState } from "react";
import { GitHubIcon, LinkedInIcon, FileIcon } from "./icons";
import { navItems, profile } from "./content";

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(navItems[0].id);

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

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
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
        onClick={() => setOpen(false)}
      />

      <header id="site-sidebar" className={`sidebar${open ? " is-open" : ""}`}>
        <div>
          <a className="brand" href="#home" onClick={() => setOpen(false)}>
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
                    onClick={() => setOpen(false)}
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

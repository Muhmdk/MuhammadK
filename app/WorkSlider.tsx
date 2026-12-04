"use client";

import { useRef, useState } from "react";
import type { Project } from "./content";

export function WorkSlider({ projects }: { projects: Project[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const frameRef = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const cards = () => Array.from(trackRef.current?.children ?? []) as HTMLElement[];
  const inset = (track: HTMLElement) => parseFloat(getComputedStyle(track).paddingLeft) || 0;

  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = cards()[index];
    if (!track || !card) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: card.offsetLeft - inset(track), behavior: reduceMotion ? "auto" : "smooth" });
  };

  const onScroll = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (!track) return;
      const left = track.scrollLeft + inset(track);
      const items = cards();
      const nearest = items.reduce(
        (best, card, index) => {
          const distance = Math.abs(card.offsetLeft - left);
          return distance < best.distance ? { index, distance } : best;
        },
        { index: 0, distance: Number.POSITIVE_INFINITY },
      );
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      setAtEnd(end);
      setActive(end ? items.length - 1 : nearest.index);
    });
  };

  return (
    <div className="work-slider">
      <ul className="work-track" ref={trackRef} onScroll={onScroll} aria-label="Projects">
        {projects.map((project, index) => (
          <li className="work-card" key={project.name}>
            <div className={`work-frame${project.image ? "" : " is-type"}`}>
              {project.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={project.image.src} alt={project.image.alt} width="1440" height="900" loading={index < 2 ? "eager" : "lazy"} />
              ) : (
                <div className="type-cover" aria-hidden="true">
                  <span className="type-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="type-kind">{project.kind}</span>
                  <span className="type-name">{project.name}</span>
                </div>
              )}
            </div>
            <div className="work-meta">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{project.kind}</span>
              <span>{project.year}</span>
            </div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <ul className="work-points">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="work-stack">{project.stack.join(" · ")}</p>
            <div className="work-links">
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
              {project.note ? <span className="work-note">{project.note}</span> : null}
            </div>
          </li>
        ))}
      </ul>

      <div className="work-controls">
        <div className="work-dots">
          {projects.map((project, index) => (
            <button
              type="button"
              key={project.name}
              className={active === index ? "is-active" : undefined}
              aria-label={`Show ${project.name}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <div className="work-arrows">
          <button type="button" aria-label="Previous project" disabled={active === 0} onClick={() => goTo(Math.max(0, active - 1))}>
            ←
          </button>
          <button type="button" aria-label="Next project" disabled={atEnd} onClick={() => goTo(Math.min(projects.length - 1, active + 1))}>
            →
          </button>
        </div>
      </div>
    </div>
  );
}

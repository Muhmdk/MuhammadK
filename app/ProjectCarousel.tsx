"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  { index: "01", name: "AirOps AI", eyebrow: "AIRLINE RECOVERY, WITHOUT THE GUESSWORK", description: "A disruption prediction and recovery platform that models network-wide impact, ranks recovery options, and keeps every controller decision traceable.", outcome: "73 passing tests + production build", tags: ["Angular", ".NET", "PostgreSQL", "Event-driven"], image: "/project-airops.jpg", alt: "Conceptual AirOps AI command center showing flight paths, disruption alerts, and recovery rankings" },
  { index: "02", name: "SakinaAI", eyebrow: "LOCAL AI WITH SAFETY BUILT IN", description: "A self-hosted student wellness assistant, fine-tuned on 2,200 dialogues and gated by a 120-prompt adversarial safety suite before changes ship.", outcome: "Llama 3.1 8B, tuned + quantized locally", tags: ["QLoRA", "MLX", "Ollama", "LLM-as-judge"], image: "/project-sakina.jpg", alt: "Conceptual SakinaAI wellness assistant with conversation, breathing, and safety cards" },
  { index: "03", name: "Parked Vehicle Detection", eyebrow: "COMPUTER VISION IN THE REAL WORLD", description: "A modular parking occupancy system with a custom YOLOv8 model, automated dataset conversion, and live inference across images and video.", outcome: "End-to-end ML pipeline", tags: ["Python", "OpenCV", "YOLOv8", "Flask"], image: "/project-parking.jpg", alt: "Conceptual parking lot video feed with YOLO detection boxes marking empty and occupied spaces" },
  { index: "04", name: "AgentHub", eyebrow: "AGENTOPS, WITH A SAFETY NET", description: "A local-first AgentOps and ModelOps control plane for evaluating, governing, releasing, observing, and safely rolling back AI agents.", outcome: "Release gates → canary → evidence-backed rollback", tags: ["Python", "FastAPI", "PostgreSQL", "OpenTelemetry", "LangGraph", "Azure"], image: "/project-agenthub.png", alt: "AgentHub progressive delivery console showing release readiness, traffic routing, and canary controls", href: "https://muhmdk.github.io/AgentHub/" },
];

export function ProjectCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const [active, setActive] = useState(1);

  const goTo = (index: number, behavior: ScrollBehavior = "smooth") => {
    const track = trackRef.current;
    const card = track?.children.item(index) as HTMLElement | null;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2, behavior });
    setActive(index);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => goTo(1, "auto"), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const updateActive = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (!track) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      const cards = Array.from(track.children) as HTMLElement[];
      const closest = cards.reduce((best, card, index) => {
        const distance = Math.abs(card.offsetLeft + card.clientWidth / 2 - center);
        return distance < best.distance ? { index, distance } : best;
      }, { index: 0, distance: Number.POSITIVE_INFINITY });
      setActive(closest.index);
    });
  };

  return (
    <div className="carousel-shell">
      <div className="carousel-controls" aria-label="Project carousel controls">
        <span>{String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
        <div><button onClick={() => goTo(Math.max(0, active - 1))} disabled={active === 0} aria-label="Previous project">←</button><button onClick={() => goTo(Math.min(projects.length - 1, active + 1))} disabled={active === projects.length - 1} aria-label="Next project">→</button></div>
      </div>
      <div className="project-track" ref={trackRef} onScroll={updateActive} role="region" aria-label="Selected projects. Scroll horizontally to explore.">
        {projects.map((project, index) => (
          <article className={`project-card ${active === index ? "is-active" : ""}`} key={project.name} aria-current={active === index ? "true" : undefined}>
            <div className="project-art">
              <img src={project.image} alt={project.alt} width="1792" height="1024" loading={index === 1 ? "eager" : "lazy"} />
              <span className="project-visual-tag">{project.href ? "LIVE WALKTHROUGH" : "PROJECT VISUAL"}</span>
            </div>
            <div className="project-body">
              <div className="project-top"><span>{project.index}</span><span aria-hidden="true">↗</span></div>
              <p className="project-eyebrow">{project.eyebrow}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <p className="project-outcome">↳ {project.outcome}</p>
              <ul>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              {project.href && <a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live walkthrough`}>Open project <span aria-hidden="true">↗</span></a>}
            </div>
          </article>
        ))}
      </div>
      <div className="carousel-dots" aria-hidden="true">{projects.map((project, index) => <span className={active === index ? "active" : ""} key={project.name} />)}</div>
    </div>
  );
}

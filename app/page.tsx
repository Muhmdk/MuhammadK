const projects = [
  { index: "01", name: "AirOps AI", eyebrow: "AIRLINE RECOVERY, WITHOUT THE GUESSWORK", description: "A disruption prediction and recovery platform that models network-wide impact, ranks recovery options, and keeps every controller decision traceable.", outcome: "73 passing tests + production build", tags: ["Angular", ".NET", "PostgreSQL", "Event-driven"] },
  { index: "02", name: "SakinaAI", eyebrow: "LOCAL AI WITH SAFETY BUILT IN", description: "A self-hosted student wellness assistant, fine-tuned on 2,200 dialogues and gated by a 120-prompt adversarial safety suite before changes ship.", outcome: "Llama 3.1 8B, tuned + quantized locally", tags: ["QLoRA", "MLX", "Ollama", "LLM-as-judge"] },
  { index: "03", name: "Parked Vehicle Detection", eyebrow: "COMPUTER VISION IN THE REAL WORLD", description: "A modular parking occupancy system with a custom YOLOv8 model, automated dataset conversion, and live inference across images and video.", outcome: "End-to-end ML pipeline", tags: ["Python", "OpenCV", "YOLOv8", "Flask"] },
];

const skills = ["Go", "Python", "C#", "JavaScript", "Angular", "React", ".NET", "FastAPI", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "TensorFlow"];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Muhammad Khan, home">MK<span>.</span></a>
        <nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#about">About</a></nav>
        <a className="nav-cta" href="mailto:Muhammadlivee@icloud.com">Let&apos;s talk <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="status-pill"><i /> Toronto-based · open to opportunities</div>
          <p className="kicker">AI ENGINEER / SOFTWARE ENGINEER</p>
          <h1>I build AI that<br /><em>earns its keep.</em></h1>
          <p className="hero-deck">I&apos;m Muhammad — a software engineer who turns ambitious AI ideas into reliable products, from LLM systems to real-time backends.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">See what I&apos;ve built <span>↓</span></a>
            <a className="button button-ghost" href="/Muhammad-Khan-Resume.pdf" target="_blank">Read my resume <span>↗</span></a>
          </div>
        </div>
        <div className="hero-visual" aria-label="A small snapshot of Muhammad's engineering focus">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="core-card"><span className="core-label">CURRENT MODE</span><strong>SHIP<br />USEFUL<br />THINGS.</strong><div className="core-footer"><span>AI</span><span>BACKEND</span><span>CLOUD</span></div></div>
          <span className="float-note note-one">prompt caching<br /><b>−33% tokens</b></span>
          <span className="float-note note-two">deployments<br /><b>40% faster</b></span>
        </div>
      </section>

      <div className="ticker" aria-hidden="true"><div>LLM SYSTEMS <span>✦</span> BACKEND ENGINEERING <span>✦</span> CLOUD INFRASTRUCTURE <span>✦</span> PRODUCTION MINDSET <span>✦</span></div></div>

      <section className="section projects" id="work">
        <div className="section-heading"><div><span className="section-number">01 / SELECTED WORK</span><h2>Built to leave<br />the demo stage.</h2></div><p>Three projects where the hard part wasn&apos;t the idea — it was making the whole system work.</p></div>
        <div className="project-grid">{projects.map((project) => (
          <article className="project-card" key={project.name}>
            <div className="project-top"><span>{project.index}</span><span aria-hidden="true">↗</span></div>
            <p className="project-eyebrow">{project.eyebrow}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><p className="project-outcome">↳ {project.outcome}</p>
            <ul>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          </article>
        ))}</div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-heading compact"><div><span className="section-number">02 / EXPERIENCE</span><h2>Where I&apos;ve<br />made an impact.</h2></div></div>
        <article className="experience-card">
          <div className="experience-meta"><span>DEC 2024 — JUN 2025</span><span>TORONTO / REMOTE</span></div>
          <div className="experience-main"><div><p>Learning Mode AI</p><h3>Software Engineer Intern,<br /><em>AI &amp; Backend</em></h3></div>
            <ul><li>Built a Go service that answers questions about video, with isolated chat threads per video.</li><li>Cut billed input tokens by roughly one third through byte-stable transcripts and prompt caching.</li><li>Designed provider-agnostic inference with Amazon Bedrock failover and tested failure modes.</li><li>Built an AWS transcription fallback that increased coverage 30% and reduced errors 25%.</li></ul>
          </div>
        </article>
      </section>

      <section className="section about" id="about"><div className="about-grid">
        <div className="about-statement"><span className="section-number">03 / ABOUT</span><h2>Engineer by training.<br /><em>Builder by default.</em></h2></div>
        <div className="about-copy"><p>I&apos;m a Software Engineering graduate from Toronto Metropolitan University. I like the part of engineering where models, APIs, infrastructure, and product decisions all meet.</p><p>My sweet spot is taking something uncertain — a flaky inference path, a messy data flow, a promising prototype — and giving it a dependable shape.</p><div className="quick-facts"><span>Based in Toronto</span><span>B.Eng. Software Engineering</span><span>Graduated April 2026</span></div></div>
      </div></section>

      <section className="stack-section" aria-labelledby="stack-title"><div className="stack-heading"><span className="section-number">04 / TOOLBOX</span><h2 id="stack-title">The things I reach for.</h2></div><div className="skill-cloud">{skills.map((skill, index) => <span className={index % 4 === 0 ? "accent-skill" : ""} key={skill}>{skill}</span>)}</div></section>

      <footer><p className="footer-kicker">HAVE A HARD PROBLEM?</p><h2>Let&apos;s make it<br /><em>work for real.</em></h2>
        <div className="footer-links"><a href="mailto:Muhammadlivee@icloud.com">Email me <span>↗</span></a><a href="https://www.linkedin.com/in/muhmdk" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a><a href="https://github.com/Muhmdk" target="_blank" rel="noreferrer">GitHub <span>↗</span></a></div>
        <div className="footer-bottom"><span>© 2026 Muhammad Khan</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}

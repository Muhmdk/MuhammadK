import { ProjectCarousel } from "./ProjectCarousel";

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
        <figure className="hero-photo">
          <div className="photo-frame">
            <img src="/muhammad-khan-portrait.jpg" alt="Muhammad Khan standing beside the lagoon at the Palace of Fine Arts" width="1013" height="1800" fetchPriority="high" />
            <span className="photo-wash" aria-hidden="true" />
          </div>
          <figcaption><span>THE PERSON BEHIND THE SYSTEMS</span><span>SF · 2025</span></figcaption>
          <span className="photo-note note-one">prompt caching<br /><b>−33% tokens</b></span>
          <span className="photo-note note-two">deployments<br /><b>40% faster</b></span>
        </figure>
      </section>

      <div className="ticker" aria-hidden="true"><div>LLM SYSTEMS <span>✦</span> BACKEND ENGINEERING <span>✦</span> CLOUD INFRASTRUCTURE <span>✦</span> PRODUCTION MINDSET <span>✦</span></div></div>

      <section className="section projects" id="work">
        <div className="section-heading"><div><span className="section-number">01 / SELECTED WORK</span><h2>Built to leave<br />the demo stage.</h2></div><p>Three projects where the hard part wasn&apos;t the idea — it was making the whole system work.</p></div>
        <ProjectCarousel />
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

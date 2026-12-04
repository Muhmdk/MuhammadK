import type { CSSProperties } from "react";
import { ContactForm } from "./ContactForm";
import { MailIcon, LinkedInIcon, GitHubIcon, PinIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Sidebar } from "./Sidebar";
import { WorkSlider } from "./WorkSlider";
import { education, experience, facts, focusAreas, moreProjects, otherTools, profile, projects, skills } from "./content";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;
const meter = (level: number, index: number) => ({ "--level": `${level}%`, "--i": index }) as CSSProperties;

export default function Home() {
  return (
    <>
      <Sidebar />
      <Reveal />

      <main className="main">
        <section id="home" className="section hero" data-index="01">
          <div className="hero-grid">
            <div className="hero-photo" data-reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/portrait-grad.webp"
                alt="Muhammad Khan in his graduation gown"
                width="1000"
                height="1000"
                fetchPriority="high"
              />
            </div>
            <div className="hero-copy">
              <p className="kicker">Software Engineer · Backend &amp; AI · Toronto</p>
              <h1 className="hero-name" aria-label={profile.name}>
                <span className="line" aria-hidden="true">
                  <span>Muhammad</span>
                </span>
                <span className="line" aria-hidden="true">
                  <span>Khan</span>
                </span>
              </h1>
            </div>
          </div>

          <div className="focus-grid">
            {focusAreas.map((area, index) => (
              <div className="focus-item" data-reveal style={delay(index * 90)} key={area.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h2 className="sub-heading">{area.title}</h2>
                <p>{area.text}</p>
              </div>
            ))}
          </div>

          <div className="hero-actions" data-reveal>
            <a className="button button-dark" href="#work">
              View my work
            </a>
            <a className="button button-accent" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
          </div>
        </section>

        <section id="about" className="section" data-index="02">
          <div className="two-col">
            <div data-reveal>
              <h2 className="display-4">Education</h2>
              <div className="entry">
                <span className="entry-date">{education.dates}</span>
                <h3 className="entry-title">{education.degree}</h3>
                <p className="entry-sub">{education.specialization}</p>
                <p>{education.school}</p>
                <p className="entry-muted">Courses: {education.courses}</p>
                <a className="button button-accent button-small" href={education.certificate} target="_blank" rel="noreferrer">
                  Degree (PDF)
                </a>
              </div>
            </div>
            <div data-reveal style={delay(90)}>
              <h2 className="display-4">Experience</h2>
              <div className="entry">
                <span className="entry-date">
                  {experience.dates} · {experience.location}
                </span>
                <h3 className="entry-title">{experience.company}</h3>
                <p className="entry-sub">{experience.title}</p>
                <ul className="entry-points">
                  {experience.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section" data-index="03">
          <div className="intro-split" data-reveal>
            <p className="kicker">Introduction</p>
            <h2 className="intro-heading">Backend and AI engineer.</h2>
            <p className="intro-text">
              I graduated from Toronto Metropolitan University in June 2026 with a Computer Engineering degree and a specialization in
              Software Engineering. I build backend services, AI agents and voice AI, and I care about the parts that keep them running:
              tests, evals, CI/CD, monitoring and safe releases.
            </p>
          </div>

          <div className="two-col">
            <div data-reveal>
              <table className="facts">
                <tbody>
                  {facts.map((fact) => (
                    <tr key={fact.label}>
                      <th scope="row">{fact.label}</th>
                      <td>
                        {fact.href ? (
                          <a href={fact.href} target={fact.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                            {fact.value}
                          </a>
                        ) : (
                          fact.value
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div data-reveal style={delay(90)}>
              <ul className="skill-list">
                {skills.map((skill, index) => (
                  <li key={skill.name} style={meter(skill.level, index)}>
                    <div className="skill-head">
                      <span>{skill.name}</span>
                      <span>{`${skill.level}%`}</span>
                    </div>
                    <div className="skill-track" aria-hidden="true">
                      <div className="skill-fill" />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="skill-more">{`Also: ${otherTools.join(", ")}`}</p>
            </div>
          </div>
        </section>

        <section id="work" className="section" data-index="04">
          <div className="work-head" data-reveal>
            <div>
              <p className="kicker">Selected projects</p>
              <h2 className="display-1">Work</h2>
            </div>
            <div>
              <p>Four projects from the last two years: AI agents, voice AI, live captions and a fine-tuned model.</p>
              <a className="button button-dark button-block" href={profile.github} target="_blank" rel="noreferrer">
                All repositories
              </a>
            </div>
          </div>
          <div data-reveal>
            <WorkSlider projects={projects} />
          </div>
          <div className="more-work" data-reveal>
            <h3 className="more-work-title">More on GitHub</h3>
            <ul>
              {moreProjects.map((project) => (
                <li key={project.name}>
                  <a href={project.href} target="_blank" rel="noreferrer">
                    {project.name} <span aria-hidden="true">↗</span>
                  </a>
                  <span>{project.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="section" data-index="05">
          <div className="intro" data-reveal>
            <p className="kicker">Get in touch</p>
            <h2 className="display-1">Contact</h2>
            <p>Open to new roles. Email is the quickest way to reach me.</p>
          </div>

          <div className="contact-grid">
            <ul className="contact-list" data-reveal>
              <li>
                <MailIcon />
                <strong>Email</strong>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <LinkedInIcon />
                <strong>LinkedIn</strong>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/muhmdk
                </a>
              </li>
              <li>
                <GitHubIcon />
                <strong>GitHub</strong>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  github.com/Muhmdk
                </a>
              </li>
              <li>
                <PinIcon />
                <strong>Location</strong>
                <span>{profile.location}</span>
              </li>
            </ul>
            <div data-reveal style={delay(90)}>
              <h3 className="contact-lead">Have a role, a project or a question? Send me a note.</h3>
              <ContactForm email={profile.email} />
            </div>
          </div>
        </section>

        <footer className="footer">
          <p>© 2026 Muhammad Khan</p>
        </footer>
      </main>
    </>
  );
}

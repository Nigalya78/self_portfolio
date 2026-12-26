import Image from "next/image";
import { education, experience, highlights, profile, projects, recognition, skills, type Project } from "@/data/site";

const external = { target: "_blank", rel: "noopener noreferrer" };

function ProjectEntry({ p }: { p: Project }) {
  return (
    <article className="entry">
      <div className="entry-head">
        <h3>{p.name}</h3>
        <span className="date">{p.date}</span>
      </div>
      <p className="sub">{p.kind}</p>
      <p>{p.summary}</p>
      {p.points.length > 0 && <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
      <p className="stack">{p.stack.join(" · ")}</p>
      {p.link && <a className="link" href={p.link.href} {...external}>{p.link.label} <span aria-hidden="true">↗</span></a>}
      {p.image && (
        <Image className="shot" src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height}
          sizes="(max-width: 760px) 100vw, 720px" />
      )}
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top wrap">
        <a className="brand" href="#main">{profile.name}</a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main" className="wrap">
        <div className="intro">
          <p className="sub">{profile.seeking}</p>
          <h1>{profile.headline}</h1>
          <p className="lead">{profile.intro}</p>
          <p className="links">
            <a href={profile.resume} download>Resume</a>
            {profile.links.map((l) => <a key={l.label} href={l.href} {...external}>{l.label}</a>)}
          </p>
          <ul className="facts" aria-label="Highlights">
            {highlights.map((h) => <li key={h.label}><strong>{h.value}</strong><span>{h.label}</span></li>)}
          </ul>
        </div>

        <section id="projects">
          <h2>Projects</h2>
          {projects.map((p) => <ProjectEntry key={p.name} p={p} />)}
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <article className="entry">
            <div className="entry-head">
              <h3>{experience.role}</h3>
              <span className="date">{experience.date}</span>
            </div>
            <p className="sub">{experience.company}</p>
            <ul className="points">{experience.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </article>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <dl className="rows">
            {skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}
          </dl>
        </section>

        <section id="education">
          <h2>Education</h2>
          <dl className="rows">
            {education.map((e) => (
              <div key={e.title}><dt>{e.date}</dt><dd><strong>{e.title}</strong><span>{e.place}, {e.note}</span></dd></div>
            ))}
          </dl>
        </section>

        <section id="recognition">
          <h2>Awards and certificates</h2>
          <ul className="list">
            {recognition.map((r) => <li key={r.title}><strong>{r.title}</strong><span>{r.place}</span></li>)}
          </ul>
        </section>
      </main>

      <footer id="contact" className="wrap">
        <h2>Contact</h2>
        <p>I’m looking for a software development internship. I’m based in {profile.location}.</p>
        <p className="links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.phoneHref}>{profile.phone}</a>
        </p>
      </footer>
    </>
  );
}

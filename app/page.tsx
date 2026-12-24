import Image from "next/image";
import ChatToOrder from "@/components/ChatToOrder";
import { education, experience, profile, projects, recognition, skills, type Project } from "@/data/site";

function ProjectText({ p }: { p: Project }) {
  return (
    <div className="project-text">
      <h3>{p.name}</h3>
      <p className="kind">{p.kind}, {p.date}</p>
      <p>{p.summary}</p>
      {p.points.length > 0 && <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
      <p className="stack">Built with {p.stack.join(", ")}</p>
      {p.link && <a className="text-link" href={p.link.href} target="_blank" rel="noopener noreferrer">{p.link.label}</a>}
    </div>
  );
}

export default function Home() {
  const shown = projects.filter((p) => p.image);
  const others = projects.filter((p) => !p.image);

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

      <main id="main">
        <div className="hero wrap">
          <div>
            <h1>{profile.headline}</h1>
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <a className="button" href={profile.resume} download>Download resume</a>
              <a className="button quiet" href="#projects">See projects</a>
            </div>
          </div>
          <ChatToOrder />
        </div>

        <section id="projects" className="wrap block">
          <h2>Projects</h2>
          {shown.map((p, i) => (
            <article key={p.name} className="project">
              <ProjectText p={p} />
              <Image src={p.image!.src} alt={p.image!.alt} width={p.image!.width} height={p.image!.height}
                sizes="(max-width: 860px) 100vw, 640px" priority={i === 0} />
            </article>
          ))}
          <div className="others">
            {others.map((p) => <article key={p.name}><ProjectText p={p} /></article>)}
          </div>
        </section>

        <section id="experience" className="band">
          <div className="wrap split">
            <h2>Experience</h2>
            <div>
              <h3>{experience.role}</h3>
              <p className="kind">{experience.company}, {experience.date}</p>
              <ul>{experience.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="skills" className="wrap split block">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}
          </dl>
        </section>

        <section id="education" className="wrap split block">
          <h2>Education</h2>
          <ul className="records">
            {education.map((e) => (
              <li key={e.title}><strong>{e.title}</strong><span>{e.place}</span><span>{e.date}, {e.note}</span></li>
            ))}
          </ul>
        </section>

        <section id="recognition" className="wrap split block">
          <h2>Awards and certificates</h2>
          <ul className="records">
            {recognition.map((r) => <li key={r.title}><strong>{r.title}</strong><span>{r.place}</span></li>)}
          </ul>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Looking for a software development intern?</h2>
          <p>Email or call me. I’m based in {profile.location}.</p>
          <p className="reach">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.phoneHref}>{profile.phone}</a>
          </p>
          <p className="social">
            {profile.links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}
            <a href={profile.resume} download>Resume (PDF)</a>
          </p>
        </div>
      </footer>
    </>
  );
}

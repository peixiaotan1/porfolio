import Image from "next/image";
import {
  assets,
  engineeringFocus,
  paperData,
  skillGroups,
  workData,
} from "@/assets/assets";

const primaryLinks = [
  { label: "Email", text: "peixiaotan1@icloud.com", href: "mailto:peixiaotan1@icloud.com" },
  { label: "GitHub", text: "https://github.com/peixiaotan1", href: "https://github.com/peixiaotan1" },
  { label: "LinkedIn", text: "https://www.linkedin.com/in/xiaopei-tan/", href: "https://www.linkedin.com/in/xiaopei-tan/" },
];

export default function Home() {
  return (
    <main className="page">
      <header className="masthead">
        <h1>Xiaopei Tan</h1>
        <Image
          src={assets.profile_img}
          alt="Xiaopei Tan"
          width={145}
          height={132}
          sizes="145px"
          className="portrait"
          priority
        />
        <ul>
          <li>Computer Science, University of Tennessee, Knoxville. B.S. December 2026.</li>
          <li>I build small tools and systems things, mostly around AI tooling, C/C++, and web backends.</li>
          {primaryLinks.map((link) => (
            <li key={link.href}>
              {link.label}: <a href={link.href}>{link.text}</a>
            </li>
          ))}
        </ul>
      </header>

      <hr />

      <section id="technical-interests">
        <h2>Technical Interests</h2>
        <ul>
          {engineeringFocus.map((item) => (
            <li key={item.title}>
              <strong>{item.title}:</strong> {item.description}
            </li>
          ))}
        </ul>
      </section>

      <hr />

      <section id="projects">
        <h2>Projects</h2>
        <ul>
          {workData.map((project) => (
            <li className="project" key={project.title}>
              <strong>{project.title}</strong>. {project.description}
              <br />
              Technologies: {project.tech.join(", ")}.
              <ul>
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.href}</a>
                  </li>
                ))}
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <hr />

      <section id="papers">
        <h2>Paper</h2>
        <ul>
          {paperData.map((paper) => (
            <li key={paper.title}>
              <strong>{paper.title}</strong>. {paper.description}
              <ul>
                {paper.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.href}</a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <hr />

      <section id="skills">
        <h2>Skills</h2>
        <dl>
          {skillGroups.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <hr />

      <footer>
        <p>Last updated: May 2026.</p>
      </footer>
    </main>
  );
}

'use client'

import Image from "next/image";
import Link from "next/link";
import FighterJetCanvas from "./FighterJetCanvas";
import {
  aboutMe,
  assets,
  paperData,
  profileIntro,
  workData,
} from "@/assets/assets";

const primaryLinks = [
  { label: "Email", text: "peixiaotan@gmail.com", href: "mailto:peixiaotan@gmail.com" },
  { label: "GitHub", text: "https://github.com/peixiaotan1", href: "https://github.com/peixiaotan1" },
  { label: "LinkedIn", text: "https://www.linkedin.com/in/xiaopei-tan/", href: "https://www.linkedin.com/in/xiaopei-tan/" },
];

export default function PortfolioSwitcher() {
  return (
    <main className="page">
      <header className="masthead">
        <div className="classic-intro-row">
          <div>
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
          </div>

          <div className="classic-switch-slot">
            <FighterJetCanvas onActivate={() => window.location.assign("/black-hole/index.html")} />
          </div>
        </div>

        <ul>
          {profileIntro.map((line) => (
            <li key={line}>{line}</li>
          ))}
          {primaryLinks.map((link) => (
            <li key={link.href}>
              {link.label}: <a href={link.href}>{link.text}</a>
            </li>
          ))}
        </ul>
      </header>

      <hr />

      <section id="about-me">
        <h2>About Me</h2>
        <p>{aboutMe}</p>
      </section>

      <hr />

      <section id="others">
        <h2>Others</h2>
        <p>Photos and videos from my outdoor trips.</p>
        <ul className="travel-links">
          <li><Link href="/travel/yubeng">Yubeng Village, Diqing (2024)</Link></li>
          <li><Link href="/travel/siguniang">Mount Siguniang Climb (2023)</Link></li>
        </ul>
      </section>

      <hr />

      <section id="projects">
        <h2>Projects</h2>
        {workData.map((project) => (
          <article className="project" key={project.title}>
            <h3>
              {project.titleHref ? <a href={project.titleHref}>{project.title}</a> : project.title}
            </h3>
            <ul className="project-highlights">
              {project.summary.map((point) =>
                typeof point === "string" ? (
                  <li key={point}>{point}</li>
                ) : (
                  <li key={point.text}>
                    {point.text} <a href={point.link.href}>{point.link.label}</a>.
                  </li>
                )
              )}
            </ul>
            {project.links.map((link) => (
              <p key={link.href}><a href={link.href}>{link.label}</a></p>
            ))}
          </article>
        ))}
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

      <footer>
        <p>Last updated: <time dateTime="2026-12">December 2026</time>.</p>
      </footer>
    </main>
  );
}

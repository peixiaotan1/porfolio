import { workData } from "@/assets/assets";
import MazeTerminal from "./MazeTerminal";
import styles from "./terminal.module.css";

const project = workData.find(({ titleHref }) => titleHref === "/maze");

export const metadata = { title: `${project.title} | Xiaopei Tan` };

export default function MazePage() {
  return (
    <main className="page">
      <p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Keep the Projects fragment on repeat visits. */}
        <a href="/#projects">Back to Projects</a>
      </p>
      <h1>{project.title}</h1>
      <div className={styles.usage}>
        <p>./maze &lt;width&gt; &lt;height&gt; [seed] <span>[-solution]</span> <span>[-d | -d2]</span></p>
        <div>[seed]: int, optional</div>
        <div>[-solution]: optional. Show the shortest path.</div>
        <div>[-d]: optional. Download as PDF.</div>
        <div>[-d2]: optional. Download the maze and solution as a two-page PDF.</div>
      </div>
      <MazeTerminal />
      <p><a href={project.links[0].href}>{project.links[0].label}</a></p>
    </main>
  );
}

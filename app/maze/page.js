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
        <dl>
          <dt>[seed]:</dt>
          <dd>int, optional</dd>
          <dt>[-solution]:</dt>
          <dd>optional. Show the shortest path.</dd>
          <dt>[-d]:</dt>
          <dd>optional. Download as PDF.</dd>
          <dt>[-d2]:</dt>
          <dd>optional. Download the maze and solution as a two-page PDF.</dd>
        </dl>
      </div>
      <MazeTerminal />
      <p><a href={project.links[0].href}>{project.links[0].label}</a></p>
    </main>
  );
}

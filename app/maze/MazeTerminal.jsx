"use client";

import { useEffect, useRef, useState } from "react";
import { runMaze } from "./runMaze";
import styles from "./terminal.module.css";

const initialCommand = "./maze 24 12 -solution";

function MazeOutput({ graph }) {
  const { width, height, walls, dots, path, comments, output } = graph;
  return (
    <>
      <div role="status">{comments.join("\n")}</div>
      <svg
        className={styles.maze}
        viewBox={`-0.1 -0.1 ${width + 0.2} ${height + 0.2}`}
        role="img"
        aria-label={`${width} by ${height} maze from top left to bottom right${path ? " with shortest path in red" : ""}`}
      >
        <g transform={`translate(0 ${height}) scale(1 -1)`} fill="none">
          <path d={walls} stroke="currentColor" strokeWidth=".075" strokeLinecap="square" />
          {path && <polyline points={path} stroke="#ff5757" strokeWidth=".14" strokeLinejoin="round" />}
          {dots.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r=".22" fill={i ? "#63afff" : "#56ed8b"} />
          ))}
        </g>
      </svg>
      <details>
        <summary>Jgraph output</summary>
        <pre>{output}</pre>
      </details>
    </>
  );
}

export default function MazeTerminal() {
  const input = useRef(null);
  const loginTime = useRef(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, " ");
    loginTime.current.dateTime = now.toISOString();
    loginTime.current.textContent = `${now.toDateString().slice(0, 7)} ${day} ${now.toTimeString().slice(0, 8)}`;

    const field = input.current;
    field.focus({ preventScroll: true });
    field.setSelectionRange(field.value.length, field.value.length);
  }, []);

  async function submit(event) {
    event.preventDefault();
    const command = input.current.value.trim();
    if (!command || result?.running) return;
    setResult({ running: true });
    try {
      setResult({ graph: await runMaze(command) });
    } catch (error) {
      setResult({ error: error.message });
    }
  }

  return (
    <section className={styles.terminal} aria-label="Maze terminal">
      <div className={styles.login}>Last login: <time ref={loginTime} /> on ttys000</div>
      <form onSubmit={submit}>
        <label htmlFor="maze-command">(base) xiaopeitan@portfolio ~ %</label>
        <input ref={input} id="maze-command" aria-label="Maze command" defaultValue={initialCommand}
          autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go" />
      </form>
      {result?.running && <div role="status">Running...</div>}
      {result?.error && <div role="alert">{result.error}</div>}
      {result?.graph && <MazeOutput graph={result.graph} />}
    </section>
  );
}

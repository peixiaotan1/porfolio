import { readFile } from "node:fs/promises";
import path from "node:path";
import hljs from "highlight.js/lib/core";
import c from "highlight.js/lib/languages/c";
import cpp from "highlight.js/lib/languages/cpp";
import "highlight.js/styles/github.css";
import "./source-listing.css";

hljs.registerLanguage("c", c);
hljs.registerLanguage("cpp", cpp);

export default async function SourceListing({ title, directory, files, children }) {
  const listings = await Promise.all(files.map(async (file) => {
    const source = await readFile(path.join(process.cwd(), "sources", directory, file), "utf8");
    const language = file.endsWith(".cpp") ? "cpp" : "c";
    return { file, html: hljs.highlight(source, { language }).value };
  }));

  return (
    <main className="page source-listing" id="top">
      <p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Keep the Projects fragment on repeat visits. */}
        <a href="/#projects">Back to Projects</a>
      </p>
      <h1>{title}</h1>
      {children}
      <nav aria-label="Source files">
        <ul>
          {files.map((file) => (
            <li key={file}><a href={`#${file}`}>{file}</a></li>
          ))}
        </ul>
      </nav>
      {listings.map(({ file, html }) => (
        <section key={file} id={file}>
          <header>
            <h2>{file}</h2>
            <a href="#top">Top</a>
          </header>
          <pre><code className="hljs" dangerouslySetInnerHTML={{ __html: html }} /></pre>
        </section>
      ))}
    </main>
  );
}

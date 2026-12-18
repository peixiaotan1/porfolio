import { ConsoleStdout, File, OpenFile, WASI } from "@bjorn3/browser_wasi_shim";

let compiled;

async function loadMaze() {
  const response = await fetch("/maze.wasm");
  if (!response.ok) throw new Error("Could not load maze.wasm");
  return WebAssembly.compile(await response.arrayBuffer());
}

function parseCommand(command) {
  const [program, width, height, ...flags] = command.trim().split(/\s+/);
  const seed = /^\d+$/.test(flags[0]) ? flags.shift() : undefined;
  if (program !== "./maze" || ![width, height].every(n => /^\d+$/.test(n)) ||
      flags.some(flag => !["-solution", "-d", "-d2"].includes(flag)) ||
      new Set(flags).size !== flags.length || (flags.includes("-d") && flags.includes("-d2"))) {
    throw new Error("Usage: ./maze <width> <height> [seed] [-solution] [-d | -d2]");
  }
  if ([width, height].some(n => n < 2 || n > 64)) {
    throw new Error("Width and height must be between 2 and 64.");
  }
  if (Number(seed) > 4294967295) throw new Error("Seed must be between 0 and 4294967295.");
  const args = ["./maze", width, height, seed ?? String(crypto.getRandomValues(new Uint32Array(1))[0])];
  if (flags.includes("-solution")) args.push("-solution");
  return { args, download: flags.find(flag => flag === "-d" || flag === "-d2") };
}

// The C++ program emits Jgraph points for individual walls, endpoints and one optional path.
function readGraph(output) {
  const comments = [];
  const walls = [];
  const dots = [];
  let path;
  for (const line of output.split("\n")) {
    if (line.startsWith("(*")) comments.push(line);
    if (!line.startsWith("  pts ")) continue;
    const points = line.slice(6).trim().split(/\s+/);
    if (points.length === 2) dots.push(points);
    else if (points.length === 4) walls.push(`M${points.join(" ")}`);
    else path = points.join(" ");
  }
  return { output, comments, walls: walls.join(""), dots, path };
}

async function generate(args) {
  compiled ??= loadMaze().catch(error => {
    compiled = undefined;
    throw error;
  });
  const mazeModule = await compiled;
  let output = "";
  const decoder = new TextDecoder();
  const write = bytes => { output += decoder.decode(bytes); };
  const wasi = new WASI(args, [], [
    new OpenFile(new File([])),
    new ConsoleStdout(write),
    new ConsoleStdout(write),
  ], { debug: false });
  const instance = await WebAssembly.instantiate(mazeModule, { wasi_snapshot_preview1: wasi.wasiImport });
  if (wasi.start(instance) !== 0) throw new Error(output);
  return { width: Number(args[1]), height: Number(args[2]), seed: Number(args[3]), ...readGraph(output) };
}

export async function runMaze(command) {
  const { args, download } = parseCommand(command);
  const graph = await generate(args);
  if (download) {
    const { downloadMaze } = await import("./mazePdf");
    const both = download === "-d2";
    // Keep the terminal output unsolved unless requested. Reuse the resolved seed for the answer.
    const printable = both && !graph.path ? await generate([...args, "-solution"]) : graph;
    await downloadMaze(printable, both);
  }
  return graph;
}

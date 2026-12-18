# Xiaopei Tan's Portfolio

A Next.js portfolio with travel albums and a standalone Canvas 2D black hole animation.

## Getting Started

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Run `npm run lint` and `npm run build` to check changes.

## Jgraph Maze Generator

`/maze` runs the original C++ program in the browser and draws its Jgraph output.
The compiled file is checked in, so rebuilding it is optional. To reproduce it
from the project root with WASI SDK 35.0, set `WASI_SDK_PATH` to the SDK directory:

```bash
curl -fsSL https://raw.githubusercontent.com/peixiaotan1/Jgraph_Maze_Generator/40e4f872a3b13ef5dccd942becaf690f9775a3bd/maze.cpp -o /tmp/maze.cpp
"$WASI_SDK_PATH/bin/clang++" -std=c++17 -Oz -flto -fno-exceptions -Wl,--strip-all -Wl,-z,stack-size=2097152 /tmp/maze.cpp -o public/maze.wasm
```

## Contact

- **Email**: peixiaotan1@icloud.com
- **GitHub**: [peixiaotan1](https://github.com/peixiaotan1)

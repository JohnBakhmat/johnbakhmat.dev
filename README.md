# johnbakhmat.dev

A boring personal website inspired by the [Vesper Theme](https://github.com/raunofreiberg/vesper) made using [Astro](https://astro.build) with a sprinkle of Vue and Svelte.

### Stack

- [Astro](https://astro.build)
- [UnoCSS](https://github.com/unocss/unocss)
- [GitHub Pages](https://pages.github.com) (static, rebuilt daily via GitHub Actions)

### Running Locally

This application requires Node.js to run.

```sh
git clone https://github.com/johnbakhmat/johnbakhmat.dev.git
cd johnbakhmat.dev
corepack enable
pnpm i
pnpm dev
```

### Projects section

Pinned repos are fetched at build time. Set `GITHUB_TOKEN` to use your real GitHub pins; without it the build falls back to top public repos by stars.

### Cloning / Forking

This repo was forked from an old version of [nexxel's repo](https://github.com/nexxeln/nexxel.dev) and is licensed under his [Apache-2.0 license](https://github.com/nexxeln/nexxel.dev/blob/main/LICENSE). If you're copying this website, mentally thank him for his work and give him a star on his repo.

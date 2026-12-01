---
title: "Machine Garden: Architecture & Local Markdown Workflow"
date: 2026-11-27
category: Dev Note
tags: [Hexo, Markdown, dev_note, design]
summary: "How this risograph pixel-art homepage combines interactive exploration with a Hexo-compatible local Markdown blog workflow."
---

# Machine Garden & Local Markdown Blog

> *Everything is a machine. Celestial machines, the stars or rainbows in the sky, alpine machine—all of them connected to those of his body.*

Welcome to the built-in **Blog Kanban & Markdown Reader**. Every post recorded in my Hexo archive is indexed here, and any new `.md` file (with standard Hexo or Obsidian YAML front-matter) can be imported directly through the local dashboard.

## How to Publish a New Post

1. Write a Markdown file with YAML front-matter (`title`, `date`, `category`, `tags`) anywhere or drop it into `posts_md/`.
2. Open the local dashboard (`admin.html`) while running `npm run dev`.
3. Drag & drop `.md` files (or click **Sync from `posts_md/`**), toggle **Public / Hidden**, and press **`⌘S` / Save to Disk**.
4. Commit and push to GitHub — GitHub Actions automatically builds and publishes to GitHub Pages (or upload `dist/` to your own server).

```yaml
---
title: My Research Note
date: 2026-11-27
category: Research Note
tags: [statistics, TDA, psychology]
---
```

# Deployment & Local Authoring Guide

This site is built as a pure static Vite bundle (`base: './'`) so the exact same `dist/` build works on **GitHub Pages**, **Sakura Internet**, and **any future self-hosted VPS (Nginx / Caddy)**.

---

## 1. Local Authoring & Markdown Blog Workflow

1. Start the local dev server (which includes the local disk-save API):
   ```bash
   npm install
   npm run dev
   ```
2. Open the **Homepage** at `http://localhost:5173/` and your **Local Dashboard** at `http://localhost:5173/admin.html`.
3. **Editing Content & Public Visibility**:
   - Edit Profile, Projects, Publications, Blog, or Contact across `EN / 日本語 / 中文`.
   - Use **`👁 PUBLIC / 🙈 HIDDEN`** on any section or item to hide drafts from the public without deleting them.
4. **Importing Hexo / Obsidian `.md` Files**:
   - Open the **`📋 Blog & .md Import`** tab in `admin.html`.
   - Either **drag & drop `.md` files** directly into the dashboard, OR place `.md` files in `posts_md/` and click **`📂 Sync from posts_md/`**.
   - Standard Hexo/Obsidian YAML front-matter (`title`, `date`, `categories`, `tags`, `summary`, `url`) is parsed automatically.
5. Press **`⌘S` / `Ctrl+S`** (or click **`💾 Save All to Disk`**) to write directly to `public/content.json` and `public/posts.json`.

---

## 2. Publish to GitHub Pages (Automated)

A ready-to-use GitHub Actions workflow is included at `.github/workflows/deploy.yml`.

1. Push this repository to GitHub (branch `main`).
2. In your GitHub repository, open **Settings → Pages → Build and deployment**.
3. Under **Source**, select **GitHub Actions**.
4. Every push to `main` automatically runs `npm run build` and deploys `dist/` to GitHub Pages (works for both `https://<user>.github.io/` and `https://<user>.github.io/<repo>/`).

> **Tip**: Keep `admin.html` for local editing only if you prefer — you can delete `dist/admin.html` before uploading or leave it harmlessly static (on static hosting, the `/api/*` write endpoints do not exist, so visitors can never modify your live files).

---

## 3. Hosting on Your Own Server in the Future (VPS / Nginx / Caddy)

Build locally or in CI:
```bash
npm run build
```
Then copy `dist/` to your server (e.g. `/var/www/sinthome/`).

### Example Caddyfile (Automatic HTTPS)
```caddy
yourdomain.com {
    root * /var/www/sinthome
    encode gzip zstd
    file_server
    # Optional: block public access to admin.html on your live server
    @admin path /admin.html
    respond @admin 404
}
```

### Example Nginx Config
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/sinthome;
    index index.html;

    location = /admin.html {
        return 404; # Edit locally via `npm run dev` and rsync/git deploy `dist/`
    }

    location / {
        try_files $uri $uri/ =404;
    }
}
```

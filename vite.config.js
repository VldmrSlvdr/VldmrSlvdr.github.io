import { defineConfig } from 'vite';
import { resolve, join } from 'path';
import fs from 'fs';

function readBody(req, maxBytes = 10 * 1024 * 1024) {
    return new Promise((resolveBody, rejectBody) => {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk;
            if (body.length > maxBytes) {
                rejectBody(new Error('Payload too large'));
                req.destroy();
            }
        });
        req.on('end', () => resolveBody(body));
        req.on('error', rejectBody);
    });
}

function collectMarkdownFiles(dir, baseDir = dir) {
    if (!fs.existsSync(dir)) return [];
    const results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) {
            results.push(...collectMarkdownFiles(full, baseDir));
        } else if (entry.isFile() && /\.md$/i.test(entry.name)) {
            const stat = fs.statSync(full);
            results.push({
                filename: entry.name,
                relPath: full.slice(baseDir.length + 1),
                mtime: stat.mtime.toISOString().slice(0, 10),
                content: fs.readFileSync(full, 'utf-8'),
            });
        }
    }
    return results;
}

function localContentApi() {
    const contentPath = resolve(__dirname, 'public/content.json');
    const postsPath = resolve(__dirname, 'public/posts.json');
    const mdDir = resolve(__dirname, 'posts_md');

    return {
        name: 'local-content-api',
        configureServer(server) {
            // GET / POST /api/content -> public/content.json
            server.middlewares.use('/api/content', async (req, res, next) => {
                if (req.method === 'GET') {
                    try {
                        res.setHeader('Content-Type', 'application/json; charset=utf-8');
                        res.end(fs.readFileSync(contentPath, 'utf-8'));
                    } catch (err) {
                        res.statusCode = 500;
                        res.end(JSON.stringify({ error: err.message }));
                    }
                    return;
                }
                if (req.method === 'POST') {
                    try {
                        const raw = await readBody(req);
                        const parsed = JSON.parse(raw);
                        if (!parsed || typeof parsed !== 'object' || !parsed.en) {
                            res.statusCode = 400;
                            res.end(JSON.stringify({ error: 'Invalid content.json structure' }));
                            return;
                        }
                        fs.writeFileSync(contentPath, JSON.stringify(parsed, null, 4) + '\n', 'utf-8');
                        res.setHeader('Content-Type', 'application/json; charset=utf-8');
                        res.end(JSON.stringify({ ok: true, savedAt: new Date().toISOString() }));
                    } catch (err) {
                        res.statusCode = 400;
                        res.end(JSON.stringify({ error: err.message }));
                    }
                    return;
                }
                next();
            });

            // GET / POST /api/posts -> public/posts.json
            server.middlewares.use('/api/posts', async (req, res, next) => {
                if (req.method === 'GET') {
                    try {
                        const raw = fs.existsSync(postsPath) ? fs.readFileSync(postsPath, 'utf-8') : '[]';
                        res.setHeader('Content-Type', 'application/json; charset=utf-8');
                        res.end(raw);
                    } catch (err) {
                        res.statusCode = 500;
                        res.end(JSON.stringify({ error: err.message }));
                    }
                    return;
                }
                if (req.method === 'POST') {
                    try {
                        const raw = await readBody(req);
                        const parsed = JSON.parse(raw);
                        if (!Array.isArray(parsed)) {
                            res.statusCode = 400;
                            res.end(JSON.stringify({ error: 'posts.json must be an array' }));
                            return;
                        }
                        fs.writeFileSync(postsPath, JSON.stringify(parsed, null, 4) + '\n', 'utf-8');
                        res.setHeader('Content-Type', 'application/json; charset=utf-8');
                        res.end(JSON.stringify({ ok: true, count: parsed.length, savedAt: new Date().toISOString() }));
                    } catch (err) {
                        res.statusCode = 400;
                        res.end(JSON.stringify({ error: err.message }));
                    }
                    return;
                }
                next();
            });

            // GET /api/scan-md -> scans posts_md/**/*.md for 1-click import
            server.middlewares.use('/api/scan-md', (req, res, next) => {
                if (req.method !== 'GET') return next();
                try {
                    const files = collectMarkdownFiles(mdDir);
                    res.setHeader('Content-Type', 'application/json; charset=utf-8');
                    res.end(JSON.stringify({ dir: 'posts_md', files }));
                } catch (err) {
                    res.statusCode = 500;
                    res.end(JSON.stringify({ error: err.message }));
                }
            });
        },
    };
}

export default defineConfig({
    base: './',
    css: {
        postcss: {},
    },
    plugins: [localContentApi()],
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                admin: resolve(__dirname, 'admin.html'),
            },
        },
    },
});

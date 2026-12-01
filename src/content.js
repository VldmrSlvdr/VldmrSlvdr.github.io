import { state } from './state.js';

async function fetchJsonWithFallback(filename) {
    const bust = `t=${Date.now()}`;
    const candidates = [`./${filename}?${bust}`, `/${filename}?${bust}`];
    let lastErr = null;
    for (const url of candidates) {
        try {
            const res = await fetch(url, { cache: 'no-store' });
            if (!res.ok) continue;
            return await res.json();
        } catch (err) {
            lastErr = err;
        }
    }
    throw lastErr || new Error(`Failed to load ${filename}`);
}

export async function loadContent() {
    const [content, posts] = await Promise.all([
        fetchJsonWithFallback('content.json'),
        fetchJsonWithFallback('posts.json').catch(() => []),
    ]);
    state.contentData = content;
    state.postsData = Array.isArray(posts) ? posts : [];
    return state.contentData;
}

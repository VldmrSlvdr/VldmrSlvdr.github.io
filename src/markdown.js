// Lightweight zero-dependency YAML front-matter + Markdown + KaTeX LaTeX + GFM Table parser

export function parseFrontMatter(raw) {
    const text = String(raw || '').replace(/\r\n/g, '\n');
    const fmMatch = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!fmMatch) {
        return { meta: {}, body: text.trim() };
    }

    const yamlBlock = fmMatch[1];
    const body = fmMatch[2].trim();
    const meta = {};
    let currentListKey = null;

    for (const rawLine of yamlBlock.split('\n')) {
        const line = rawLine.trimEnd();
        if (!line.trim() || line.trim().startsWith('#')) continue;

        const listMatch = line.match(/^\s*-\s+(.*)$/);
        if (listMatch && currentListKey) {
            if (!Array.isArray(meta[currentListKey])) meta[currentListKey] = [];
            meta[currentListKey].push(stripQuotes(listMatch[1].trim()));
            continue;
        }

        const kvMatch = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
        if (!kvMatch) continue;

        const key = kvMatch[1].toLowerCase();
        const val = kvMatch[2].trim();
        currentListKey = null;

        if (!val) {
            meta[key] = [];
            currentListKey = key;
        } else if (val.startsWith('[') && val.endsWith(']')) {
            meta[key] = val
                .slice(1, -1)
                .split(',')
                .map((s) => stripQuotes(s.trim()))
                .filter(Boolean);
        } else {
            meta[key] = stripQuotes(val);
        }
    }

    return { meta, body };
}

function stripQuotes(s) {
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
        return s.slice(1, -1);
    }
    return s;
}

export function slugify(text) {
    return (
        String(text || 'post')
            .toLowerCase()
            .replace(/[^\w\u3040-\u30ff\u4e00-\u9fff-]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .slice(0, 64) || 'post'
    );
}

export function extractSummary(markdown, maxLen = 150) {
    const plain = String(markdown || '')
        .replace(/```[\s\S]*?```/g, '')
        .replace(/\$\$[\s\S]*?\$\$/g, '[math]')
        .replace(/\$[^$\n]+\$/g, '[math]')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/^#+\s+/gm, '')
        .replace(/[*_`>~|]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    return plain.length > maxLen ? plain.slice(0, maxLen).trim() + '…' : plain;
}

export function parseMarkdownFile(filename, rawContent, fallbackDate) {
    const { meta, body } = parseFrontMatter(rawContent);
    const baseName = filename.replace(/\.md$/i, '');

    let title = meta.title;
    if (!title) {
        const h1 = body.match(/^#\s+(.+)$/m);
        title = h1 ? h1[1].trim() : baseName.replace(/[-_]+/g, ' ');
    }

    let date = meta.date ? String(meta.date).slice(0, 10) : fallbackDate || new Date().toISOString().slice(0, 10);
    date = date.replace(/\//g, '-');

    let tags = [];
    if (Array.isArray(meta.tags)) tags = meta.tags;
    else if (typeof meta.tags === 'string') tags = meta.tags.split(',').map((s) => s.trim()).filter(Boolean);

    let category = 'Notes';
    if (Array.isArray(meta.categories) && meta.categories.length) category = meta.categories[0];
    else if (typeof meta.categories === 'string' && meta.categories) category = meta.categories;
    else if (typeof meta.category === 'string' && meta.category) category = meta.category;

    const slug = meta.slug || slugify(baseName || title);

    return {
        id: `md-${slug}`,
        slug,
        title,
        date,
        category,
        tags,
        source: meta.source || 'local',
        summary: meta.description || meta.summary || extractSummary(body),
        markdown: body,
        externalUrl: meta.url || meta.permalink || '',
        visible: meta.visible === 'false' || meta.draft === 'true' ? false : true,
    };
}

function escapeHtml(s) {
    return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function renderLatex(tex, displayMode) {
    const katex = typeof window !== 'undefined' ? window.katex : null;
    if (katex && typeof katex.renderToString === 'function') {
        try {
            return katex.renderToString(tex.trim(), {
                displayMode,
                throwOnError: false,
                strict: false,
            });
        } catch {
            // fall through to clean fallback
        }
    }
    return displayMode
        ? `<div class="md-math-fallback">$$${escapeHtml(tex)}$$</div>`
        : `<code class="md-math-inline">${escapeHtml(tex)}</code>`;
}

function renderInline(line) {
    // 1. Protect inline code first
    const tokens = [];
    let working = String(line || '').replace(/`([^`]+)`/g, (_, code) => {
        tokens.push(`<code>${escapeHtml(code)}</code>`);
        return `\u0000TOK${tokens.length - 1}\u0000`;
    });

    // 2. Protect inline LaTeX ($...$ and \(...\)) BEFORE escaping or italicizing underscores!
    working = working.replace(/\\\((.+?)\\\)/g, (_, tex) => {
        tokens.push(renderLatex(tex, false));
        return `\u0000TOK${tokens.length - 1}\u0000`;
    });
    working = working.replace(/\$(?!\s)([^$\n]+?)(?<!\s)\$/g, (_, tex) => {
        tokens.push(renderLatex(tex, false));
        return `\u0000TOK${tokens.length - 1}\u0000`;
    });

    let out = escapeHtml(working);
    out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="md-img" loading="lazy">');
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    out = out.replace(/~~([^~]+)~~/g, '<del>$1</del>');

    out = out.replace(/\u0000TOK(\d+)\u0000/g, (_, i) => tokens[Number(i)]);
    return out;
}

function parseTableRow(line) {
    return line
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => cell.trim());
}

export function renderMarkdown(md) {
    const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
    const html = [];
    let inCode = false;
    let codeLang = '';
    let codeBuf = [];
    let inMath = false;
    let mathBuf = [];
    let inUl = false;
    let inOl = false;
    let inQuote = false;

    const closeLists = () => {
        if (inUl) { html.push('</ul>'); inUl = false; }
        if (inOl) { html.push('</ol>'); inOl = false; }
        if (inQuote) { html.push('</blockquote>'); inQuote = false; }
    };

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();

        // Fenced code blocks
        if (!inMath && trimmed.startsWith('```')) {
            if (!inCode) {
                closeLists();
                inCode = true;
                codeLang = trimmed.slice(3).trim();
                codeBuf = [];
            } else {
                html.push(`<pre class="md-pre"><code data-lang="${escapeHtml(codeLang)}">${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
                inCode = false;
                codeLang = '';
            }
            continue;
        }
        if (inCode) {
            codeBuf.push(line);
            continue;
        }

        // Display LaTeX blocks: $$ ... $$ (single-line or multi-line) or \[ ... \]
        if (!inMath && trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length > 4) {
            closeLists();
            html.push(`<div class="md-math-block">${renderLatex(trimmed.slice(2, -2), true)}</div>`);
            continue;
        }
        if (trimmed === '$$' || trimmed === '\\[' || trimmed === '\\]') {
            if (!inMath) {
                closeLists();
                inMath = true;
                mathBuf = [];
            } else {
                html.push(`<div class="md-math-block">${renderLatex(mathBuf.join('\n'), true)}</div>`);
                inMath = false;
                mathBuf = [];
            }
            continue;
        }
        if (inMath) {
            mathBuf.push(line);
            continue;
        }

        if (!trimmed) {
            closeLists();
            continue;
        }

        // GFM Table detection: header line with | followed by separator line | --- |
        if (trimmed.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
            closeLists();
            const headers = parseTableRow(line);
            i++; // skip separator
            const bodyRows = [];
            while (i + 1 < lines.length && lines[i + 1].trim().includes('|')) {
                i++;
                bodyRows.push(parseTableRow(lines[i]));
            }
            html.push(
                `<div class="md-table-wrap"><table class="md-table"><thead><tr>${headers
                    .map((h) => `<th>${renderInline(h)}</th>`)
                    .join('')}</tr></thead><tbody>${bodyRows
                    .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
                    .join('')}</tbody></table></div>`
            );
            continue;
        }

        if (/^---+$|^\*\*\*+$/.test(trimmed)) {
            closeLists();
            html.push('<hr class="md-hr">');
            continue;
        }

        const heading = line.match(/^(#{1,4})\s+(.*)$/);
        if (heading) {
            closeLists();
            const level = Math.min(4, heading[1].length + 1);
            html.push(`<h${level} class="md-h">${renderInline(heading[2])}</h${level}>`);
            continue;
        }

        const quote = line.match(/^>\s?(.*)$/);
        if (quote) {
            if (inUl) { html.push('</ul>'); inUl = false; }
            if (inOl) { html.push('</ol>'); inOl = false; }
            if (!inQuote) { html.push('<blockquote class="md-quote">'); inQuote = true; }
            html.push(`<p>${renderInline(quote[1])}</p>`);
            continue;
        }

        const ul = line.match(/^\s*[-*+]\s+(.*)$/);
        if (ul) {
            if (inOl) { html.push('</ol>'); inOl = false; }
            if (inQuote) { html.push('</blockquote>'); inQuote = false; }
            if (!inUl) { html.push('<ul class="md-ul">'); inUl = true; }
            html.push(`<li>${renderInline(ul[1])}</li>`);
            continue;
        }

        const ol = line.match(/^\s*\d+\.\s+(.*)$/);
        if (ol) {
            if (inUl) { html.push('</ul>'); inUl = false; }
            if (inQuote) { html.push('</blockquote>'); inQuote = false; }
            if (!inOl) { html.push('<ol class="md-ol">'); inOl = true; }
            html.push(`<li>${renderInline(ol[1])}</li>`);
            continue;
        }

        closeLists();
        html.push(`<p class="md-p">${renderInline(line)}</p>`);
    }

    if (inCode) {
        html.push(`<pre class="md-pre"><code>${escapeHtml(codeBuf.join('\n'))}</code></pre>`);
    }
    if (inMath && mathBuf.length) {
        html.push(`<div class="md-math-block">${renderLatex(mathBuf.join('\n'), true)}</div>`);
    }
    closeLists();
    return html.join('\n');
}

import { parseMarkdownFile, renderMarkdown, slugify } from './markdown.js';

let contentData = null;
let postsData = [];
let currentLang = 'en';
let currentTab = 'general';
let localApiAvailable = false;
let isDirty = false;
let toastTimer = null;
const previewOpenIds = new Set();

const TABS = [
    { id: 'general', icon: '🏠', label: 'General & Hero', isSection: false },
    { id: 'profile', icon: '🧪', label: 'Profile', isSection: true },
    { id: 'projects', icon: '🛠', label: 'Projects', isSection: true },
    { id: 'publications', icon: '📚', label: 'Publications', isSection: true },
    { id: 'blog', icon: '📋', label: 'Blog & .md Import', isSection: true },
    { id: 'contact', icon: '📡', label: 'Contact', isSection: true },
    { id: 'raw', icon: '{ }', label: 'Raw JSON', isSection: false },
];

const PUB_CATEGORIES = [
    { value: 'guest_talk', label: 'Guest Talk' },
    { value: 'article', label: 'Peer-reviewed Article' },
    { value: 'non_peer_article', label: 'Non-peer-reviewed Article / Preprint' },
    { value: 'peer_presentation', label: 'Peer-reviewed Presentation' },
    { value: 'non_peer_presentation', label: 'Non-peer-reviewed Presentation' },
    { value: 'competition', label: 'AI Modeling Competition' },
];

function esc(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function showToast(msg, isError = false) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle('error', isError);
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function markDirty(dirty = true) {
    isDirty = dirty;
    document.getElementById('dirty-indicator')?.classList.toggle('show', dirty);
}

async function boot() {
    try {
        const res = await fetch('/api/content', { cache: 'no-store' });
        if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
            contentData = await res.json();
            localApiAvailable = true;
            const pRes = await fetch('/api/posts', { cache: 'no-store' });
            if (pRes.ok) postsData = await pRes.json();
        }
    } catch {
        localApiAvailable = false;
    }

    if (!contentData) {
        try {
            const [cRes, pRes] = await Promise.all([
                fetch(`./content.json?t=${Date.now()}`, { cache: 'no-store' }),
                fetch(`./posts.json?t=${Date.now()}`, { cache: 'no-store' }).catch(() => null),
            ]);
            if (cRes.ok) contentData = await cRes.json();
            if (pRes && pRes.ok) postsData = await pRes.json();
        } catch (err) {
            console.error(err);
        }
    }

    const statusEl = document.getElementById('api-status');
    const saveBtn = document.getElementById('save-btn');
    if (localApiAvailable) {
        statusEl.textContent = '● LOCAL API CONNECTED (DIRECT DISK SAVE)';
        statusEl.classList.add('connected');
        saveBtn.textContent = '💾 Save All to Disk';
    } else {
        statusEl.textContent = '○ STATIC MODE (EXPORT JSON TO SAVE)';
        saveBtn.textContent = '💾 Download JSONs';
    }

    bindGlobalEvents();
    if (contentData) {
        renderAll();
    } else {
        document.getElementById('editor-main').innerHTML =
            '<div class="card"><p>Could not load content.json. Use <strong>Import JSON</strong> to load a file.</p></div>';
    }
}

function bindGlobalEvents() {
    document.querySelectorAll('.lang-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
            currentLang = btn.dataset.lang;
            document.querySelectorAll('.lang-tab').forEach((b) => b.classList.toggle('active', b.dataset.lang === currentLang));
            renderAll();
        });
    });

    document.getElementById('save-btn')?.addEventListener('click', saveAll);
    document.getElementById('export-btn')?.addEventListener('click', exportAllJson);
    document.getElementById('import-btn')?.addEventListener('click', () => document.getElementById('import-file')?.click());
    document.getElementById('import-file')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const parsed = JSON.parse(ev.target.result);
                if (Array.isArray(parsed)) {
                    postsData = parsed;
                    showToast(`Imported ${parsed.length} blog posts!`);
                } else {
                    contentData = parsed;
                    showToast('Imported content.json!');
                }
                markDirty(true);
                renderAll();
            } catch (err) {
                showToast('Invalid JSON file: ' + err.message, true);
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    });

    window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
            e.preventDefault();
            saveAll();
        }
    });
}

async function saveAll() {
    if (!contentData) return;
    if (currentTab === 'raw') {
        const rawArea = document.getElementById('raw-json-area');
        if (rawArea) {
            try {
                contentData = JSON.parse(rawArea.value);
            } catch (err) {
                showToast('Invalid Raw JSON: ' + err.message, true);
                return;
            }
        }
    }

    if (!localApiAvailable) {
        exportAllJson();
        return;
    }

    try {
        const [r1, r2] = await Promise.all([
            fetch('/api/content', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(contentData),
            }),
            fetch('/api/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(postsData),
            }),
        ]);
        if (!r1.ok) throw new Error((await r1.json()).error || 'Failed saving content.json');
        if (!r2.ok) throw new Error((await r2.json()).error || 'Failed saving posts.json');
        markDirty(false);
        showToast(`✅ Saved content.json & posts.json (${postsData.length} posts) at ${new Date().toLocaleTimeString()}`);
    } catch (err) {
        showToast('Save error: ' + err.message, true);
    }
}

function downloadJson(filename, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 4) + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

function exportAllJson() {
    if (contentData) downloadJson('content.json', contentData);
    setTimeout(() => downloadJson('posts.json', postsData), 250);
    showToast('Downloaded content.json & posts.json');
}

function mergeImportedPost(parsedPost) {
    const idx = postsData.findIndex(
        (p) => p.slug === parsedPost.slug || p.title.toLowerCase() === parsedPost.title.toLowerCase()
    );
    if (idx !== -1) {
        postsData[idx] = {
            ...postsData[idx],
            ...parsedPost,
            id: postsData[idx].id,
            externalUrl: parsedPost.externalUrl || postsData[idx].externalUrl || '',
        };
        return 'updated';
    }
    postsData.unshift(parsedPost);
    return 'added';
}

async function handleMarkdownFiles(fileList) {
    let added = 0;
    let updated = 0;
    for (const file of fileList) {
        if (!/\.md$/i.test(file.name)) continue;
        const text = await file.text();
        const fallbackDate = file.lastModified ? new Date(file.lastModified).toISOString().slice(0, 10) : undefined;
        const post = parseMarkdownFile(file.name, text, fallbackDate);
        const res = mergeImportedPost(post);
        if (res === 'added') added++;
        else updated++;
    }
    if (added + updated > 0) {
        markDirty(true);
        renderAll();
        showToast(`📥 Imported .md files: ${added} added, ${updated} updated! Press Save to persist.`);
    } else {
        showToast('No .md files detected.', true);
    }
}

async function scanLocalMdFolder() {
    if (!localApiAvailable) {
        showToast('Run locally with "npm run dev" to scan posts_md/ automatically.', true);
        return;
    }
    try {
        const res = await fetch('/api/scan-md', { cache: 'no-store' });
        const payload = await res.json();
        if (!res.ok) throw new Error(payload.error || 'Scan failed');
        let added = 0;
        let updated = 0;
        for (const f of payload.files || []) {
            const post = parseMarkdownFile(f.filename, f.content, f.mtime);
            const r = mergeImportedPost(post);
            if (r === 'added') added++;
            else updated++;
        }
        if (added + updated > 0) {
            markDirty(true);
            renderAll();
            showToast(`📂 Synced posts_md/: ${added} added, ${updated} updated!`);
        } else {
            showToast('No .md files found in posts_md/ yet.');
        }
    } catch (err) {
        showToast('Scan error: ' + err.message, true);
    }
}

function getLang() {
    return contentData[currentLang];
}

function countPublicItems(sectionId) {
    if (sectionId === 'blog') {
        return `${postsData.filter((x) => x.visible !== false).length}/${postsData.length}`;
    }
    const sec = getLang()?.sections?.[sectionId];
    if (!sec) return null;
    if (sectionId === 'profile') {
        const arrs = [...(sec.experience || []), ...(sec.education || []), ...(sec.interests || []), ...(sec.skills || [])];
        return `${arrs.filter((x) => x.visible !== false).length}/${arrs.length}`;
    }
    const items = sec.items || [];
    return `${items.filter((x) => x.visible !== false).length}/${items.length}`;
}

function renderSidebar() {
    const nav = document.getElementById('sidebar-nav');
    if (!nav || !contentData) return;
    const lang = getLang();

    nav.innerHTML = '';
    for (const tab of TABS) {
        const menuEntry = tab.isSection ? lang.menu?.find((m) => m.id === tab.id) : null;
        const isPublic = menuEntry ? menuEntry.visible !== false : true;
        const count = tab.isSection ? countPublicItems(tab.id) : null;

        const row = document.createElement('div');
        row.className = `nav-item ${currentTab === tab.id ? 'active' : ''} ${!isPublic ? 'section-hidden' : ''}`;
        row.innerHTML = `
            <div class="nav-left">
                <span>${tab.icon}</span>
                <span>${esc(tab.id === 'blog' ? tab.label : menuEntry?.label || tab.label)}</span>
                ${count ? `<span class="nav-count">${count}</span>` : ''}
            </div>
            ${tab.isSection ? `<button class="vis-eye ${isPublic ? '' : 'off'}" title="${isPublic ? 'Public (click to hide section)' : 'Hidden from public (click to show)'}">${isPublic ? '👁' : '🙈'}</button>` : ''}
        `;

        row.addEventListener('click', (e) => {
            if (e.target.closest('.vis-eye')) return;
            currentTab = tab.id;
            renderAll();
        });

        row.querySelector('.vis-eye')?.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!menuEntry) return;
            menuEntry.visible = menuEntry.visible === false ? true : false;
            markDirty(true);
            renderAll();
        });

        nav.appendChild(row);
    }
}

function makeItemControls(arr, idx, onChange) {
    const item = arr[idx];
    const isPublic = item.visible !== false;
    const wrap = document.createElement('div');
    wrap.className = 'card-controls';
    wrap.innerHTML = `
        <button class="vis-toggle ${isPublic ? '' : 'hidden-state'}" title="Toggle public visibility">${isPublic ? '👁 PUBLIC' : '🙈 HIDDEN'}</button>
        <button class="btn small js-up" ${idx === 0 ? 'disabled' : ''} title="Move Up">▲</button>
        <button class="btn small js-down" ${idx === arr.length - 1 ? 'disabled' : ''} title="Move Down">▼</button>
        <button class="btn small danger js-del" title="Delete">✕</button>
    `;

    wrap.querySelector('.vis-toggle').addEventListener('click', () => {
        item.visible = item.visible === false ? true : false;
        markDirty(true);
        onChange();
    });
    wrap.querySelector('.js-up').addEventListener('click', () => {
        if (idx === 0) return;
        [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
        markDirty(true);
        onChange();
    });
    wrap.querySelector('.js-down').addEventListener('click', () => {
        if (idx >= arr.length - 1) return;
        [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
        markDirty(true);
        onChange();
    });
    wrap.querySelector('.js-del').addEventListener('click', () => {
        arr.splice(idx, 1);
        markDirty(true);
        onChange();
    });
    return wrap;
}

function bindField(el, obj, key, { isNumber = false } = {}) {
    el.addEventListener('input', () => {
        obj[key] = isNumber ? Number(el.value) : el.value;
        markDirty(true);
    });
}

function renderGeneral(main) {
    const lang = getLang();
    const hs = lang.sections.profile.heroStats;

    main.innerHTML = `
        <div class="editor-header">
            <h2>🏠 General & Hero RPG Stats (${currentLang.toUpperCase()})</h2>
        </div>
        <div class="card">
            <div class="card-title">Welcome Banner & Quote</div>
            <div class="field-grid">
                <div class="field"><label>Main Title</label><input type="text" id="g-title" value="${esc(lang.title)}"></div>
                <div class="field"><label>Display Name (HUD & Hero)</label><input type="text" id="g-name" value="${esc(hs.name)}"></div>
                <div class="field full"><label>Epigraph Quote Text</label><textarea id="g-subtitle">${esc(lang.subtitle)}</textarea></div>
                <div class="field full"><label>Quote Attribution (Author / Source)</label><input type="text" id="g-author" value="${esc(lang.quoteAuthor || '')}"></div>
            </div>
        </div>
        <div class="card">
            <div class="card-title">RPG Status Card (Profile Header)</div>
            <div class="field-grid cols-3">
                <div class="field"><label>Class / Level Template</label><input type="text" id="h-class" value="${esc(hs.class)}"></div>
                <div class="field"><label>HP Text</label><input type="text" id="h-hp" value="${esc(hs.hp)}"></div>
                <div class="field"><label>MP Text</label><input type="text" id="h-mp" value="${esc(hs.mp)}"></div>
                <div class="field"><label>SANITY Text</label><input type="text" id="h-san" value="${esc(hs.sanity)}"></div>
            </div>
            <div class="field-grid" id="h-attrs" style="margin-top:6px;"></div>
        </div>
    `;

    bindField(main.querySelector('#g-title'), lang, 'title');
    bindField(main.querySelector('#g-subtitle'), lang, 'subtitle');
    bindField(main.querySelector('#g-author'), lang, 'quoteAuthor');
    bindField(main.querySelector('#g-name'), hs, 'name');
    bindField(main.querySelector('#h-class'), hs, 'class');
    bindField(main.querySelector('#h-hp'), hs, 'hp');
    bindField(main.querySelector('#h-mp'), hs, 'mp');
    bindField(main.querySelector('#h-san'), hs, 'sanity');

    const attrsEl = main.querySelector('#h-attrs');
    Object.keys(hs.attributes || {}).forEach((k) => {
        const f = document.createElement('div');
        f.className = 'field';
        f.innerHTML = `<label>Attribute: ${esc(k)}</label><input type="number" value="${esc(hs.attributes[k])}">`;
        bindField(f.querySelector('input'), hs.attributes, k, { isNumber: true });
        attrsEl.appendChild(f);
    });
}

function renderProfile(main) {
    const sec = getLang().sections.profile;
    const menuEntry = getLang().menu.find((m) => m.id === 'profile');

    main.innerHTML = `
        <div class="editor-header">
            <h2>🧪 Profile (${currentLang.toUpperCase()})</h2>
            <div style="display:flex; gap:8px; align-items:center;">
                <label style="margin:0;">Section Label:</label>
                <input type="text" id="sec-label" value="${esc(menuEntry?.label || sec.title)}" style="width:160px;">
            </div>
        </div>
        <div class="card">
            <div class="field"><label>Affiliation</label><input type="text" id="p-affil" value="${esc(sec.affiliation)}"></div>
        </div>
        <div id="profile-groups" class="group-block"></div>
    `;

    const secLabelInput = main.querySelector('#sec-label');
    secLabelInput.addEventListener('input', () => {
        sec.title = secLabelInput.value;
        if (menuEntry) menuEntry.label = secLabelInput.value;
        markDirty(true);
        renderSidebar();
    });
    bindField(main.querySelector('#p-affil'), sec, 'affiliation');

    const groups = main.querySelector('#profile-groups');
    const renderCareerGroup = (title, key, defaultItem) => {
        const bar = document.createElement('div');
        bar.className = 'group-bar';
        bar.innerHTML = `<h3>${title}</h3><button class="btn small">+ Add Entry</button>`;
        bar.querySelector('button').addEventListener('click', () => {
            sec[key] = sec[key] || [];
            sec[key].unshift({ id: uid(key), ...defaultItem, visible: true });
            markDirty(true);
            renderAll();
        });
        groups.appendChild(bar);

        (sec[key] || []).forEach((item, idx) => {
            const card = document.createElement('div');
            card.className = `card ${item.visible === false ? 'is-hidden' : ''}`;
            const head = document.createElement('div');
            head.className = 'card-head';
            head.innerHTML = `<span class="card-title">${esc(item.org || 'New Entry')}</span>`;
            head.appendChild(makeItemControls(sec[key], idx, renderAll));
            card.appendChild(head);

            const grid = document.createElement('div');
            grid.className = 'field-grid';
            grid.innerHTML = `
                <div class="field"><label>Period</label><input type="text" class="f-period" value="${esc(item.period)}"></div>
                <div class="field"><label>Organization</label><input type="text" class="f-org" value="${esc(item.org)}"></div>
                <div class="field"><label>Role / Degree</label><input type="text" class="f-role" value="${esc(item.role)}"></div>
                <div class="field"><label>Optional Link URL</label><input type="url" class="f-url" value="${esc(item.url || '')}"></div>
                <div class="field full"><label>Description</label><textarea class="f-desc">${esc(item.desc || '')}</textarea></div>
            `;
            bindField(grid.querySelector('.f-period'), item, 'period');
            bindField(grid.querySelector('.f-org'), item, 'org');
            bindField(grid.querySelector('.f-role'), item, 'role');
            bindField(grid.querySelector('.f-url'), item, 'url');
            bindField(grid.querySelector('.f-desc'), item, 'desc');
            card.appendChild(grid);
            groups.appendChild(card);
        });
    };

    renderCareerGroup('Experience', 'experience', { period: '2026 – Present', org: 'Institution', role: 'Role', desc: '', url: '' });
    renderCareerGroup('Education', 'education', { period: '2026', org: 'University', role: 'Degree', desc: '' });

    const intBar = document.createElement('div');
    intBar.className = 'group-bar';
    intBar.innerHTML = `<h3>Research Interests</h3><button class="btn small">+ Add Interest</button>`;
    intBar.querySelector('button').addEventListener('click', () => {
        sec.interests = sec.interests || [];
        sec.interests.push({ id: uid('int'), text: 'New research interest', visible: true });
        markDirty(true);
        renderAll();
    });
    groups.appendChild(intBar);

    (sec.interests || []).forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = `card ${item.visible === false ? 'is-hidden' : ''}`;
        const head = document.createElement('div');
        head.className = 'card-head';
        head.innerHTML = `<span class="card-title">Interest #${idx + 1}</span>`;
        head.appendChild(makeItemControls(sec.interests, idx, renderAll));
        card.appendChild(head);
        const f = document.createElement('div');
        f.className = 'field';
        f.innerHTML = `<input type="text" value="${esc(item.text)}">`;
        bindField(f.querySelector('input'), item, 'text');
        card.appendChild(f);
        groups.appendChild(card);
    });

    const skBar = document.createElement('div');
    skBar.className = 'group-bar';
    skBar.innerHTML = `<h3>Skills</h3><button class="btn small">+ Add Skill Row</button>`;
    skBar.querySelector('button').addEventListener('click', () => {
        sec.skills = sec.skills || [];
        sec.skills.push({ id: uid('sk'), category: 'Category', items: 'Skill A, Skill B', visible: true });
        markDirty(true);
        renderAll();
    });
    groups.appendChild(skBar);

    (sec.skills || []).forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = `card ${item.visible === false ? 'is-hidden' : ''}`;
        const head = document.createElement('div');
        head.className = 'card-head';
        head.innerHTML = `<span class="card-title">${esc(item.category || 'Skill Group')}</span>`;
        head.appendChild(makeItemControls(sec.skills, idx, renderAll));
        card.appendChild(head);
        const grid = document.createElement('div');
        grid.className = 'field-grid';
        grid.innerHTML = `
            <div class="field"><label>Category</label><input type="text" class="f-cat" value="${esc(item.category)}"></div>
            <div class="field"><label>Comma-separated Skills</label><input type="text" class="f-items" value="${esc(item.items)}"></div>
        `;
        bindField(grid.querySelector('.f-cat'), item, 'category');
        bindField(grid.querySelector('.f-items'), item, 'items');
        card.appendChild(grid);
        groups.appendChild(card);
    });
}

function renderProjects(main) {
    const sec = getLang().sections.projects;
    const items = (sec.items = sec.items || []);

    main.innerHTML = `
        <div class="editor-header">
            <h2>🛠 Projects (${currentLang.toUpperCase()})</h2>
            <button id="add-proj" class="btn primary">+ Add Project</button>
        </div>
        <div id="proj-list" class="group-block"></div>
    `;

    main.querySelector('#add-proj').addEventListener('click', () => {
        items.unshift({
            id: uid('proj'),
            title: 'New Project',
            desc: 'Short description of the project.',
            tag: 'TOOLBOX',
            preview: 'hdd',
            url: 'https://github.com/VldmrSlvdr',
            linkLabel: 'View on GitHub →',
            visible: true,
        });
        markDirty(true);
        renderAll();
    });

    const list = main.querySelector('#proj-list');
    items.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = `card ${item.visible === false ? 'is-hidden' : ''}`;
        const head = document.createElement('div');
        head.className = 'card-head';
        head.innerHTML = `<span class="card-title">${esc(item.title || 'Project')}</span>`;
        head.appendChild(makeItemControls(items, idx, renderAll));
        card.appendChild(head);

        const grid = document.createElement('div');
        grid.className = 'field-grid';
        grid.innerHTML = `
            <div class="field"><label>Project Title</label><input type="text" class="f-title" value="${esc(item.title)}"></div>
            <div class="field"><label>Badge Tag</label><input type="text" class="f-tag" value="${esc(item.tag || '')}"></div>
            <div class="field"><label>URL</label><input type="url" class="f-url" value="${esc(item.url || '')}"></div>
            <div class="field"><label>Button Label</label><input type="text" class="f-label" value="${esc(item.linkLabel || '')}"></div>
            <div class="field">
                <label>Pixel Canvas Animation</label>
                <select class="f-prev">
                    <option value="hdd" ${item.preview === 'hdd' ? 'selected' : ''}>3D High-Dim Point Cloud</option>
                    <option value="etrecord" ${item.preview === 'etrecord' ? 'selected' : ''}>Eye-Tracking Gaze Map</option>
                    <option value="psy" ${item.preview === 'psy' ? 'selected' : ''}>Psy Experiment Timeline</option>
                </select>
            </div>
            <div class="field full"><label>Description</label><textarea class="f-desc">${esc(item.desc || '')}</textarea></div>
        `;
        bindField(grid.querySelector('.f-title'), item, 'title');
        bindField(grid.querySelector('.f-tag'), item, 'tag');
        bindField(grid.querySelector('.f-url'), item, 'url');
        bindField(grid.querySelector('.f-label'), item, 'linkLabel');
        bindField(grid.querySelector('.f-prev'), item, 'preview');
        bindField(grid.querySelector('.f-desc'), item, 'desc');
        card.appendChild(grid);
        list.appendChild(card);
    });
}

function renderPublications(main) {
    const sec = getLang().sections.publications;
    const items = (sec.items = sec.items || []);

    main.innerHTML = `
        <div class="editor-header">
            <h2>📚 Publications & Competitions (${items.filter((i) => i.visible !== false).length}/${items.length} public)</h2>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button id="sync-pubs" class="btn">🔄 Sync to All Languages</button>
                <button id="add-pub" class="btn primary">+ Add Publication</button>
            </div>
        </div>
        <div id="pub-list" class="group-block"></div>
    `;

    main.querySelector('#sync-pubs').addEventListener('click', () => {
        const snapshot = JSON.parse(JSON.stringify(items));
        ['en', 'jp', 'cn'].forEach((l) => {
            if (contentData[l]?.sections?.publications) {
                contentData[l].sections.publications.items = JSON.parse(JSON.stringify(snapshot));
            }
        });
        markDirty(true);
        showToast('Synced publications & visibility across EN, JP, and CN!');
    });

    main.querySelector('#add-pub').addEventListener('click', () => {
        items.unshift({
            id: uid('pub'),
            category: 'article',
            year: String(new Date().getFullYear()),
            text: 'Author, A., & Li, Y. (2026). Title of paper or presentation. Venue.',
            url: '',
            visible: true,
        });
        markDirty(true);
        renderAll();
    });

    const list = main.querySelector('#pub-list');
    items.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = `card ${item.visible === false ? 'is-hidden' : ''}`;
        const head = document.createElement('div');
        head.className = 'card-head';
        head.innerHTML = `<span class="card-title">#${idx + 1} · ${esc(item.year || '----')}</span>`;
        head.appendChild(makeItemControls(items, idx, renderAll));
        card.appendChild(head);

        const opts = PUB_CATEGORIES.map(
            (c) => `<option value="${c.value}" ${item.category === c.value ? 'selected' : ''}>${c.label}</option>`
        ).join('');

        const grid = document.createElement('div');
        grid.className = 'field-grid cols-3';
        grid.innerHTML = `
            <div class="field"><label>Category</label><select class="f-cat">${opts}</select></div>
            <div class="field"><label>Year</label><input type="text" class="f-year" value="${esc(item.year || '')}"></div>
            <div class="field"><label>Optional DOI / URL</label><input type="url" class="f-url" value="${esc(item.url || '')}"></div>
            <div class="field full"><label>Citation Text</label><textarea class="f-text">${esc(item.text || '')}</textarea></div>
        `;
        bindField(grid.querySelector('.f-cat'), item, 'category');
        bindField(grid.querySelector('.f-year'), item, 'year');
        bindField(grid.querySelector('.f-url'), item, 'url');
        bindField(grid.querySelector('.f-text'), item, 'text');
        card.appendChild(grid);
        list.appendChild(card);
    });
}

// --- BLOG KANBAN & HEXO / OBSIDIAN MARKDOWN (.md) IMPORTER ---
function renderBlog(main) {
    const sec = getLang().sections.blog;

    main.innerHTML = `
        <div class="editor-header">
            <h2>📋 Blog Kanban & Markdown Posts (${postsData.filter((p) => p.visible !== false).length}/${postsData.length} public)</h2>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button id="scan-md-btn" class="btn">📂 Sync from posts_md/</button>
                <button id="add-md-post" class="btn primary">+ New Markdown Post</button>
            </div>
        </div>

        <div id="md-dropzone" class="md-dropzone">
            <h3>📥 Import Hexo / Obsidian Markdown (.md) Files</h3>
            <p>Drag &amp; drop one or multiple <code>.md</code> files here (standard YAML front-matter like <code>title</code>, <code>date</code>, <code>categories</code>, <code>tags</code> is parsed automatically), or drop them into <code>posts_md/</code> and click <strong>Sync from posts_md/</strong>.</p>
            <input type="file" id="md-file-input" accept=".md,.markdown" multiple style="display:none;">
            <button id="md-pick-btn" class="btn primary">Choose .md Files to Import</button>
        </div>

        <div class="card">
            <div class="card-title">External Blog Links (${currentLang.toUpperCase()})</div>
            <div class="field-grid">
                <div class="field"><label>Digital Garden URL</label><input type="url" id="b-garden" value="${esc(sec.gardenUrl || '')}"></div>
                <div class="field"><label>Digital Garden Label</label><input type="text" id="b-garden-lbl" value="${esc(sec.gardenLabel || '')}"></div>
                <div class="field"><label>Sakura Archive Blog URL</label><input type="url" id="b-url" value="${esc(sec.blogUrl || '')}"></div>
                <div class="field"><label>Archive Blog Label</label><input type="text" id="b-url-lbl" value="${esc(sec.blogLabel || '')}"></div>
            </div>
        </div>

        <div id="post-list" class="group-block"></div>
    `;

    bindField(main.querySelector('#b-garden'), sec, 'gardenUrl');
    bindField(main.querySelector('#b-garden-lbl'), sec, 'gardenLabel');
    bindField(main.querySelector('#b-url'), sec, 'blogUrl');
    bindField(main.querySelector('#b-url-lbl'), sec, 'blogLabel');

    const dropzone = main.querySelector('#md-dropzone');
    const fileInput = main.querySelector('#md-file-input');
    main.querySelector('#md-pick-btn').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
        if (e.target.files?.length) handleMarkdownFiles(e.target.files);
        e.target.value = '';
    });
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer?.files?.length) handleMarkdownFiles(e.dataTransfer.files);
    });

    main.querySelector('#scan-md-btn').addEventListener('click', scanLocalMdFolder);
    main.querySelector('#add-md-post').addEventListener('click', () => {
        const today = new Date().toISOString().slice(0, 10);
        const id = uid('md');
        postsData.unshift({
            id,
            slug: slugify(`new-note-${Date.now().toString(36)}`),
            title: 'Untitled Markdown Note',
            date: today,
            category: 'Dev Note',
            tags: ['dev_note'],
            source: 'local',
            summary: '',
            markdown: '# Untitled Markdown Note\n\nWrite your thoughts in Markdown here...',
            externalUrl: '',
            visible: true,
        });
        markDirty(true);
        renderAll();
    });

    const list = main.querySelector('#post-list');
    postsData.forEach((post, idx) => {
        const card = document.createElement('div');
        card.className = `card ${post.visible === false ? 'is-hidden' : ''}`;

        const head = document.createElement('div');
        head.className = 'card-head';
        head.innerHTML = `<span class="card-title">${esc(post.date || '----')} · ${esc(post.title || 'Post')}</span>`;

        const controls = makeItemControls(postsData, idx, renderAll);
        const prevBtn = document.createElement('button');
        prevBtn.className = 'btn small';
        prevBtn.textContent = previewOpenIds.has(post.id) ? '✏️ Edit MD' : '👁 Preview MD';
        prevBtn.addEventListener('click', () => {
            if (previewOpenIds.has(post.id)) previewOpenIds.delete(post.id);
            else previewOpenIds.add(post.id);
            renderAll();
        });
        controls.prepend(prevBtn);
        head.appendChild(controls);
        card.appendChild(head);

        const grid = document.createElement('div');
        grid.className = 'field-grid cols-3';
        grid.innerHTML = `
            <div class="field"><label>Title</label><input type="text" class="f-title" value="${esc(post.title || '')}"></div>
            <div class="field"><label>Date (YYYY-MM-DD)</label><input type="text" class="f-date" value="${esc(post.date || '')}"></div>
            <div class="field"><label>Category (Kanban Column)</label><input type="text" class="f-cat" value="${esc(post.category || '')}"></div>
            <div class="field">
                <label>Source Badge</label>
                <select class="f-src">
                    <option value="local" ${post.source === 'local' ? 'selected' : ''}>Local Markdown (MD)</option>
                    <option value="hexo" ${post.source === 'hexo' ? 'selected' : ''}>Hexo Archive (HEXO)</option>
                    <option value="archive" ${post.source === 'archive' ? 'selected' : ''}>Research Appendix (ARCHIVE)</option>
                </select>
            </div>
            <div class="field"><label>Tags (comma-separated)</label><input type="text" class="f-tags" value="${esc((post.tags || []).join(', '))}"></div>
            <div class="field"><label>External URL (optional Hexo link)</label><input type="url" class="f-url" value="${esc(post.externalUrl || '')}"></div>
            <div class="field full"><label>Summary</label><input type="text" class="f-sum" value="${esc(post.summary || '')}"></div>
        `;
        bindField(grid.querySelector('.f-title'), post, 'title');
        bindField(grid.querySelector('.f-date'), post, 'date');
        bindField(grid.querySelector('.f-cat'), post, 'category');
        bindField(grid.querySelector('.f-src'), post, 'source');
        bindField(grid.querySelector('.f-url'), post, 'externalUrl');
        bindField(grid.querySelector('.f-sum'), post, 'summary');
        grid.querySelector('.f-tags').addEventListener('input', (e) => {
            post.tags = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
            markDirty(true);
        });
        card.appendChild(grid);

        if (previewOpenIds.has(post.id)) {
            const box = document.createElement('div');
            box.className = 'md-preview-box';
            box.innerHTML = post.markdown ? renderMarkdown(post.markdown) : '<em style="color:var(--muted);">No Markdown content yet — import a .md file or switch to Edit MD.</em>';
            card.appendChild(box);
        } else {
            const mdField = document.createElement('div');
            mdField.className = 'field';
            mdField.innerHTML = `<label>Markdown Body (leave empty for external-only Hexo card)</label><textarea class="md-editor">${esc(post.markdown || '')}</textarea>`;
            bindField(mdField.querySelector('textarea'), post, 'markdown');
            card.appendChild(mdField);
        }

        list.appendChild(card);
    });
}

function renderContact(main) {
    const sec = getLang().sections.contact;
    const items = (sec.items = sec.items || []);

    main.innerHTML = `
        <div class="editor-header">
            <h2>📡 Contact & External Links (${currentLang.toUpperCase()})</h2>
            <button id="add-ct" class="btn primary">+ Add Link</button>
        </div>
        <div class="card">
            <div class="field"><label>Intro Text</label><input type="text" id="c-intro" value="${esc(sec.intro || '')}"></div>
        </div>
        <div id="ct-list" class="group-block"></div>
    `;

    bindField(main.querySelector('#c-intro'), sec, 'intro');
    main.querySelector('#add-ct').addEventListener('click', () => {
        items.push({ id: uid('ct'), kind: 'web', label: 'New Link', value: '', url: 'https://', visible: true });
        markDirty(true);
        renderAll();
    });

    const list = main.querySelector('#ct-list');
    items.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = `card ${item.visible === false ? 'is-hidden' : ''}`;
        const head = document.createElement('div');
        head.className = 'card-head';
        head.innerHTML = `<span class="card-title">${esc(item.label || 'Link')}</span>`;
        head.appendChild(makeItemControls(items, idx, renderAll));
        card.appendChild(head);

        const grid = document.createElement('div');
        grid.className = 'field-grid';
        grid.innerHTML = `
            <div class="field">
                <label>Type</label>
                <select class="f-kind">
                    <option value="email" ${item.kind === 'email' ? 'selected' : ''}>Email (with Copy button)</option>
                    <option value="github" ${item.kind === 'github' ? 'selected' : ''}>GitHub</option>
                    <option value="web" ${item.kind === 'web' ? 'selected' : ''}>Website / Notes</option>
                    <option value="lab" ${item.kind === 'lab' ? 'selected' : ''}>Lab / Academic Group</option>
                </select>
            </div>
            <div class="field"><label>Label</label><input type="text" class="f-label" value="${esc(item.label || '')}"></div>
            <div class="field"><label>Display Value</label><input type="text" class="f-val" value="${esc(item.value || '')}"></div>
            <div class="field"><label>URL (or mailto:...)</label><input type="text" class="f-url" value="${esc(item.url || '')}"></div>
        `;
        bindField(grid.querySelector('.f-kind'), item, 'kind');
        bindField(grid.querySelector('.f-label'), item, 'label');
        bindField(grid.querySelector('.f-val'), item, 'value');
        bindField(grid.querySelector('.f-url'), item, 'url');
        card.appendChild(grid);
        list.appendChild(card);
    });
}

function renderRaw(main) {
    main.innerHTML = `
        <div class="editor-header">
            <h2>{ } Raw JSON Editor (content.json)</h2>
            <button id="apply-raw" class="btn">✓ Apply Raw Changes</button>
        </div>
        <div class="card">
            <textarea id="raw-json-area">${esc(JSON.stringify(contentData, null, 4))}</textarea>
        </div>
    `;
    const area = main.querySelector('#raw-json-area');
    area.addEventListener('input', () => markDirty(true));
    main.querySelector('#apply-raw').addEventListener('click', () => {
        try {
            contentData = JSON.parse(area.value);
            markDirty(true);
            showToast('Applied Raw JSON! Click Save All to Disk to persist.');
            renderSidebar();
        } catch (err) {
            showToast('Invalid JSON: ' + err.message, true);
        }
    });
}

function renderAll() {
    renderSidebar();
    const main = document.getElementById('editor-main');
    if (!main || !contentData) return;

    if (currentTab === 'general') renderGeneral(main);
    else if (currentTab === 'profile') renderProfile(main);
    else if (currentTab === 'projects') renderProjects(main);
    else if (currentTab === 'publications') renderPublications(main);
    else if (currentTab === 'blog') renderBlog(main);
    else if (currentTab === 'contact') renderContact(main);
    else if (currentTab === 'raw') renderRaw(main);
}

document.addEventListener('DOMContentLoaded', boot);

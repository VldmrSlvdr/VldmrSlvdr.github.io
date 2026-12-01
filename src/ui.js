import { state, setLang, setViewMode, setActiveSection, cycleTheme, toggleSound } from './state.js';
import { PALETTES } from './world/palettes.js';
import { LANDMARKS, PROP_POS } from './world/engine.js';
import { drawCatchSprite } from './world/sprites.js';
import { renderMarkdown } from './markdown.js';
import { DIALOGUES, SKILL_META, FISH_CATEGORIES, FISH_CATALOG, CTHULHU_CATCH, PHONE_TRIAL_LORE, roll2d6 } from './disco/dialogues.js';
import { sfx } from './audio.js';

const UI_STRINGS = {
    en: {
        worldMode: 'WORLD',
        overviewMode: 'OVERVIEW',
        hintMove: 'Move',
        hintClick: 'Click ground or buildings',
        hintJump: 'Quick Jump',
        closeHint: 'Back to Garden',
        returnWorld: 'Explore Interactive World',
        enter: 'ENTER',
        affiliation: 'Affiliation',
        interests: 'Research Interests',
        experience: 'Experience',
        education: 'Education',
        skills: 'Skills',
        searchPubs: 'Search papers, conferences, co-authors, years...',
        searchBlog: 'Search Hexo posts, Markdown notes, tags...',
        filterAll: 'ALL',
        filterArticles: 'ARTICLES',
        filterGuest: 'GUEST TALK',
        filterPeer: 'PEER-REVIEWED',
        filterNonPeer: 'DOMESTIC / OTHER',
        filterComp: 'AI COMPETITIONS',
        blogAll: 'ALL POSTS',
        blogLocal: '📝 MARKDOWN',
        blogHexo: '⬡ HEXO',
        blogArchive: '📎 ARCHIVE',
        readArticle: 'Read Article →',
        readHexo: 'Open on Hexo ↗',
        backToBoard: '← Back to Blog Kanban',
        catLabels: {
            guest_talk: 'Guest Talk',
            article: 'Peer-reviewed Article',
            non_peer_article: 'Article / Preprint',
            peer_presentation: 'Peer-reviewed Presentation',
            non_peer_presentation: 'Presentation',
            competition: 'AI Competition',
        },
        copyCitation: 'Copy',
        copyLink: 'Copy Link',
        openLink: 'Link ↗',
        copied: 'Copied to clipboard!',
        copyEmail: 'Copy Email',
        openMail: 'Send Mail',
        signalTitle: 'Broadcast a Pixel Signal',
        signalDesc: 'Trigger the radio tower in the garden to send a hello wave.',
        signalBtn: '📡 Emit Signal',
        signalToast: '[INTERFACING · Success] 📡 Signal transmitted from Tokyo Tower.',
        coffeeToast: '[ELECTROCHEMISTRY · Trivial: Success] ☕ Espresso brewed. Neural throughput +52%.',
        catToast: '[INLAND EMPIRE · Medium: Success] 🐱 The library cat stares through your point clouds and approves.',
        portalToast: '[CONCEPTUALIZATION · Success] ⚙️ The gears hum in 4/4 time. Everything is a machine.',
        rerollTitle: 'Click to reroll Researcher Level',
        zoneSub: {
            profile: 'Research Lab',
            projects: 'Indie Workshop',
            publications: 'Quiet Library',
            blog: 'Blog Kanban & Hexo',
            contact: 'Signal Tower',
        },
        propTips: {
            orrery: '⚙️ Click: Inspect Celestial Orrery',
            coffee: '☕ Click: Inspect FRIT-8 Espresso Kiosk',
            portal: '⚙️ Click: Inspect Machine Portal',
            kineema: '🚗 Click: Inspect Motor-Coupe "Kinema-7"',
            phasmid: '🌿 Click: Inspect Insular Reed-Walker',
            discoPost: '🪩 Click: Inspect Disco Ball & Unruly Necktie',
            phoneBooth: '☎️ Click: Use Coastal Payphone Booth',
            objectA: '🜂 Click: Speak with Object a',
            pond: '🎣 Click Fishing Sign / Press F: Go Fishing!',
            cat: '🐱 Click: Talk to Library Cat',
            prop: '⚡ Kick / Bounce!',
        },
        fishWait: '🎣 Waiting for a bite... (WASD to stop)',
        fishBite: '❗ BITE! Press [F] or Click Pond to REEL IN!',
        fishCaught: '[PERCEPTION · Success] 🎣 Reeled in',
        zoneIcons: {
            profile: '🧪',
            projects: '🛠',
            publications: '📚',
            blog: '📋',
            contact: '📡',
        },
    },
    jp: {
        worldMode: 'ワールド',
        overviewMode: '一覧表示',
        hintMove: '移動',
        hintClick: '地面や建物をクリック',
        hintJump: 'クイック移動',
        closeHint: 'ガーデンへ戻る',
        returnWorld: 'インタラクティブ世界へ戻る',
        enter: '入る',
        affiliation: '所属',
        interests: '研究テーマ',
        experience: '経歴',
        education: '学歴',
        skills: 'スキル',
        searchPubs: '論文・学会・共著者・年で検索...',
        searchBlog: 'Hexo記事・Markdownノート・タグで検索...',
        filterAll: 'すべて',
        filterArticles: '論文・プレプリント',
        filterGuest: '招待講演',
        filterPeer: '査読あり発表',
        filterNonPeer: '査読なし発表',
        filterComp: 'AIコンペ',
        blogAll: 'すべて',
        blogLocal: '📝 Markdown',
        blogHexo: '⬡ Hexo',
        blogArchive: '📎 アーカイブ',
        readArticle: '記事を読む →',
        readHexo: 'Hexoで開く ↗',
        backToBoard: '← ブログ看板へ戻る',
        catLabels: {
            guest_talk: '招待講演',
            article: '査読あり論文',
            non_peer_article: '論文・プレプリント',
            peer_presentation: '査読あり発表',
            non_peer_presentation: '学会発表',
            competition: 'AIコンペ',
        },
        copyCitation: 'コピー',
        copyLink: 'リンクをコピー',
        openLink: 'リンク ↗',
        copied: 'クリップボードにコピーしました！',
        copyEmail: 'メールをコピー',
        openMail: 'メールを送る',
        signalTitle: 'ピクセル信号を発信',
        signalDesc: 'ガーデンの電波塔から挨拶のパルス波を送信します。',
        signalBtn: '📡 信号を発信',
        signalToast: '[インターフェース・成功] 📡 電波塔からピクセル信号を発信した。',
        coffeeToast: '[電気化学・成功] ☕ エスプレッソを淹れた。思考速度が上昇している。',
        catToast: '[内陸帝国・成功] 🐱 図書館の猫は点群の向こうを見つめ、静かに頷いた。',
        portalToast: '[概念化・成功] ⚙️ 歯車が回り続ける。すべては機械だ。',
        rerollTitle: 'クリックしてレベルを再抽選',
        zoneSub: {
            profile: '研究室',
            projects: 'ワークショップ',
            publications: '図書館',
            blog: 'ブログ看板 & Hexo',
            contact: '電波塔',
        },
        propTips: {
            orrery: '⚙️ クリック: 天体機械オラリーを調べる',
            coffee: '☕ クリック: FRIT-8 エスプレッソ自販機を調べる',
            portal: '⚙️ クリック: 機械ポータルを調べる',
            kineema: '🚗 クリック: 「キネマ7号」を調べる',
            phasmid: '🌿 クリック: 水辺の葦の精霊虫を調べる',
            discoPost: '🪩 クリック: ミラーボールとうるさいネクタイを調べる',
            phoneBooth: '☎️ クリック: 海辺の公衆電話ボックスを使う',
            objectA: '🜂 クリック: 対象 a と話す',
            pond: '🎣 看板クリック / [F]キーで釣り！',
            cat: '🐱 クリック: 図書館の猫と話す',
            prop: '⚡ クリックで弾く！',
        },
        fishWait: '🎣 アタリを待っています…（WASDで中止）',
        fishBite: '❗ ヒット！[F]キーまたは池クリックで釣り上げる！',
        fishCaught: '🎣 釣り上げた：',
        zoneIcons: {
            profile: '🧪',
            projects: '🛠',
            publications: '📚',
            blog: '📋',
            contact: '📡',
        },
    },
    cn: {
        worldMode: '像素世界',
        overviewMode: '完整简历',
        hintMove: '移动',
        hintClick: '点击地面或建筑探索',
        hintJump: '快捷跳转',
        closeHint: '返回花园',
        returnWorld: '返回交互像素世界',
        enter: '进入',
        affiliation: '所属机构',
        interests: '研究兴趣',
        experience: '经历',
        education: '学历',
        skills: '技能',
        searchPubs: '搜索论文、会议、合作者、年份...',
        searchBlog: '搜索 Hexo 文章、Markdown 笔记、标签...',
        filterAll: '全部',
        filterArticles: '论文 / 预印本',
        filterGuest: '特邀报告',
        filterPeer: '同行评审发表',
        filterNonPeer: '学术会议发表',
        filterComp: 'AI 竞赛',
        blogAll: '全部文章',
        blogLocal: '📝 本地 MD',
        blogHexo: '⬡ Hexo',
        blogArchive: '📎 研究归档',
        readArticle: '阅读全文 →',
        readHexo: '在 Hexo 打开 ↗',
        backToBoard: '← 返回博客看板',
        catLabels: {
            guest_talk: '特邀报告',
            article: '同行评审论文',
            non_peer_article: '论文 / 预印本',
            peer_presentation: '同行评审会议发表',
            non_peer_presentation: '学术会议发表',
            competition: 'AI 建模竞赛',
        },
        copyCitation: '复制',
        copyLink: '复制链接',
        openLink: '链接 ↗',
        copied: '已复制到剪贴板！',
        copyEmail: '复制邮箱',
        openMail: '发送邮件',
        signalTitle: '发射像素电波',
        signalDesc: '激活花园里的信号塔，向世界发送一道问候电波。',
        signalBtn: '📡 发射信号',
        signalToast: '[交互接口 · 成功] 📡 信号塔向夜空发射了一道像素脉冲。',
        coffeeToast: '[电化学 · 成功] ☕ 现磨浓缩咖啡入喉，移动与思考速度提升。',
        catToast: '[内陆帝国 · 成功] 🐱 图书馆的猫凝视着你的高维点云，发出了赞许的呼噜声。',
        portalToast: '[概念化 · 成功] ⚙️ 齿轮持续低鸣——一切皆是机器。',
        rerollTitle: '点击重新随机研究员等级',
        zoneSub: {
            profile: '研究所',
            projects: '独立工坊',
            publications: '静谧书馆',
            blog: '博客看板 & Hexo',
            contact: '信号塔',
        },
        propTips: {
            orrery: '⚙️ 点击：检视天体机械仪',
            coffee: '☕ 点击：检视 FRIT-8 浓缩咖啡机',
            portal: '⚙️ 点击：检视发条机械门户',
            kineema: '🚗 点击：检视「基内马-7」复古轿跑',
            phasmid: '🌿 点击：检视孤岛芦苇行者',
            discoPost: '🪩 点击：检视迪斯科球与躁动领带',
            phoneBooth: '☎️ 点击：使用海畔公用电话亭',
            objectA: '🜂 点击：与「对象 a」对话',
            pond: '🎣 点击钓鱼牌 / 按 [F] 钓鱼！',
            cat: '🐱 点击：与图书馆的猫对话',
            prop: '⚡ 点击弹飞它！',
        },
        fishWait: '🎣 正在垂钓，等待鱼儿上钩…（WASD 离开）',
        fishBite: '❗ 咬钩了！按 [F] 或点击水面提竿！',
        fishCaught: '🎣 钓到了：',
        zoneIcons: {
            profile: '🧪',
            projects: '🛠',
            publications: '📚',
            blog: '📋',
            contact: '📡',
        },
    },
};

let toastTimer = null;
let previewRaf = null;
const previewAnimators = [];

export function getStrings() {
    return UI_STRINGS[state.lang] || UI_STRINGS.en;
}

export function getVisibleMenu() {
    const langData = state.contentData[state.lang];
    if (!langData?.menu) return [];
    return langData.menu.filter((m) => m.visible !== false);
}

export function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function copyText(text) {
    navigator.clipboard?.writeText(text).catch(() => {});
    sfx.copy();
    showToast(getStrings().copied);
}

// --- Animated Pixel-Art Mini Previews for Projects ---
function startProjectPreviews() {
    stopProjectPreviews();
    const canvases = document.querySelectorAll('.project-preview-canvas');
    if (!canvases.length) return;

    canvases.forEach((canvas) => {
        const kind = canvas.dataset.kind;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        previewAnimators.push({ canvas, ctx, kind });
    });

    const tick = (now) => {
        const t = now * 0.001;
        for (const item of previewAnimators) {
            const { canvas, ctx, kind } = item;
            const w = canvas.width;
            const h = canvas.height;
            ctx.fillStyle = '#090d0b';
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = 'rgba(196, 230, 132, 0.1)';
            for (let gx = 0; gx < w; gx += 12) ctx.fillRect(gx, 0, 1, h);
            for (let gy = 0; gy < h; gy += 12) ctx.fillRect(0, gy, w, 1);

            if (kind === 'hdd') {
                const colors = ['#c4e684', '#f2eed9', '#68a67d', '#8ce673'];
                for (let c = 0; c < 4; c++) {
                    const cx0 = Math.cos(t * 0.8 + c * 1.6) * 28;
                    const cy0 = Math.sin(t * 0.6 + c * 1.6) * 14;
                    ctx.fillStyle = colors[c];
                    for (let i = 0; i < 12; i++) {
                        const a = i * 1.9 + t * 1.1;
                        const px = Math.round(w / 2 + cx0 + Math.cos(a) * (8 + (i % 5) * 3));
                        const py = Math.round(h / 2 + cy0 + Math.sin(a * 1.3) * (6 + (i % 4) * 2));
                        ctx.fillRect(px, py, 2, 2);
                    }
                }
            } else if (kind === 'etrecord') {
                const pts = [
                    [34, 24], [74, 18], [108, 36], [134, 22], [86, 44], [50, 40],
                ];
                ctx.fillStyle = 'rgba(196, 230, 132, 0.25)';
                pts.forEach(([x, y], i) => {
                    const r = 5 + Math.round(Math.sin(t * 2 + i) * 2);
                    ctx.fillRect(x - r, y - r, r * 2, r * 2);
                });
                const idx = Math.floor(t * 1.4) % pts.length;
                const next = (idx + 1) % pts.length;
                const frac = (t * 1.4) % 1;
                const gx = Math.round(pts[idx][0] + (pts[next][0] - pts[idx][0]) * frac);
                const gy = Math.round(pts[idx][1] + (pts[next][1] - pts[idx][1]) * frac);
                ctx.fillStyle = '#c4e684';
                ctx.fillRect(gx - 6, gy, 13, 1);
                ctx.fillRect(gx, gy - 6, 1, 13);
                ctx.fillStyle = '#f2eed9';
                ctx.fillRect(gx - 1, gy - 1, 3, 3);
            } else {
                const phase = Math.floor(t * 1.2) % 3;
                const stages = ['+', '◆', 'RT'];
                for (let i = 0; i < 3; i++) {
                    const bx = 18 + i * 48;
                    const active = i === phase;
                    ctx.fillStyle = active ? '#c4e684' : '#24332a';
                    ctx.fillRect(bx, 14, 34, 28);
                    ctx.fillStyle = active ? '#090d0b' : '#859c8e';
                    if (stages[i] === '+') {
                        ctx.fillRect(bx + 16, 22, 2, 12);
                        ctx.fillRect(bx + 11, 27, 12, 2);
                    } else if (stages[i] === '◆') {
                        ctx.fillRect(bx + 14, 23, 6, 10);
                        ctx.fillRect(bx + 12, 25, 10, 6);
                    } else {
                        ctx.fillRect(bx + 8, 32, 4, 5);
                        ctx.fillRect(bx + 14, 27, 4, 10);
                        ctx.fillRect(bx + 20, 22, 4, 15);
                    }
                }
                const prog = ((t * 1.2) % 3) / 3;
                ctx.fillStyle = '#f2eed9';
                ctx.fillRect(18, 48, Math.round(130 * prog), 3);
            }
        }
        previewRaf = requestAnimationFrame(tick);
    };
    previewRaf = requestAnimationFrame(tick);
}

function stopProjectPreviews() {
    if (previewRaf) cancelAnimationFrame(previewRaf);
    previewRaf = null;
    previewAnimators.length = 0;
}

// --- Section Content Builders ---
function buildProfileHTML(section, str) {
    const hs = section.heroStats || {};
    const classStr = (hs.class || 'RESEARCHER').replace(/\{rand\((\d+),\s*(\d+)\)\}/g, String(state.heroLevel));
    const mpLabel = state.coffeeCount > 0 ? `${hs.mp} ×${state.coffeeCount + 1}` : hs.mp;

    const attrHtml = Object.entries(hs.attributes || {})
        .map(([k, v]) => `<div class="stat-cell"><span class="stat-k">${escapeHtml(k)}</span><span class="stat-v">${escapeHtml(v)}</span></div>`)
        .join('');

    const parts = [];
    if (section.affiliation) {
        parts.push(`<div><h3 class="section-heading">▸ ${escapeHtml(str.affiliation)}</h3><div class="info-card">${escapeHtml(section.affiliation)}</div></div>`);
    }

    const interests = (section.interests || []).filter((i) => i.visible !== false);
    if (interests.length) {
        parts.push(`
            <div>
                <h3 class="section-heading">▸ ${escapeHtml(str.interests)}</h3>
                <div class="skill-pills">${interests.map((i) => `<span class="skill-pill">◈ ${escapeHtml(i.text)}</span>`).join('')}</div>
            </div>
        `);
    }

    const exp = (section.experience || []).filter((i) => i.visible !== false);
    if (exp.length) {
        parts.push(`
            <div>
                <h3 class="section-heading">▸ ${escapeHtml(str.experience)}</h3>
                <div class="timeline-list">
                    ${exp
                        .map(
                            (e) => `
                        <div class="timeline-item">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                                <strong>${escapeHtml(e.period)} | ${escapeHtml(e.org)}</strong>
                                ${e.url ? `<a class="copy-mini-btn" style="text-decoration:none;" href="${escapeHtml(e.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(str.openLink)}</a>` : ''}
                            </div>
                            <div style="font-weight:600; margin-top:2px;">${escapeHtml(e.role)}</div>
                            ${e.desc ? `<div style="font-size:13px; color:var(--ui-text-muted); margin-top:4px;">${escapeHtml(e.desc)}</div>` : ''}
                        </div>
                    `
                        )
                        .join('')}
                </div>
            </div>
        `);
    }

    const edu = (section.education || []).filter((i) => i.visible !== false);
    if (edu.length) {
        parts.push(`
            <div>
                <h3 class="section-heading">▸ ${escapeHtml(str.education)}</h3>
                <div class="timeline-list">
                    ${edu
                        .map(
                            (e) => `
                        <div class="timeline-item">
                            <strong>${escapeHtml(e.period)} | ${escapeHtml(e.org)}</strong>
                            <div style="margin-top:2px;">${escapeHtml(e.role)}</div>
                            ${e.desc ? `<div style="font-size:13px; color:var(--ui-text-muted); margin-top:4px;">${escapeHtml(e.desc)}</div>` : ''}
                        </div>
                    `
                        )
                        .join('')}
                </div>
            </div>
        `);
    }

    const skills = (section.skills || []).filter((i) => i.visible !== false);
    if (skills.length) {
        parts.push(`
            <div>
                <h3 class="section-heading">▸ ${escapeHtml(str.skills)}</h3>
                <div class="skill-list">
                    ${skills
                        .map(
                            (s) => `
                        <div class="skill-row">
                            <span class="skill-cat">${escapeHtml(s.category)}</span>
                            <div class="skill-pills">${String(s.items)
                                .split(',')
                                .map((p) => `<span class="skill-pill">${escapeHtml(p.trim())}</span>`)
                                .join('')}</div>
                        </div>
                    `
                        )
                        .join('')}
                </div>
            </div>
        `);
    }

    return `
        <div class="hero-card">
            <div class="hero-top">
                <div class="hero-portrait-frame">
                    <img src="./asset/figure.png" alt="${escapeHtml(hs.name)}">
                </div>
                <div class="hero-meta">
                    <div class="hero-name-row">
                        <div class="hero-name">${escapeHtml(hs.name)}</div>
                        <button class="hero-class-btn js-reroll-lvl" title="${escapeHtml(str.rerollTitle)}">🎲 ${escapeHtml(classStr)}</button>
                    </div>
                    <div class="hero-bars">
                        <div class="bar-row"><span>HP</span><div class="bar-track"><div class="bar-fill hp" style="width:100%"></div></div><span>${escapeHtml(hs.hp)}</span></div>
                        <div class="bar-row"><span>MP</span><div class="bar-track"><div class="bar-fill mp" style="width:${Math.min(100, 75 + state.coffeeCount * 10)}%"></div></div><span>${escapeHtml(mpLabel)}</span></div>
                        <div class="bar-row"><span>SAN</span><div class="bar-track"><div class="bar-fill san" style="width:52%"></div></div><span>${escapeHtml(hs.sanity)}</span></div>
                    </div>
                </div>
            </div>
            <div class="stat-grid">${attrHtml}</div>
        </div>
        ${parts.join('')}
    `;
}

function buildProjectsHTML(section) {
    const items = (section.items || []).filter((i) => i.visible !== false);
    if (!items.length) return `<div class="info-card">No public projects yet.</div>`;

    return `<div class="projects-grid">${items
        .map(
            (proj) => `
            <article class="project-card">
                <div class="project-preview-wrap">
                    <canvas class="project-preview-canvas" width="166" height="58" data-kind="${escapeHtml(proj.preview || 'hdd')}"></canvas>
                    <span class="project-preview-tag">${escapeHtml(proj.tag || 'PROJECT')}</span>
                </div>
                <div class="project-body">
                    <h3>${escapeHtml(proj.title)}</h3>
                    <p>${escapeHtml(proj.desc)}</p>
                    ${proj.url ? `<a class="pixel-cta" href="${escapeHtml(proj.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(proj.linkLabel || 'Open →')}</a>` : ''}
                </div>
            </article>
        `
        )
        .join('')}</div>`;
}

function highlightMe(text) {
    return escapeHtml(text)
        .replace(/(Li,\s*Y\.)/g, '<mark class="me-author">$1</mark>')
        .replace(/(李[\s　]*禕飛)/g, '<mark class="me-author">$1</mark>');
}

function matchPubFilter(item, filter) {
    if (filter === 'all') return true;
    if (filter === 'articles') return item.category === 'article' || item.category === 'non_peer_article';
    return item.category === filter;
}

function buildPublicationsHTML(section, str, { interactive = true } = {}) {
    const allItems = (section.items || []).filter((i) => i.visible !== false);
    const q = interactive ? state.pubQuery.trim().toLowerCase() : '';
    const filter = interactive ? state.pubFilter : 'all';

    const filtered = allItems.filter((item) => {
        if (!matchPubFilter(item, filter)) return false;
        if (q && !item.text.toLowerCase().includes(q) && !(item.year || '').includes(q)) return false;
        return true;
    });

    const countOf = (f) => allItems.filter((i) => matchPubFilter(i, f)).length;
    const filterButtons = [
        ['all', str.filterAll],
        ['articles', str.filterArticles],
        ['guest_talk', str.filterGuest],
        ['peer_presentation', str.filterPeer],
        ['non_peer_presentation', str.filterNonPeer],
        ['competition', str.filterComp],
    ]
        .filter(([key]) => key === 'all' || countOf(key) > 0)
        .map(
            ([key, label]) =>
                `<button class="filter-pill js-pub-filter ${filter === key ? 'active' : ''}" data-filter="${key}">${escapeHtml(label)} (${countOf(key)})</button>`
        )
        .join('');

    const toolbar = interactive
        ? `
        <div class="pub-toolbar">
            <input type="search" class="pub-search js-pub-search" value="${escapeHtml(state.pubQuery)}" placeholder="${escapeHtml(str.searchPubs)}" aria-label="Search publications">
            <div class="pub-filters">${filterButtons}</div>
        </div>
    `
        : '';

    const listHtml = filtered.length
        ? filtered
              .map((item) => {
                  const catLabel = str.catLabels?.[item.category] || item.category;
                  return `
            <article class="pub-card">
                <div class="pub-meta-row">
                    <span class="pub-badge">${escapeHtml(item.year || 'PUB')} · ${escapeHtml(catLabel)}</span>
                    <div style="display:flex; gap:6px;">
                        ${item.url ? `<a class="copy-mini-btn" style="text-decoration:none;" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(str.openLink)}</a>` : ''}
                        <button class="copy-mini-btn js-copy-text" data-copy="${escapeHtml(item.text)}">📋 ${escapeHtml(str.copyCitation)}</button>
                    </div>
                </div>
                <p class="pub-text">${highlightMe(item.text)}</p>
            </article>
        `;
              })
              .join('')
        : `<div class="info-card">No matching publications found.</div>`;

    return `${toolbar}<div class="pub-list">${listHtml}</div>`;
}

// --- BLOG KANBAN BOARD + BUILT-IN MARKDOWN READER ---
function buildBlogHTML(section, str, { interactive = true, inOverview = false } = {}) {
    const publicPosts = (state.postsData || [])
        .filter((p) => p.visible !== false)
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

    const useOverviewRoute = inOverview || state.viewMode === 'overview';
    const postHashPrefix = useOverviewRoute ? '#overview/blog/' : '#blog/';

    // Article Reader Mode when a Markdown post is opened in the slide-over viewer
    if (interactive && !inOverview && state.activePostSlug) {
        const post = publicPosts.find((p) => p.slug === state.activePostSlug);
        if (post) {
            const tagsHtml = (post.tags || []).map((t) => `<span class="skill-pill">#${escapeHtml(t)}</span>`).join('');
            const bodyHtml = post.markdown
                ? renderMarkdown(post.markdown)
                : `<p class="md-p">${escapeHtml(post.summary || '')}</p><p class="md-p"><em>Full text is not yet stored in Markdown — import the <code>.md</code> file in your Local Dashboard to render it natively here.</em></p>`;
            const shareUrl = `${window.location.origin}${window.location.pathname}${postHashPrefix}${encodeURIComponent(post.slug)}`;

            return `
                <div class="md-reader-bar">
                    <button class="pixel-cta secondary js-blog-back">${escapeHtml(str.backToBoard)}</button>
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                        <button class="pixel-cta secondary js-copy-text" data-copy="${escapeHtml(shareUrl)}">🔗 ${escapeHtml(str.copyLink || 'Copy Link')}</button>
                        ${post.externalUrl ? `<a class="pixel-cta" href="${escapeHtml(post.externalUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(str.openLink || 'Link ↗')}</a>` : ''}
                    </div>
                </div>
                <article class="md-article">
                    <div class="kanban-meta">
                        <span class="pub-badge">${escapeHtml(post.date)} · ${escapeHtml(post.category || 'Post')}</span>
                        <span class="source-badge ${escapeHtml(post.source || 'local')}">${escapeHtml((post.source || 'local').toUpperCase())}</span>
                    </div>
                    <h2 style="font-family:var(--font-pixel-cjk); font-size:21px; line-height:1.35;">${escapeHtml(post.title)}</h2>
                    ${tagsHtml ? `<div class="skill-pills">${tagsHtml}</div>` : ''}
                    <hr class="md-hr">
                    ${bodyHtml}
                </article>
            `;
        }
    }

    // Filter & Search (synced between World drawer and Overview view)
    const q = interactive ? state.blogQuery.trim().toLowerCase() : '';
    const src = interactive ? state.blogSource : 'all';
    const activeTag = interactive ? state.blogTag : '';

    const allTags = [...new Set(publicPosts.flatMap((p) => p.tags || []))].slice(0, 16);

    const filtered = publicPosts.filter((p) => {
        if (src !== 'all' && p.source !== src) return false;
        if (activeTag && !(p.tags || []).includes(activeTag)) return false;
        if (q) {
            const hay = `${p.title} ${p.summary || ''} ${p.category || ''} ${(p.tags || []).join(' ')} ${p.date || ''}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });

    // Group posts into Kanban category columns
    const byCat = new Map();
    for (const p of filtered) {
        const cat = p.category || 'Notes';
        if (!byCat.has(cat)) byCat.set(cat, []);
        byCat.get(cat).push(p);
    }

    const srcCount = (s) => (s === 'all' ? publicPosts.length : publicPosts.filter((p) => p.source === s).length);

    const toolbar = interactive
        ? `
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${section.gardenUrl ? `<a class="pixel-cta" href="${escapeHtml(section.gardenUrl)}" target="_blank" rel="noopener noreferrer">🌱 ${escapeHtml(section.gardenLabel || 'Digital Garden →')}</a>` : ''}
        </div>
        <div class="pub-toolbar">
            <input type="search" class="pub-search js-blog-search" value="${escapeHtml(state.blogQuery)}" placeholder="${escapeHtml(str.searchBlog)}" aria-label="Search blog posts">
            <div class="pub-filters">
                <button class="filter-pill js-blog-source ${src === 'all' ? 'active' : ''}" data-src="all">${escapeHtml(str.blogAll)} (${srcCount('all')})</button>
                <button class="filter-pill js-blog-source ${src === 'local' ? 'active' : ''}" data-src="local">${escapeHtml(str.blogLocal)} (${srcCount('local')})</button>
                <button class="filter-pill js-blog-source ${src === 'hexo' ? 'active' : ''}" data-src="hexo">${escapeHtml(str.blogHexo)} (${srcCount('hexo')})</button>
                <button class="filter-pill js-blog-source ${src === 'archive' ? 'active' : ''}" data-src="archive">${escapeHtml(str.blogArchive)} (${srcCount('archive')})</button>
            </div>
            ${allTags.length ? `<div class="kanban-tag-cloud">${allTags.map((t) => `<button class="tag-chip js-blog-tag ${activeTag === t ? 'active' : ''}" data-tag="${escapeHtml(t)}">#${escapeHtml(t)}</button>`).join('')}</div>` : ''}
        </div>
    `
        : '';

    const boardHtml = filtered.length
        ? `<div class="kanban-board">${[...byCat.entries()]
              .map(
                  ([cat, list]) => `
            <div class="kanban-col">
                <div class="kanban-col-head">
                    <span>▣ ${escapeHtml(cat)}</span>
                    <span>${list.length}</span>
                </div>
                ${list
                    .map((p) => {
                        const hasMd = Boolean(p.markdown && p.markdown.trim());
                        const badgeText = p.source === 'hexo' ? 'HEXO' : p.source === 'archive' ? 'ARCHIVE' : 'MD';
                        const tags = (p.tags || []).slice(0, 4).map((t) => `<span class="skill-pill">#${escapeHtml(t)}</span>`).join('');
                        const articleHref = `${postHashPrefix}${encodeURIComponent(p.slug)}`;
                        const actionBtn = hasMd
                            ? `<a class="copy-mini-btn js-open-post" href="${escapeHtml(articleHref)}" data-slug="${escapeHtml(p.slug)}">${escapeHtml(str.readArticle)}</a>`
                            : p.externalUrl
                              ? `<a class="copy-mini-btn" href="${escapeHtml(p.externalUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(str.readHexo)}</a>`
                              : '';
                        return `
                    <article class="kanban-card">
                        <div class="kanban-meta">
                            <span class="pub-badge">${escapeHtml(p.date || '')}</span>
                            <span class="source-badge ${escapeHtml(p.source || 'local')}">${badgeText}</span>
                        </div>
                        <div class="kanban-card-title">${escapeHtml(p.title)}</div>
                        ${p.summary ? `<p class="kanban-card-summary">${escapeHtml(p.summary)}</p>` : ''}
                        <div class="kanban-card-foot">
                            <div class="skill-pills">${tags}</div>
                            <div style="display:flex; gap:6px;">
                                ${actionBtn}
                                ${hasMd && p.externalUrl ? `<a class="copy-mini-btn" href="${escapeHtml(p.externalUrl)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(str.openLink || 'Link ↗')}">↗</a>` : ''}
                            </div>
                        </div>
                    </article>
                `;
                    })
                    .join('')}
            </div>
        `
              )
              .join('')}</div>`
        : `<div class="info-card">No matching blog posts found.</div>`;

    return `${toolbar}${boardHtml}`;
}

function buildContactHTML(section, str) {
    const items = (section.items || []).filter((i) => i.visible !== false);
    const cardsHtml = items
        .map((item) => {
            const isMail = item.kind === 'email' || (item.url || '').startsWith('mailto:');
            if (isMail) {
                const email = item.value || item.url.replace('mailto:', '');
                return `
                    <div class="contact-card">
                        <div class="contact-info">
                            <span class="contact-kicker">${escapeHtml(item.label || 'EMAIL')}</span>
                            <span class="contact-val">${escapeHtml(email)}</span>
                        </div>
                        <div class="contact-actions">
                            <button class="pixel-cta secondary js-copy-text" data-copy="${escapeHtml(email)}">📋 ${escapeHtml(str.copyEmail)}</button>
                            <a class="pixel-cta" href="${escapeHtml(item.url || `mailto:${email}`)}">✉ ${escapeHtml(str.openMail)}</a>
                        </div>
                    </div>
                `;
            }
            return `
                <div class="contact-card">
                    <div class="contact-info">
                        <span class="contact-kicker">${escapeHtml((item.kind || 'LINK').toUpperCase())}</span>
                        <span class="contact-val">${escapeHtml(item.label)}${item.value ? ` · ${escapeHtml(item.value)}` : ''}</span>
                    </div>
                    <div class="contact-actions">
                        <a class="pixel-cta" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(str.openLink)}</a>
                    </div>
                </div>
            `;
        })
        .join('');

    return `
        ${section.intro ? `<div class="info-card">${escapeHtml(section.intro)}</div>` : ''}
        <div class="contact-grid">${cardsHtml}</div>
        <div class="signal-box">
            <div class="contact-info">
                <span class="contact-kicker">${escapeHtml(str.signalTitle)}</span>
                <span style="font-size:13px; color: var(--ui-text-muted);">${escapeHtml(str.signalDesc)}</span>
            </div>
            <button class="pixel-cta js-emit-signal">${escapeHtml(str.signalBtn)}</button>
        </div>
    `;
}

export function buildSectionHTML(sectionId, { interactive = true, inOverview = false } = {}) {
    const langData = state.contentData[state.lang];
    const section = langData?.sections?.[sectionId];
    if (!section) return '';
    const str = getStrings();

    if (sectionId === 'profile') return buildProfileHTML(section, str);
    if (sectionId === 'projects') return buildProjectsHTML(section);
    if (sectionId === 'publications') return buildPublicationsHTML(section, str, { interactive });
    if (sectionId === 'blog') return buildBlogHTML(section, str, { interactive, inOverview });
    if (sectionId === 'contact') return buildContactHTML(section, str);
    return '';
}

// --- World Signboards & Prop Tooltips ---
let labelNodes = new Map();
let propTipNode = null;

export function rebuildWorldLabels(onOpenZone) {
    const container = document.getElementById('world-labels');
    if (!container) return;
    container.innerHTML = '';
    labelNodes.clear();

    const visibleMenu = getVisibleMenu();
    const str = getStrings();
    if (!visibleMenu.length) return;

    visibleMenu.forEach((menuEntry, idx) => {
        const lm = LANDMARKS.find((l) => l.id === menuEntry.id);
        if (!lm) return;
        const el = document.createElement('button');
        el.className = 'world-label';
        el.dataset.zone = lm.id;
        el.innerHTML = `<span class="lbl-num">${idx + 1}</span><span>${escapeHtml(menuEntry.label)}</span><span class="lbl-enter hidden">${escapeHtml(str.enter)}</span>`;
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            onOpenZone(lm.id);
        });
        container.appendChild(el);
        labelNodes.set(lm.id, el);
    });

    propTipNode = document.createElement('div');
    propTipNode.className = 'world-prop-tip hidden';
    container.appendChild(propTipNode);
}

export function syncWorldLabelPositions(camX, camY, pixelScale, hovered) {
    const str = getStrings();
    const w = window.innerWidth;
    const h = window.innerHeight;

    for (const lm of LANDMARKS) {
        const el = labelNodes.get(lm.id);
        if (!el) continue;
        const sx = (lm.x - camX) * pixelScale;
        const sy = (lm.hitBox.y - 8 - camY) * pixelScale;
        if (sx < -140 || sx > w + 140 || sy < -80 || sy > h + 80) {
            el.style.display = 'none';
            continue;
        }
        el.style.display = 'inline-flex';
        el.style.left = `${Math.round(sx)}px`;
        el.style.top = `${Math.round(sy)}px`;

        const isNear = state.nearbyZone === lm.id;
        const isHov = hovered?.type === 'landmark' && hovered.id === lm.id;
        el.classList.toggle('highlighted', isNear || isHov);
        const enterBadge = el.querySelector('.lbl-enter');
        if (enterBadge) enterBadge.classList.toggle('hidden', !isNear);
    }

    if (propTipNode) {
        if (hovered && ['orrery', 'coffee', 'portal', 'kineema', 'phasmid', 'discoPost', 'phoneBooth', 'objectA', 'fishpost', 'pond', 'cat', 'prop'].includes(hovered.type)) {
            let wx = PROP_POS.orrery.x;
            let wy = PROP_POS.orrery.y - 104;
            let tipKey = hovered.type;
            if (hovered.type === 'coffee') { wx = PROP_POS.coffee.x; wy = PROP_POS.coffee.y - 60; }
            else if (hovered.type === 'portal') { wx = PROP_POS.arch.x; wy = PROP_POS.arch.y - 110; }
            else if (hovered.type === 'kineema') { wx = PROP_POS.kineema.x; wy = PROP_POS.kineema.y - 62; }
            else if (hovered.type === 'phasmid') { wx = PROP_POS.phasmid.x; wy = PROP_POS.phasmid.y - 54; }
            else if (hovered.type === 'discoPost') { wx = PROP_POS.discoPost.x + 15; wy = PROP_POS.discoPost.y - 70; }
            else if (hovered.type === 'phoneBooth') { wx = PROP_POS.phoneBooth.x; wy = PROP_POS.phoneBooth.y - 82; }
            else if (hovered.type === 'objectA') { wx = PROP_POS.objectA.x; wy = PROP_POS.objectA.y - 86; }
            else if (hovered.type === 'fishpost') { wx = 696; wy = 324; tipKey = 'pond'; }
            else if (hovered.type === 'pond') { wx = 750; wy = 232; }
            else if (hovered.type === 'cat') { wx = PROP_POS.cat.x; wy = PROP_POS.cat.y - 42; }
            else if (hovered.type === 'prop') { wx = hovered.prop.x; wy = hovered.prop.y - 22; }

            propTipNode.textContent = str.propTips[tipKey] || '';
            propTipNode.style.left = `${Math.round((wx - camX) * pixelScale)}px`;
            propTipNode.style.top = `${Math.round((wy - camY) * pixelScale)}px`;
            propTipNode.classList.remove('hidden');
        } else {
            propTipNode.classList.add('hidden');
        }
    }

    const cafBadge = document.getElementById('caffeine-badge');
    const cafTimer = document.getElementById('caffeine-timer');
    if (cafBadge && cafTimer) {
        if (state.caffeineBoost > 0) {
            cafBadge.classList.remove('hidden');
            cafTimer.textContent = `${Math.ceil(state.caffeineBoost)}s`;
        } else {
            cafBadge.classList.add('hidden');
        }
    }

    const fishBadge = document.getElementById('fish-badge');
    const fishCount = document.getElementById('fish-count');
    if (fishBadge && fishCount) {
        if (state.fishCount > 0 || state.caughtIds.size > 0) {
            fishBadge.classList.remove('hidden');
            fishCount.textContent = `${state.caughtIds.size}/${FISH_CATALOG.length + 1}`;
        } else {
            fishBadge.classList.add('hidden');
        }
    }
}

// --- Render HUD, Dock, Drawer & Overview ---
export function renderChrome({ onOpenZone, onTriggerSignal }) {
    const langData = state.contentData[state.lang];
    if (!langData) return;
    const str = getStrings();
    const pal = PALETTES[state.theme] || PALETTES.sinthome;
    const visibleMenu = getVisibleMenu();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (str[key]) el.textContent = str[key];
    });

    const nameEl = document.getElementById('hud-name');
    if (nameEl) nameEl.textContent = langData.sections?.profile?.heroStats?.name || 'YIFEI LI';

    const themeIcon = document.getElementById('theme-icon');
    const themeLabel = document.getElementById('theme-label');
    if (themeIcon) themeIcon.textContent = pal.icon;
    if (themeLabel) themeLabel.textContent = pal.name[state.lang] || pal.name.en;

    const soundBtn = document.getElementById('sound-btn');
    if (soundBtn) soundBtn.textContent = state.soundEnabled ? '🔊' : '🔇';

    document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    document.getElementById('btn-mode-world')?.classList.toggle('active', state.viewMode === 'world');
    document.getElementById('btn-mode-overview')?.classList.toggle('active', state.viewMode === 'overview');

    const wTitle = document.getElementById('welcome-title');
    const wQuote = document.getElementById('welcome-quote');
    const wCite = document.getElementById('welcome-cite');
    if (wTitle) wTitle.textContent = langData.title;
    if (wQuote) wQuote.textContent = `“${String(langData.subtitle || '').replace(/<[^>]+>/g, '').trim()}”`;
    if (wCite) wCite.textContent = langData.quoteAuthor ? `— ${langData.quoteAuthor}` : '';

    const dockItems = document.getElementById('dock-items');
    if (dockItems) {
        dockItems.innerHTML = '';
        visibleMenu.forEach((item, idx) => {
            const btn = document.createElement('button');
            btn.className = `dock-btn ${state.activeSection === item.id ? 'active' : ''}`;
            btn.dataset.zone = item.id;
            btn.innerHTML = `<span>${str.zoneIcons[item.id] || '◈'}</span><span>${escapeHtml(item.label)}</span><span class="dock-key">${idx + 1}</span>`;
            btn.addEventListener('click', () => onOpenZone(item.id));
            dockItems.appendChild(btn);
        });
    }

    updateProximityPrompt();
    rebuildWorldLabels(onOpenZone);

    const overviewLayer = document.getElementById('overview-layer');
    const fastDock = document.getElementById('fast-dock');
    const minimapWrap = document.getElementById('minimap-wrap');
    const welcomeCard = document.getElementById('welcome-card');

    if (state.viewMode === 'overview') {
        overviewLayer?.classList.remove('hidden');
        fastDock?.classList.add('hidden');
        minimapWrap?.classList.add('hidden');
        welcomeCard?.classList.add('hidden');
        renderOverview(onTriggerSignal);
    } else {
        overviewLayer?.classList.add('hidden');
        fastDock?.classList.remove('hidden');
        minimapWrap?.classList.remove('hidden');
        welcomeCard?.classList.remove('hidden');
    }

    if (state.activeSection) {
        renderDrawer(state.activeSection, onTriggerSignal);
    }
    if (isDiscoOpen()) {
        refreshDiscoDialogueLang();
    }
    if (isFishDexOpen()) {
        openFishDexModal();
    }
    if (isPhoneModalOpen()) {
        renderPhoneScreen();
    }
}

export function updateProximityPrompt() {
    const wrap = document.getElementById('proximity-prompt');
    const txt = document.getElementById('proximity-text');
    const keyEl = document.getElementById('proximity-key');
    if (!wrap || !txt) return;
    const str = getStrings();

    if (state.viewMode === 'world' && !state.activeSection && !isDiscoOpen()) {
        if (state.fishingState === 'bite') {
            if (keyEl) keyEl.textContent = 'F';
            txt.textContent = str.fishBite;
            wrap.classList.remove('hidden');
            return;
        }
        if (state.fishingState === 'waiting') {
            if (keyEl) keyEl.textContent = '✕';
            txt.textContent = str.fishWait;
            wrap.classList.remove('hidden');
            return;
        }
        if (state.nearbyZone === '__fish__') {
            if (keyEl) keyEl.textContent = 'F';
            txt.textContent = str.propTips.pond;
            wrap.classList.remove('hidden');
            return;
        }
    }

    const visibleMenu = getVisibleMenu();
    const match = visibleMenu.find((m) => m.id === state.nearbyZone);
    if (!match || state.activeSection || state.viewMode !== 'world' || isDiscoOpen()) {
        wrap.classList.add('hidden');
        return;
    }
    if (keyEl) keyEl.textContent = 'E';
    txt.textContent = `${str.enter} · ${match.label}`;
    wrap.classList.remove('hidden');
}

function rerenderOverviewSection(targetId, onTriggerSignal) {
    const block = document.getElementById(`ov-${targetId}`);
    if (!block) return;
    const str = getStrings();
    const visibleMenu = getVisibleMenu();
    const entry = visibleMenu.find((m) => m.id === targetId);
    const heading = entry ? `<h2>${str.zoneIcons[entry.id] || ''} ${escapeHtml(entry.label)}</h2>` : '';
    block.innerHTML = `${heading}${buildSectionHTML(targetId, { interactive: true, inOverview: true })}`;
    wireDynamicContentEvents(block, 'overview', onTriggerSignal);
}

function wireDynamicContentEvents(container, sectionId, onTriggerSignal) {
    const isOverview = sectionId === 'overview';

    container.querySelectorAll('.js-copy-text').forEach((btn) => {
        btn.addEventListener('click', () => copyText(btn.dataset.copy || ''));
    });

    container.querySelectorAll('.js-reroll-lvl').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.heroLevel = Math.floor(Math.random() * 100) + 1;
            sfx.bounce();
            if (isOverview) rerenderOverviewSection('profile', onTriggerSignal);
            else renderDrawer(sectionId, onTriggerSignal);
        });
    });

    container.querySelectorAll('.js-emit-signal').forEach((btn) => {
        btn.addEventListener('click', () => {
            onTriggerSignal?.();
            showToast(getStrings().signalToast);
        });
    });

    // Publications search & filter (synced across Drawer & Overview)
    const pubSearch = container.querySelector('.js-pub-search');
    if (pubSearch) {
        pubSearch.addEventListener('input', (e) => {
            const pos = e.target.selectionStart;
            state.pubQuery = e.target.value;
            if (isOverview) {
                rerenderOverviewSection('publications', onTriggerSignal);
                const nextInput = document.querySelector('#ov-publications .js-pub-search');
                if (nextInput) {
                    nextInput.focus();
                    nextInput.setSelectionRange(pos, pos);
                }
            } else {
                renderDrawer('publications', onTriggerSignal);
                const nextInput = document.querySelector('#drawer-body .js-pub-search');
                if (nextInput) {
                    nextInput.focus();
                    nextInput.setSelectionRange(pos, pos);
                }
            }
        });
    }
    container.querySelectorAll('.js-pub-filter').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.pubFilter = btn.dataset.filter;
            sfx.click();
            if (isOverview) rerenderOverviewSection('publications', onTriggerSignal);
            else renderDrawer('publications', onTriggerSignal);
        });
    });

    // Blog Kanban search, filter, tags & Markdown Reader (synced across Drawer & Overview)
    const blogSearch = container.querySelector('.js-blog-search');
    if (blogSearch) {
        blogSearch.addEventListener('input', (e) => {
            const pos = e.target.selectionStart;
            state.blogQuery = e.target.value;
            if (isOverview) {
                rerenderOverviewSection('blog', onTriggerSignal);
                const nextInput = document.querySelector('#ov-blog .js-blog-search');
                if (nextInput) {
                    nextInput.focus();
                    nextInput.setSelectionRange(pos, pos);
                }
            } else {
                renderDrawer('blog', onTriggerSignal);
                const nextInput = document.querySelector('#drawer-body .js-blog-search');
                if (nextInput) {
                    nextInput.focus();
                    nextInput.setSelectionRange(pos, pos);
                }
            }
        });
    }
    container.querySelectorAll('.js-blog-source').forEach((btn) => {
        btn.addEventListener('click', () => {
            state.blogSource = btn.dataset.src;
            sfx.click();
            if (isOverview) rerenderOverviewSection('blog', onTriggerSignal);
            else renderDrawer('blog', onTriggerSignal);
        });
    });
    container.querySelectorAll('.js-blog-tag').forEach((btn) => {
        btn.addEventListener('click', () => {
            const tag = btn.dataset.tag;
            state.blogTag = state.blogTag === tag ? '' : tag;
            sfx.click();
            if (isOverview) rerenderOverviewSection('blog', onTriggerSignal);
            else renderDrawer('blog', onTriggerSignal);
        });
    });
    container.querySelectorAll('.js-open-post').forEach((link) => {
        link.addEventListener('click', (e) => {
            // Allow native browser open-in-new-tab for Cmd/Ctrl/Shift/middle clicks
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            const slug = link.dataset.slug;
            setActiveSection('blog', { postSlug: slug, push: true });
            sfx.open();
            renderDrawer('blog', onTriggerSignal);
        });
    });
    container.querySelector('.js-blog-back')?.addEventListener('click', () => {
        setActiveSection('blog', { postSlug: null });
        sfx.click();
        renderDrawer('blog', onTriggerSignal);
    });
}

export function renderDrawer(sectionId, onTriggerSignal) {
    const drawer = document.getElementById('content-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const titleEl = document.getElementById('drawer-title');
    const iconEl = document.getElementById('drawer-icon');
    const bodyEl = document.getElementById('drawer-body');

    if (!drawer || !bodyEl) return;
    const langData = state.contentData[state.lang];
    const section = langData?.sections?.[sectionId];
    if (!section) return;
    const str = getStrings();

    titleEl.textContent = `${section.title} · ${str.zoneSub[sectionId] || ''}`;
    iconEl.textContent = str.zoneIcons[sectionId] || '◈';
    bodyEl.innerHTML = buildSectionHTML(sectionId, { interactive: true });
    bodyEl.scrollTop = 0;

    drawer.classList.remove('hidden');
    backdrop?.classList.remove('hidden');

    document.querySelectorAll('.dock-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.zone === sectionId);
    });
    updateProximityPrompt();
    wireDynamicContentEvents(bodyEl, sectionId, onTriggerSignal);

    if (sectionId === 'projects') {
        startProjectPreviews();
    } else if (state.viewMode !== 'overview') {
        stopProjectPreviews();
    }
}

export function closeDrawer({ updateHash = true } = {}) {
    document.getElementById('content-drawer')?.classList.add('hidden');
    document.getElementById('drawer-backdrop')?.classList.add('hidden');
    if (state.viewMode !== 'overview') {
        stopProjectPreviews();
    }
    setActiveSection(null, { updateHash });
    document.querySelectorAll('.dock-btn').forEach((btn) => btn.classList.remove('active'));
    updateProximityPrompt();
}

export function renderOverview(onTriggerSignal) {
    const langData = state.contentData[state.lang];
    if (!langData) return;
    const str = getStrings();
    const visibleMenu = getVisibleMenu();

    const kicker = document.getElementById('overview-kicker');
    const quote = document.getElementById('overview-quote');
    const cite = document.getElementById('overview-cite');
    const nav = document.getElementById('overview-nav');
    const sections = document.getElementById('overview-sections');

    if (kicker) kicker.textContent = langData.title;
    if (quote) quote.textContent = `“${String(langData.subtitle || '').replace(/<[^>]+>/g, '').trim()}”`;
    if (cite) cite.textContent = langData.quoteAuthor ? `— ${langData.quoteAuthor}` : '';

    if (nav) {
        nav.innerHTML = visibleMenu
            .map((m) => `<a href="#ov-${m.id}">${str.zoneIcons[m.id] || ''} ${escapeHtml(m.label)}</a>`)
            .join('');
    }

    if (sections) {
        sections.innerHTML = visibleMenu
            .map(
                (m) => `
            <section id="ov-${m.id}" class="overview-section-block">
                <h2>${str.zoneIcons[m.id] || ''} ${escapeHtml(m.label)}</h2>
                ${buildSectionHTML(m.id, { interactive: true, inOverview: true })}
            </section>
        `
            )
            .join('');
        wireDynamicContentEvents(sections, 'overview', onTriggerSignal);
        startProjectPreviews();
    }
}

export function bindChromeControls({ onOpenZone, onCenterPlaza, onTriggerSignal, onReelFish, onStartFish, onCancelFish }) {
    document.getElementById('brand-btn')?.addEventListener('click', () => {
        sfx.click();
        if (state.viewMode === 'overview') {
            setViewMode('world');
            setActiveSection(null);
            renderChrome({ onOpenZone, onTriggerSignal });
        }
        onCenterPlaza?.();
    });

    document.getElementById('btn-mode-world')?.addEventListener('click', () => {
        if (state.viewMode === 'world') return;
        sfx.click();
        setViewMode('world');
        closeDrawer();
        renderChrome({ onOpenZone, onTriggerSignal });
    });

    document.getElementById('btn-mode-overview')?.addEventListener('click', () => {
        if (state.viewMode === 'overview') return;
        sfx.open();
        closeDrawer({ updateHash: false });
        closeDiscoDialogue();
        setViewMode('overview');
        history.replaceState(null, '', '#overview');
        renderChrome({ onOpenZone, onTriggerSignal });
    });

    document.getElementById('return-world-btn')?.addEventListener('click', () => {
        sfx.click();
        setViewMode('world');
        closeDrawer();
        renderChrome({ onOpenZone, onTriggerSignal });
    });

    document.getElementById('theme-btn')?.addEventListener('click', () => {
        const next = cycleTheme();
        sfx.chime();
        renderChrome({ onOpenZone, onTriggerSignal });
        const pal = PALETTES[next];
        showToast(`${pal.icon} ${pal.name[state.lang] || pal.name.en}`);
    });

    document.getElementById('sound-btn')?.addEventListener('click', () => {
        const enabled = toggleSound();
        if (enabled) sfx.click();
        renderChrome({ onOpenZone, onTriggerSignal });
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            setLang(btn.dataset.lang);
            sfx.click();
            renderChrome({ onOpenZone, onTriggerSignal });
        });
    });

    document.getElementById('welcome-close')?.addEventListener('click', () => {
        state.welcomeDismissed = true;
        document.getElementById('welcome-card')?.classList.add('dismissed');
        sfx.click();
    });

    document.getElementById('help-btn')?.addEventListener('click', () => {
        const card = document.getElementById('welcome-card');
        if (!card) return;
        const willShow = card.classList.contains('dismissed');
        card.classList.toggle('dismissed', !willShow);
        state.welcomeDismissed = !willShow;
        sfx.click();
    });

    document.getElementById('proximity-btn')?.addEventListener('click', () => {
        if (state.fishingState === 'bite') {
            onReelFish?.();
        } else if (state.fishingState === 'waiting') {
            onCancelFish?.();
        } else if (state.nearbyZone === '__fish__') {
            onStartFish?.();
        } else if (state.nearbyZone) {
            onOpenZone(state.nearbyZone);
        }
    });

    document.getElementById('drawer-close')?.addEventListener('click', () => {
        sfx.close();
        closeDrawer();
    });

    document.getElementById('drawer-backdrop')?.addEventListener('click', () => {
        sfx.close();
        closeDrawer();
    });

    document.getElementById('drawer-prev')?.addEventListener('click', () => {
        const visibleIds = getVisibleMenu().map((m) => m.id);
        if (!visibleIds.length) return;
        const idx = visibleIds.indexOf(state.activeSection);
        const prev = visibleIds[(idx - 1 + visibleIds.length) % visibleIds.length];
        onOpenZone(prev, { keepViewMode: true });
    });

    document.getElementById('drawer-next')?.addEventListener('click', () => {
        const visibleIds = getVisibleMenu().map((m) => m.id);
        if (!visibleIds.length) return;
        const idx = visibleIds.indexOf(state.activeSection);
        const next = visibleIds[(idx + 1) % visibleIds.length];
        onOpenZone(next, { keepViewMode: true });
    });

    document.getElementById('disco-close')?.addEventListener('click', () => {
        sfx.close();
        closeDiscoDialogue();
    });

    document.getElementById('disco-tape')?.addEventListener('scroll', () => {
        updateDiscoJumpButton();
    });

    document.getElementById('disco-jump-choices')?.addEventListener('click', () => {
        const tape = document.getElementById('disco-tape');
        const choices = document.getElementById('disco-choices');
        if (!tape || !choices) return;
        tape.scrollTo({ top: Math.max(0, choices.offsetTop - 10), behavior: 'smooth' });
    });

    document.getElementById('fish-badge')?.addEventListener('click', () => {
        sfx.open();
        openFishDexModal();
    });

    document.getElementById('dex-close')?.addEventListener('click', () => {
        sfx.close();
        closeFishDexModal();
    });

    document.getElementById('fish-dex-modal')?.addEventListener('click', (e) => {
        if (e.target.id === 'fish-dex-modal') {
            sfx.close();
            closeFishDexModal();
        }
    });

    bindPhoneModalEvents();
}

// ==========================================================================
// DISCO ELYSIUM RIGHT-SIDE INTERACTIVE DIALOGUE CONTROLLER
// ==========================================================================
let activeDialogueId = null;
let usedChoiceIds = new Set();
let discoHistory = []; // stores structured events so switching EN/JP/CN re-renders the whole transcript live!
let discoActionCallback = null;

const DISCO_UI_I18N = {
    en: { you: 'YOU', dc: 'DC', success: 'CHECK SUCCESS', fail: 'CHECK FAILED', options: 'CHOOSE RESPONSE', jump: '↓ Options' },
    jp: { you: 'あなた', dc: '目標値', success: '判定成功', fail: '判定失敗', options: '選択肢', jump: '↓ 選択肢へ' },
    cn: { you: '你', dc: '难度', success: '检定成功', fail: '检定失败', options: '选择回应', jump: '↓ 查看选项' },
};

export function isDiscoOpen() {
    return activeDialogueId !== null;
}

export function closeDiscoDialogue() {
    activeDialogueId = null;
    usedChoiceIds.clear();
    discoHistory = [];
    document.getElementById('disco-column')?.classList.add('hidden');
    document.getElementById('disco-jump-choices')?.classList.add('hidden');
}

function updateDiscoJumpButton() {
    const tape = document.getElementById('disco-tape');
    const choices = document.getElementById('disco-choices');
    const jumpBtn = document.getElementById('disco-jump-choices');
    if (!tape || !choices || !jumpBtn) return;

    const lang = state.lang || 'en';
    const dStr = DISCO_UI_I18N[lang] || DISCO_UI_I18N.en;
    jumpBtn.textContent = dStr.jump;

    // Show subtle jump button only when choices start below the visible area of the tape
    const visibleBottom = tape.scrollTop + tape.clientHeight;
    const choicesBelowFold = choices.offsetTop > visibleBottom - 26;
    jumpBtn.classList.toggle('hidden', !choicesBelowFold);
}

function scrollDiscoTape(mode = 'preserve') {
    const tape = document.getElementById('disco-tape');
    const log = document.getElementById('disco-log');
    if (!tape || !log) return;

    if (mode === 'top') {
        tape.scrollTop = 0;
    } else if (mode === 'latest-turn') {
        const echoes = log.querySelectorAll('.player-echo');
        const lastEcho = echoes[echoes.length - 1];
        if (lastEcho) {
            const turnTop = lastEcho.offsetTop;
            const remaining = tape.scrollHeight - turnTop;
            if (remaining <= tape.clientHeight) {
                tape.scrollTo({ top: tape.scrollHeight, behavior: 'smooth' });
            } else {
                tape.scrollTo({ top: Math.max(0, turnTop - 12), behavior: 'smooth' });
            }
        } else {
            tape.scrollTop = 0;
        }
    }

    requestAnimationFrame(() => updateDiscoJumpButton());
}

export function formatFishDuration(totalSec, lang = state.lang || 'en') {
    const sec = Math.max(1, Math.round(totalSec || 0));
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    if (lang === 'jp') return mins > 0 ? `${mins}分${rem}秒` : `${rem}秒`;
    if (lang === 'cn') return mins > 0 ? `${mins} 分 ${rem} 秒` : `${rem} 秒`;
    return mins > 0 ? `${mins}m ${String(rem).padStart(2, '0')}s` : `${rem}s`;
}

function interpolateDiscoText(text, lang) {
    if (!text) return '';
    return String(text)
        .replace(/\{\{trials\}\}/g, String(state.fishCount || 0))
        .replace(/\{\{time\}\}/g, formatFishDuration(state.fishTotalSeconds, lang))
        .replace(/\{\{number\}\}/g, state.objectANumber || '000');
}

function renderDiscoLog() {
    const log = document.getElementById('disco-log');
    if (!log) return;
    const lang = state.lang || 'en';
    const dStr = DISCO_UI_I18N[lang] || DISCO_UI_I18N.en;
    log.innerHTML = '';

    for (const ev of discoHistory) {
        if (ev.type === 'echo') {
            const echo = document.createElement('div');
            echo.className = 'disco-entry player-echo';
            echo.textContent = `${dStr.you} — “${interpolateDiscoText(ev.label[lang] || ev.label.en, lang)}”`;
            log.appendChild(echo);
        } else if (ev.type === 'roll') {
            const strip = document.createElement('div');
            strip.className = `disco-roll-strip ${ev.passed ? 'success' : 'fail'}`;
            strip.textContent = `🎲 [${ev.d1}] + [${ev.d2}] + ${ev.bonus} = ${ev.total} (${dStr.dc} ${ev.dc}) · ${ev.passed ? dStr.success : dStr.fail}`;
            log.appendChild(strip);
        } else if (ev.type === 'line') {
            const line = ev.line;
            const p = document.createElement('div');
            p.className = 'disco-entry';
            const text = interpolateDiscoText(line[lang] || line.en || '', lang);
            if (line.speaker && line.speaker !== 'narrator') {
                const meta = SKILL_META[line.speaker];
                const label = meta ? meta[lang] || meta.en : line.speaker.toUpperCase();
                const color = meta?.color || '#d9934c';
                p.innerHTML = `<span class="disco-speaker-name" style="color:${color};">${escapeHtml(label)} —</span>${escapeHtml(text)}`;
            } else {
                p.textContent = text;
            }
            log.appendChild(p);
        }
    }
}

export function refreshDiscoDialogueLang(scrollMode = 'preserve') {
    const dlg = DIALOGUES[activeDialogueId];
    if (!dlg) return;
    const lang = state.lang || 'en';
    const title = document.getElementById('disco-title');
    const sub = document.getElementById('disco-sub');
    if (title) title.textContent = dlg.title[lang] || dlg.title.en;
    if (sub) sub.textContent = dlg.sub[lang] || dlg.sub.en;
    renderDiscoLog();
    renderDiscoChoices();
    scrollDiscoTape(scrollMode);
}

function renderDiscoChoices() {
    const box = document.getElementById('disco-choices');
    const dlg = DIALOGUES[activeDialogueId];
    if (!box || !dlg) return;
    const lang = state.lang || 'en';
    const dStr = DISCO_UI_I18N[lang] || DISCO_UI_I18N.en;
    box.innerHTML = '';

    const kicker = document.createElement('div');
    kicker.className = 'disco-choices-kicker';
    kicker.textContent = dStr.options;
    box.appendChild(kicker);

    dlg.choices.forEach((choice, idx) => {
        const btn = document.createElement('button');
        const used = usedChoiceIds.has(choice.id);
        btn.className = `disco-choice-btn ${used ? 'used' : ''} ${choice.isLeave ? 'leave' : ''}`;

        let tagHtml = '';
        if (choice.skill && SKILL_META[choice.skill]) {
            const sm = SKILL_META[choice.skill];
            const sName = sm[lang] || sm.en;
            const dcText = choice.dc ? ` ${choice.dc}` : '';
            tagHtml = `<span class="disco-check-tag" style="color:${sm.color};">${escapeHtml(sName)}${dcText}</span>`;
        }

        const label = interpolateDiscoText(choice.label[lang] || choice.label.en, lang);
        btn.innerHTML = `<span class="disco-choice-num">${idx + 1}.</span><span>${tagHtml}${escapeHtml(label)}</span>`;
        btn.addEventListener('click', () => selectDiscoChoice(idx));
        box.appendChild(btn);
    });
}

export function selectDiscoChoice(index) {
    const dlg = DIALOGUES[activeDialogueId];
    if (!dlg) return;
    const choice = dlg.choices[index];
    if (!choice) return;

    if (choice.isLeave) {
        sfx.close();
        closeDiscoDialogue();
        return;
    }

    discoHistory.push({ type: 'echo', label: choice.label });
    usedChoiceIds.add(choice.id);

    if (choice.action) {
        discoActionCallback?.(choice.action);
    }

    if (choice.dc) {
        sfx.dice();
        const r = roll2d6(3);
        const passed = r.total >= choice.dc;
        discoHistory.push({ type: 'roll', ...r, dc: choice.dc, passed });
        for (const line of (passed ? choice.successReply : choice.failReply) || []) {
            discoHistory.push({ type: 'line', line });
        }
    } else {
        sfx.click();
        for (const line of choice.reply || []) {
            discoHistory.push({ type: 'line', line });
        }
    }

    renderDiscoLog();
    renderDiscoChoices();
    scrollDiscoTape('latest-turn');
}

export function openDiscoDialogue(objectId, onAction) {
    const dlg = DIALOGUES[objectId];
    if (!dlg) return;
    closeDrawer();
    activeDialogueId = objectId;
    usedChoiceIds = new Set();
    discoHistory = (dlg.opening || []).map((line) => ({ type: 'line', line }));
    discoActionCallback = onAction;

    const icon = document.getElementById('disco-icon');
    if (icon) icon.textContent = dlg.icon;

    document.getElementById('disco-column')?.classList.remove('hidden');
    refreshDiscoDialogueLang('top');
    sfx.open();
}

// ==========================================================================
// FISHING CATCH POPUP, COLLECTION LOG & 6-SECOND CUTE CTHULHU GLITCH
// ==========================================================================
let catchPopupOpen = false;
let catchPopupOpenedAt = 0;
let catchRaf = null;
let glitchTimeout = null;
let catchAgainCallback = null;
let pendingCompleteAllCallback = null;
let dexReplayMasterCallback = null;

const CATCH_UI_I18N = {
    en: {
        again: 'Fish Again [F]',
        ok: 'Keep [ESC]',
        dex: 'Collection',
        caught: 'Catch',
        discovered: 'discovered',
        stabilizing: '⚠ REALITY GLITCHING... STAND BY',
        dexTitle: 'KOI POND COLLECTION',
        dexSub: 'FIELD LOG',
        statFound: 'DISCOVERED',
        statTrials: 'TRIALS',
        statTime: 'TIME FISHED',
        lockedDesc: 'Cast your line at the Koi Pond to uncover this curiosity.',
        masterBanner: '🏆 ALL 18 DISCOVERED! SHIVERS carries a thank-you note from Yifei.',
        masterBtn: 'Read SHIVERS Thanks',
    },
    jp: {
        again: 'もう一度釣る [F]',
        ok: 'しまう [ESC]',
        dex: '図鑑',
        caught: '釣果',
        discovered: '種類発見',
        stabilizing: '⚠ 現実がグリッチ中… まもなく収束します',
        dexTitle: '錦鯉池の釣果図鑑',
        dexSub: 'フィールド記録',
        statFound: '発見数',
        statTrials: '試行回数',
        statTime: '釣り時間',
        lockedDesc: '錦鯉の池で釣りをして、この不思議を見つけよう。',
        masterBanner: '🏆 全18種コンプリート！戦慄（SHIVERS）が Yifei の感謝を伝えています。',
        masterBtn: 'SHIVERS の感謝を読む',
    },
    cn: {
        again: '继续钓鱼 [F]',
        ok: '收下 [ESC]',
        dex: '图鉴',
        caught: '第',
        discovered: '种图鉴已解锁',
        stabilizing: '⚠ 现实故障波动中… 即将触发特别事件',
        dexTitle: '锦鲤池垂钓图鉴',
        dexSub: '田野收集录',
        statFound: '已发现',
        statTrials: '垂钓次数',
        statTime: '垂钓耗时',
        lockedDesc: '在锦鲤池畔抛竿，打捞这件尚未发现的藏品。',
        masterBanner: '🏆 全 18 种图鉴集齐！战栗（SHIVERS）为你带来了 Yifei 的谢意。',
        masterBtn: '重温 SHIVERS 致谢对话',
    },
};

export function setFishMasterReplayHandler(fn) {
    dexReplayMasterCallback = fn;
}

export function isCatchPopupOpen() {
    return catchPopupOpen;
}

export function isCatchPopupReadyForKey() {
    return catchPopupOpen && performance.now() - catchPopupOpenedAt > 240;
}

export function closeCatchPopup({ runCompletion = true } = {}) {
    catchPopupOpen = false;
    document.getElementById('catch-popup')?.classList.add('hidden');
    if (catchRaf) {
        cancelAnimationFrame(catchRaf);
        catchRaf = null;
    }
    if (runCompletion && pendingCompleteAllCallback) {
        const cb = pendingCompleteAllCallback;
        pendingCompleteAllCallback = null;
        cb();
    }
}

export function showCatchPopup(item, { onFishAgain, onAfterCthulhuGlitch, justCompletedAll = false, onCompleteAll } = {}) {
    if (!item) return;
    catchPopupOpen = true;
    catchPopupOpenedAt = performance.now();
    catchAgainCallback = onFishAgain || null;
    pendingCompleteAllCallback = justCompletedAll && !item.isCthulhu ? onCompleteAll || null : null;

    const lang = state.lang || 'en';
    const cStr = CATCH_UI_I18N[lang] || CATCH_UI_I18N.en;
    const cat = FISH_CATEGORIES[item.category] || FISH_CATEGORIES.fish;
    const totalSpecies = FISH_CATALOG.length + 1;

    const popup = document.getElementById('catch-popup');
    const card = document.getElementById('catch-card');
    const catPill = document.getElementById('catch-cat-pill');
    const rarityEl = document.getElementById('catch-rarity');
    const titleEl = document.getElementById('catch-title');
    const descEl = document.getElementById('catch-desc');
    const progEl = document.getElementById('catch-progress');
    const actionsEl = document.getElementById('catch-actions');
    const canvas = document.getElementById('catch-canvas');

    card?.classList.toggle('eldritch', Boolean(item.isCthulhu));
    if (catPill) {
        catPill.textContent = `${cat.icon} ${cat[lang] || cat.en}`;
        catPill.style.borderColor = cat.color;
        catPill.style.color = cat.color;
    }
    if (rarityEl) rarityEl.textContent = item.rarity || 'COMMON';
    if (titleEl) titleEl.textContent = item[lang] || item.en;
    if (descEl) descEl.textContent = item.desc?.[lang] || item.desc?.en || '';
    if (progEl) {
        progEl.textContent =
            lang === 'cn'
                ? `${cStr.caught} ${state.fishCount} 次垂钓 · ${state.caughtIds.size}/${totalSpecies} ${cStr.discovered} · ${formatFishDuration(state.fishTotalSeconds, lang)}`
                : `${cStr.caught} #${state.fishCount} · ${state.caughtIds.size}/${totalSpecies} ${cStr.discovered} · ${formatFishDuration(state.fishTotalSeconds, lang)}`;
    }

    // Animate enlarged crisp pixel sprite inside popup!
    if (catchRaf) cancelAnimationFrame(catchRaf);
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        const pal = PALETTES[state.theme] || PALETTES.sinthome;
        const animateCatch = (now) => {
            if (!catchPopupOpen) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawCatchSprite(ctx, canvas.width / 2, canvas.height / 2 + 2, item, now * 0.001, pal);
            catchRaf = requestAnimationFrame(animateCatch);
        };
        catchRaf = requestAnimationFrame(animateCatch);
    }

    popup?.classList.remove('hidden');

    if (item.isCthulhu) {
        if (actionsEl) {
            actionsEl.innerHTML = `<span style="font-family:var(--font-pixel-cjk); font-size:12px; color:#52ffa8;">${escapeHtml(cStr.stabilizing)}</span>`;
        }
        triggerSixSecondGlitch(() => {
            closeCatchPopup({ runCompletion: false });
            if (justCompletedAll && onCompleteAll) {
                onCompleteAll();
            } else {
                onAfterCthulhuGlitch?.();
            }
        });
    } else if (actionsEl) {
        actionsEl.innerHTML = `
            <button id="catch-fish-again" class="pixel-cta">🎣 <span>${escapeHtml(cStr.again)}</span></button>
            <button id="catch-open-dex" class="pixel-cta secondary">📖 <span>${escapeHtml(cStr.dex)} (${state.caughtIds.size}/${totalSpecies})</span></button>
            <button id="catch-ok" class="pixel-cta secondary">✓ <span>${escapeHtml(cStr.ok)}</span></button>
        `;
        actionsEl.querySelector('#catch-fish-again')?.addEventListener('click', () => {
            const hadCompletion = Boolean(pendingCompleteAllCallback);
            closeCatchPopup({ runCompletion: true });
            if (!hadCompletion) catchAgainCallback?.();
        });
        actionsEl.querySelector('#catch-open-dex')?.addEventListener('click', () => {
            sfx.open();
            const hadCompletion = Boolean(pendingCompleteAllCallback);
            closeCatchPopup({ runCompletion: true });
            if (!hadCompletion) openFishDexModal();
        });
        actionsEl.querySelector('#catch-ok')?.addEventListener('click', () => {
            sfx.click();
            closeCatchPopup({ runCompletion: true });
        });
    }
}

export function triggerFishAgainFromPopup() {
    if (!isCatchPopupReadyForKey()) return;
    if (document.body.classList.contains('eldritch-glitch-active')) return;
    const hadCompletion = Boolean(pendingCompleteAllCallback);
    closeCatchPopup({ runCompletion: true });
    if (!hadCompletion) catchAgainCallback?.();
}

function triggerSixSecondGlitch(onComplete) {
    clearTimeout(glitchTimeout);
    const overlay = document.getElementById('eldritch-glitch');
    document.body.classList.add('eldritch-glitch-active');
    overlay?.classList.remove('hidden');

    glitchTimeout = setTimeout(() => {
        document.body.classList.remove('eldritch-glitch-active');
        overlay?.classList.add('hidden');
        onComplete?.();
    }, 6000);
}

// ==========================================================================
// FISHING COLLECTION LOG MODAL (#fish-dex-modal)
// ==========================================================================
let fishDexOpen = false;

export function isFishDexOpen() {
    return fishDexOpen;
}

export function closeFishDexModal() {
    fishDexOpen = false;
    document.getElementById('fish-dex-modal')?.classList.add('hidden');
}

export function openFishDexModal() {
    const modal = document.getElementById('fish-dex-modal');
    if (!modal) return;
    fishDexOpen = true;
    const lang = state.lang || 'en';
    const cStr = CATCH_UI_I18N[lang] || CATCH_UI_I18N.en;
    const allItems = [...FISH_CATALOG, CTHULHU_CATCH];
    const total = allItems.length;
    const found = state.caughtIds.size;

    const titleEl = document.getElementById('dex-title');
    const subEl = document.getElementById('dex-sub');
    const statsEl = document.getElementById('dex-stats');
    const bannerEl = document.getElementById('dex-master-banner');
    const bodyEl = document.getElementById('dex-body');

    if (titleEl) titleEl.textContent = cStr.dexTitle;
    if (subEl) subEl.textContent = `${cStr.dexSub} · ${found} / ${total}`;

    if (statsEl) {
        statsEl.innerHTML = `
            <div class="dex-stat-box"><span class="dex-stat-k">${escapeHtml(cStr.statFound)}</span><span class="dex-stat-v">${found} / ${total}</span></div>
            <div class="dex-stat-box"><span class="dex-stat-k">${escapeHtml(cStr.statTrials)}</span><span class="dex-stat-v">${state.fishCount}</span></div>
            <div class="dex-stat-box"><span class="dex-stat-k">${escapeHtml(cStr.statTime)}</span><span class="dex-stat-v">${escapeHtml(formatFishDuration(state.fishTotalSeconds, lang))}</span></div>
        `;
    }

    if (bannerEl) {
        if (found >= total) {
            bannerEl.classList.remove('hidden');
            bannerEl.innerHTML = `
                <span>${escapeHtml(cStr.masterBanner)}</span>
                <button id="dex-replay-master" class="pixel-cta">✨ ${escapeHtml(cStr.masterBtn)}</button>
            `;
            bannerEl.querySelector('#dex-replay-master')?.addEventListener('click', () => {
                closeFishDexModal();
                dexReplayMasterCallback?.();
            });
        } else {
            bannerEl.classList.add('hidden');
        }
    }

    if (bodyEl) {
        const catOrder = ['fish', 'relic', 'academic', 'oddity', 'eldritch'];
        bodyEl.innerHTML = catOrder
            .map((catKey) => {
                const cat = FISH_CATEGORIES[catKey];
                const items = allItems.filter((i) => i.category === catKey);
                const catFound = items.filter((i) => state.caughtIds.has(i.id)).length;
                return `
                    <div class="dex-cat-group">
                        <div class="dex-cat-head" style="color:${cat.color};">
                            <span>${cat.icon} ${escapeHtml(cat[lang] || cat.en)}</span>
                            <span>${catFound} / ${items.length}</span>
                        </div>
                        <div class="dex-grid">
                            ${items
                                .map((it) => {
                                    const unlocked = state.caughtIds.has(it.id);
                                    const cnt = state.caughtCounts[it.id] || 0;
                                    return `
                                        <div class="dex-item ${unlocked ? '' : 'locked'} ${unlocked && it.isCthulhu ? 'eldritch-item' : ''}">
                                            <div class="dex-thumb">
                                                ${unlocked ? `<canvas width="40" height="40" data-fish-id="${escapeHtml(it.id)}"></canvas>` : '???'}
                                            </div>
                                            <div class="dex-item-info">
                                                <div class="dex-item-top">
                                                    <span class="dex-item-name">${unlocked ? escapeHtml(it[lang] || it.en) : '???'}</span>
                                                    ${unlocked ? `<span class="dex-item-count">×${cnt}</span>` : ''}
                                                </div>
                                                <div class="dex-item-desc">${unlocked ? escapeHtml(it.desc?.[lang] || it.desc?.en || '') : escapeHtml(cStr.lockedDesc)}</div>
                                            </div>
                                        </div>
                                    `;
                                })
                                .join('')}
                        </div>
                    </div>
                `;
            })
            .join('');

        // Draw crisp pixel sprites for all unlocked items!
        const pal = PALETTES[state.theme] || PALETTES.sinthome;
        bodyEl.querySelectorAll('canvas[data-fish-id]').forEach((cv) => {
            const it = allItems.find((x) => x.id === cv.dataset.fishId);
            if (!it) return;
            const ctx = cv.getContext('2d');
            ctx.imageSmoothingEnabled = false;
            drawCatchSprite(ctx, cv.width / 2, cv.height / 2 + 2, it, 0.5, pal);
        });
    }

    modal.classList.remove('hidden');
}

// ==========================================================================
// COASTAL PAYPHONE BOOTH DIALER MODAL (#phone-modal) -> 9 CALLS = OBJECT a
// ==========================================================================
let phoneModalOpen = false;
let phoneBuffer = '';
let phoneCallbacks = { onRing: null, onSummonObjectA: null };

const PHONE_UI_I18N = {
    en: {
        title: 'COASTAL PAYPHONE',
        sub: 'EXCHANGE LINE · DIAL & REPEAT ANY NUMBER',
        meter: 'SIGNAL RESONANCE',
        call: 'Call',
        redial: 'Redial',
        clear: 'Clear',
        emptyHint: 'Tap a number on the keypad—then call it again, and again.',
        dialing: 'DIALING',
        enterNum: 'Tap at least one digit first.',
    },
    jp: {
        title: '海辺の公衆電話',
        sub: '交換回線・好きな番号を押してかけてみよう',
        meter: '反復の共鳴',
        call: '発信',
        redial: 'リダイヤル',
        clear: '消去',
        emptyHint: '好きな番号を押し、繰り返し同じ番号へかけてみてください。',
        dialing: '発信中',
        enterNum: 'まずは数字を1桁以上押してください。',
    },
    cn: {
        title: '海畔公用电话亭',
        sub: '交换专线 · 按下任意号码并反复拨打',
        meter: '重拨共鸣',
        call: '拨号',
        redial: '重拨',
        clear: '清除',
        emptyHint: '点击按键输入任意号码——然后试着一次又一次地重拨它。',
        dialing: '正在拨号',
        enterNum: '请先输入至少一位数字。',
    },
};

export function isPhoneModalOpen() {
    return phoneModalOpen;
}

export function closePhoneModal() {
    phoneModalOpen = false;
    document.getElementById('phone-modal')?.classList.add('hidden');
}

function renderPhoneScreen() {
    const lang = state.lang || 'en';
    const pStr = PHONE_UI_I18N[lang] || PHONE_UI_I18N.en;
    const disp = document.getElementById('phone-display');
    const meterLbl = document.getElementById('phone-meter-lbl');
    const dotsEl = document.getElementById('phone-meter-dots');
    const titleEl = document.getElementById('phone-title');
    const subEl = document.getElementById('phone-sub');
    const callLbl = document.getElementById('phone-call-lbl');
    const redialLbl = document.getElementById('phone-redial-lbl');
    const clearLbl = document.getElementById('phone-clear-lbl');

    if (titleEl) titleEl.textContent = pStr.title;
    if (subEl) subEl.textContent = pStr.sub;
    if (meterLbl) meterLbl.textContent = pStr.meter;
    if (callLbl) callLbl.textContent = pStr.call;
    if (redialLbl) redialLbl.textContent = pStr.redial;
    if (clearLbl) clearLbl.textContent = pStr.clear;

    const shown = phoneBuffer || state.phoneLastNumber || '';
    if (disp) disp.textContent = phoneBuffer || (state.phoneLastNumber ? `[${state.phoneLastNumber}]` : '_');

    const count = shown ? Math.min(9, state.phoneNumberCounts[shown] || 0) : 0;
    if (dotsEl) {
        dotsEl.textContent = '●'.repeat(count) + '○'.repeat(9 - count);
    }
}

function appendPhoneLogEntry(headerText, loreItem) {
    const log = document.getElementById('phone-log');
    if (!log) return;
    const lang = state.lang || 'en';
    if (headerText) {
        const h = document.createElement('div');
        h.className = 'phone-log-entry ring-head';
        h.textContent = headerText;
        log.appendChild(h);
    }
    if (loreItem) {
        const p = document.createElement('div');
        p.className = 'phone-log-entry';
        const meta = SKILL_META[loreItem.speaker];
        const sLabel = meta ? meta[lang] || meta.en : (loreItem.speaker || '').toUpperCase();
        const color = meta?.color || '#d9934c';
        const text = loreItem[lang] || loreItem.en || '';
        p.innerHTML = `<span class="disco-speaker-name" style="color:${color};">${escapeHtml(sLabel)} —</span>${escapeHtml(text)}`;
        log.appendChild(p);
    }
    log.scrollTop = log.scrollHeight;
}

function placePhoneCall(isRedial = false) {
    const lang = state.lang || 'en';
    const pStr = PHONE_UI_I18N[lang] || PHONE_UI_I18N.en;
    if (isRedial && !phoneBuffer && state.phoneLastNumber) {
        phoneBuffer = state.phoneLastNumber;
    }
    const num = (phoneBuffer || state.phoneLastNumber || '').trim();
    if (!num) {
        sfx.click();
        appendPhoneLogEntry(`⚠ ${pStr.enterNum}`, null);
        return;
    }

    const prevLast = state.phoneLastNumber;
    state.phoneLastNumber = num;
    phoneBuffer = num;
    const prevCount = state.phoneNumberCounts[num] || 0;
    const count = prevCount + 1;
    state.phoneNumberCounts[num] = count;
    state.phoneTotalCalls += 1;

    renderPhoneScreen();
    phoneCallbacks.onRing?.();

    // 9th call to the same number summons Object a!
    if (count === 9) {
        state.objectAManifested = true;
        state.objectANumber = num;
        sfx.goddessChime();
        closePhoneModal();
        phoneCallbacks.onSummonObjectA?.(num);
        return;
    }

    sfx.phoneRing();
    if (count > 9) {
        appendPhoneLogEntry(`☎ ${pStr.dialing} ${num} (#${count})`, PHONE_TRIAL_LORE.post9);
        return;
    }

    const switchedNumber = prevLast && prevLast !== num && prevCount === 0;
    const lore = switchedNumber ? PHONE_TRIAL_LORE.switched : PHONE_TRIAL_LORE.steps[Math.min(count - 1, PHONE_TRIAL_LORE.steps.length - 1)];
    appendPhoneLogEntry(`☎ ${pStr.dialing} ${num} · (${count}/9)`, lore);
}

export function handlePhoneKey(key) {
    if (!phoneModalOpen) return false;
    if (/^[0-9*#]$/.test(key)) {
        if (phoneBuffer.length < 14) {
            phoneBuffer += key;
            sfx.dtmf(key);
            renderPhoneScreen();
        }
        return true;
    }
    if (key === 'Backspace') {
        phoneBuffer = phoneBuffer.slice(0, -1);
        sfx.click();
        renderPhoneScreen();
        return true;
    }
    if (key === 'Enter') {
        placePhoneCall(false);
        return true;
    }
    if (key === 'Escape') {
        sfx.close();
        closePhoneModal();
        return true;
    }
    return false;
}

function bindPhoneModalEvents() {
    document.getElementById('phone-close')?.addEventListener('click', () => {
        sfx.close();
        closePhoneModal();
    });
    document.getElementById('phone-modal')?.addEventListener('click', (e) => {
        if (e.target.id === 'phone-modal') {
            sfx.close();
            closePhoneModal();
        }
    });
    document.querySelectorAll('#phone-keypad .phone-key').forEach((btn) => {
        btn.addEventListener('click', () => {
            const d = btn.dataset.digit;
            if (!d || phoneBuffer.length >= 14) return;
            phoneBuffer += d;
            sfx.dtmf(d);
            renderPhoneScreen();
        });
    });
    document.getElementById('phone-back')?.addEventListener('click', () => {
        phoneBuffer = phoneBuffer.slice(0, -1);
        sfx.click();
        renderPhoneScreen();
    });
    document.getElementById('phone-clear-btn')?.addEventListener('click', () => {
        phoneBuffer = '';
        sfx.click();
        renderPhoneScreen();
    });
    document.getElementById('phone-call-btn')?.addEventListener('click', () => placePhoneCall(false));
    document.getElementById('phone-redial-btn')?.addEventListener('click', () => placePhoneCall(true));
}

export function openPhoneModal({ onRing, onSummonObjectA } = {}) {
    closeDrawer();
    closeDiscoDialogue();
    phoneCallbacks = { onRing: onRing || null, onSummonObjectA: onSummonObjectA || null };
    phoneModalOpen = true;
    if (!phoneBuffer && state.phoneLastNumber) {
        phoneBuffer = state.phoneLastNumber;
    }
    const log = document.getElementById('phone-log');
    const lang = state.lang || 'en';
    const pStr = PHONE_UI_I18N[lang] || PHONE_UI_I18N.en;
    if (log && !log.children.length) {
        const hint = document.createElement('div');
        hint.className = 'phone-log-entry';
        hint.style.color = '#9bb5ac';
        hint.textContent = pStr.emptyHint;
        log.appendChild(hint);
    }
    renderPhoneScreen();
    document.getElementById('phone-modal')?.classList.remove('hidden');
    sfx.open();
}

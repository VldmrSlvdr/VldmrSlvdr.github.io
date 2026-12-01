export const LANGUAGES = ['en', 'jp', 'cn'];

export const THEMES = ['sinthome', 'parchment', 'twilight'];

export const ZONES = ['profile', 'projects', 'publications', 'blog', 'contact'];

const savedTheme = localStorage.getItem('yl_theme');
const initialTheme = THEMES.includes(savedTheme) ? savedTheme : 'sinthome';

export const state = {
    lang: LANGUAGES.includes(localStorage.getItem('yl_lang')) ? localStorage.getItem('yl_lang') : 'en',
    theme: initialTheme,
    viewMode: 'world', // 'world' | 'overview'
    activeSection: null, // null | 'profile' | 'projects' | 'publications' | 'blog' | 'contact'
    activePostSlug: null, // slug when reading a Markdown blog post
    soundEnabled: localStorage.getItem('yl_sound') !== 'false',
    caffeineBoost: 0,
    coffeeCount: 0,
    fishCount: 0,
    caughtIds: new Set(),
    cthulhuMet: false,
    fishingState: 'idle', // 'idle' | 'waiting' | 'bite' | 'caught'
    heroLevel: Math.floor(Math.random() * 100) + 1,
    contentData: {},
    postsData: [],
    nearbyZone: null,
    pubFilter: 'all',
    pubQuery: '',
    blogSource: 'all', // 'all' | 'local' | 'hexo' | 'archive'
    blogTag: '',
    blogQuery: '',
    welcomeDismissed: false,
};

const listeners = new Set();

export function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

export function notify(event, payload) {
    listeners.forEach((fn) => fn(event, payload));
}

export function setLang(lang) {
    if (!LANGUAGES.includes(lang)) return;
    state.lang = lang;
    localStorage.setItem('yl_lang', lang);
    notify('lang', lang);
}

export function setTheme(theme) {
    if (!THEMES.includes(theme)) return;
    state.theme = theme;
    localStorage.setItem('yl_theme', theme);
    document.documentElement.dataset.theme = theme;
    notify('theme', theme);
}

export function cycleTheme() {
    const idx = THEMES.indexOf(state.theme);
    const next = THEMES[(idx + 1) % THEMES.length];
    setTheme(next);
    return next;
}

export function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    localStorage.setItem('yl_sound', String(state.soundEnabled));
    notify('sound', state.soundEnabled);
    return state.soundEnabled;
}

export function setViewMode(mode) {
    state.viewMode = mode;
    notify('viewMode', mode);
}

export function setActiveSection(sectionId, { updateHash = true, postSlug = null } = {}) {
    state.activeSection = sectionId;
    state.activePostSlug = sectionId === 'blog' ? postSlug : null;
    if (updateHash) {
        if (sectionId === 'blog' && postSlug) {
            history.replaceState(null, '', `#blog/${encodeURIComponent(postSlug)}`);
        } else if (sectionId) {
            history.replaceState(null, '', `#${sectionId}`);
        } else if (state.viewMode === 'overview') {
            history.replaceState(null, '', '#overview');
        } else {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }
    }
    notify('section', sectionId);
}

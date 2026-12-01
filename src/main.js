import '../style.css';
import { state, ZONES, setTheme, setViewMode, setActiveSection } from './state.js';
import { loadContent } from './content.js';
import { PixelWorldEngine, PLAZA_CENTER } from './world/engine.js';
import { PALETTES } from './world/palettes.js';
import { sfx } from './audio.js';
import {
    renderChrome,
    renderDrawer,
    closeDrawer,
    bindChromeControls,
    syncWorldLabelPositions,
    updateProximityPrompt,
    showToast,
    getStrings,
    getVisibleMenu,
    openDiscoDialogue,
    closeDiscoDialogue,
    isDiscoOpen,
    selectDiscoChoice,
    showCatchPopup,
    closeCatchPopup,
    isCatchPopupOpen,
    triggerFishAgainFromPopup,
} from './ui.js';

let engine = null;

function openZone(zoneId, { fromHash = false, postSlug = null } = {}) {
    const visibleIds = getVisibleMenu().map((m) => m.id);
    if (!ZONES.includes(zoneId) || (visibleIds.length && !visibleIds.includes(zoneId))) return;
    closeDiscoDialogue();
    if (state.viewMode === 'overview') {
        setViewMode('world');
    }
    state.welcomeDismissed = true;
    document.getElementById('welcome-card')?.classList.add('dismissed');

    setActiveSection(zoneId, { updateHash: !fromHash, postSlug });
    engine?.travelToZone(zoneId);
    renderChrome({ onOpenZone: openZone, onTriggerSignal });
    renderDrawer(zoneId, onTriggerSignal);
    if (!fromHash) sfx.open();
}

function onTriggerSignal() {
    if (state.viewMode === 'overview') {
        setViewMode('world');
        closeDrawer();
        renderChrome({ onOpenZone: openZone, onTriggerSignal });
    } else {
        closeDrawer();
    }
    engine?.travelToZone('contact');
    engine?.triggerSignalPulse();
}

function applyInitialHash() {
    const raw = window.location.hash.replace('#', '');
    if (!raw) return;
    if (raw.toLowerCase() === 'overview') {
        setViewMode('overview');
        renderChrome({ onOpenZone: openZone, onTriggerSignal });
    } else if (raw.toLowerCase().startsWith('blog/')) {
        const slug = decodeURIComponent(raw.slice(5));
        openZone('blog', { fromHash: true, postSlug: slug });
    } else if (ZONES.includes(raw.toLowerCase())) {
        openZone(raw.toLowerCase(), { fromHash: true });
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    setTheme(state.theme);

    const canvas = document.getElementById('world-canvas');
    const minimap = document.getElementById('minimap-canvas');

    const runDiscoAction = (action) => {
        if (action === 'petCat') engine?.triggerCat();
        else if (action === 'brewCoffee') engine?.triggerCoffee();
        else if (action === 'cycleTheme') engine?.triggerOrrery();
        else if (action === 'portalSteam') engine?.triggerPortalSteam();
        else if (action === 'kineemaRadio') engine?.triggerKineemaRadio();
        else if (action === 'kineemaHonk') engine?.triggerKineemaHonk();
        else if (action === 'phasmidGlow') engine?.triggerPhasmidGlow();
        else if (action === 'discoSpin') engine?.triggerDiscoSpin();
        else if (action === 'cthulhuSparkle') engine?.triggerCthulhuSparkle();
        else if (action === 'cthulhuCoffee') engine?.triggerCthulhuCoffee();
    };

    engine = new PixelWorldEngine(canvas, minimap, {
        onOpenZone: (id) => openZone(id),
        onInspectObject: (objectId) => {
            openDiscoDialogue(objectId, runDiscoAction);
        },
        onCatchFish: (item) => {
            showCatchPopup(item, {
                onFishAgain: () => engine?.startFishing(),
                onAfterCthulhuGlitch: () => openDiscoDialogue('cthulhu', runDiscoAction),
            });
        },
        onPlayerMove: () => {
            document.getElementById('welcome-card')?.classList.add('dismissed');
        },
        onNearbyChange: () => {
            updateProximityPrompt();
        },
        onFishingChange: () => {
            updateProximityPrompt();
        },
        onFrameLabels: (camX, camY, scale, hovered) => {
            syncWorldLabelPositions(camX, camY, scale, hovered);
        },
        onToast: (kind, payload) => {
            const str = getStrings();
            if (kind === 'coffee') showToast(str.coffeeToast);
            else if (kind === 'cat') showToast(str.catToast);
            else if (kind === 'portal') showToast(str.portalToast);
            else if (kind === 'fish' && payload) {
                const name = payload[state.lang] || payload.en;
                showToast(`${str.fishCaught} ${payload.icon} ${name}!`);
            } else if (kind === 'theme') {
                const pal = PALETTES[payload];
                renderChrome({ onOpenZone: openZone, onTriggerSignal });
                showToast(`${pal.icon} ${pal.name[state.lang] || pal.name.en}`);
            }
        },
    });

    bindChromeControls({
        onOpenZone: openZone,
        onCenterPlaza: () => {
            closeDrawer();
            closeDiscoDialogue();
            engine?.walkTo(PLAZA_CENTER.x, PLAZA_CENTER.y);
        },
        onTriggerSignal,
        onReelFish: () => engine?.reelInCatch(),
        onStartFish: () => engine?.startFishing(),
        onCancelFish: () => engine?.cancelFishing(),
    });

    // Global keyboard shortcuts (1-5 quick jump or Disco choice, ESC close, Left/Right drawer nav)
    window.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
            if (e.key === 'Escape') document.activeElement.blur();
            return;
        }
        if (isCatchPopupOpen()) {
            if (document.body.classList.contains('eldritch-glitch-active')) return;
            if (e.key.toLowerCase() === 'f') {
                e.preventDefault();
                triggerFishAgainFromPopup();
            } else if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                sfx.click();
                closeCatchPopup();
            }
            return;
        }
        if (isDiscoOpen()) {
            if (e.key === 'Escape') {
                sfx.close();
                closeDiscoDialogue();
                return;
            }
            if (['1', '2', '3', '4', '5'].includes(e.key)) {
                e.preventDefault();
                selectDiscoChoice(Number(e.key) - 1);
                return;
            }
        }
        if (e.key === 'Escape' && state.activeSection) {
            sfx.close();
            closeDrawer();
            return;
        }
        if (state.activeSection && state.viewMode === 'world') {
            const visibleIds = getVisibleMenu().map((m) => m.id);
            if (!visibleIds.length) return;
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                const idx = visibleIds.indexOf(state.activeSection);
                openZone(visibleIds[(idx - 1 + visibleIds.length) % visibleIds.length]);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                const idx = visibleIds.indexOf(state.activeSection);
                openZone(visibleIds[(idx + 1) % visibleIds.length]);
            }
            return;
        }
        if (state.viewMode === 'world' && ['1', '2', '3', '4', '5'].includes(e.key)) {
            const visibleIds = getVisibleMenu().map((m) => m.id);
            const target = visibleIds[Number(e.key) - 1];
            if (target) openZone(target);
        }
    });

    window.addEventListener('hashchange', applyInitialHash);

    try {
        await loadContent();
        renderChrome({ onOpenZone: openZone, onTriggerSignal });
        applyInitialHash();
    } catch (err) {
        console.error(err);
        showToast('Error loading content.json');
    }
});

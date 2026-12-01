import { PALETTES } from './palettes.js';
import {
    drawAlpineHorizon,
    drawIsometricHexChain,
    drawDnaApparatus,
    drawBear,
    drawTree,
    drawMachinePortal,
    drawOrrery,
    drawCoffeeMachine,
    drawResearchLab,
    drawPointCloud,
    drawWorkshop,
    drawLibrary,
    drawBlogKanbanKiosk,
    drawSignalTower,
    drawPostbox,
    drawBench,
    drawStreetLamp,
    drawCat,
    drawKickProp,
    drawFishingPost,
    drawFishingRig,
    drawThoughtOrb,
    drawCouprisKineema,
    drawPhasmid,
    drawDiscoPost,
    drawPhoneBooth,
    drawObjectAGoddess,
} from './sprites.js';
import { state, cycleTheme, saveFishStats } from '../state.js';
import { FISH_CATALOG, CTHULHU_CATCH } from '../disco/dialogues.js';
import { sfx } from '../audio.js';

// Higher-Resolution Pixel Art World (1:1 fine crisp pixel grid!)
export const WORLD_W = 1480;
export const WORLD_H = 920;
export const PLAZA_CENTER = { x: 740, y: 552 };

export const LANDMARKS = [
    {
        id: 'profile',
        x: 310,
        y: 505,
        doorX: 310,
        doorY: 544,
        hitBox: { x: 226, y: 382, w: 168, h: 132 },
        collider: { x: 228, y: 424, w: 164, h: 80 },
        accent: '#c4e684',
    },
    {
        id: 'projects',
        x: 455,
        y: 285,
        doorX: 472,
        doorY: 322,
        hitBox: { x: 368, y: 170, w: 174, h: 124 },
        collider: { x: 372, y: 210, w: 166, h: 74 },
        accent: '#8ce673',
    },
    {
        id: 'publications',
        x: 1015,
        y: 285,
        doorX: 1015,
        doorY: 325,
        hitBox: { x: 926, y: 170, w: 178, h: 126 },
        collider: { x: 930, y: 208, w: 170, h: 76 },
        accent: '#f2eed9',
    },
    {
        id: 'blog',
        x: 1165,
        y: 525,
        doorX: 1165,
        doorY: 564,
        hitBox: { x: 1094, y: 432, w: 142, h: 102 },
        collider: { x: 1098, y: 458, w: 134, h: 66 },
        accent: '#c4e684',
    },
    {
        id: 'contact',
        x: 1015,
        y: 742,
        doorX: 1034,
        doorY: 780,
        hitBox: { x: 966, y: 602, w: 98, h: 148 },
        collider: { x: 970, y: 694, w: 92, h: 48 },
        accent: '#c4e684',
    },
];

// Koi Pond centered beneath the Alpine Horizon between Workshop and Library
const POND = { x: 654, y: 236, w: 192, h: 104 };
const FISH_SPOT = { x: 748, y: 356 };

export const PROP_POS = {
    orrery: { x: 740, y: 492 },
    coffee: { x: 632, y: 486 },
    arch: { x: 740, y: 612 },
    cat: { x: 874, y: 356 },
    dna: { x: 436, y: 515 },
    pointCloud: { x: 416, y: 552 },
    kineema: { x: 365, y: 695 },
    phasmid: { x: 866, y: 266 },
    discoPost: { x: 598, y: 586 },
    phoneBooth: { x: 528, y: 696 },
    objectA: { x: 572, y: 696 },
};

const STATIC_COLLIDERS = [
    { x: PROP_POS.orrery.x - 28, y: PROP_POS.orrery.y - 16, w: 56, h: 22 },
    { x: PROP_POS.coffee.x - 16, y: PROP_POS.coffee.y - 20, w: 32, h: 20 },
    { x: PROP_POS.arch.x - 70, y: PROP_POS.arch.y - 12, w: 22, h: 14 },
    { x: PROP_POS.arch.x + 48, y: PROP_POS.arch.y - 12, w: 22, h: 14 },
    { x: PROP_POS.dna.x - 16, y: PROP_POS.dna.y - 14, w: 34, h: 16 },
    { x: PROP_POS.kineema.x - 46, y: PROP_POS.kineema.y - 22, w: 92, h: 26 },
    { x: PROP_POS.phoneBooth.x - 17, y: PROP_POS.phoneBooth.y - 16, w: 34, h: 18 },
];

const TREES_INIT = [
    { x: 118, y: 245, variant: 'pine' },
    { x: 202, y: 205, variant: 'sakura' },
    { x: 295, y: 230, variant: 'pine' },
    { x: 132, y: 415, variant: 'pine' },
    { x: 152, y: 618, variant: 'sakura' },
    { x: 224, y: 735, variant: 'pine' },
    { x: 360, y: 815, variant: 'pine' },
    { x: 582, y: 810, variant: 'sakura' },
    { x: 615, y: 196, variant: 'sakura' },
    { x: 872, y: 196, variant: 'pine' },
    { x: 1235, y: 218, variant: 'pine' },
    { x: 1325, y: 322, variant: 'sakura' },
    { x: 1300, y: 495, variant: 'sakura' },
    { x: 1318, y: 678, variant: 'pine' },
    { x: 1218, y: 808, variant: 'sakura' },
    { x: 812, y: 822, variant: 'pine' },
];

const LAMPS_INIT = [
    { x: 604, y: 564 },
    { x: 876, y: 564 },
    { x: 604, y: 418 },
    { x: 876, y: 418 },
    { x: 432, y: 534 },
    { x: 598, y: 325 },
    { x: 896, y: 328 },
    { x: 1054, y: 568 },
    { x: 912, y: 735 },
];

function mulberry32(seed) {
    return function () {
        let t = (seed += 0x6d2b79f5);
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export class PixelWorldEngine {
    constructor(canvas, minimapCanvas, callbacks) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d', { alpha: false });
        this.minimapCanvas = minimapCanvas;
        this.mctx = minimapCanvas ? minimapCanvas.getContext('2d') : null;
        this.callbacks = callbacks || {};

        this.pixelScale = 1;
        this.viewW = 1280;
        this.viewH = 720;

        this.player = {
            x: PLAZA_CENTER.x,
            y: PLAZA_CENTER.y,
            dir: 'down',
            walkPhase: 0,
            isMoving: false,
            target: null,
            sipTimer: 0,
            stepAccum: 0,
        };

        this.camera = { x: this.player.x, y: this.player.y - 40 };
        this.keys = new Set();
        this.pointer = { x: 0, y: 0, worldX: 0, worldY: 0, hovered: null };
        this.time = 0;
        this.lastFrame = performance.now();
        this.signalPulse = 0;
        this.radioPulse = 0;
        this.phasmidGlow = 0;
        this.discoSpin = 0;
        this.phoneRingPulse = 0;
        this.fishing = {
            phase: 'idle', // 'idle' | 'waiting' | 'bite' | 'caught'
            timer: 0,
            bobberX: POND.x + 96,
            bobberY: POND.y + 56,
            catchItem: null,
            catchProgress: 0,
        };

        this.trees = TREES_INIT.map((t) => ({ ...t, sway: 0, swayV: 0 }));
        this.lamps = LAMPS_INIT.map((l) => ({ ...l, sway: 0, swayV: 0 }));
        this.cat = { x: PROP_POS.cat.x, y: PROP_POS.cat.y, happyTimer: 0 };
        this.kickProps = [
            { kind: 'cube', x: 668, y: 572, vx: 0, vy: 0, z: 0, vz: 0, color: '#c4e684' },
            { kind: 'cube', x: 812, y: 568, vx: 0, vy: 0, z: 0, vz: 0, color: '#f2eed9' },
            { kind: 'cube', x: 558, y: 518, vx: 0, vy: 0, z: 0, vz: 0, color: '#68a67d' },
            { kind: 'cube', x: 918, y: 520, vx: 0, vy: 0, z: 0, vz: 0, color: '#c4e684' },
            { kind: 'cone', x: 690, y: 652, vx: 0, vy: 0, z: 0, vz: 0 },
            { kind: 'cone', x: 790, y: 652, vx: 0, vy: 0, z: 0, vz: 0 },
        ];

        this.kois = [
            { x: POND.x + 42, y: POND.y + 40, angle: 0.4, speed: 16, color: '#c4e684' },
            { x: POND.x + 128, y: POND.y + 62, angle: 2.8, speed: 13, color: '#f2eed9' },
            { x: POND.x + 88, y: POND.y + 28, angle: 1.5, speed: 18, color: '#ffcf70' },
        ];

        this.particles = [];
        this.waterRipples = [];
        this.rippleAccum = 0;
        this.ambientMotes = Array.from({ length: 44 }, (_, i) => ({
            x: (i * 223) % WORLD_W,
            y: 135 + ((i * 157) % (WORLD_H - 140)),
            phase: i * 0.7,
            speedX: 6 + (i % 5) * 1.8,
            speedY: 2.5 + (i % 3),
        }));

        this.terrainCanvas = document.createElement('canvas');
        this.terrainCanvas.width = WORLD_W;
        this.terrainCanvas.height = WORLD_H;
        this.cachedTheme = null;

        this.bindEvents();
        this.resize();
        this.buildTerrain();
        this.loop = this.loop.bind(this);
        requestAnimationFrame(this.loop);
    }

    getPalette() {
        return PALETTES[state.theme] || PALETTES.sinthome;
    }

    resize() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        // High-resolution crisp pixel scaling (1:1 CSS px on standard/Retina, 2x on 4K+)
        this.pixelScale = w >= 2400 ? 2 : 1;
        this.viewW = Math.ceil(w / this.pixelScale);
        this.viewH = Math.ceil(h / this.pixelScale);
        this.canvas.width = this.viewW;
        this.canvas.height = this.viewH;
        this.canvas.style.width = `${this.viewW * this.pixelScale}px`;
        this.canvas.style.height = `${this.viewH * this.pixelScale}px`;
        this.ctx.imageSmoothingEnabled = false;
    }

    buildTerrain() {
        const pal = this.getPalette();
        this.cachedTheme = state.theme;
        const tctx = this.terrainCanvas.getContext('2d');
        tctx.imageSmoothingEnabled = false;

        // Base terrain fill
        tctx.fillStyle = pal.grassBase;
        tctx.fillRect(0, 0, WORLD_W, WORLD_H);

        const rng = mulberry32(42077);

        // Subtle pixel stipple patches
        for (let i = 0; i < 900; i++) {
            const gx = Math.floor(rng() * (WORLD_W / 4)) * 4;
            const gy = 132 + Math.floor(rng() * ((WORLD_H - 132) / 4)) * 4;
            const r = rng();
            tctx.fillStyle = r < 0.45 ? pal.grassMid : r < 0.75 ? pal.grassLight : pal.grassShadow;
            tctx.fillRect(gx, gy, 6 + Math.floor(rng() * 10), 2 + Math.floor(rng() * 6));
        }

        // Disco Elysium-inspired diagonal palette-knife impasto oil brushstrokes (rendered crisp on the pixel grid!)
        const impastoColors = [pal.impastoOchre, pal.impastoRust, pal.impastoTeal, pal.impastoLime];
        for (let i = 0; i < 420; i++) {
            const bx = Math.floor(rng() * WORLD_W);
            const by = 136 + Math.floor(rng() * (WORLD_H - 144));
            const len = 8 + Math.floor(rng() * 18);
            const thick = 2 + Math.floor(rng() * 3);
            tctx.fillStyle = impastoColors[Math.floor(rng() * impastoColors.length)];
            for (let step = 0; step < len; step += 2) {
                tctx.fillRect(bx + step, by - Math.floor(step * 0.35), 3, thick);
            }
        }

        // Subtle oil-canvas weave stipple across terrain for painted tactile depth
        tctx.fillStyle = 'rgba(240, 231, 207, 0.03)';
        for (let wy = 132; wy < WORLD_H; wy += 6) {
            tctx.fillRect(0, wy, WORLD_W, 1);
        }

        // Flowing Topographic Contour Waves across ground (Homage to cropped-backgrouds-1-rotated-1.jpg!)
        tctx.fillStyle = pal.contourLine;
        for (let band = -2; band < 18; band++) {
            const yBase = 150 + band * 52;
            for (let x = 0; x < WORLD_W; x += 2) {
                const wave = Math.sin(x * 0.0085 + band * 0.45) * 26 + Math.cos(x * 0.004 - band * 0.3) * 14;
                const y = Math.round(yBase + wave - x * 0.14);
                if (y > 130 && y < WORLD_H - 4) {
                    tctx.fillRect(x, y, 2, 2);
                }
            }
        }

        // Grass tufts & botanical dots
        const flowerCols = [pal.flower1, pal.flower2, pal.flower3];
        for (let i = 0; i < 320; i++) {
            const fx = Math.floor(rng() * WORLD_W);
            const fy = 140 + Math.floor(rng() * (WORLD_H - 150));
            tctx.fillStyle = pal.grassLight;
            tctx.fillRect(fx, fy, 1, 3);
            tctx.fillRect(fx + 2, fy + 1, 1, 3);
            if (rng() < 0.32) {
                tctx.fillStyle = flowerCols[Math.floor(rng() * flowerCols.length)];
                tctx.fillRect(fx, fy - 1, 2, 2);
            }
        }

        // Textured architectural paths
        const drawPath = (x1, y1, x2, y2, width) => {
            const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)) / 2;
            for (let i = 0; i <= steps; i++) {
                const t = steps === 0 ? 0 : i / steps;
                const px0 = Math.round(x1 + (x2 - x1) * t - width / 2);
                const py0 = Math.round(y1 + (y2 - y1) * t - width / 2);
                tctx.fillStyle = pal.pathCurb;
                tctx.fillRect(px0 - 2, py0 - 2, width + 4, width + 4);
            }
            for (let i = 0; i <= steps; i++) {
                const t = steps === 0 ? 0 : i / steps;
                const px0 = Math.round(x1 + (x2 - x1) * t - width / 2);
                const py0 = Math.round(y1 + (y2 - y1) * t - width / 2);
                tctx.fillStyle = pal.pathBase;
                tctx.fillRect(px0, py0, width, width);
            }
            for (let i = 0; i <= steps; i += 3) {
                const t = steps === 0 ? 0 : i / steps;
                const cx = Math.round(x1 + (x2 - x1) * t);
                const cy = Math.round(y1 + (y2 - y1) * t);
                const ox = Math.round((rng() - 0.5) * (width - 10));
                const oy = Math.round((rng() - 0.5) * (width - 8));
                tctx.fillStyle = rng() > 0.5 ? pal.pathLight : pal.pathDark;
                tctx.fillRect(cx + ox, cy + oy, 5, 2);
            }
        };

        drawPath(740, 520, 310, 545, 44); // Plaza -> Research Lab
        drawPath(740, 500, 472, 500, 36);
        drawPath(472, 500, 472, 325, 38); // Plaza -> Workshop
        drawPath(740, 430, 740, 370, 36); // Plaza -> Pond Viewing Deck
        drawPath(740, 370, 1015, 370, 36);
        drawPath(1015, 370, 1015, 325, 38); // -> Quiet Library
        drawPath(740, 520, 1165, 565, 42); // Plaza -> Blog Kanban Kiosk
        drawPath(740, 560, 740, 745, 42); // Plaza South Avenue
        drawPath(740, 745, 1034, 778, 38); // -> Signal Tower
        drawPath(740, 745, 415, 745, 30); // -> South-West Overlook Bench

        // Central Architectural Plaza
        const plX = 612;
        const plY = 420;
        const plW = 256;
        const plH = 194;
        tctx.fillStyle = pal.pathCurb;
        tctx.fillRect(plX - 5, plY - 5, plW + 10, plH + 10);
        tctx.fillStyle = pal.plazaAccent;
        tctx.fillRect(plX - 2, plY - 2, plW + 4, plH + 4);

        const tile = 16;
        for (let ty = 0; ty < plH; ty += tile) {
            for (let tx = 0; tx < plW; tx += tile) {
                const alt = (tx / tile + ty / tile) % 2 === 0;
                tctx.fillStyle = alt ? pal.plazaTile1 : pal.plazaTile2;
                tctx.fillRect(plX + tx, plY + ty, Math.min(tile, plW - tx), Math.min(tile, plH - ty));
                tctx.fillStyle = pal.pathDark;
                tctx.fillRect(plX + tx, plY + ty, Math.min(tile, plW - tx), 1);
                tctx.fillRect(plX + tx, plY + ty, 1, Math.min(tile, plH - ty));
            }
        }

        // Geometric compass ring around Orrery
        tctx.fillStyle = pal.plazaAccent;
        for (let a = 0; a < 64; a++) {
            const ang = (a / 64) * Math.PI * 2;
            const rx = Math.round(PROP_POS.orrery.x + Math.cos(ang) * 58);
            const ry = Math.round(PROP_POS.orrery.y + 6 + Math.sin(ang) * 38);
            tctx.fillRect(rx, ry, 2, 2);
        }

        // Inlaid Isometric Hex-Cube Molecular Chains (Homage to psycho-banner.jpg!)
        drawIsometricHexChain(tctx, 210, 680, 6, pal);
        drawIsometricHexChain(tctx, 1110, 680, 5, pal);

        // Koi Reflection Pond basin
        tctx.fillStyle = pal.pathCurb;
        tctx.fillRect(POND.x - 5, POND.y - 5, POND.w + 10, POND.h + 10);
        tctx.fillStyle = pal.plazaAccent;
        tctx.fillRect(POND.x - 2, POND.y - 2, POND.w + 4, POND.h + 4);
        tctx.fillStyle = pal.waterDeep;
        tctx.fillRect(POND.x, POND.y, POND.w, POND.h);
        tctx.fillStyle = pal.waterMid;
        tctx.fillRect(POND.x + 4, POND.y + 5, POND.w - 8, POND.h - 10);
        tctx.fillStyle = pal.waterLight;
        tctx.fillRect(POND.x + 12, POND.y + 10, POND.w - 28, 14);

        // Wooden viewing deck on south edge of pond
        tctx.fillStyle = pal.outline;
        tctx.fillRect(POND.x + 56, POND.y + POND.h - 6, 76, 22);
        for (let p = 0; p < 72; p += 6) {
            tctx.fillStyle = p % 12 === 0 ? pal.woodMid : pal.woodLight;
            tctx.fillRect(POND.x + 58 + p, POND.y + POND.h - 4, 5, 18);
        }
    }

    bindEvents() {
        window.addEventListener('resize', () => this.resize());

        window.addEventListener('keydown', (e) => {
            if (state.viewMode !== 'world') return;
            if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
            if (!document.getElementById('catch-popup')?.classList.contains('hidden')) return;
            if (!document.getElementById('disco-column')?.classList.contains('hidden')) return;
            if (!document.getElementById('fish-dex-modal')?.classList.contains('hidden')) return;
            if (!document.getElementById('phone-modal')?.classList.contains('hidden')) return;

            const k = e.key.toLowerCase();
            if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
                if (!state.activeSection) {
                    e.preventDefault();
                    if (this.fishing.phase !== 'idle') this.cancelFishing();
                    this.keys.add(k);
                    this.player.target = null;
                    if (!state.welcomeDismissed) {
                        state.welcomeDismissed = true;
                        this.callbacks.onPlayerMove?.();
                    }
                }
            } else if (k === 'escape' && this.fishing.phase !== 'idle') {
                this.cancelFishing();
            } else if ((k === 'f' || k === 'e' || k === ' ' || k === 'enter') && !state.activeSection) {
                if (this.fishing.phase === 'bite') {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.reelInCatch();
                } else if (this.fishing.phase === 'waiting' && k === 'f') {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.cancelFishing();
                } else if (k === 'f' && this.isNear(FISH_SPOT.x, FISH_SPOT.y, 68)) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.startFishing();
                } else if (state.nearbyZone && k !== 'f') {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.callbacks.onOpenZone?.(state.nearbyZone);
                } else if (this.isNear(FISH_SPOT.x, FISH_SPOT.y, 52)) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.startFishing();
                } else if (this.isNear(PROP_POS.phoneBooth.x, PROP_POS.phoneBooth.y, 64)) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.callbacks.onOpenPhoneBooth?.();
                } else if (state.objectAManifested && this.isNear(PROP_POS.objectA.x, PROP_POS.objectA.y, 64)) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.callbacks.onInspectObject?.('object_a');
                } else if (this.isNear(PROP_POS.coffee.x, PROP_POS.coffee.y, 64)) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.callbacks.onInspectObject?.('coffee');
                } else if (this.isNear(PROP_POS.orrery.x, PROP_POS.orrery.y, 74)) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.callbacks.onInspectObject?.('orrery');
                } else if (this.isNear(this.cat.x, this.cat.y, 64)) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.callbacks.onInspectObject?.('cat');
                } else if (this.isNear(PROP_POS.kineema.x, PROP_POS.kineema.y, 90)) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.callbacks.onInspectObject?.('kineema');
                } else if (this.isNear(PROP_POS.phasmid.x, PROP_POS.phasmid.y, 68)) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.callbacks.onInspectObject?.('phasmid');
                } else if (this.isNear(PROP_POS.discoPost.x, PROP_POS.discoPost.y, 64)) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.callbacks.onInspectObject?.('discoPost');
                } else if (this.isNear(PROP_POS.arch.x, PROP_POS.arch.y, 74)) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    this.callbacks.onInspectObject?.('portal');
                }
            }
        });

        window.addEventListener('keyup', (e) => {
            this.keys.delete(e.key.toLowerCase());
        });

        window.addEventListener('blur', () => this.keys.clear());

        this.canvas.addEventListener('pointermove', (e) => {
            if (state.viewMode !== 'world') return;
            const rect = this.canvas.getBoundingClientRect();
            const sx = (e.clientX - rect.left) / this.pixelScale;
            const sy = (e.clientY - rect.top) / this.pixelScale;
            this.pointer.x = sx;
            this.pointer.y = sy;
            this.pointer.worldX = sx + this.camera.x - this.viewW / 2;
            this.pointer.worldY = sy + this.camera.y - this.viewH / 2;
            this.updateHover();
        });

        this.canvas.addEventListener('pointerdown', (e) => {
            if (state.viewMode !== 'world' || e.button !== 0) return;
            const rect = this.canvas.getBoundingClientRect();
            const sx = (e.clientX - rect.left) / this.pixelScale;
            const sy = (e.clientY - rect.top) / this.pixelScale;
            const wx = sx + this.camera.x - this.viewW / 2;
            const wy = sy + this.camera.y - this.viewH / 2;
            this.pointer.worldX = wx;
            this.pointer.worldY = wy;
            const isTouch = e.pointerType === 'touch';
            this.updateHover(isTouch ? 14 : 0);
            this.handleWorldClick(wx, wy);
            if (isTouch) {
                this.pointer.hovered = null;
            }
        });

        if (this.minimapCanvas) {
            this.minimapCanvas.addEventListener('pointerdown', (e) => {
                const rect = this.minimapCanvas.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width;
                const ny = (e.clientY - rect.top) / rect.height;
                const wx = Math.max(48, Math.min(WORLD_W - 48, nx * WORLD_W));
                const wy = Math.max(150, Math.min(WORLD_H - 48, ny * WORLD_H));
                this.walkTo(wx, wy);
                sfx.click();
            });
        }
    }

    isNear(x, y, dist) {
        return Math.hypot(this.player.x - x, this.player.y - y) <= dist;
    }

    isInPond(x, y) {
        // Inside the water basin (excluding the wooden viewing deck on the south edge)
        const onDeck = x >= POND.x + 52 && x <= POND.x + 136 && y >= POND.y + POND.h - 10 && y <= POND.y + POND.h + 18;
        if (onDeck) return false;
        return x >= POND.x + 2 && x <= POND.x + POND.w - 2 && y >= POND.y + 4 && y <= POND.y + POND.h - 2;
    }

    spawnWaterRipple(x, y, maxR = 26) {
        this.waterRipples.push({
            x,
            y,
            r: 5,
            maxR,
            life: 0.85,
            maxLife: 0.85,
        });
    }

    updateHover(touchPad = 0) {
        const { worldX: wx, worldY: wy } = this.pointer;
        let found = null;

        for (const lm of LANDMARKS) {
            const b = lm.hitBox;
            if (wx >= b.x - touchPad && wx <= b.x + b.w + touchPad && wy >= b.y - touchPad && wy <= b.y + b.h + touchPad) {
                found = { type: 'landmark', id: lm.id };
                break;
            }
        }
        if (!found && Math.hypot(wx - PROP_POS.orrery.x, wy - (PROP_POS.orrery.y - 46)) < 48 + touchPad) {
            found = { type: 'orrery' };
        } else if (!found && Math.hypot(wx - PROP_POS.coffee.x, wy - (PROP_POS.coffee.y - 22)) < 28 + touchPad) {
            found = { type: 'coffee' };
        } else if (!found && wx >= PROP_POS.arch.x - 72 - touchPad && wx <= PROP_POS.arch.x + 72 + touchPad && wy >= PROP_POS.arch.y - 98 - touchPad && wy <= PROP_POS.arch.y - 58 + touchPad) {
            found = { type: 'portal' };
        } else if (!found && wx >= PROP_POS.kineema.x - 48 - touchPad && wx <= PROP_POS.kineema.x + 48 + touchPad && wy >= PROP_POS.kineema.y - 54 - touchPad && wy <= PROP_POS.kineema.y + 8 + touchPad) {
            found = { type: 'kineema' };
        } else if (!found && Math.hypot(wx - PROP_POS.phasmid.x, wy - (PROP_POS.phasmid.y - 18)) < 28 + touchPad) {
            found = { type: 'phasmid' };
        } else if (!found && Math.hypot(wx - (PROP_POS.discoPost.x + 6), wy - (PROP_POS.discoPost.y - 34)) < 30 + touchPad) {
            found = { type: 'discoPost' };
        } else if (!found && wx >= PROP_POS.phoneBooth.x - 18 - touchPad && wx <= PROP_POS.phoneBooth.x + 18 + touchPad && wy >= PROP_POS.phoneBooth.y - 62 - touchPad && wy <= PROP_POS.phoneBooth.y + 6 + touchPad) {
            found = { type: 'phoneBooth' };
        } else if (!found && state.objectAManifested && Math.hypot(wx - PROP_POS.objectA.x, wy - (PROP_POS.objectA.y - 30)) < 26 + touchPad) {
            found = { type: 'objectA' };
        } else if (!found && Math.hypot(wx - (POND.x + 42), wy - (POND.y + POND.h + 2)) < 24 + touchPad) {
            found = { type: 'fishpost' };
        } else if (!found && wx >= POND.x - 4 && wx <= POND.x + POND.w + 4 && wy >= POND.y - 4 && wy <= POND.y + POND.h + 4 && this.fishing.phase !== 'idle') {
            found = { type: 'pond' };
        } else if (!found && Math.hypot(wx - this.cat.x, wy - (this.cat.y - 10)) < 28 + touchPad) {
            found = { type: 'cat' };
        } else if (!found) {
            for (const p of this.kickProps) {
                if (Math.hypot(wx - p.x, wy - (p.y - 8)) < 18 + touchPad) {
                    found = { type: 'prop', prop: p };
                    break;
                }
            }
        }

        this.pointer.hovered = found;
        this.canvas.style.cursor = found ? 'pointer' : 'crosshair';
    }

    handleWorldClick(wx, wy) {
        if (!state.welcomeDismissed) {
            state.welcomeDismissed = true;
            this.callbacks.onPlayerMove?.();
        }
        const h = this.pointer.hovered;
        if (h?.type === 'landmark') {
            const lm = LANDMARKS.find((l) => l.id === h.id);
            if (lm) {
                this.walkTo(lm.doorX, lm.doorY);
                this.callbacks.onOpenZone?.(lm.id);
                return;
            }
        }
        const inspectTargets = {
            orrery: [PROP_POS.orrery.x, PROP_POS.orrery.y + 28],
            portal: [PROP_POS.arch.x, PROP_POS.arch.y + 18],
            coffee: [PROP_POS.coffee.x, PROP_POS.coffee.y + 26],
            cat: [this.cat.x, this.cat.y + 22],
            kineema: [PROP_POS.kineema.x + 12, PROP_POS.kineema.y + 22],
            phasmid: [PROP_POS.phasmid.x + 14, PROP_POS.phasmid.y + 20],
            discoPost: [PROP_POS.discoPost.x + 16, PROP_POS.discoPost.y + 18],
        };
        if (h?.type === 'phoneBooth') {
            this.walkTo(PROP_POS.phoneBooth.x, PROP_POS.phoneBooth.y + 24);
            this.callbacks.onOpenPhoneBooth?.();
            return;
        }
        if (h?.type === 'objectA' && state.objectAManifested) {
            this.walkTo(PROP_POS.objectA.x + 10, PROP_POS.objectA.y + 24);
            this.callbacks.onInspectObject?.('object_a');
            return;
        }
        if (h && inspectTargets[h.type]) {
            const [tx, ty] = inspectTargets[h.type];
            this.walkTo(tx, ty);
            this.callbacks.onInspectObject?.(h.type);
            return;
        }
        if (h?.type === 'fishpost' || h?.type === 'pond') {
            if (this.fishing.phase === 'bite') {
                this.reelInCatch();
            } else if (this.fishing.phase === 'waiting') {
                this.cancelFishing();
            } else if (this.isNear(FISH_SPOT.x, FISH_SPOT.y, 44)) {
                this.startFishing();
            } else {
                this.walkTo(FISH_SPOT.x, FISH_SPOT.y, () => this.startFishing());
            }
            return;
        }
        if (this.fishing.phase !== 'idle') {
            this.cancelFishing();
        }
        if (h?.type === 'prop') {
            const p = h.prop;
            const ang = Math.atan2(p.y - this.player.y, p.x - this.player.x);
            p.vx += Math.cos(ang) * 195 + (Math.random() - 0.5) * 45;
            p.vy += Math.sin(ang) * 195 + (Math.random() - 0.5) * 45;
            p.vz = 95;
            this.spawnBurst(p.x, p.y - 6, p.color || '#c4e684', 8);
            sfx.bounce();
            return;
        }

        for (const t of this.trees) {
            if (Math.hypot(wx - t.x, wy - (t.y - 34)) < 34) {
                t.swayV = (Math.random() > 0.5 ? 1 : -1) * 32;
                const pal = this.getPalette();
                this.spawnBurst(t.x, t.y - 36, t.variant === 'sakura' ? pal.sakuraLight : pal.treeHighlight, 10);
                sfx.bounce();
                return;
            }
        }

        const clampedX = Math.max(46, Math.min(WORLD_W - 46, wx));
        const clampedY = Math.max(152, Math.min(WORLD_H - 42, wy));
        this.walkTo(clampedX, clampedY);
        this.spawnBurst(clampedX, clampedY, this.getPalette().cyberGlow, 5);
    }

    walkTo(x, y, onArrive = null) {
        this.player.target = { x, y, onArrive };
    }

    travelToZone(zoneId) {
        const lm = LANDMARKS.find((l) => l.id === zoneId);
        if (!lm) return;
        const dist = Math.hypot(this.player.x - lm.doorX, this.player.y - lm.doorY);
        if (dist > 460) {
            this.player.x = this.player.x + (lm.doorX - this.player.x) * 0.55;
            this.player.y = this.player.y + (lm.doorY - this.player.y) * 0.55;
            this.spawnBurst(this.player.x, this.player.y - 12, this.getPalette().cyberGlow, 10);
        }
        this.walkTo(lm.doorX, lm.doorY);
    }

    triggerCoffee() {
        state.caffeineBoost = 12;
        state.coffeeCount += 1;
        this.player.sipTimer = 2.4;
        this.spawnBurst(PROP_POS.coffee.x, PROP_POS.coffee.y - 26, '#c4e684', 12);
        this.spawnBurst(this.player.x, this.player.y - 24, '#f2eed9', 10);
        sfx.coffee();
        this.callbacks.onToast?.('coffee');
    }

    triggerOrrery() {
        const nextTheme = cycleTheme();
        this.buildTerrain();
        this.spawnBurst(PROP_POS.orrery.x, PROP_POS.orrery.y - 44, this.getPalette().windowGlowCore, 20);
        sfx.chime();
        this.callbacks.onToast?.('theme', nextTheme);
    }

    triggerCat() {
        this.cat.happyTimer = 2.8;
        this.spawnBurst(this.cat.x, this.cat.y - 20, this.getPalette().cyberGlow, 8);
        sfx.purr();
        this.callbacks.onToast?.('cat');
    }

    startFishing() {
        this.player.target = null;
        this.player.x = FISH_SPOT.x;
        this.player.y = FISH_SPOT.y;
        this.player.dir = 'up';
        this.fishing.phase = 'waiting';
        this.fishing.timer = 1.6 + Math.random() * 2.4;
        this.fishing.bobberX = POND.x + 62 + Math.random() * 68;
        this.fishing.bobberY = POND.y + 34 + Math.random() * 38;
        this.fishing.catchItem = null;
        this.fishing.catchProgress = 0;
        state.fishingState = 'waiting';
        this.spawnBurst(this.fishing.bobberX, this.fishing.bobberY, this.getPalette().waterSparkle, 8);
        sfx.cast();
        this.callbacks.onFishingChange?.('waiting');
    }

    reelInCatch() {
        // Easter egg: after 4 catches (on the 5th catch!), summon the Tiny Cute Cthulhu!
        let item;
        if (!state.cthulhuMet && state.fishCount >= 4) {
            item = CTHULHU_CATCH;
            state.cthulhuMet = true;
        } else if (state.cthulhuMet && Math.random() < 0.06) {
            item = CTHULHU_CATCH;
        } else {
            // Gently weight undiscovered items (2.8x) so players can realistically reach 18/18!
            const weighted = FISH_CATALOG.map((entry) => ({
                entry,
                w: state.caughtIds.has(entry.id) ? 1 : 2.8,
            }));
            const totalW = weighted.reduce((acc, x) => acc + x.w, 0);
            let r = Math.random() * totalW;
            item = FISH_CATALOG[0];
            for (const x of weighted) {
                r -= x.w;
                if (r <= 0) {
                    item = x.entry;
                    break;
                }
            }
        }

        const totalSpecies = FISH_CATALOG.length + 1;
        this.fishing.phase = 'caught';
        this.fishing.timer = item.isCthulhu ? 2.4 : 1.45;
        this.fishing.catchItem = item;
        this.fishing.catchProgress = 0;
        state.fishingState = 'caught';
        state.fishCount += 1;
        state.caughtIds.add(item.id);
        state.caughtCounts[item.id] = (state.caughtCounts[item.id] || 0) + 1;

        const justCompletedAll = state.caughtIds.size >= totalSpecies && !state.fishMasterTriggered;
        if (justCompletedAll) {
            state.fishMasterTriggered = true;
        }
        saveFishStats();

        this.spawnBurst(this.fishing.bobberX, this.fishing.bobberY, item.color, item.isCthulhu ? 26 : 14);
        if (item.isCthulhu) {
            sfx.eldritchGlitch();
        } else {
            sfx.catchFish();
        }
        if (item.bonus === 'coffee') {
            state.caffeineBoost = 12;
            state.coffeeCount += 1;
        }
        this.callbacks.onCatchFish?.(item, { justCompletedAll });
        this.callbacks.onFishingChange?.('caught');
    }

    triggerFishMasterBurst() {
        this.spawnBurst(this.player.x, this.player.y - 24, '#f6d870', 22);
        this.spawnBurst(POND.x + POND.w / 2, POND.y + POND.h / 2, '#c4e684', 20);
        sfx.goddessChime();
    }

    triggerPhoneRing() {
        this.phoneRingPulse = 1.6;
        this.spawnBurst(PROP_POS.phoneBooth.x, PROP_POS.phoneBooth.y - 56, '#f6d870', 8);
    }

    triggerObjectABurst() {
        this.phoneRingPulse = 2.4;
        this.spawnBurst(PROP_POS.objectA.x, PROP_POS.objectA.y - 36, '#f6d870', 24);
        this.spawnBurst(PROP_POS.objectA.x, PROP_POS.objectA.y - 24, '#8ce673', 18);
        sfx.goddessChime();
    }

    triggerObjectABlessing() {
        this.spawnBurst(PROP_POS.objectA.x, PROP_POS.objectA.y - 36, '#f6d870', 20);
        this.spawnBurst(this.player.x, this.player.y - 26, '#fff6b0', 20);
        sfx.goddessChime();
    }

    triggerCthulhuSparkle() {
        this.spawnBurst(this.player.x, this.player.y - 24, '#52ffa8', 18);
        this.spawnBurst(this.player.x, this.player.y - 24, '#a982d9', 14);
        sfx.chime();
    }

    triggerCthulhuCoffee() {
        state.caffeineBoost = 20;
        state.coffeeCount += 1;
        this.player.sipTimer = 2.6;
        this.spawnBurst(this.player.x, this.player.y - 22, '#52ffa8', 20);
        sfx.coffee();
    }

    cancelFishing() {
        this.fishing.phase = 'idle';
        this.fishing.timer = 0;
        this.fishing.catchItem = null;
        state.fishingState = 'idle';
        this.callbacks.onFishingChange?.('idle');
    }

    triggerSignalPulse() {
        this.signalPulse = 3.5;
        this.spawnBurst(1015, 602, this.getPalette().cyberGlow, 18);
        sfx.signal();
    }

    triggerPortalSteam() {
        this.spawnBurst(PROP_POS.arch.x - 30, PROP_POS.arch.y - 96, '#f0e7cf', 12);
        this.spawnBurst(PROP_POS.arch.x + 30, PROP_POS.arch.y - 96, this.getPalette().cyberGlow, 12);
        sfx.signal();
    }

    triggerKineemaRadio() {
        this.radioPulse = 4.0;
        this.spawnBurst(PROP_POS.kineema.x - 28, PROP_POS.kineema.y - 58, '#5fa8d3', 12);
        sfx.chime();
    }

    triggerKineemaHonk() {
        sfx.honk();
        this.spawnBurst(PROP_POS.kineema.x + 48, PROP_POS.kineema.y - 16, '#e0a446', 14);
        // Playful shockwave shakes nearby cubes & trees!
        for (const p of this.kickProps) {
            p.vx += (Math.random() - 0.5) * 140;
            p.vy += (Math.random() - 0.5) * 140;
            p.vz = 65;
        }
        for (const t of this.trees) t.swayV += (Math.random() > 0.5 ? 1 : -1) * 18;
    }

    triggerPhasmidGlow() {
        this.phasmidGlow = 4.5;
        this.spawnBurst(PROP_POS.phasmid.x, PROP_POS.phasmid.y - 24, '#c4e684', 16);
        sfx.chime();
    }

    triggerDiscoSpin() {
        this.discoSpin = 4.5;
        this.spawnBurst(PROP_POS.discoPost.x + 15, PROP_POS.discoPost.y - 40, '#e8a856', 16);
        this.spawnBurst(PROP_POS.discoPost.x + 15, PROP_POS.discoPost.y - 40, '#c4e684', 12);
        sfx.disco();
    }

    spawnBurst(x, y, color, count = 6) {
        for (let i = 0; i < count; i++) {
            const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
            const spd = 24 + Math.random() * 58;
            this.particles.push({
                x,
                y,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 22,
                life: 0.48 + Math.random() * 0.35,
                maxLife: 0.85,
                color,
                size: Math.random() > 0.4 ? 3 : 2,
            });
        }
    }

    collides(nx, ny, radius = 11) {
        if (nx < 40 || nx > WORLD_W - 40 || ny < 146 || ny > WORLD_H - 36) return true;
        for (const lm of LANDMARKS) {
            const c = lm.collider;
            if (nx + radius > c.x && nx - radius < c.x + c.w && ny + 6 > c.y && ny - 8 < c.y + c.h) {
                return true;
            }
        }
        for (const c of STATIC_COLLIDERS) {
            if (nx + radius > c.x && nx - radius < c.x + c.w && ny + 6 > c.y && ny - 8 < c.y + c.h) {
                return true;
            }
        }
        return false;
    }

    update(dt) {
        this.time += dt;
        if (this.cachedTheme !== state.theme) {
            this.buildTerrain();
        }
        if (state.caffeineBoost > 0) state.caffeineBoost = Math.max(0, state.caffeineBoost - dt);
        if (this.player.sipTimer > 0) this.player.sipTimer = Math.max(0, this.player.sipTimer - dt);
        if (this.cat.happyTimer > 0) this.cat.happyTimer = Math.max(0, this.cat.happyTimer - dt);
        if (this.signalPulse > 0) this.signalPulse = Math.max(0, this.signalPulse - dt);
        if (this.radioPulse > 0) this.radioPulse = Math.max(0, this.radioPulse - dt);
        if (this.phasmidGlow > 0) this.phasmidGlow = Math.max(0, this.phasmidGlow - dt);
        if (this.discoSpin > 0) this.discoSpin = Math.max(0, this.discoSpin - dt);
        if (this.phoneRingPulse > 0) this.phoneRingPulse = Math.max(0, this.phoneRingPulse - dt);
        if (this.fishing.phase !== 'idle') {
            state.fishTotalSeconds += dt;
        }

        let dx = 0;
        let dy = 0;
        if (this.keys.has('w') || this.keys.has('arrowup')) dy -= 1;
        if (this.keys.has('s') || this.keys.has('arrowdown')) dy += 1;
        if (this.keys.has('a') || this.keys.has('arrowleft')) dx -= 1;
        if (this.keys.has('d') || this.keys.has('arrowright')) dx += 1;

        if (dx === 0 && dy === 0 && this.player.target) {
            const tx = this.player.target.x - this.player.x;
            const ty = this.player.target.y - this.player.y;
            const dist = Math.hypot(tx, ty);
            if (dist < 8) {
                const cb = this.player.target.onArrive;
                this.player.target = null;
                if (cb) cb();
            } else {
                dx = tx / dist;
                dy = ty / dist;
            }
        }

        const inWater = this.isInPond(this.player.x, this.player.y);
        const mag = Math.hypot(dx, dy);
        if (mag > 0.01) {
            dx /= mag;
            dy /= mag;
            const baseSpeed = state.caffeineBoost > 0 ? 220 : 148;
            const speed = inWater ? baseSpeed * 0.52 : baseSpeed;
            const nx = this.player.x + dx * speed * dt;
            const ny = this.player.y + dy * speed * dt;

            let moved = false;
            if (!this.collides(nx, this.player.y)) {
                this.player.x = nx;
                moved = true;
            }
            if (!this.collides(this.player.x, ny)) {
                this.player.y = ny;
                moved = true;
            }
            if (!moved && this.player.target) this.player.target = null;

            if (Math.abs(dx) > Math.abs(dy)) this.player.dir = dx > 0 ? 'right' : 'left';
            else this.player.dir = dy > 0 ? 'down' : 'up';

            this.player.isMoving = true;
            this.player.walkPhase += dt * (inWater ? 6.5 : state.caffeineBoost > 0 ? 15 : 10);
            this.player.stepAccum += dt;
            if (this.player.stepAccum > (inWater ? 0.34 : state.caffeineBoost > 0 ? 0.2 : 0.3)) {
                this.player.stepAccum = 0;
                if (inWater) {
                    sfx.splash();
                    this.spawnWaterRipple(this.player.x, this.player.y - 1, 28);
                    this.spawnBurst(this.player.x, this.player.y - 3, this.getPalette().waterSparkle, 4);
                } else {
                    sfx.step();
                    this.particles.push({
                        x: this.player.x + (Math.random() - 0.5) * 8,
                        y: this.player.y,
                        vx: -dx * 14,
                        vy: -8,
                        life: 0.3,
                        maxLife: 0.3,
                        color: state.caffeineBoost > 0 ? this.getPalette().cyberGlow : 'rgba(242,238,217,0.45)',
                        size: 2,
                    });
                }
            }
        } else {
            this.player.isMoving = false;
            this.player.walkPhase += dt * 3;
            // Gentle idle ripples when standing still in the pool
            if (inWater) {
                this.rippleAccum += dt;
                if (this.rippleAccum > 0.9) {
                    this.rippleAccum = 0;
                    this.spawnWaterRipple(this.player.x, this.player.y - 1, 18);
                }
            }
        }

        let nearest = null;
        let minDist = 72;
        for (const lm of LANDMARKS) {
            const d = Math.hypot(this.player.x - lm.doorX, this.player.y - lm.doorY);
            if (d < minDist) {
                minDist = d;
                nearest = lm.id;
            }
        }
        if (!nearest && this.isNear(FISH_SPOT.x, FISH_SPOT.y, 58)) {
            nearest = '__fish__';
        }
        if (state.nearbyZone !== nearest) {
            state.nearbyZone = nearest;
            this.callbacks.onNearbyChange?.(nearest);
        }

        for (const p of this.kickProps) {
            const dist = Math.hypot(p.x - this.player.x, p.y - this.player.y);
            if (dist < 22 && dist > 0.01) {
                const nx = (p.x - this.player.x) / dist;
                const ny = (p.y - this.player.y) / dist;
                p.vx = nx * 190;
                p.vy = ny * 190;
                p.vz = 88;
                this.spawnBurst(p.x, p.y - 6, p.color || '#c4e684', 6);
                sfx.bounce();
            }

            if (Math.abs(p.vx) > 0.5 || Math.abs(p.vy) > 0.5 || p.z > 0 || p.vz !== 0) {
                const nextX = p.x + p.vx * dt;
                const nextY = p.y + p.vy * dt;
                if (!this.collides(nextX, p.y, 7)) p.x = nextX;
                else p.vx *= -0.65;
                if (!this.collides(p.x, nextY, 7)) p.y = nextY;
                else p.vy *= -0.65;
                p.vx *= Math.pow(0.08, dt);
                p.vy *= Math.pow(0.08, dt);

                p.z += p.vz * dt;
                p.vz -= 320 * dt;
                if (p.z < 0) {
                    p.z = 0;
                    p.vz = Math.abs(p.vz) > 26 ? -p.vz * 0.45 : 0;
                }
            }
        }

        const updateSway = (arr, radius) => {
            for (const item of arr) {
                const d = Math.hypot(this.player.x - item.x, this.player.y - item.y);
                if (d < radius && this.player.isMoving) {
                    item.swayV += (this.player.x < item.x ? 1 : -1) * 24 * dt;
                }
                const spring = -item.sway * 28 - item.swayV * 4.5;
                item.swayV += spring * dt;
                item.sway += item.swayV * dt;
                item.sway = Math.max(-5, Math.min(5, item.sway));
            }
        };
        updateSway(this.trees, 32);
        updateSway(this.lamps, 22);

        if (this.cat.happyTimer <= 0 && Math.hypot(this.player.x - this.cat.x, this.player.y - this.cat.y) < 42) {
            this.cat.happyTimer = 2.0;
            sfx.purr();
        }

        for (const k of this.kois) {
            const distBear = Math.hypot(k.x - this.player.x, k.y - this.player.y);
            if (inWater && distBear < 36) {
                // Dart away gracefully when bear wades right near the koi!
                k.angle = Math.atan2(k.y - this.player.y, k.x - this.player.x);
                k.x += Math.cos(k.angle) * k.speed * 2.2 * dt;
                k.y += Math.sin(k.angle) * k.speed * 2.2 * dt;
            } else if (this.fishing.phase === 'waiting' || this.fishing.phase === 'bite') {
                const toBob = Math.atan2(this.fishing.bobberY - k.y, this.fishing.bobberX - k.x);
                k.angle += Math.sin(toBob - k.angle) * 2.2 * dt;
                k.x += Math.cos(k.angle) * k.speed * dt;
                k.y += Math.sin(k.angle) * k.speed * dt;
            } else {
                k.angle += Math.sin(this.time * 1.2 + k.speed) * 0.6 * dt;
                k.x += Math.cos(k.angle) * k.speed * dt;
                k.y += Math.sin(k.angle) * k.speed * dt;
            }
            if (k.x < POND.x + 16) { k.x = POND.x + 16; k.angle = Math.PI - k.angle; }
            if (k.x > POND.x + POND.w - 16) { k.x = POND.x + POND.w - 16; k.angle = Math.PI - k.angle; }
            if (k.y < POND.y + 16) { k.y = POND.y + 16; k.angle = -k.angle; }
            if (k.y > POND.y + POND.h - 18) { k.y = POND.y + POND.h - 18; k.angle = -k.angle; }
        }

        // Update expanding pond wave ripples
        for (let i = this.waterRipples.length - 1; i >= 0; i--) {
            const rp = this.waterRipples[i];
            rp.life -= dt;
            rp.r = 5 + (1 - rp.life / rp.maxLife) * (rp.maxR - 5);
            if (rp.life <= 0) this.waterRipples.splice(i, 1);
        }

        // Update fishing state machine
        if (this.fishing.phase === 'waiting') {
            this.fishing.timer -= dt;
            if (this.fishing.timer <= 0) {
                this.fishing.phase = 'bite';
                this.fishing.timer = 1.9;
                state.fishingState = 'bite';
                this.spawnBurst(this.fishing.bobberX, this.fishing.bobberY, this.getPalette().cyberGlow, 10);
                sfx.bite();
                this.callbacks.onFishingChange?.('bite');
            }
        } else if (this.fishing.phase === 'bite') {
            this.fishing.timer -= dt;
            if (this.fishing.timer <= 0) {
                // Fish swam away — keep line in water for another bite!
                this.fishing.phase = 'waiting';
                this.fishing.timer = 1.8 + Math.random() * 2.0;
                state.fishingState = 'waiting';
                this.callbacks.onFishingChange?.('waiting');
            }
        } else if (this.fishing.phase === 'caught') {
            this.fishing.catchProgress = Math.min(1, this.fishing.catchProgress + dt * 1.6);
            this.fishing.timer -= dt;
            if (this.fishing.timer <= 0) {
                this.cancelFishing();
            }
        }

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const pt = this.particles[i];
            pt.x += pt.vx * dt;
            pt.y += pt.vy * dt;
            pt.vy += 46 * dt;
            pt.life -= dt;
            if (pt.life <= 0) this.particles.splice(i, 1);
        }

        for (const m of this.ambientMotes) {
            m.x = (m.x + m.speedX * dt) % WORLD_W;
            m.y = 135 + ((m.y - 135 + Math.sin(this.time + m.phase) * 8 * dt + m.speedY * dt + (WORLD_H - 140)) % (WORLD_H - 140));
        }

        const halfW = this.viewW / 2;
        const halfH = this.viewH / 2;
        const targetCamX = Math.max(halfW, Math.min(WORLD_W - halfW, this.player.x));
        const targetCamY = Math.max(halfH, Math.min(WORLD_H - halfH, this.player.y - 50));
        const lerp = 1 - Math.pow(0.002, dt);
        this.camera.x += (targetCamX - this.camera.x) * lerp;
        this.camera.y += (targetCamY - this.camera.y) * lerp;
        if (WORLD_W <= this.viewW) this.camera.x = WORLD_W / 2;
        if (WORLD_H <= this.viewH) this.camera.y = WORLD_H / 2;
    }

    render() {
        const ctx = this.ctx;
        const pal = this.getPalette();
        const camX = Math.round(this.camera.x - this.viewW / 2);
        const camY = Math.round(this.camera.y - this.viewH / 2);

        ctx.fillStyle = pal.skyBg;
        ctx.fillRect(0, 0, this.viewW, this.viewH);

        ctx.save();
        ctx.translate(-camX, -camY);

        // 1. Pre-rendered high-res terrain with topographic waves & inlaid hex-cube chains
        ctx.drawImage(this.terrainCanvas, 0, 0);

        // 2. Animated Risograph Triptych Alpine Machine Horizon (Starbursts, Moon Orb, Clockwork Gears, Stippled Peaks!)
        drawAlpineHorizon(ctx, WORLD_W, this.time, pal);

        // 3. Pond sparkles, lily pads & koi
        for (let i = 0; i < 8; i++) {
            const sx = POND.x + 16 + ((i * 25 + Math.floor(this.time * 8)) % (POND.w - 32));
            const sy = POND.y + 14 + ((i * 19) % (POND.h - 28));
            if ((Math.floor(this.time * 3) + i) % 3 === 0) {
                ctx.fillStyle = pal.waterSparkle;
                ctx.fillRect(sx, sy, 7, 2);
            }
        }
        [
            [POND.x + 24, POND.y + 62],
            [POND.x + 144, POND.y + 26],
            [POND.x + 154, POND.y + 68],
        ].forEach(([lx, ly]) => {
            ctx.fillStyle = pal.treeMid;
            ctx.fillRect(lx, ly, 11, 7);
            ctx.fillStyle = pal.treeHighlight;
            ctx.fillRect(lx + 2, ly + 1, 7, 3);
            ctx.fillStyle = pal.flower1;
            ctx.fillRect(lx + 4, ly, 3, 2);
        });
        for (const k of this.kois) {
            const kx = Math.round(k.x);
            const ky = Math.round(k.y);
            ctx.fillStyle = k.color;
            ctx.fillRect(kx - 3, ky - 2, 7, 4);
            ctx.fillStyle = pal.waterSparkle;
            ctx.fillRect(kx - Math.round(Math.cos(k.angle) * 6), ky - Math.round(Math.sin(k.angle) * 4), 3, 2);
        }

        // Render expanding crisp pixel wave ripples clipped neatly to the Koi Pond!
        if (this.waterRipples.length) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(POND.x + 2, POND.y + 2, POND.w - 4, POND.h - 4);
            ctx.clip();
            for (const rp of this.waterRipples) {
                const alpha = Math.max(0, rp.life / rp.maxLife);
                ctx.globalAlpha = alpha * 0.9;
                ctx.fillStyle = pal.waterSparkle;
                const steps = Math.max(12, Math.round(rp.r * 1.3));
                for (let s = 0; s < steps; s++) {
                    const ang = (s / steps) * Math.PI * 2;
                    const rx = Math.round(rp.x + Math.cos(ang) * rp.r);
                    const ry = Math.round(rp.y + Math.sin(ang) * rp.r * 0.52);
                    ctx.fillRect(rx, ry, 2, 1);
                }
            }
            ctx.globalAlpha = 1;
            ctx.restore();
        }

        if (this.player.target) {
            const tx = Math.round(this.player.target.x);
            const ty = Math.round(this.player.target.y);
            const r = 6 + Math.round(Math.sin(this.time * 8) * 2);
            ctx.fillStyle = pal.cyberGlow;
            ctx.fillRect(tx - r, ty, 4, 2);
            ctx.fillRect(tx + r - 3, ty, 4, 2);
            ctx.fillRect(tx, ty - r, 2, 4);
            ctx.fillRect(tx, ty + r - 3, 2, 4);
        }

        const drawables = [];
        const hov = this.pointer.hovered;

        const bearInWater = this.isInPond(this.player.x, this.player.y);
        drawables.push({
            y: this.player.y,
            draw: () =>
                drawBear(
                    ctx,
                    this.player.x,
                    this.player.y,
                    this.player.dir,
                    this.player.walkPhase,
                    this.player.isMoving,
                    state.caffeineBoost,
                    this.player.sipTimer,
                    bearInWater,
                    pal
                ),
        });

        drawables.push({
            y: PROP_POS.orrery.y,
            draw: () => drawOrrery(ctx, PROP_POS.orrery.x, PROP_POS.orrery.y, this.time, hov?.type === 'orrery', pal),
        });
        drawables.push({
            y: PROP_POS.arch.y,
            draw: () => drawMachinePortal(ctx, PROP_POS.arch.x, PROP_POS.arch.y, this.time, hov?.type === 'portal', pal),
        });
        drawables.push({
            y: PROP_POS.coffee.y,
            draw: () => drawCoffeeMachine(ctx, PROP_POS.coffee.x, PROP_POS.coffee.y, this.time, hov?.type === 'coffee', pal),
        });
        drawables.push({
            y: 505,
            draw: () => drawResearchLab(ctx, 310, 505, this.time, hov?.id === 'profile' || state.nearbyZone === 'profile', pal),
        });
        drawables.push({
            y: PROP_POS.dna.y,
            draw: () => drawDnaApparatus(ctx, PROP_POS.dna.x, PROP_POS.dna.y, this.time, pal),
        });
        drawables.push({
            y: PROP_POS.pointCloud.y,
            draw: () => drawPointCloud(ctx, PROP_POS.pointCloud.x, PROP_POS.pointCloud.y, this.time, pal),
        });
        drawables.push({
            y: 285,
            draw: () => drawWorkshop(ctx, 455, 285, this.time, hov?.id === 'projects' || state.nearbyZone === 'projects', pal),
        });
        drawables.push({
            y: 285,
            draw: () => drawLibrary(ctx, 1015, 285, this.time, hov?.id === 'publications' || state.nearbyZone === 'publications', pal),
        });
        drawables.push({
            y: 525,
            draw: () => drawBlogKanbanKiosk(ctx, 1165, 525, this.time, hov?.id === 'blog' || state.nearbyZone === 'blog', pal),
        });
        drawables.push({
            y: 742,
            draw: () => drawSignalTower(ctx, 1015, 742, this.time, hov?.id === 'contact' || state.nearbyZone === 'contact', this.signalPulse, pal),
        });
        drawables.push({
            y: 754,
            draw: () => drawPostbox(ctx, 942, 754, pal),
        });
        drawables.push({
            y: 754,
            draw: () => drawBench(ctx, 870, 754, pal),
        });
        drawables.push({
            y: 738,
            draw: () => drawBench(ctx, 415, 738, pal),
        });
        drawables.push({
            y: this.cat.y,
            draw: () => drawCat(ctx, this.cat.x, this.cat.y, this.time, this.cat.happyTimer, pal),
        });
        drawables.push({
            y: POND.y + POND.h + 14,
            draw: () => drawFishingPost(ctx, POND.x + 42, POND.y + POND.h + 14, hov?.type === 'fishpost', pal),
        });
        drawables.push({
            y: PROP_POS.kineema.y,
            draw: () => drawCouprisKineema(ctx, PROP_POS.kineema.x, PROP_POS.kineema.y, this.time, hov?.type === 'kineema', this.radioPulse, pal),
        });
        drawables.push({
            y: PROP_POS.phasmid.y,
            draw: () => drawPhasmid(ctx, PROP_POS.phasmid.x, PROP_POS.phasmid.y, this.time, hov?.type === 'phasmid', this.phasmidGlow, pal),
        });
        drawables.push({
            y: PROP_POS.discoPost.y,
            draw: () => drawDiscoPost(ctx, PROP_POS.discoPost.x, PROP_POS.discoPost.y, this.time, hov?.type === 'discoPost', this.discoSpin, pal),
        });
        drawables.push({
            y: PROP_POS.phoneBooth.y,
            draw: () => drawPhoneBooth(ctx, PROP_POS.phoneBooth.x, PROP_POS.phoneBooth.y, this.time, hov?.type === 'phoneBooth', this.phoneRingPulse, pal),
        });
        if (state.objectAManifested) {
            drawables.push({
                y: PROP_POS.objectA.y,
                draw: () => drawObjectAGoddess(ctx, PROP_POS.objectA.x, PROP_POS.objectA.y, this.time, hov?.type === 'objectA', pal),
            });
        }

        for (const t of this.trees) {
            drawables.push({ y: t.y, draw: () => drawTree(ctx, t.x, t.y, t.variant, t.sway, pal) });
        }
        for (const l of this.lamps) {
            drawables.push({ y: l.y, draw: () => drawStreetLamp(ctx, l.x, l.y, l.sway, pal) });
        }
        for (const p of this.kickProps) {
            drawables.push({ y: p.y, draw: () => drawKickProp(ctx, p, pal) });
        }

        drawables.sort((a, b) => a.y - b.y);
        for (const d of drawables) d.draw();

        // Iconic Disco Elysium Floating Colored Thought Orbs above interactive symbolic objects!
        drawThoughtOrb(ctx, this.cat.x, this.cat.y - 36, '#a982d9', this.time, hov?.type === 'cat', pal);
        drawThoughtOrb(ctx, PROP_POS.kineema.x, PROP_POS.kineema.y - 54, '#e0a446', this.time + 1.2, hov?.type === 'kineema', pal);
        drawThoughtOrb(ctx, PROP_POS.phasmid.x, PROP_POS.phasmid.y - 46, '#8ce673', this.time + 2.4, hov?.type === 'phasmid', pal);
        drawThoughtOrb(ctx, PROP_POS.discoPost.x + 15, PROP_POS.discoPost.y - 62, '#cf5c55', this.time + 3.1, hov?.type === 'discoPost', pal);
        drawThoughtOrb(ctx, PROP_POS.coffee.x, PROP_POS.coffee.y - 54, '#cf5c55', this.time + 0.7, hov?.type === 'coffee', pal);
        drawThoughtOrb(ctx, PROP_POS.orrery.x, PROP_POS.orrery.y - 98, '#5fa8d3', this.time + 1.9, hov?.type === 'orrery', pal);
        drawThoughtOrb(ctx, PROP_POS.arch.x, PROP_POS.arch.y - 104, '#5fa8d3', this.time + 2.8, hov?.type === 'portal', pal);
        drawThoughtOrb(ctx, PROP_POS.phoneBooth.x, PROP_POS.phoneBooth.y - 74, '#e0a446', this.time + 1.5, hov?.type === 'phoneBooth', pal);
        if (state.objectAManifested) {
            drawThoughtOrb(ctx, PROP_POS.objectA.x, PROP_POS.objectA.y - 78, '#f6d870', this.time + 0.4, hov?.type === 'objectA', pal);
        }

        // Draw fishing rod, line, bobber & leaping catch cleanly on top
        drawFishingRig(ctx, this.player.x, this.player.y, this.fishing, this.time, pal);

        for (const pt of this.particles) {
            ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
            ctx.fillStyle = pt.color;
            ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
        }
        ctx.globalAlpha = 1;

        for (const m of this.ambientMotes) {
            const pulse = 0.35 + 0.65 * Math.abs(Math.sin(this.time * 2 + m.phase));
            ctx.globalAlpha = pulse * 0.85;
            ctx.fillStyle = pal.particleColor;
            ctx.fillRect(Math.round(m.x), Math.round(m.y), 2, 2);
        }
        ctx.globalAlpha = 1;

        // Drifting Martinaise coastal pixel-mist wisps for Disco Elysium painterly atmosphere
        ctx.fillStyle = pal.mistColor || 'rgba(218, 224, 212, 0.07)';
        for (let i = 0; i < 7; i++) {
            const mx = Math.round(((this.time * (9 + i * 2) + i * 230) % (WORLD_W + 260)) - 130);
            const my = 180 + i * 105 + Math.round(Math.sin(this.time * 0.4 + i) * 14);
            ctx.fillRect(mx, my, 120 + (i % 3) * 45, 6);
            ctx.fillRect(mx + 18, my - 4, 80 + (i % 2) * 30, 4);
            ctx.fillRect(mx + 26, my + 6, 70, 4);
        }

        ctx.restore();

        ctx.fillStyle = pal.ambientTint;
        ctx.fillRect(0, 0, this.viewW, this.viewH);

        // Subtle Disco Elysium chiaroscuro painterly edge vignette
        const vig = ctx.createRadialGradient(
            this.viewW / 2,
            this.viewH / 2,
            Math.min(this.viewW, this.viewH) * 0.34,
            this.viewW / 2,
            this.viewH / 2,
            Math.max(this.viewW, this.viewH) * 0.72
        );
        vig.addColorStop(0, 'rgba(0,0,0,0)');
        vig.addColorStop(1, pal.isNightish ? 'rgba(6, 9, 11, 0.42)' : 'rgba(26, 22, 16, 0.16)');
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, this.viewW, this.viewH);

        this.callbacks.onFrameLabels?.(camX, camY, this.pixelScale, this.pointer.hovered);
        this.renderMinimap(pal);
    }

    renderMinimap(pal) {
        if (!this.mctx || !this.minimapCanvas) return;
        const mctx = this.mctx;
        const mw = this.minimapCanvas.width;
        const mh = this.minimapCanvas.height;
        const sx = mw / WORLD_W;
        const sy = mh / WORLD_H;

        mctx.fillStyle = pal.grassShadow;
        mctx.fillRect(0, 0, mw, mh);

        // Horizon bar
        mctx.fillStyle = pal.horizonInk;
        mctx.fillRect(0, 0, mw, Math.round(128 * sy));

        mctx.fillStyle = pal.waterMid;
        mctx.fillRect(Math.round(POND.x * sx), Math.round(POND.y * sy), Math.round(POND.w * sx), Math.round(POND.h * sy));

        mctx.fillStyle = pal.plazaTile2;
        mctx.fillRect(Math.round(612 * sx), Math.round(420 * sy), Math.round(256 * sx), Math.round(194 * sy));

        for (const lm of LANDMARKS) {
            const lx = Math.round(lm.x * sx);
            const ly = Math.round(lm.y * sy);
            mctx.fillStyle = state.activeSection === lm.id || state.nearbyZone === lm.id ? '#ffffff' : lm.accent;
            mctx.fillRect(lx - 3, ly - 3, 6, 6);
        }

        const px0 = Math.round(this.player.x * sx);
        const py0 = Math.round(this.player.y * sy);
        mctx.fillStyle = '#ffffff';
        mctx.fillRect(px0 - 2, py0 - 2, 5, 5);
        mctx.fillStyle = '#090d0b';
        mctx.fillRect(px0 - 1, py0 - 1, 3, 3);
    }

    loop(now) {
        const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
        this.lastFrame = now;
        if (state.viewMode === 'world') {
            this.update(dt);
            this.render();
        }
        requestAnimationFrame(this.loop);
    }
}

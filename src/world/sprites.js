// High-Resolution Pixel-Art Sprite & Architectural Schematic Renderers
// Fuses Risograph Woodcut (Alpine peaks, Starbursts, Clockwork Gears, DNA Helix, Stipple Dither)
// with Bauhaus/Swiss Topographic Waves & Isometric Hex-Cube Chains

function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

// Animated 60-frame pixel planet sprite sheet (generated from refer/1002071366-2.gif)
const PLANET_SHEET = new Image();
PLANET_SHEET.src = './asset/sinthome-planet-sheet.png';
const PLANET_COLS = 10;
const PLANET_FRAMES = 60;
const PLANET_CELL = 100;

export function drawSinthomePlanet(ctx, cx, cy, size, time, frameOffset = 0) {
    if (!PLANET_SHEET.complete || !PLANET_SHEET.naturalWidth) return false;
    const frame = (Math.floor((time * 1000) / 170) + frameOffset) % PLANET_FRAMES;
    const sx = (frame % PLANET_COLS) * PLANET_CELL;
    const sy = Math.floor(frame / PLANET_COLS) * PLANET_CELL;
    const prevSmooth = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
        PLANET_SHEET,
        sx,
        sy,
        PLANET_CELL,
        PLANET_CELL,
        Math.round(cx - size / 2),
        Math.round(cy - size / 2),
        Math.round(size),
        Math.round(size)
    );
    ctx.imageSmoothingEnabled = prevSmooth;
    return true;
}

function outlineRect(ctx, x, y, w, h, fill, outline) {
    px(ctx, x, y, w, h, outline);
    px(ctx, x + 1, y + 1, w - 2, h - 2, fill);
}

// Fine 2x2 pixel stipple dither fill
export function ditherRect(ctx, x, y, w, h, color, step = 2) {
    ctx.fillStyle = color;
    const x0 = Math.round(x);
    const y0 = Math.round(y);
    for (let dy = 0; dy < h; dy += step) {
        const shift = ((dy / step) % 2) * (step / 2);
        for (let dx = Math.floor(shift); dx < w; dx += step) {
            ctx.fillRect(x0 + dx, y0 + dy, 1, 1);
        }
    }
}

// Crisp Bresenham 1px pixel line for architectural schematics & constellations
export function pixelLine(ctx, x0, y0, x1, y1, color) {
    ctx.fillStyle = color;
    let ax = Math.round(x0);
    let ay = Math.round(y0);
    const bx = Math.round(x1);
    const by = Math.round(y1);
    const dx = Math.abs(bx - ax);
    const dy = Math.abs(by - ay);
    const sx = ax < bx ? 1 : -1;
    const sy = ay < by ? 1 : -1;
    let err = dx - dy;
    while (true) {
        ctx.fillRect(ax, ay, 1, 1);
        if (ax === bx && ay === by) break;
        const e2 = 2 * err;
        if (e2 > -dy) { err -= dy; ax += sx; }
        if (e2 < dx) { err += dx; ay += sy; }
    }
}

// --- HIGH-RES SPOKED CLOCKWORK GEAR (from machine-triptych.png!) ---
export function drawSpokedGear(ctx, gx, gy, radius, angle, colBody, colAccent, outline) {
    const cx = Math.round(gx);
    const cy = Math.round(gy);
    const teeth = Math.max(8, Math.round(radius * 1.15));

    // Teeth
    for (let i = 0; i < teeth; i++) {
        const a = angle + (i * Math.PI * 2) / teeth;
        const tx = Math.round(cx + Math.cos(a) * (radius + 2));
        const ty = Math.round(cy + Math.sin(a) * (radius + 2));
        px(ctx, tx - 1, ty - 1, 3, 3, outline);
        px(ctx, tx - 1, ty - 1, 2, 2, colBody);
    }

    // Outer pixel ring
    const steps = Math.max(24, radius * 5);
    for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const rx = Math.round(cx + Math.cos(a) * radius);
        const ry = Math.round(cy + Math.sin(a) * radius);
        px(ctx, rx - 1, ry - 1, 3, 3, outline);
        px(ctx, rx, ry, 2, 2, colBody);
    }

    // 6 crisp architectural spokes
    for (let s = 0; s < 6; s++) {
        const a = angle + (s * Math.PI) / 3;
        pixelLine(ctx, cx, cy, cx + Math.cos(a) * (radius - 1), cy + Math.sin(a) * (radius - 1), colBody);
    }

    // Center hub
    outlineRect(ctx, cx - 3, cy - 3, 7, 7, colAccent, outline);
    px(ctx, cx - 1, cy - 1, 3, 3, outline);
    px(ctx, cx, cy, 1, 1, colBody);
}

// --- TRIPTYCH ALPINE MACHINE HORIZON (Directly inspired by refer/f91610a839639d005692c5cbc47a862c-1536x878.png!) ---
export function drawAlpineHorizon(ctx, worldW, time, pal) {
    const h = 128;
    // Deep ink triptych backdrop
    px(ctx, 0, 0, worldW, h, pal.horizonInk);
    // Crisp architectural ivory border strips dividing 3 triptych panels
    const panelW = Math.floor((worldW - 64) / 3);
    const p1 = 20;
    const p2 = p1 + panelW + 12;
    const p3 = p2 + panelW + 12;

    [p1, p2, p3].forEach((px0) => {
        px(ctx, px0, 6, panelW, 1, pal.skyFrame);
        px(ctx, px0, 6, 1, h - 10, pal.skyFrame);
        px(ctx, px0 + panelW - 1, 6, 1, h - 10, pal.skyFrame);
    });

    // PANEL 1 (Left): Hanging Celestial Starbursts on 1px plumb lines
    const stars = [
        { ox: 0.14, y: 30, r: 10 },
        { ox: 0.28, y: 52, r: 7 },
        { ox: 0.44, y: 38, r: 13 },
        { ox: 0.62, y: 24, r: 8 },
        { ox: 0.78, y: 44, r: 11 },
        { ox: 0.90, y: 28, r: 6 },
    ];
    stars.forEach((st, idx) => {
        const sx = p1 + Math.round(st.ox * panelW);
        const sy = st.y;
        // Vertical architectural plumb line
        pixelLine(ctx, sx, 8, sx, h - 14, 'rgba(242, 238, 217, 0.45)');
        const pulse = st.r + Math.round(Math.sin(time * 2.2 + idx) * 1.5);
        // Radiating starburst rays
        for (let ray = 0; ray < 12; ray++) {
            const ang = (ray / 12) * Math.PI * 2 + time * 0.15;
            const len = ray % 2 === 0 ? pulse : Math.round(pulse * 0.55);
            pixelLine(ctx, sx, sy, sx + Math.cos(ang) * len, sy + Math.sin(ang) * len, ray % 3 === 0 ? pal.cyberGlow : pal.horizonPeak);
        }
        px(ctx, sx - 2, sy - 2, 5, 5, pal.horizonPeak);
        px(ctx, sx - 1, sy - 1, 3, 3, pal.horizonInk);
        px(ctx, sx, sy, 1, 1, pal.cyberGlow);
    });

    // PANEL 2 (Center): Botanical Green-Dithered Planetary Moon Orb inside geometric grid
    const moonCx = p2 + Math.round(panelW / 2);
    const moonCy = 44;
    const moonR = 26;
    // Grid frame around orb
    px(ctx, moonCx - 72, 14, 144, 1, pal.horizonPeak);
    px(ctx, moonCx - 72, 74, 144, 1, pal.horizonPeak);
    px(ctx, moonCx - 72, 14, 1, 60, pal.horizonPeak);
    px(ctx, moonCx + 72, 14, 1, 60, pal.horizonPeak);
    px(ctx, moonCx - 34, 14, 1, 60, pal.horizonPeak);
    px(ctx, moonCx + 34, 14, 1, 60, pal.horizonPeak);
    // Side microscopic dot-cluster cells
    for (let i = 0; i < 18; i++) {
        const cxL = moonCx - 66 + ((i * 11) % 26);
        const cyL = 20 + ((i * 13) % 48);
        px(ctx, cxL, cyL, 3 + (i % 3), 3 + (i % 2), i % 2 === 0 ? pal.horizonStipple : pal.cyberGlow);
        const cxR = moonCx + 40 + ((i * 9) % 26);
        const cyR = 20 + ((i * 17) % 48);
        px(ctx, cxR, cyR, 2 + (i % 3), 2 + (i % 2), i % 2 === 0 ? pal.cyberGlow : pal.horizonStipple);
    }
    // Animated Sinthome Planet Orb inside the center triptych frame (falls back to stippled orb while loading)
    if (!drawSinthomePlanet(ctx, moonCx, moonCy, 54, time, 15)) {
        for (let dy = -moonR; dy <= moonR; dy++) {
            for (let dx = -moonR; dx <= moonR; dx++) {
                const d2 = dx * dx + dy * dy;
                if (d2 <= moonR * moonR) {
                    const shade = dx * 0.45 + dy * 0.55;
                    const crater = Math.sin(dx * 0.25 + time * 0.1) * Math.cos(dy * 0.25) > 0.35;
                    if (shade > 9 || (crater && shade > -4)) {
                        if ((dx + dy) % 2 === 0) px(ctx, moonCx + dx, moonCy + dy, 1, 1, pal.horizonStipple);
                    } else if (shade < -10) {
                        px(ctx, moonCx + dx, moonCy + dy, 1, 1, pal.horizonPeak);
                    } else {
                        px(ctx, moonCx + dx, moonCy + dy, 1, 1, (dx + dy) % 2 === 0 ? pal.cyberGlow : pal.horizonStipple);
                    }
                }
            }
        }
    }

    // PANEL 3 (Right): Connected Clockwork Gear Constellation
    const gears = [
        { ox: 0.22, y: 34, r: 12, spd: 0.7 },
        { ox: 0.50, y: 28, r: 16, spd: -0.5 },
        { ox: 0.78, y: 36, r: 11, spd: 0.9 },
        { ox: 0.36, y: 60, r: 9, spd: -1.1 },
        { ox: 0.66, y: 58, r: 10, spd: 0.8 },
    ];
    // Thin architectural node-and-wire lines connecting gears
    for (let i = 0; i < gears.length - 1; i++) {
        const g1 = gears[i];
        const g2 = gears[i + 1];
        pixelLine(ctx, p3 + g1.ox * panelW, g1.y, p3 + g2.ox * panelW, g2.y, 'rgba(242, 238, 217, 0.55)');
    }
    gears.forEach((g, idx) => {
        const gx = p3 + Math.round(g.ox * panelW);
        pixelLine(ctx, gx, g.y, gx, h - 10, 'rgba(196, 230, 132, 0.35)');
        drawSpokedGear(ctx, gx, g.y, g.r, time * g.spd, idx % 2 === 0 ? pal.horizonPeak : pal.cyberGlow, pal.horizonStipple, pal.horizonInk);
    });

    // STIPPLED ALPINE MOUNTAIN PEAKS slashing across the full horizon!
    const peaks = [
        [70, 74, 150], [210, 62, 165], [370, 70, 160], [520, 58, 175],
        [695, 68, 160], [855, 56, 180], [1030, 66, 170], [1200, 60, 180], [1370, 70, 170],
    ];
    peaks.forEach(([peakX, peakTopY, baseW]) => {
        const half = Math.floor(baseW / 2);
        for (let row = 0; row < h - peakTopY; row++) {
            const span = Math.round((row / (h - peakTopY)) * half);
            const y = peakTopY + row;
            // Lit ivory left snow-slope
            px(ctx, peakX - span, y, Math.max(2, Math.round(span * 0.85)), 1, pal.horizonPeak);
            // Dark shaded right slope with halftone stipple
            px(ctx, peakX - Math.round(span * 0.15), y, Math.round(span * 1.15), 1, pal.horizonInk);
            if (row % 2 === 0) {
                for (let sx = 0; sx < Math.round(span * 0.65); sx += 3) {
                    px(ctx, peakX + sx, y, 1, 1, pal.horizonStipple);
                }
            }
        }
    });

    // Crisp bottom technical divider line
    px(ctx, 0, h - 2, worldW, 2, pal.outline);
    px(ctx, 0, h - 3, worldW, 1, pal.cyberGlow);
}

// --- ISOMETRIC HEX-CUBE MOLECULAR CHAIN (Homage to refer/cropped-backgrouds-1-rotated-1.jpg!) ---
export function drawIsometricHexChain(ctx, startX, startY, count, pal) {
    for (let i = 0; i < count; i++) {
        const cx = Math.round(startX + i * 28);
        const cy = Math.round(startY + (i % 2 === 0 ? -9 : 9));

        // Elbow link to next cube
        if (i < count - 1) {
            const nx = Math.round(startX + (i + 1) * 28);
            const ny = Math.round(startY + ((i + 1) % 2 === 0 ? -9 : 9));
            pixelLine(ctx, cx + 6, cy, cx + 14, ny, pal.hexDark);
            pixelLine(ctx, cx + 14, ny, nx - 6, ny, pal.hexDark);
            pixelLine(ctx, cx + 6, cy - 1, cx + 14, ny - 1, pal.hexLight);
        }

        // Crisp Isometric Cube (16x16 pixel geometry)
        // Top diamond face
        for (let r = 0; r < 5; r++) {
            px(ctx, cx - r * 2, cy - 8 + r, r * 4 + 1, 1, pal.hexDark);
        }
        for (let r = 0; r < 4; r++) {
            px(ctx, cx - (3 - r) * 2, cy - 3 + r, (3 - r) * 4 + 1, 1, pal.hexDark);
        }
        // Left & Right faces
        px(ctx, cx - 7, cy - 3, 7, 9, pal.hexDark);
        px(ctx, cx + 1, cy - 3, 7, 9, pal.hexDark);
        // Crisp white/lime internal isometric Y-edges (just like psycho-banner.jpg!)
        pixelLine(ctx, cx, cy - 8, cx - 7, cy - 4, pal.hexLight);
        pixelLine(ctx, cx, cy - 8, cx + 7, cy - 4, pal.hexLight);
        pixelLine(ctx, cx - 7, cy - 4, cx, cy, pal.hexLight);
        pixelLine(ctx, cx + 7, cy - 4, cx, cy, pal.hexLight);
        pixelLine(ctx, cx, cy, cx, cy + 7, pal.hexLight);
    }
}

// --- ANIMATED DNA DOUBLE HELIX & FLASK APPARATUS (Homage to bottom-center of machine-triptych.png!) ---
export function drawDnaApparatus(ctx, x, y, time, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const out = pal.outline;

    // Shadow & plinth
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 18, cy - 3, 36, 8);
    outlineRect(ctx, cx - 16, cy - 12, 32, 12, pal.horizonInk, out);
    px(ctx, cx - 14, cy - 10, 28, 2, pal.cyberGlow);

    // Tall vertical architectural rods
    px(ctx, cx - 12, cy - 64, 1, 52, pal.wallWarmLight);
    px(ctx, cx + 12, cy - 64, 1, 52, pal.wallWarmLight);
    px(ctx, cx - 14, cy - 66, 5, 2, pal.cyberGlow);
    px(ctx, cx + 10, cy - 66, 5, 2, pal.cyberGlow);

    // Animated pixel DNA Double Helix strands!
    for (let row = 0; row < 48; row += 2) {
        const phase = row * 0.22 + time * 2.4;
        const x1 = cx + Math.round(Math.sin(phase) * 8);
        const x2 = cx + Math.round(Math.sin(phase + Math.PI) * 8);
        const py = cy - 16 - row;
        if (row % 6 === 0) {
            pixelLine(ctx, x1, py, x2, py, pal.horizonStipple);
        }
        px(ctx, x1 - 1, py - 1, 3, 2, pal.wallWarmLight);
        px(ctx, x2 - 1, py - 1, 3, 2, pal.cyberGlow);
    }

    // Little glass flask beside plinth
    outlineRect(ctx, cx + 16, cy - 12, 10, 12, pal.horizonInk, out);
    px(ctx, cx + 18, cy - 7, 6, 5, pal.cyberGlow);
    outlineRect(ctx, cx + 19, cy - 19, 4, 8, pal.wallWarmLight, out);
}

// --- HIGH-RES PROTAGONIST: PIXEL BEAR RESEARCHER (36x42 fine detail!) ---
export function drawBear(ctx, x, y, dir, walkPhase, isMoving, caffeine, sipTimer, inWater, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const bob = isMoving ? (Math.sin(walkPhase * 2) > 0 ? -2 : 0) : (Math.sin(walkPhase * 0.45) > 0.65 ? -1 : 0);
    const legL = isMoving ? Math.round(Math.sin(walkPhase) * 3) : 0;
    const legR = isMoving ? -legL : 0;

    // Ground shadow OR shimmering pixel water ring when wading in the pool
    if (inWater) {
        const wPulse = Math.round(Math.sin(walkPhase * 1.2) * 2);
        ctx.fillStyle = pal.waterDeep;
        ctx.fillRect(cx - 14, cy - 5, 28, 8);
        ctx.fillStyle = pal.waterSparkle;
        ctx.fillRect(cx - 15 - wPulse, cy - 2, 30 + wPulse * 2, 2);
        ctx.fillRect(cx - 11, cy + 1, 22, 1);
    } else {
        ctx.fillStyle = pal.shadow;
        ctx.fillRect(cx - 12, cy - 3, 24, 7);
        ctx.fillRect(cx - 9, cy - 5, 18, 10);
    }

    // Caffeine aura sparkles
    if (caffeine > 0) {
        const pulse = Math.floor(walkPhase * 2) % 3;
        px(ctx, cx - 15 - pulse, cy - 18, 2, 2, pal.cyberGlow);
        px(ctx, cx + 14 + pulse, cy - 28, 2, 2, pal.neonGreen);
        px(ctx, cx - 13, cy - 34 + pulse, 2, 2, pal.wallWarmLight);
    }

    const furDark = '#61391f';
    const furMid = '#9e6336';
    const furLight = '#c98a53';
    const snoutCol = '#ebd0ae';
    const coatDark = '#b8baa8';
    const coatLight = '#f2eed9';
    const scarfCol = caffeine > 0 ? pal.cyberGlow : '#4a7a58';
    const out = pal.outline;

    // Boots / Paws (submerged under the waterline when wading in the pool!)
    if (!inWater) {
        outlineRect(ctx, cx - 9, cy - 6 + Math.min(0, legL), 7, 6, furDark, out);
        px(ctx, cx - 7, cy - 5 + Math.min(0, legL), 3, 2, furMid);
        outlineRect(ctx, cx + 2, cy - 6 + Math.min(0, legR), 7, 6, furDark, out);
        px(ctx, cx + 4, cy - 5 + Math.min(0, legR), 3, 2, furMid);
    }

    // Researcher Lab Coat Torso (slightly lower when wading)
    const ty = cy - (inWater ? 17 : 21) + bob;
    outlineRect(ctx, cx - 11, ty, 22, 16, coatLight, out);
    px(ctx, cx - 10, ty + 11, 20, 4, coatDark);
    // Subtle dither lapel shading
    ditherRect(ctx, cx - 10, ty + 8, 20, 4, coatDark, 2);

    if (dir === 'down') {
        px(ctx, cx - 3, ty + 3, 6, 11, '#18211d'); // dark shirt inside coat
        px(ctx, cx - 1, ty + 6, 2, 2, pal.cyberGlow); // research pin
        px(ctx, cx - 8, ty + 10, 4, 3, coatDark); // pocket
        px(ctx, cx + 4, ty + 10, 4, 3, coatDark);
    } else if (dir === 'up') {
        outlineRect(ctx, cx - 7, ty + 2, 14, 11, '#3b4a3e', out); // field backpack
        px(ctx, cx - 6, ty + 3, 12, 3, '#58705c');
        px(ctx, cx - 2, ty + 7, 4, 2, pal.cyberGlow);
    } else {
        const shift = dir === 'right' ? 1 : -1;
        outlineRect(ctx, cx - 7 - shift * 3, ty + 3, 6, 9, '#3b4a3e', out);
        px(ctx, cx + shift * 3, ty + 4, 4, 9, coatDark);
    }

    // Scarf
    outlineRect(ctx, cx - 10, ty - 1, 20, 4, scarfCol, out);
    outlineRect(ctx, cx + (dir === 'left' ? -7 : 4), ty + 2, 5, 6, scarfCol, out);

    // Arms
    const armSwing = isMoving ? Math.round(Math.sin(walkPhase) * 2) : 0;
    outlineRect(ctx, cx - 14, ty + 3 + armSwing, 4, 9, coatLight, out);
    px(ctx, cx - 13, ty + 9 + armSwing, 2, 2, furMid);
    outlineRect(ctx, cx + 10, ty + 3 - armSwing, 4, 9, coatLight, out);
    px(ctx, cx + 11, ty + 9 - armSwing, 2, 2, furMid);

    // Coffee Cup Emote
    if (sipTimer > 0) {
        outlineRect(ctx, cx + 12, ty + 1, 7, 7, '#f2eed9', out);
        px(ctx, cx + 13, ty + 3, 5, 2, '#9e6336');
        if (Math.floor(walkPhase * 2) % 2 === 0) {
            px(ctx, cx + 15, ty - 4, 1, 3, pal.cyberGlow);
        }
    }

    // Bear Head (High-Res 24x19)
    const hy = ty - 18;
    // Rounded Ears
    outlineRect(ctx, cx - 13, hy - 3, 8, 8, furMid, out);
    px(ctx, cx - 11, hy - 1, 4, 4, furDark);
    outlineRect(ctx, cx + 5, hy - 3, 8, 8, furMid, out);
    px(ctx, cx + 7, hy - 1, 4, 4, furDark);

    // Main Head
    outlineRect(ctx, cx - 11, hy, 22, 18, furMid, out);
    px(ctx, cx - 10, hy + 1, 20, 4, furLight);
    px(ctx, cx - 10, hy + 14, 20, 3, furDark);

    if (dir === 'down') {
        // Snout
        outlineRect(ctx, cx - 6, hy + 8, 12, 7, snoutCol, furDark);
        px(ctx, cx - 3, hy + 9, 6, 3, out); // nose
        px(ctx, cx - 2, hy + 10, 2, 1, '#52635a'); // nose shine
        px(ctx, cx - 1, hy + 13, 2, 1, out);
        // Eyes + crisp square researcher glasses
        outlineRect(ctx, cx - 9, hy + 4, 7, 5, '#e8f5e9', out);
        outlineRect(ctx, cx + 2, hy + 4, 7, 5, '#e8f5e9', out);
        px(ctx, cx - 2, hy + 6, 4, 1, out);
        px(ctx, cx - 7, hy + 6, 2, 2, out);
        px(ctx, cx + 4, hy + 6, 2, 2, out);
        px(ctx, cx - 8, hy + 11, 2, 1, '#e08b8b');
        px(ctx, cx + 6, hy + 11, 2, 1, '#e08b8b');
    } else if (dir === 'left') {
        outlineRect(ctx, cx - 12, hy + 8, 7, 6, snoutCol, furDark);
        px(ctx, cx - 12, hy + 9, 3, 3, out);
        outlineRect(ctx, cx - 9, hy + 4, 6, 5, '#e8f5e9', out);
        px(ctx, cx - 8, hy + 6, 2, 2, out);
    } else if (dir === 'right') {
        outlineRect(ctx, cx + 5, hy + 8, 7, 6, snoutCol, furDark);
        px(ctx, cx + 9, hy + 9, 3, 3, out);
        outlineRect(ctx, cx + 3, hy + 4, 6, 5, '#e8f5e9', out);
        px(ctx, cx + 6, hy + 6, 2, 2, out);
    } else {
        px(ctx, cx - 9, hy + 3, 18, 4, furLight);
    }
}

// --- HIGH-RES TREES (Bayer stipple shaded canopy with spring sway!) ---
export function drawTree(ctx, x, y, variant, sway, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const sx = Math.round(sway);

    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 22, cy - 4, 44, 10);

    // Trunk with bark grain
    outlineRect(ctx, cx - 6, cy - 24, 12, 25, pal.woodMid, pal.outline);
    px(ctx, cx - 4, cy - 22, 3, 21, pal.woodLight);
    px(ctx, cx + 2, cy - 22, 3, 21, pal.woodDark);

    const cDark = variant === 'sakura' ? pal.sakuraDark : pal.treeDark;
    const cMid = variant === 'sakura' ? pal.sakuraMid : pal.treeMid;
    const cLight = variant === 'sakura' ? pal.sakuraLight : pal.treeLight;
    const cHi = variant === 'sakura' ? pal.sakuraHighlight : pal.treeHighlight;

    const blobs = [
        { ox: -20, oy: -36, w: 22, h: 18 },
        { ox: 0, oy: -36, w: 22, h: 18 },
        { ox: -15, oy: -52, w: 32, h: 22 },
        { ox: -24, oy: -44, w: 16, h: 15 },
        { ox: 9, oy: -44, w: 16, h: 15 },
        { ox: -10, oy: -60, w: 22, h: 14 },
    ];

    ctx.fillStyle = pal.outline;
    blobs.forEach((b) => ctx.fillRect(cx + b.ox + sx - 1, cy + b.oy - 1, b.w + 2, b.h + 2));
    ctx.fillStyle = cDark;
    blobs.forEach((b) => ctx.fillRect(cx + b.ox + sx, cy + b.oy, b.w, b.h));
    ctx.fillStyle = cMid;
    blobs.forEach((b) => ctx.fillRect(cx + b.ox + sx + 2, cy + b.oy + 1, b.w - 4, b.h - 5));

    // Halftone stippled light clusters
    px(ctx, cx - 16 + sx, cy - 48, 14, 8, cLight);
    px(ctx, cx + 2 + sx, cy - 47, 13, 7, cLight);
    px(ctx, cx - 10 + sx, cy - 58, 19, 9, cLight);
    ditherRect(ctx, cx - 18 + sx, cy - 40, 36, 10, cLight, 2);
    px(ctx, cx - 7 + sx, cy - 56, 10, 4, cHi);
    px(ctx, cx - 15 + sx, cy - 46, 6, 3, cHi);
    px(ctx, cx + 5 + sx, cy - 45, 6, 3, cHi);
}

// --- HIGH-RES CYBER-CLOCKWORK MACHINE PORTAL GANTRY ---
export function drawMachinePortal(ctx, x, y, time, hovered, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const out = pal.outline;
    const steelDark = pal.wallCoolDark;
    const steelMid = pal.wallCoolMid;
    const steelLight = pal.wallCoolLight;
    const ivory = pal.wallWarmLight;
    const conduit = hovered ? pal.neonGreen : pal.cyberGlow;

    // Ground shadows
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 72, cy - 4, 26, 10);
    ctx.fillRect(cx + 46, cy - 4, 26, 10);

    // Bolted steel foundation pads
    outlineRect(ctx, cx - 70, cy - 14, 24, 15, steelDark, out);
    px(ctx, cx - 68, cy - 12, 20, 3, steelLight);
    px(ctx, cx - 66, cy - 5, 3, 3, ivory);
    px(ctx, cx - 52, cy - 5, 3, 3, ivory);

    outlineRect(ctx, cx + 46, cy - 14, 24, 15, steelDark, out);
    px(ctx, cx + 48, cy - 12, 20, 3, steelLight);
    px(ctx, cx + 50, cy - 5, 3, 3, ivory);
    px(ctx, cx + 64, cy - 5, 3, 3, ivory);

    // Twin industrial truss pylons with pulsing plasma tubes
    [-66, 52].forEach((ox) => {
        outlineRect(ctx, cx + ox, cy - 72, 14, 60, steelMid, out);
        px(ctx, cx + ox + 1, cy - 71, 3, 58, steelLight);
        px(ctx, cx + ox + 10, cy - 71, 3, 58, steelDark);
        // Vertical glowing energy column
        px(ctx, cx + ox + 6, cy - 68, 3, 52, '#0a0f0d');
        const pulseY = Math.floor((time * 24) % 46);
        px(ctx, cx + ox + 6, cy - 22 - pulseY, 3, 8, conduit);
        px(ctx, cx + ox + 6, cy - 66 + (pulseY % 24), 3, 4, ivory);
        // Cross braces
        for (let by = cy - 62; by < cy - 16; by += 12) {
            px(ctx, cx + ox + 1, by, 12, 2, out);
            px(ctx, cx + ox + 2, by, 10, 1, ivory);
        }
    });

    // Interlocking Spoked Clockwork Gears on both gantry shoulders (triptych style!)
    drawSpokedGear(ctx, cx - 59, cy - 76, 11, time * 1.1, ivory, conduit, out);
    drawSpokedGear(ctx, cx - 44, cy - 68, 6, -time * 1.9 + 0.4, conduit, pal.horizonStipple, out);
    drawSpokedGear(ctx, cx + 59, cy - 76, 11, -time * 1.1, ivory, conduit, out);
    drawSpokedGear(ctx, cx + 44, cy - 68, 6, time * 1.9 + 0.4, conduit, pal.horizonStipple, out);

    // Overhead steel girder truss bridge
    outlineRect(ctx, cx - 72, cy - 84, 144, 16, steelDark, out);
    px(ctx, cx - 70, cy - 82, 140, 2, steelLight);
    px(ctx, cx - 70, cy - 70, 140, 1, conduit);
    // Crisp architectural truss diagonals
    for (let i = 0; i < 4; i++) {
        pixelLine(ctx, cx - 68 + i * 8, cy - 82, cx - 60 + i * 8, cy - 70, ivory);
        pixelLine(ctx, cx + 40 + i * 8, cy - 82, cx + 48 + i * 8, cy - 70, ivory);
    }

    // Central Dot-Matrix Telemetry Marquee
    outlineRect(ctx, cx - 38, cy - 87, 76, 22, '#090d0b', out);
    px(ctx, cx - 37, cy - 86, 74, 1, conduit);
    px(ctx, cx - 37, cy - 66, 74, 1, conduit);

    // Animated waveform / machine equalizer bars
    for (let i = 0; i < 17; i++) {
        const bx = cx - 33 + i * 4;
        const barH = 3 + Math.round(Math.abs(Math.sin(time * 3.0 + i * 0.55)) * 11);
        const col = i % 3 === 0 ? conduit : i % 3 === 1 ? ivory : pal.horizonStipple;
        px(ctx, bx, cy - 69 - barH, 3, barH, col);
    }

    // Twin brass steam exhaust stacks + rising pixel steam
    [-30, 26].forEach((ox, idx) => {
        outlineRect(ctx, cx + ox, cy - 95, 6, 9, ivory, out);
        px(ctx, cx + ox + 1, cy - 93, 4, 2, conduit);
        const puff = (time * 1.0 + idx * 0.5) % 1;
        if (puff < 0.72) {
            const py = cy - 98 - Math.round(puff * 18);
            const dx = Math.round(Math.sin(puff * 6) * 3);
            ctx.fillStyle = `rgba(242, 238, 217, ${(0.72 - puff) * 0.9})`;
            ctx.fillRect(cx + ox + dx, py, 4, 4);
            ctx.fillRect(cx + ox + dx + 2, py - 3, 3, 3);
        }
    });

    // Under-gantry scanner bar
    const scanX = cx - 34 + Math.round(((Math.sin(time * 2.2) + 1) / 2) * 62);
    px(ctx, scanX, cy - 65, 8, 2, conduit);
}

// --- HIGH-RES CELESTIAL MACHINE ORRERY ---
export function drawOrrery(ctx, x, y, time, hovered, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const out = pal.outline;

    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 30, cy - 7, 60, 18);

    // Stepped architectural plinth
    outlineRect(ctx, cx - 28, cy - 13, 56, 17, pal.plazaTile2, out);
    px(ctx, cx - 26, cy - 11, 52, 3, pal.wallWarmLight);
    outlineRect(ctx, cx - 20, cy - 22, 40, 11, pal.plazaTile1, out);
    px(ctx, cx - 18, cy - 20, 36, 2, hovered ? pal.neonGreen : pal.cyberGlow);

    // Vertical clockwork column + mini gear
    outlineRect(ctx, cx - 4, cy - 44, 8, 24, pal.wallWarmLight, out);
    drawSpokedGear(ctx, cx, cy - 28, 7, time * 1.4, pal.cyberGlow, pal.horizonStipple, out);

    // 3D-projected Celestial Rings (Back Half behind the spinning planet)
    const centerY = cy - 62;
    const bob = Math.round(Math.sin(time * 2.2) * 2);
    for (let i = 0; i < 44; i++) {
        const a = (i / 44) * Math.PI * 2 + time * 0.7;
        if (Math.sin(a) >= 0) continue;
        const rx = Math.round(Math.cos(a) * 38);
        const ry = Math.round(Math.sin(a) * 13);
        px(ctx, cx + rx, centerY + ry + bob, 2, 2, pal.horizonStipple);
    }
    for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2 - time * 1.1;
        if (Math.sin(a) >= 0) continue;
        const rx = Math.round(Math.cos(a) * 29);
        const ry = Math.round(Math.sin(a) * 22);
        px(ctx, cx + rx, centerY + ry + bob, 1, 1, pal.cyberGlow);
    }

    // Central Spinning Sinthome Pixel Planet (from refer/1002071366-2.gif!)
    if (!drawSinthomePlanet(ctx, cx, centerY + bob, 48, time, 0)) {
        outlineRect(ctx, cx - 10, centerY - 10 + bob, 20, 20, pal.cyberGlow, out);
        px(ctx, cx - 8, centerY - 8 + bob, 16, 16, pal.windowGlowCore);
        ditherRect(ctx, cx - 2, centerY - 8 + bob, 10, 16, pal.horizonStipple, 2);
    }

    // 3D-projected Celestial Rings (Front Half sweeping across the planet!)
    for (let i = 0; i < 44; i++) {
        const a = (i / 44) * Math.PI * 2 + time * 0.7;
        if (Math.sin(a) < 0) continue;
        const rx = Math.round(Math.cos(a) * 38);
        const ry = Math.round(Math.sin(a) * 13);
        px(ctx, cx + rx, centerY + ry + bob, 2, 2, hovered ? '#ff33cc' : pal.wallWarmLight);
    }
    for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2 - time * 1.1;
        if (Math.sin(a) < 0) continue;
        const rx = Math.round(Math.cos(a) * 29);
        const ry = Math.round(Math.sin(a) * 22);
        px(ctx, cx + rx, centerY + ry + bob, 1, 1, pal.cyberGlow);
    }

    // Orbiting satellites
    const p1x = cx + Math.round(Math.cos(time * 1.3) * 38);
    const p1y = centerY + Math.round(Math.sin(time * 1.3) * 13) + bob;
    outlineRect(ctx, p1x - 3, p1y - 3, 6, 6, pal.wallWarmLight, out);

    const p2x = cx + Math.round(Math.cos(-time * 2.0 + 1.5) * 29);
    const p2y = centerY + Math.round(Math.sin(-time * 2.0 + 1.5) * 21) + bob;
    outlineRect(ctx, p2x - 2, p2y - 2, 5, 5, '#ff33cc', out);
}

// --- HIGH-RES COFFEE VENDING MACHINE ---
export function drawCoffeeMachine(ctx, x, y, time, hovered, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 16, cy - 3, 32, 8);

    outlineRect(ctx, cx - 15, cy - 42, 30, 43, hovered ? pal.cyberGlow : pal.wallWarmLight, pal.outline);
    px(ctx, cx - 13, cy - 40, 26, 5, pal.horizonInk);
    px(ctx, cx - 11, cy - 38, 14, 2, pal.cyberGlow);
    // Display case
    outlineRect(ctx, cx - 12, cy - 32, 24, 16, '#0d1411', pal.outline);
    const cols = [pal.cyberGlow, '#f2eed9', '#68a67d', '#ffcf70'];
    for (let i = 0; i < 5; i++) {
        px(ctx, cx - 10 + i * 4, cy - 29, 3, 5, cols[i % 4]);
        px(ctx, cx - 10 + i * 4, cy - 22, 3, 4, cols[(i + 2) % 4]);
    }
    // Status LED & buttons
    const blink = Math.floor(time * 2.5) % 2 === 0;
    px(ctx, cx - 10, cy - 13, 12, 3, '#1f2924');
    px(ctx, cx + 5, cy - 13, 5, 3, blink ? pal.neonGreen : pal.cyberGlow);
    // Pickup dispenser
    outlineRect(ctx, cx - 10, cy - 8, 20, 6, '#090d0b', pal.outline);
}

// --- BUILDING 1: RESEARCH LAB (PROFILE) ---
export function drawResearchLab(ctx, x, y, time, hovered, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const w = 164;
    const h = 86;
    const left = cx - w / 2;
    const top = cy - h;

    ctx.fillStyle = pal.shadow;
    ctx.fillRect(left - 6, cy - 10, w + 14, 18);

    if (hovered) {
        px(ctx, left - 3, top - 36, w + 6, h + 38, pal.cyberGlow);
    }

    // Architectural concrete + ivory wall
    outlineRect(ctx, left, top, w, h, pal.wallWarmMid, pal.outline);
    px(ctx, left + 1, top + 1, w - 2, 6, pal.wallWarmLight);
    px(ctx, left + 1, cy - 14, w - 2, 13, pal.wallCoolDark);
    ditherRect(ctx, left + 2, top + 7, w - 4, 8, pal.wallWarmDark, 2);

    // Pitched ribbed architectural roof
    for (let r = 0; r < 32; r += 2) {
        const inset = Math.floor(r * 0.48);
        outlineRect(
            ctx,
            left - 6 + inset,
            top - r - 2,
            w + 12 - inset * 2,
            4,
            r % 4 === 0 ? pal.roofBlueMid : pal.roofBlueLight,
            pal.outline
        );
    }
    px(ctx, left + 10, top - 33, w - 20, 3, pal.cyberGlow);

    // Rooftop Observatory Dish & Spinning Mini Gear
    px(ctx, cx + 44, top - 46, 2, 14, pal.outline);
    outlineRect(ctx, cx + 36, top - 54, 18, 9, pal.wallWarmLight, pal.outline);
    px(ctx, cx + 44, top - 57, 3, 3, Math.floor(time * 3) % 2 === 0 ? pal.cyberGlow : pal.wallWarmLight);
    drawSpokedGear(ctx, cx - 44, top - 40, 8, time * 0.9, pal.wallWarmLight, pal.cyberGlow, pal.outline);

    // Second-floor crisp lab windows
    [-54, -20, 20, 54].forEach((ox, idx) => {
        outlineRect(ctx, cx + ox - 11, top + 13, 22, 22, '#0d1411', pal.outline);
        px(ctx, cx + ox - 9, top + 15, 18, 16, idx % 2 === 0 ? pal.windowGlow : pal.horizonStipple);
        px(ctx, cx + ox - 8, top + 16, 14, 8, pal.windowGlowCore);
        px(ctx, cx + ox - 1, top + 14, 2, 20, pal.outline);
        px(ctx, cx + ox - 10, top + 23, 20, 2, pal.outline);
    });

    // Ground-floor wide observatory windows with monitor silhouettes
    [-52, 52].forEach((ox) => {
        outlineRect(ctx, cx + ox - 17, cy - 38, 34, 24, '#0d1411', pal.outline);
        px(ctx, cx + ox - 15, cy - 36, 30, 18, pal.windowGlow);
        px(ctx, cx + ox - 14, cy - 35, 28, 10, pal.windowGlowCore);
        px(ctx, cx + ox - 9, cy - 23, 18, 6, pal.outline);
        px(ctx, cx + ox - 6, cy - 29, 12, 6, pal.horizonStipple);
    });

    // Glass Double Entrance + Awning
    outlineRect(ctx, cx - 22, cy - 45, 44, 8, pal.roofTealMid, pal.outline);
    px(ctx, cx - 20, cy - 43, 40, 2, pal.cyberGlow);
    outlineRect(ctx, cx - 18, cy - 37, 36, 37, '#0d1411', pal.outline);
    px(ctx, cx - 15, cy - 34, 13, 31, pal.horizonStipple);
    px(ctx, cx + 2, cy - 34, 13, 31, pal.horizonStipple);
    px(ctx, cx - 14, cy - 33, 10, 14, pal.windowGlowCore);
    px(ctx, cx + 3, cy - 33, 10, 14, pal.windowGlowCore);

    // Welcome mat
    outlineRect(ctx, cx - 18, cy + 2, 36, 10, pal.horizonInk, pal.outline);
    px(ctx, cx - 14, cy + 4, 28, 6, hovered ? pal.neonGreen : pal.cyberGlow);
}

// --- 3D POINT-CLOUD HOLOGRAM PEDESTAL ---
export function drawPointCloud(ctx, x, y, time, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 14, cy - 3, 28, 8);
    outlineRect(ctx, cx - 12, cy - 16, 24, 16, pal.horizonInk, pal.outline);
    px(ctx, cx - 10, cy - 14, 20, 2, pal.cyberGlow);

    ctx.fillStyle = 'rgba(196, 230, 132, 0.14)';
    ctx.fillRect(cx - 10, cy - 42, 20, 26);

    for (let i = 0; i < 24; i++) {
        const u = (i / 24) * Math.PI * 2 + time * 1.0;
        const v = ((i * 5) / 24) * Math.PI * 2 + time * 0.7;
        const px3 = Math.cos(u) * (11 + 4 * Math.cos(v));
        const py3 = Math.sin(u) * 7 + 5 * Math.sin(v);
        const col = i % 3 === 0 ? pal.cyberGlow : i % 3 === 1 ? pal.wallWarmLight : pal.horizonStipple;
        px(ctx, cx + Math.round(px3), cy - 31 + Math.round(py3), 2, 2, col);
    }
}

// --- BUILDING 2: INDIE WORKSHOP (PROJECTS) ---
export function drawWorkshop(ctx, x, y, time, hovered, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const w = 168;
    const h = 78;
    const left = cx - w / 2;
    const top = cy - h;

    ctx.fillStyle = pal.shadow;
    ctx.fillRect(left - 6, cy - 9, w + 14, 16);

    if (hovered) {
        px(ctx, left - 3, top - 32, w + 6, h + 34, pal.neonGreen);
    }

    outlineRect(ctx, left, top, w, h, pal.wallWarmMid, pal.outline);
    px(ctx, left + 1, top + 1, w - 2, 5, pal.wallWarmLight);
    px(ctx, left + 1, cy - 12, w - 2, 11, pal.wallCoolDark);

    // Gabled ribbed roof
    for (let r = 0; r < 28; r += 2) {
        const inset = Math.floor(r * 0.5);
        outlineRect(ctx, left - 6 + inset, top - r - 2, w + 12 - inset * 2, 4, r % 4 === 0 ? pal.roofTealMid : pal.roofTealLight, pal.outline);
    }

    // Rooftop Matrix Sign Bar
    outlineRect(ctx, cx - 40, top - 36, 80, 15, '#090d0b', pal.outline);
    for (let i = 0; i < 11; i++) {
        const on = Math.sin(time * 4 + i * 0.7) > -0.4;
        px(ctx, cx - 34 + i * 6, top - 31, 4, 5, on ? pal.cyberGlow : pal.horizonStipple);
    }

    // Live Animated High-Res Pixel Data-Viz Billboard on Left Facade!
    outlineRect(ctx, left + 10, top + 13, 62, 44, '#090d0b', pal.outline);
    px(ctx, left + 12, top + 15, 58, 40, '#121c17');
    for (let i = 0; i < 12; i++) {
        const bx = left + 15 + i * 4;
        const bh = 8 + Math.round(Math.abs(Math.sin(time * 2.1 + i * 0.65)) * 24);
        px(ctx, bx, top + 52 - bh, 3, bh, i % 3 === 0 ? pal.cyberGlow : i % 3 === 1 ? pal.wallWarmLight : pal.horizonStipple);
    }

    // Door
    outlineRect(ctx, cx + 4, cy - 40, 28, 40, pal.woodMid, pal.outline);
    outlineRect(ctx, cx + 8, cy - 35, 20, 16, pal.windowGlow, pal.outline);
    px(ctx, cx + 10, cy - 33, 16, 10, pal.windowGlowCore);
    px(ctx, cx + 26, cy - 16, 3, 3, pal.cyberGlow);

    // Right studio window
    outlineRect(ctx, cx + 40, top + 20, 30, 30, '#0d1411', pal.outline);
    px(ctx, cx + 42, top + 22, 26, 24, pal.windowGlow);
    px(ctx, cx + 44, top + 24, 22, 12, pal.windowGlowCore);
    px(ctx, cx + 54, top + 21, 2, 28, pal.outline);
    px(ctx, cx + 41, top + 34, 28, 2, pal.outline);

    // Mat
    outlineRect(ctx, cx + 2, cy + 2, 32, 10, pal.horizonInk, pal.outline);
    px(ctx, cx + 6, cy + 4, 24, 6, hovered ? pal.neonGreen : pal.cyberGlow);
}

// --- BUILDING 3: QUIET LIBRARY (PUBLICATIONS) ---
export function drawLibrary(ctx, x, y, time, hovered, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const w = 172;
    const h = 82;
    const left = cx - w / 2;
    const top = cy - h;

    ctx.fillStyle = pal.shadow;
    ctx.fillRect(left - 6, cy - 9, w + 14, 17);

    if (hovered) {
        px(ctx, left - 3, top - 34, w + 6, h + 36, pal.cyberGlow);
    }

    outlineRect(ctx, left, top, w, h, pal.wallWarmLight, pal.outline);
    px(ctx, left + 1, cy - 14, w - 2, 13, pal.wallCoolDark);
    ditherRect(ctx, left + 2, cy - 22, w - 4, 8, pal.wallWarmDark, 2);

    // Architectural columns
    [left + 6, left + 48, left + w - 54, left + w - 12].forEach((tx) => {
        outlineRect(ctx, tx, top + 2, 6, h - 14, pal.woodMid, pal.outline);
    });

    // Stepped tiled roof
    for (let r = 0; r < 30; r += 2) {
        const inset = Math.floor(r * 0.52);
        outlineRect(ctx, left - 6 + inset, top - r - 2, w + 12 - inset * 2, 4, r % 4 === 0 ? pal.roofRedMid : pal.roofRedLight, pal.outline);
    }
    outlineRect(ctx, cx - 14, top - 35, 28, 8, pal.horizonInk, pal.outline);
    px(ctx, cx - 10, top - 32, 20, 2, pal.cyberGlow);

    // Large glowing library windows packed with miniature pixel books!
    [-54, 54].forEach((ox) => {
        outlineRect(ctx, cx + ox - 16, top + 16, 32, 38, '#0d1411', pal.outline);
        px(ctx, cx + ox - 14, top + 18, 28, 32, pal.windowGlowCore);
        for (let row = 0; row < 4; row++) {
            px(ctx, cx + ox - 14, top + 25 + row * 7, 28, 2, pal.outline);
            for (let b = 0; b < 7; b++) {
                px(ctx, cx + ox - 13 + b * 4, top + 20 + row * 7, 3, 5, b % 3 === 0 ? pal.horizonStipple : b % 3 === 1 ? pal.roofBlueMid : pal.woodMid);
            }
        }
    });

    // Grand double doors
    outlineRect(ctx, cx - 19, cy - 46, 38, 46, pal.woodDark, pal.outline);
    px(ctx, cx - 16, cy - 43, 14, 40, pal.woodMid);
    px(ctx, cx + 2, cy - 43, 14, 40, pal.woodMid);
    px(ctx, cx - 13, cy - 38, 8, 14, pal.windowGlow);
    px(ctx, cx + 5, cy - 38, 8, 14, pal.windowGlow);

    // Outdoor book display stand
    outlineRect(ctx, left - 24, cy - 22, 22, 22, pal.woodMid, pal.outline);
    px(ctx, left - 21, cy - 19, 5, 7, pal.cyberGlow);
    px(ctx, left - 15, cy - 19, 5, 7, pal.horizonStipple);
    px(ctx, left - 9, cy - 19, 4, 7, pal.wallWarmLight);

    // Stone steps + mat
    outlineRect(ctx, cx - 22, cy + 2, 44, 10, pal.horizonInk, pal.outline);
    px(ctx, cx - 18, cy + 4, 36, 6, hovered ? pal.neonGreen : pal.cyberGlow);
}

// --- BUILDING 4: BLOG KANBAN & ARCHIVE KIOSK (BLOG) ---
export function drawBlogKanbanKiosk(ctx, x, y, time, hovered, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const w = 136;
    const h = 72;
    const left = cx - w / 2;
    const top = cy - h;

    ctx.fillStyle = pal.shadow;
    ctx.fillRect(left - 6, cy - 8, w + 14, 16);

    if (hovered) {
        px(ctx, left - 3, top - 22, w + 6, h + 24, pal.cyberGlow);
    }

    // Timber + steel kiosk frame
    outlineRect(ctx, left, top, w, h, pal.wallCoolMid, pal.outline);
    px(ctx, left + 1, top + 1, w - 2, 5, pal.wallWarmLight);

    // Prominent Outdoor KANBAN PINBOARD (3 columns of crisp pixel note cards!)
    outlineRect(ctx, left + 8, top + 12, w - 16, 42, '#0d1411', pal.outline);
    px(ctx, left + 10, top + 14, w - 20, 38, '#17211c');
    // Column dividers
    px(ctx, left + 48, top + 15, 1, 36, pal.horizonStipple);
    px(ctx, left + 88, top + 15, 1, 36, pal.horizonStipple);

    // Pinned Kanban cards (Hexo, Local MD, Research Archive)
    const cols = [left + 14, left + 53, left + 93];
    cols.forEach((kx, cIdx) => {
        px(ctx, kx, top + 17, 28, 3, cIdx === 0 ? pal.cyberGlow : cIdx === 1 ? pal.wallWarmLight : pal.horizonStipple);
        for (let r = 0; r < 2; r++) {
            const ky = top + 23 + r * 14;
            outlineRect(ctx, kx, ky, 28, 11, cIdx === 1 && r === 0 ? pal.cyberGlow : pal.wallWarmLight, pal.outline);
            px(ctx, kx + 3, ky + 3, 18, 2, pal.horizonInk);
            px(ctx, kx + 3, ky + 6, 12, 1, pal.horizonStipple);
        }
    });

    // Counter shelf & glowing Markdown terminal icon
    outlineRect(ctx, left + 4, top + 54, w - 8, 8, pal.wallWarmMid, pal.outline);

    // Striped Graphic Awning (Black & Acid Pistachio / Ivory!)
    for (let i = 0; i < 12; i++) {
        const ax = left - 6 + i * 12;
        outlineRect(ctx, ax, top - 14, 13, 18, i % 2 === 0 ? pal.horizonInk : pal.cyberGlow, pal.outline);
    }

    // Hanging glowing beacons
    const sway = Math.round(Math.sin(time * 2.2));
    [-56, 56].forEach((ox) => {
        px(ctx, cx + ox, top + 4, 1, 5, pal.outline);
        outlineRect(ctx, cx + ox - 4 + sway, top + 9, 9, 11, pal.cyberGlow, pal.outline);
        px(ctx, cx + ox - 2 + sway, top + 11, 5, 7, pal.windowGlowCore);
    });

    // Mat
    outlineRect(ctx, cx - 20, cy + 2, 40, 10, pal.horizonInk, pal.outline);
    px(ctx, cx - 16, cy + 4, 32, 6, hovered ? pal.neonGreen : pal.cyberGlow);
}

// --- BUILDING 5: SIGNAL TOWER & POSTBOX (CONTACT) ---
export function drawSignalTower(ctx, x, y, time, hovered, signalPulse, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);

    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 50, cy - 8, 100, 16);

    if (hovered) {
        px(ctx, cx - 48, cy - 118, 96, 120, pal.cyberGlow);
    }

    // Ground Control Booth
    outlineRect(ctx, cx - 46, cy - 48, 92, 48, pal.wallCoolMid, pal.outline);
    px(ctx, cx - 45, cy - 47, 90, 5, pal.wallWarmLight);
    outlineRect(ctx, cx - 50, cy - 56, 100, 10, pal.horizonInk, pal.outline);
    px(ctx, cx - 48, cy - 54, 96, 2, pal.cyberGlow);

    // Radar Scope Window
    outlineRect(ctx, cx - 36, cy - 36, 30, 22, '#090d0b', pal.outline);
    px(ctx, cx - 34, cy - 34, 26, 18, '#102119');
    const rx = cx - 21 + Math.round(Math.cos(time * 2.5) * 8);
    const ry = cy - 25 + Math.round(Math.sin(time * 2.5) * 6);
    pixelLine(ctx, cx - 21, cy - 25, rx, ry, pal.cyberGlow);
    px(ctx, rx - 1, ry - 1, 3, 3, pal.wallWarmLight);

    // Door
    outlineRect(ctx, cx + 8, cy - 38, 26, 38, pal.roofBlueMid, pal.outline);
    px(ctx, cx + 12, cy - 33, 18, 14, pal.windowGlow);

    // Tall High-Res Lattice Radio Tower
    const base = cy - 56;
    const tipY = base - 74;
    for (let i = 0; i < 72; i += 2) {
        const spread = Math.round(20 * (1 - i / 76));
        px(ctx, cx - spread, base - i, 2, 2, pal.wallWarmLight);
        px(ctx, cx + spread - 1, base - i, 2, 2, pal.wallWarmLight);
        if (i % 12 === 0 && spread > 3) {
            px(ctx, cx - spread, base - i, spread * 2, 2, pal.cyberGlow);
        }
    }
    px(ctx, cx - 1, tipY - 12, 2, 14, pal.wallWarmLight);
    const beaconOn = Math.floor(time * 2.5) % 2 === 0 || signalPulse > 0;
    outlineRect(ctx, cx - 4, tipY - 18, 8, 8, beaconOn ? pal.cyberGlow : pal.horizonStipple, pal.outline);
    if (beaconOn) px(ctx, cx - 2, tipY - 16, 4, 4, pal.windowGlowCore);

    // Expanding pixel radio waves
    const waveCount = signalPulse > 0 ? 3 : 2;
    for (let w = 0; w < waveCount; w++) {
        const prog = (time * (signalPulse > 0 ? 1.8 : 0.7) + w / waveCount) % 1;
        const rad = 12 + prog * (signalPulse > 0 ? 64 : 36);
        const alpha = (1 - prog) * (signalPulse > 0 ? 0.92 : 0.5);
        ctx.fillStyle = `rgba(196, 230, 132, ${alpha})`;
        const steps = 20;
        for (let s = 0; s < steps; s++) {
            const ang = (s / steps) * Math.PI * 2;
            ctx.fillRect(Math.round(cx + Math.cos(ang) * rad), Math.round(tipY - 14 + Math.sin(ang) * rad * 0.65), 2, 2);
        }
    }

    // Mat
    outlineRect(ctx, cx + 6, cy + 2, 30, 10, pal.horizonInk, pal.outline);
    px(ctx, cx + 10, cy + 4, 22, 6, hovered ? pal.neonGreen : pal.cyberGlow);
}

// --- JAPANESE POSTBOX (〒) ---
export function drawPostbox(ctx, x, y, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 8, cy - 3, 16, 6);
    outlineRect(ctx, cx - 3, cy - 14, 6, 14, pal.wallCoolDark, pal.outline);
    outlineRect(ctx, cx - 8, cy - 32, 16, 20, pal.horizonInk, pal.outline);
    px(ctx, cx - 6, cy - 30, 12, 3, pal.cyberGlow);
    px(ctx, cx - 5, cy - 25, 10, 2, pal.wallWarmLight);
    px(ctx, cx - 4, cy - 20, 8, 1, pal.cyberGlow);
    px(ctx, cx - 3, cy - 18, 6, 1, pal.cyberGlow);
    px(ctx, cx, cy - 18, 1, 4, pal.cyberGlow);
}

// --- WOODEN BENCH ---
export function drawBench(ctx, x, y, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 22, cy - 3, 44, 8);
    outlineRect(ctx, cx - 20, cy - 16, 40, 8, pal.wallWarmLight, pal.outline);
    outlineRect(ctx, cx - 20, cy - 8, 40, 6, pal.woodMid, pal.outline);
    px(ctx, cx - 17, cy - 2, 4, 4, pal.outline);
    px(ctx, cx + 13, cy - 2, 4, 4, pal.outline);
}

// --- STREETLAMP ---
export function drawStreetLamp(ctx, x, y, sway, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const sx = Math.round(sway);
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 7, cy - 3, 14, 6);

    if (pal.isNightish) {
        ctx.fillStyle = pal.lampGlow;
        ctx.fillRect(cx - 28, cy - 18, 56, 30);
        ctx.fillRect(cx - 20, cy - 24, 40, 40);
    }

    outlineRect(ctx, cx - 2, cy - 38, 5, 38, pal.horizonInk, pal.outline);
    px(ctx, cx - 1, cy - 36, 1, 34, pal.wallWarmLight);
    outlineRect(ctx, cx - 7 + sx, cy - 48, 14, 12, pal.windowGlow, pal.outline);
    px(ctx, cx - 4 + sx, cy - 45, 8, 6, pal.windowGlowCore);
    outlineRect(ctx, cx - 8 + sx, cy - 51, 16, 4, pal.horizonInk, pal.outline);
}

// --- HIGH-RES PETTABLE PIXEL CAT ---
export function drawCat(ctx, x, y, time, happyTimer, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 9, cy - 3, 18, 6);

    const bob = happyTimer > 0 ? (Math.floor(time * 8) % 2 ? -2 : 0) : 0;
    const tailWag = Math.round(Math.sin(time * (happyTimer > 0 ? 9 : 3)) * 3);
    px(ctx, cx + 6, cy - 10 + tailWag, 5, 3, pal.outline);
    px(ctx, cx + 7, cy - 9 + tailWag, 3, 2, pal.wallWarmLight);

    outlineRect(ctx, cx - 9, cy - 12 + bob, 16, 10, pal.wallWarmLight, pal.outline);
    px(ctx, cx - 6, cy - 10 + bob, 7, 5, pal.horizonInk); // tuxedo/spotted pattern
    outlineRect(ctx, cx - 10, cy - 19 + bob, 12, 10, pal.wallWarmLight, pal.outline);
    px(ctx, cx - 10, cy - 22 + bob, 3, 3, pal.outline);
    px(ctx, cx - 1, cy - 22 + bob, 3, 3, pal.outline);

    if (happyTimer > 0) {
        px(ctx, cx - 7, cy - 15 + bob, 3, 1, pal.outline);
        px(ctx, cx - 3, cy - 15 + bob, 3, 1, pal.outline);
        const hy = cy - 30 - Math.round((1 - Math.min(1, happyTimer / 2)) * 8);
        px(ctx, cx - 5, hy, 3, 3, pal.cyberGlow);
        px(ctx, cx - 1, hy, 3, 3, pal.cyberGlow);
        px(ctx, cx - 4, hy + 2, 5, 2, pal.cyberGlow);
        px(ctx, cx - 2, hy + 4, 2, 2, pal.cyberGlow);
    } else {
        px(ctx, cx - 7, cy - 15 + bob, 2, 3, pal.outline);
        px(ctx, cx - 3, cy - 15 + bob, 2, 3, pal.outline);
        px(ctx, cx - 7, cy - 15 + bob, 1, 1, pal.cyberGlow);
        px(ctx, cx - 3, cy - 15 + bob, 1, 1, pal.cyberGlow);
    }
}

// --- KICKABLE ISOMETRIC DATA CUBE / RESEARCH CONE ---
export function drawKickProp(ctx, prop, pal) {
    const cx = Math.round(prop.x);
    const cy = Math.round(prop.y);
    const bounceY = Math.round(prop.z || 0);

    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 7, cy - 3, 14, 5);

    if (prop.kind === 'cube') {
        const y0 = cy - 14 - bounceY;
        outlineRect(ctx, cx - 7, y0, 14, 14, prop.color || pal.cyberGlow, pal.outline);
        px(ctx, cx - 6, y0 + 1, 12, 3, pal.wallWarmLight);
        px(ctx, cx - 3, y0 + 5, 6, 6, pal.horizonInk);
        px(ctx, cx - 1, y0 + 7, 2, 2, pal.wallWarmLight);
    } else {
        const y0 = cy - 15 - bounceY;
        outlineRect(ctx, cx - 7, cy - 5 - bounceY, 14, 5, pal.cyberGlow, pal.outline);
        outlineRect(ctx, cx - 4, y0 + 4, 8, 7, pal.horizonInk, pal.outline);
        px(ctx, cx - 3, y0 + 6, 6, 3, pal.wallWarmLight);
        outlineRect(ctx, cx - 2, y0, 4, 5, pal.cyberGlow, pal.outline);
    }
}

// --- FISHING TACKLE SIGN ON POND DECK ---
export function drawFishingPost(ctx, x, y, hovered, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 8, cy - 2, 16, 5);
    // Wooden post + tackle bucket
    outlineRect(ctx, cx - 2, cy - 24, 5, 24, pal.woodMid, pal.outline);
    outlineRect(ctx, cx - 9, cy - 26, 18, 12, hovered ? pal.cyberGlow : pal.wallWarmLight, pal.outline);
    // Tiny pixel fish icon on sign
    px(ctx, cx - 5, cy - 22, 6, 4, pal.horizonInk);
    px(ctx, cx + 1, cy - 23, 3, 6, pal.horizonInk);
    px(ctx, cx - 4, cy - 21, 1, 1, pal.cyberGlow);
    // Little pixel tackle bucket beside post
    outlineRect(ctx, cx + 6, cy - 10, 9, 10, pal.wallCoolMid, pal.outline);
    px(ctx, cx + 7, cy - 9, 7, 2, pal.cyberGlow);
}

// --- BEAR FISHING ROD, LINE, BOBBER, BITE ALERT & LEAPING CATCH ---
export function drawFishingRig(ctx, bearX, bearY, fishing, time, pal) {
    if (!fishing || fishing.phase === 'idle') return;
    const out = pal.outline;
    const handX = Math.round(bearX + 10);
    const handY = Math.round(bearY - 14);
    const bend = fishing.phase === 'bite' ? Math.round(Math.sin(time * 28) * 3) : fishing.phase === 'caught' ? -4 : 0;
    const tipX = Math.round(bearX + 18 + bend);
    const tipY = Math.round(bearY - 56 + Math.abs(bend) * 2);

    // Fishing rod (crisp double-pixel shaft)
    pixelLine(ctx, handX, handY, tipX, tipY, out);
    pixelLine(ctx, handX + 1, handY, tipX + 1, tipY, pal.wallWarmLight);
    pixelLine(ctx, handX - 1, handY, tipX - 1, tipY, pal.woodMid);

    const bx = Math.round(fishing.bobberX);
    const by = Math.round(fishing.bobberY);

    if (fishing.phase === 'waiting' || fishing.phase === 'bite') {
        const dip = fishing.phase === 'bite' ? 4 + Math.round(Math.sin(time * 26) * 2) : Math.round(Math.sin(time * 3.5) * 1.5);
        const curY = by + dip;

        // Crisp 1px fishing line from rod tip to bobber
        pixelLine(ctx, tipX, tipY, bx, curY - 3, 'rgba(242, 238, 217, 0.85)');

        // Water ripples around bobber
        const rippleR = fishing.phase === 'bite' ? 6 + ((time * 28) % 14) : 4 + ((time * 8) % 9);
        ctx.fillStyle = fishing.phase === 'bite' ? pal.cyberGlow : pal.waterSparkle;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.fillRect(Math.round(bx + Math.cos(a) * rippleR), Math.round(by + Math.sin(a) * rippleR * 0.5), 2, 1);
        }

        // Bobber float
        outlineRect(ctx, bx - 3, curY - 4, 7, 7, fishing.phase === 'bite' ? pal.cyberGlow : '#f2eed9', out);
        px(ctx, bx - 2, curY - 3, 5, 3, '#d63b47');

        // Bold pixel "!" alert bubble above Bear's head during BITE!
        if (fishing.phase === 'bite') {
            const ay = Math.round(bearY - 54 + Math.sin(time * 20) * 3);
            outlineRect(ctx, bearX - 9, ay - 16, 18, 18, pal.cyberGlow, out);
            px(ctx, bearX - 2, ay - 13, 4, 8, out);
            px(ctx, bearX - 2, ay - 3, 4, 3, out);
        }
    } else if (fishing.phase === 'caught') {
        // Parabolic leap of caught pixel fish from pond to bear!
        const p = Math.min(1, fishing.catchProgress);
        const fx = Math.round(bx + (bearX - bx) * p);
        const fy = Math.round(by + (bearY - 38 - by) * p - Math.sin(p * Math.PI) * 52);

        pixelLine(ctx, tipX, tipY, fx, fy, 'rgba(242, 238, 217, 0.7)');

        // Pixel Catch Sprite
        drawCatchSprite(ctx, fx, fy, fishing.catchItem, time, pal);
    }
}

// --- HIGH-RES PIXEL SPRITES FOR ALL CATCH CATEGORIES + TINY CUTE CTHULHU! ---
export function drawCatchSprite(ctx, x, y, item, time, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const out = pal?.outline || '#070a08';
    const col = item?.color || '#c4e684';
    const sp = item?.sprite || 'fish';

    if (sp === 'cthulhu') {
        // ADORABLE TINY CUTE PIXEL CTHULHU!
        const greenDark = '#1d6b4e';
        const greenMid = '#32a873';
        const greenHi = '#6be6a2';
        const wingCol = '#2a5c54';
        const bob = Math.round(Math.sin((time || 0) * 6));
        const wy = cy + bob;

        // Cute mini bat wings flapping!
        const flap = Math.round(Math.sin((time || 0) * 14) * 2);
        outlineRect(ctx, cx - 15, wy - 5 + flap, 7, 6, wingCol, out);
        px(ctx, cx - 14, wy - 1 + flap, 2, 2, out);
        outlineRect(ctx, cx + 8, wy - 5 + flap, 7, 6, wingCol, out);
        px(ctx, cx + 12, wy - 1 + flap, 2, 2, out);

        // Chubby round elder-god body
        outlineRect(ctx, cx - 8, wy - 1, 16, 10, greenMid, out);
        px(ctx, cx - 5, wy + 1, 10, 6, greenHi); // cute tummy
        // Stubby little feet
        outlineRect(ctx, cx - 6, wy + 8, 5, 4, greenDark, out);
        outlineRect(ctx, cx + 1, wy + 8, 5, 4, greenDark, out);

        // Big round chibi Cthulhu head!
        outlineRect(ctx, cx - 9, wy - 13, 18, 13, greenMid, out);
        px(ctx, cx - 8, wy - 12, 16, 3, greenHi);
        // Big sparkling anime/pixel eyes + rosy cheeks!
        outlineRect(ctx, cx - 7, wy - 9, 5, 5, '#090d0b', out);
        px(ctx, cx - 6, wy - 8, 2, 2, '#ffffff');
        px(ctx, cx - 4, wy - 6, 1, 1, '#c4e684');
        outlineRect(ctx, cx + 2, wy - 9, 5, 5, '#090d0b', out);
        px(ctx, cx + 3, wy - 8, 2, 2, '#ffffff');
        px(ctx, cx + 5, wy - 6, 1, 1, '#c4e684');
        // Rosy blush
        px(ctx, cx - 8, wy - 4, 2, 2, '#ff8fab');
        px(ctx, cx + 6, wy - 4, 2, 2, '#ff8fab');

        // 4 wiggly little cute face tentacles!
        const wig = Math.round(Math.sin((time || 0) * 10));
        [-5, -2, 1, 4].forEach((ox, idx) => {
            const dy = (idx % 2 === 0 ? wig : -wig);
            outlineRect(ctx, cx + ox, wy - 3, 3, 7 + dy, greenDark, out);
            px(ctx, cx + ox + 1, wy - 2, 1, 4 + dy, greenHi);
        });
        return;
    }

    if (sp === 'gear') {
        drawSpokedGear(ctx, cx, cy, 8, (time || 0) * 2.5, col, '#f0e7cf', out);
        return;
    }

    if (sp === 'helix') {
        for (let i = -9; i <= 9; i += 2) {
            const x1 = cx + i;
            const y1 = cy + Math.round(Math.sin(i * 0.45 + (time || 0) * 4) * 5);
            const y2 = cy + Math.round(Math.sin(i * 0.45 + Math.PI + (time || 0) * 4) * 5);
            px(ctx, x1, y1, 3, 3, col);
            px(ctx, x1, y2, 3, 3, '#f0e7cf');
        }
        return;
    }

    if (sp === 'jelly') {
        outlineRect(ctx, cx - 7, cy - 8, 14, 9, col, out);
        px(ctx, cx - 5, cy - 6, 10, 4, '#ffffff');
        [-5, -1, 3].forEach((ox, i) => {
            const w = Math.round(Math.sin((time || 0) * 6 + i) * 2);
            pixelLine(ctx, cx + ox, cy + 1, cx + ox + w, cy + 10, col);
        });
        return;
    }

    if (sp === 'boot') {
        outlineRect(ctx, cx - 5, cy - 9, 8, 13, col, out);
        outlineRect(ctx, cx - 5, cy + 1, 13, 6, col, out);
        px(ctx, cx - 4, cy - 8, 6, 2, '#f0e7cf');
        return;
    }

    if (sp === 'can') {
        outlineRect(ctx, cx - 5, cy - 8, 10, 16, col, out);
        px(ctx, cx - 4, cy - 7, 8, 2, '#f0e7cf');
        px(ctx, cx - 4, cy - 2, 8, 5, '#090d0b');
        px(ctx, cx - 2, cy - 1, 4, 3, '#c4e684');
        return;
    }

    if (sp === 'paper' || sp === 'relic') {
        outlineRect(ctx, cx - 7, cy - 8, 14, 16, col, out);
        px(ctx, cx - 5, cy - 5, 10, 2, out);
        px(ctx, cx - 5, cy - 1, 8, 2, out);
        px(ctx, cx - 5, cy + 3, 9, 2, '#cf5c55');
        return;
    }

    // Default crisp pixel fish (or lanternfish)
    outlineRect(ctx, cx - 8, cy - 5, 15, 10, col, out);
    px(ctx, cx - 6, cy - 3, 10, 3, '#fff6e0');
    px(ctx, cx + 7, cy - 6, 5, 12, out);
    px(ctx, cx + 7, cy - 4, 4, 8, col);
    px(ctx, cx - 5, cy - 2, 2, 2, out);
    px(ctx, cx - 5, cy - 2, 1, 1, '#ffffff');
    if (sp === 'lantern') {
        pixelLine(ctx, cx - 7, cy - 5, cx - 12, cy - 9, '#f0e7cf');
        outlineRect(ctx, cx - 14, cy - 10, 4, 4, '#ffcf70', out);
    }
}

// ==========================================================================
// SYMBOLIC DISCO ELYSIUM PIXEL FEATURES (Thought Orbs, Kineema, Phasmid, Disco Ball & Necktie)
// ==========================================================================

// --- FLOATING DISCO ELYSIUM THOUGHT ORB (Color-coded glowing inspect circle!) ---
export function drawThoughtOrb(ctx, x, y, color, time, hovered, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y + Math.sin(time * 2.6 + x * 0.05) * 3);
    const r = hovered ? 10 : 7;

    // Outer dotted glowing ring
    ctx.fillStyle = color;
    const steps = hovered ? 20 : 14;
    for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2 + time * (hovered ? 1.8 : 0.7);
        const rx = Math.round(cx + Math.cos(a) * r);
        const ry = Math.round(cy + Math.sin(a) * r);
        ctx.fillRect(rx, ry, hovered ? 2 : 1, hovered ? 2 : 1);
    }
    // Inner luminous core
    outlineRect(ctx, cx - 3, cy - 3, 7, 7, color, pal.outline);
    px(ctx, cx - 1, cy - 1, 3, 3, '#fff6e0');
}

// --- COUPRIS KINEEMA (Iconic Retro-Futurist Motor Carriage!) ---
export function drawCouprisKineema(ctx, x, y, time, hovered, radioPulse, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const out = pal.outline;

    // Shadow
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 48, cy - 4, 96, 14);

    if (hovered) {
        px(ctx, cx - 49, cy - 36, 98, 40, '#e0a446');
    }

    // Warm headlight cones spilling forward onto road
    ctx.fillStyle = 'rgba(255, 224, 140, 0.22)';
    ctx.fillRect(cx + 46, cy - 16, 26, 14);
    ctx.fillRect(cx + 58, cy - 19, 22, 20);

    // Lower chassis (weathered ochre & deep petrol-slate trim)
    outlineRect(ctx, cx - 46, cy - 22, 92, 18, '#c9883e', out);
    px(ctx, cx - 44, cy - 20, 88, 4, '#e6b267'); // upper impasto highlight
    px(ctx, cx - 44, cy - 9, 88, 4, '#8c5526');  // lower rust shadow
    // Iconic horizontal chrome strip along flank
    px(ctx, cx - 42, cy - 14, 84, 2, '#f0e7cf');
    px(ctx, cx - 42, cy - 12, 84, 1, '#536469');

    // Teardrop glass cabin
    outlineRect(ctx, cx - 28, cy - 35, 52, 15, '#2b3d42', out);
    px(ctx, cx - 26, cy - 34, 48, 3, '#d9934c'); // ochre roof cap
    // Windshield & side windows with warm interior glow
    outlineRect(ctx, cx - 22, cy - 30, 18, 9, '#5fa8d3', out);
    px(ctx, cx - 20, cy - 29, 10, 4, '#d6f0ff');
    outlineRect(ctx, cx - 1, cy - 30, 20, 9, '#5fa8d3', out);
    px(ctx, cx + 2, cy - 29, 12, 4, '#e8a856'); // warm dashboard glow

    // Headlight & tail light
    outlineRect(ctx, cx + 42, cy - 18, 6, 7, '#fff2cc', out);
    outlineRect(ctx, cx - 48, cy - 18, 5, 6, '#cf5c55', out);

    // Chunky vintage tires + whitewall hubcaps
    [-28, 24].forEach((ox) => {
        outlineRect(ctx, cx + ox - 8, cy - 9, 16, 12, '#14181a', out);
        outlineRect(ctx, cx + ox - 4, cy - 6, 8, 6, '#f0e7cf', out);
        px(ctx, cx + ox - 1, cy - 4, 2, 2, '#536469');
    });

    // Whip radio antenna on roof + waves when tuned
    pixelLine(ctx, cx - 20, cy - 35, cx - 28, cy - 56, '#f0e7cf');
    px(ctx, cx - 29, cy - 58, 3, 3, radioPulse > 0 ? pal.cyberGlow : '#e0a446');
    if (radioPulse > 0) {
        const rad = 6 + ((time * 32) % 24);
        ctx.fillStyle = pal.cyberGlow;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.fillRect(Math.round(cx - 28 + Math.cos(a) * rad), Math.round(cy - 57 + Math.sin(a) * rad * 0.7), 2, 2);
        }
    }
}

// --- THE INSULINDIAN PHASMID (Camouflaged Cryptid Among Pond Reeds!) ---
export function drawPhasmid(ctx, x, y, time, hovered, glowTimer, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const sway = Math.round(Math.sin(time * 1.6) * 2);
    const colMain = hovered || glowTimer > 0 ? '#f0e7cf' : '#85a882';
    const colHi = hovered || glowTimer > 0 ? '#c4e684' : '#b8d4a3';

    // Surrounding pond reeds (camouflage!)
    [-12, -6, 6, 12].forEach((ox, idx) => {
        const rs = Math.round(Math.sin(time * 1.4 + idx) * 1.5);
        pixelLine(ctx, cx + ox, cy + 4, cx + ox + rs, cy - 22 - (idx % 2) * 8, pal.treeLight);
        pixelLine(ctx, cx + ox + 1, cy + 4, cx + ox + 1 + rs, cy - 20 - (idx % 2) * 8, pal.treeDark);
    });

    // Ethereal shimmer halo when interacted with
    if (glowTimer > 0 || hovered) {
        ctx.fillStyle = 'rgba(196, 230, 132, 0.25)';
        ctx.fillRect(cx - 14, cy - 34, 28, 34);
    }

    // Slender Phasmid thorax, stick legs, and delicate antennae
    pixelLine(ctx, cx - 2, cy - 6, cx + sway, cy - 24, colMain);
    pixelLine(ctx, cx - 1, cy - 6, cx + 1 + sway, cy - 24, colHi);
    // 6 delicate jointed stick legs
    pixelLine(ctx, cx - 1, cy - 18, cx - 10, cy - 22, colMain);
    pixelLine(ctx, cx - 10, cy - 22, cx - 13, cy - 10, colMain);
    pixelLine(ctx, cx + 1, cy - 18, cx + 10, cy - 22, colMain);
    pixelLine(ctx, cx + 10, cy - 22, cx + 13, cy - 10, colMain);
    pixelLine(ctx, cx - 1, cy - 12, cx - 9, cy - 10, colMain);
    pixelLine(ctx, cx - 9, cy - 10, cx - 11, cy + 1, colMain);
    pixelLine(ctx, cx + 1, cy - 12, cx + 9, cy - 10, colMain);
    pixelLine(ctx, cx + 9, cy - 10, cx + 11, cy + 1, colMain);
    // Tiny serene head & twin antennae
    outlineRect(ctx, cx - 2 + sway, cy - 29, 6, 5, colHi, pal.outline);
    px(ctx, cx - 1 + sway, cy - 27, 1, 1, pal.outline);
    px(ctx, cx + 2 + sway, cy - 27, 1, 1, pal.outline);
    pixelLine(ctx, cx + sway, cy - 29, cx - 6 + sway, cy - 37, colHi);
    pixelLine(ctx, cx + 2 + sway, cy - 29, cx + 8 + sway, cy - 37, colHi);
}

// --- DISCO BALL & HORRIFIC NECKTIE PLAZA TOTEM ---
export function drawDiscoPost(ctx, x, y, time, hovered, spinTimer, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const out = pal.outline;

    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 12, cy - 3, 24, 7);

    // Cast sparkling disco light motes on the plaza stones!
    const spinSpeed = spinTimer > 0 ? 7 : 2;
    const moteCount = spinTimer > 0 ? 12 : 5;
    const moteCols = ['#e8a856', '#c4e684', '#5fa8d3', '#cf5c55', '#f0e7cf'];
    for (let i = 0; i < moteCount; i++) {
        const a = time * spinSpeed + (i * Math.PI * 2) / moteCount;
        const rad = 14 + (i % 3) * 11;
        const mx = Math.round(cx + Math.cos(a) * rad);
        const my = Math.round(cy + Math.sin(a) * rad * 0.52);
        px(ctx, mx, my, 3, 2, moteCols[i % moteCols.length]);
    }

    // Iron lamppost bracket
    outlineRect(ctx, cx - 2, cy - 52, 5, 52, '#2d3336', out);
    outlineRect(ctx, cx - 2, cy - 52, 22, 4, '#536469', out);

    // Spinning Faceted Mirror Disco Ball hanging at end of arm
    const bx = cx + 15;
    const by = cy - 41;
    px(ctx, bx, cy - 48, 1, 4, '#f0e7cf');
    outlineRect(ctx, bx - 7, by - 7, 15, 15, '#536469', out);
    const facetShift = Math.floor(time * (spinTimer > 0 ? 14 : 4)) % 4;
    for (let fy = -5; fy <= 5; fy += 3) {
        for (let fx = -5; fx <= 5; fx += 3) {
            const bright = (Math.abs(fx + fy) + facetShift) % 3 === 0;
            px(ctx, bx + fx, by + fy, 2, 2, bright ? '#fff6e0' : (fx + fy) % 2 === 0 ? '#5fa8d3' : '#e8a856');
        }
    }

    // Fluttering Horrific Crimson-and-Ochre Necktie knotted on the post!
    const flutter = Math.round(Math.sin(time * 3.2) * 2);
    outlineRect(ctx, cx - 4, cy - 36, 9, 5, '#cf5c55', out); // knot
    outlineRect(ctx, cx - 3 + flutter, cy - 31, 7, 13, '#cf5c55', out);
    // Wild diagonal ochre & lime disco stripes on tie!
    px(ctx, cx - 2 + flutter, cy - 29, 5, 2, '#e0a446');
    px(ctx, cx - 2 + flutter, cy - 25, 5, 2, '#c4e684');
    px(ctx, cx - 2 + flutter, cy - 21, 5, 2, '#e0a446');
    outlineRect(ctx, cx - 2 + flutter, cy - 18, 5, 4, '#a63a35', out);
}

// --- VINTAGE COASTAL TELEPHONE BOOTH (Dial 9× to summon Object a!) ---
export function drawPhoneBooth(ctx, x, y, time, hovered, ringPulse, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const out = pal.outline;
    const vib = ringPulse > 0 ? Math.round(Math.sin(time * 52) * 1.5) : 0;

    // Ground shadow
    ctx.fillStyle = pal.shadow;
    ctx.fillRect(cx - 19, cy - 4, 38, 10);

    // Warm golden glow spill onto pavement
    ctx.fillStyle = ringPulse > 0 ? 'rgba(246, 216, 112, 0.28)' : 'rgba(232, 168, 86, 0.14)';
    ctx.fillRect(cx - 22, cy - 8, 44, 14);

    if (hovered) {
        px(ctx, cx - 18, cy - 62, 36, 63, '#f6d870');
    }

    const bx = cx + vib;
    // Stepped stone plinth
    outlineRect(ctx, bx - 17, cy - 5, 34, 6, '#3c4847', out);
    // Main crimson-ochre / Revachol iron cabinet frame
    outlineRect(ctx, bx - 15, cy - 55, 30, 51, '#9e3b33', out);
    px(ctx, bx - 14, cy - 54, 4, 49, '#c95349'); // sunlit left pillar
    px(ctx, bx + 10, cy - 54, 4, 49, '#69221d'); // shaded right pillar

    // Domed roof & illuminated "TEL" transom box
    outlineRect(ctx, bx - 16, cy - 61, 32, 7, '#7d2c26', out);
    px(ctx, bx - 14, cy - 60, 28, 2, '#d96b59');
    outlineRect(ctx, bx - 11, cy - 58, 22, 5, '#182022', out);
    // Tiny glowing TEL pixel letters
    px(ctx, bx - 8, cy - 57, 4, 1, '#f6d870');
    px(ctx, bx - 7, cy - 56, 2, 2, '#f6d870');
    px(ctx, bx - 2, cy - 57, 4, 3, '#f6d870');
    px(ctx, bx - 1, cy - 56, 3, 1, '#182022');
    px(ctx, bx + 4, cy - 57, 2, 3, '#f6d870');
    px(ctx, bx + 6, cy - 55, 2, 1, '#f6d870');

    // Warm illuminated glass interior
    outlineRect(ctx, bx - 10, cy - 49, 20, 35, '#2b4042', out);
    // Interior warm tungsten gradient
    px(ctx, bx - 9, cy - 48, 18, 14, '#e8c47a');
    px(ctx, bx - 9, cy - 34, 18, 12, '#997c52');
    px(ctx, bx - 9, cy - 22, 18, 7, '#4d443a');
    // Ceiling filament lamp
    px(ctx, bx - 2, cy - 48, 4, 3, '#fff6d6');

    // Hanging payphone box + rotary handset silhouette inside booth
    outlineRect(ctx, bx - 5, cy - 38, 10, 13, '#1a2224', out);
    px(ctx, bx - 3, cy - 36, 6, 4, '#5fa8d3'); // tiny glowing dialer pad
    px(ctx, bx - 3, cy - 30, 3, 2, '#f6d870'); // coin slot
    // Coiled cord & handset
    px(ctx, bx - 7, cy - 37, 2, 8, '#0c0f10');
    px(ctx, bx - 8, cy - 38, 3, 2, '#0c0f10');
    px(ctx, bx - 8, cy - 30, 3, 2, '#0c0f10');

    // Multi-pane glass mullions (classic crossbars)
    px(ctx, bx - 10, cy - 37, 20, 1, '#7d2c26');
    px(ctx, bx - 10, cy - 25, 20, 1, '#7d2c26');
    px(ctx, bx, cy - 49, 1, 35, '#7d2c26');
    // Diagonal glass reflection glint
    px(ctx, bx - 8, cy - 46, 2, 5, 'rgba(255,255,255,0.45)');
    px(ctx, bx + 5, cy - 34, 2, 5, 'rgba(255,255,255,0.3)');

    // Lower solid door kick-panel
    outlineRect(ctx, bx - 10, cy - 13, 20, 8, '#7d2c26', out);
    px(ctx, bx - 8, cy - 11, 16, 4, '#9e3b33');

    // Animated ring waves when dialing!
    if (ringPulse > 0) {
        const waveR = 14 + Math.round(((time * 28) % 18));
        ctx.fillStyle = '#f6d870';
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            px(ctx, bx + Math.cos(a) * waveR, cy - 58 + Math.sin(a) * (waveR * 0.45), 2, 2, '#f6d870');
        }
    }
}

// --- OBJECT a: ZELDA-GODDESS-INSPIRED LUMINOUS MANIFESTATION (Summoned on Call #9!) ---
export function drawObjectAGoddess(ctx, x, y, time, hovered, pal) {
    const cx = Math.round(x);
    const cy = Math.round(y);
    const out = pal.outline;
    const floatY = Math.round(Math.sin(time * 2.4) * 3.5);
    const gy = cy + floatY;

    // Radiant sanctuary ground halo
    ctx.fillStyle = 'rgba(246, 216, 112, 0.24)';
    ctx.fillRect(cx - 20, cy - 5, 40, 10);
    ctx.fillStyle = 'rgba(140, 230, 115, 0.28)';
    ctx.fillRect(cx - 13, cy - 3, 26, 6);

    // Rising golden light motes around the goddess
    for (let i = 0; i < 7; i++) {
        const phase = (time * 0.75 + i * 0.37) % 1;
        const mx = cx + Math.round(Math.sin(time * 2.1 + i * 1.4) * 16);
        const my = cy - 4 - Math.round(phase * 56);
        px(ctx, mx, my, 2, 2, i % 2 === 0 ? '#f6d870' : '#8ce673');
    }

    // Ethereal golden luminous wings / ribbons behind shoulders
    const wingSpan = 1 + Math.round(Math.sin(time * 3.2));
    ctx.fillStyle = 'rgba(246, 216, 112, 0.45)';
    ctx.fillRect(cx - 17 - wingSpan, gy - 36, 9, 14);
    ctx.fillRect(cx + 8 + wingSpan, gy - 36, 9, 14);
    px(ctx, cx - 15 - wingSpan, gy - 34, 6, 9, '#fff6cc');
    px(ctx, cx + 9 + wingSpan, gy - 34, 6, 9, '#fff6cc');

    if (hovered) {
        ctx.fillStyle = 'rgba(246, 216, 112, 0.32)';
        ctx.fillRect(cx - 16, gy - 54, 32, 52);
    }

    // Flowing Ivory & Emerald Sanctuary Gown
    outlineRect(ctx, cx - 10, gy - 20, 20, 15, '#f5f0dc', out); // lower skirt
    px(ctx, cx - 8, gy - 19, 16, 13, '#fff9e8');
    px(ctx, cx - 3, gy - 19, 6, 13, '#4f9e73'); // central emerald sash
    px(ctx, cx - 1, gy - 19, 2, 13, '#f6d870'); // golden trim stripe
    px(ctx, cx - 9, gy - 7, 18, 2, '#f6d870'); // hem trim

    // Upper bodice & golden shoulder mantle
    outlineRect(ctx, cx - 8, gy - 33, 16, 14, '#f5f0dc', out);
    px(ctx, cx - 7, gy - 32, 14, 4, '#3c8562'); // emerald shawl
    px(ctx, cx - 5, gy - 31, 10, 2, '#f6d870'); // golden collar clasp
    px(ctx, cx - 2, gy - 28, 4, 4, '#5ce1e6');  // luminous jewel

    // Prayer-clasped sleeves & glowing hands
    outlineRect(ctx, cx - 12, gy - 29, 5, 9, '#f5f0dc', out);
    outlineRect(ctx, cx + 7, gy - 29, 5, 9, '#f5f0dc', out);
    px(ctx, cx - 3, gy - 24, 6, 3, '#ffe2c2');

    // Long flowing golden hair (behind & framing face)
    outlineRect(ctx, cx - 10, gy - 47, 20, 17, '#e6b84c', out);
    px(ctx, cx - 9, gy - 46, 18, 4, '#fff099');
    px(ctx, cx - 11, gy - 40, 4, 15, '#d4a038');
    px(ctx, cx + 7, gy - 40, 4, 15, '#d4a038');

    // Serene luminous face + pointed Hylian-style silhouette hints
    outlineRect(ctx, cx - 6, gy - 44, 12, 11, '#ffe6cc', out);
    px(ctx, cx - 8, gy - 40, 2, 2, '#ffe6cc');
    px(ctx, cx + 6, gy - 40, 2, 2, '#ffe6cc');
    // Gentle emerald eyes + soft glow
    px(ctx, cx - 4, gy - 39, 2, 3, '#1f6e50');
    px(ctx, cx - 4, gy - 39, 1, 1, '#ffffff');
    px(ctx, cx + 2, gy - 39, 2, 3, '#1f6e50');
    px(ctx, cx + 2, gy - 39, 1, 1, '#ffffff');
    // Golden royal diadem crown
    px(ctx, cx - 6, gy - 46, 12, 2, '#f6d870');
    px(ctx, cx - 1, gy - 48, 2, 3, '#5ce1e6');

    // Floating Golden Borromean / Triforce-like Tri-Triangle Crest hovering above her brow!
    const ty = gy - 61 + Math.round(Math.sin(time * 3.8) * 1.5);
    // Top triangle
    px(ctx, cx - 1, ty - 5, 2, 2, '#fff6b0');
    px(ctx, cx - 3, ty - 3, 6, 2, '#f6d870');
    // Bottom-left triangle
    px(ctx, cx - 4, ty, 2, 2, '#fff6b0');
    px(ctx, cx - 6, ty + 2, 5, 2, '#f6d870');
    // Bottom-right triangle
    px(ctx, cx + 2, ty, 2, 2, '#fff6b0');
    px(ctx, cx + 1, ty + 2, 5, 2, '#f6d870');
}

export function initBomb(): void {
// NS Ray — Atomic chain-reaction background ("Trinity" ambience)
// Canvas animation, no dependencies. Loops a silent, cinematic sequence:
// idle Bohr atoms → criticality → chain reaction → flash → fireball mushroom
// cloud → shockwave → cooldown, then fades back into the starfield.
// Respects prefers-reduced-motion (renders a single calm atom frame).

(() => {
    const canvas = document.getElementById('bombFx') as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;

    const LOOP = 18.0;             // seconds per cycle
    const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---------- deterministic PRNG (identical sky every visit) ----------
    const mulberry32 = (seed: number) => (): number => {
        seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const smoothstep = (a: number, b: number, x: number) => {
        const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
        return t * t * (3 - 2 * t);
    };
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const gauss = (x: number, sigma: number) => Math.exp(-(x * x) / (2 * sigma * sigma));
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

    // ---------- pre-rendered glow sprites ----------
    const makeSprite = (size: number, stops: Array<[number, string]>) => {
        const c = document.createElement('canvas');
        c.width = c.height = size;
        const g = c.getContext('2d') as CanvasRenderingContext2D;
        const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        for (const [offset, color] of stops) grad.addColorStop(offset, color);
        g.fillStyle = grad;
        g.fillRect(0, 0, size, size);
        return c;
    };
    const SP = {
        white:  makeSprite(64, [[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,253,245,0.85)'], [1, 'rgba(255,250,240,0)']]),
        cyan:   makeSprite(64, [[0, 'rgba(235,250,255,1)'], [0.25, 'rgba(190,230,255,0.8)'], [0.6, 'rgba(120,190,255,0.25)'], [1, 'rgba(110,180,255,0)']]),
        yellow: makeSprite(64, [[0, 'rgba(255,252,230,1)'], [0.3, 'rgba(255,225,140,0.85)'], [0.7, 'rgba(255,180,70,0.28)'], [1, 'rgba(255,160,60,0)']]),
        orange: makeSprite(64, [[0, 'rgba(255,235,200,1)'], [0.3, 'rgba(255,160,70,0.8)'], [0.7, 'rgba(220,90,30,0.3)'], [1, 'rgba(200,70,20,0)']]),
        ember:  makeSprite(32, [[0, 'rgba(255,240,210,1)'], [0.35, 'rgba(255,165,60,0.9)'], [1, 'rgba(255,120,30,0)']]),
        deep:   makeSprite(64, [[0, 'rgba(200,90,30,0.9)'], [0.5, 'rgba(140,45,15,0.55)'], [1, 'rgba(110,35,10,0)']]),
        smoke:  makeSprite(128, [[0, 'rgba(24,17,13,0.98)'], [0.55, 'rgba(22,16,12,0.85)'], [1, 'rgba(20,14,11,0)']]),
        glowWide: makeSprite(256, [[0, 'rgba(255,250,235,1)'], [0.35, 'rgba(255,240,215,0.6)'], [0.75, 'rgba(255,225,190,0.12)'], [1, 'rgba(255,220,180,0)']])
    };
    const ringSprite = makeSprite(128, [
        [0.62, 'rgba(160,225,255,0)'],
        [0.74, 'rgba(180,235,255,0.9)'],
        [0.80, 'rgba(150,215,255,0.35)'],
        [0.88, 'rgba(140,210,255,0)']
    ]);
    const ringWarm = makeSprite(128, [
        [0.62, 'rgba(255,225,170,0)'],
        [0.74, 'rgba(255,215,150,0.9)'],
        [0.80, 'rgba(255,190,110,0.35)'],
        [0.88, 'rgba(255,180,100,0)']
    ]);

    // ---------- scene layout ----------
    let w = 0, h = 0, dpr = 1, S = 0;
    const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        w = window.innerWidth; h = window.innerHeight;
        S = Math.min(w, h);
        canvas.width = Math.max(2, Math.floor(w * dpr));
        canvas.height = Math.max(2, Math.floor(h * dpr));
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // ---------- seeded chain-reaction event tree ----------
    const rand = mulberry32(1379);
    const EVENTS = [{ x: 0.50, y: 0.40, t: 2.30, p: -1 }];
    const gen1 = [[0.335, 0.305, 2.66], [0.665, 0.315, 2.74], [0.465, 0.515, 2.79]];
    const gen1idx = gen1.map(([x, y, t]) => { EVENTS.push({ x, y, t, p: 0 }); return EVENTS.length - 1; });
    for (const gi of gen1idx) {
        const parent = EVENTS[gi];
        const kids = 2 + Math.floor(rand() * 2);      // 2–3 children per nucleus
        for (let k = 0; k < kids; k++) {
            const ang = rand() * Math.PI * 2;
            const r = 0.085 + rand() * 0.075;
            const x = Math.min(0.86, Math.max(0.14, parent.x + Math.cos(ang) * r * 1.25));
            const y = Math.min(0.62, Math.max(0.16, parent.y + Math.sin(ang) * r * 1.05));
            EVENTS.push({ x, y, t: parent.t + 0.55 + rand() * 0.35, p: gi });
        }
    }

    // ember field
    const EMBERS = Array.from({ length: 30 }, () => ({
        x0: rand(), vx: (rand() - 0.5) * 0.4,
        rise: 0.30 + rand() * 0.30, drift: rand() * Math.PI * 2,
        speed: 0.75 + rand() * 0.5, size: 1.6 + rand() * 2.2, phase: rand() * Math.PI * 2
    }));

    const drawSprite = (img: HTMLCanvasElement, cx: number, cy: number, size: number, alpha: number) => {
        if (alpha <= 0.004) return;
        ctx.globalAlpha = clamp01(alpha);
        ctx.drawImage(img, cx - size / 2, cy - size / 2, size, size);
    };

    const drawBeam = (x1: number, y1: number, x2: number, y2: number, alpha: number) => {
        if (alpha <= 0.004) return;
        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, `rgba(190,235,255,${0.9 * alpha})`);
        grad.addColorStop(0.7, `rgba(150,215,255,${0.5 * alpha})`);
        grad.addColorStop(1, `rgba(140,210,255,0)`);
        ctx.strokeStyle = grad;
        ctx.lineCap = 'round';
        ctx.globalCompositeOperation = 'lighter';
        for (const [lw, mult] of [[7, 0.22], [3.6, 0.5], [1.6, 1]]) {
            ctx.globalAlpha = mult * alpha;
            ctx.lineWidth = lw;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
        ctx.globalCompositeOperation = 'source-over';
    };

    const atomAt = (ax: number, ay: number, rx: number, electrons: number, t: number, bobPhase: number, alpha: number) => {
        const y = ay * h + Math.sin(t * 0.8 + bobPhase) * 0.012 * h;
        const x = ax * w;
        // nucleus
        drawSprite(SP.cyan, x, y, rx * 2.1, 0.85 * alpha);
        drawSprite(SP.white, x, y, rx * 0.55, 0.95 * alpha);
        // orbit rings (two ellipses)
        ctx.globalAlpha = 0.38 * alpha;
        ctx.strokeStyle = '#8fd8ff';
        ctx.lineWidth = 1.1;
        for (const [ex, ey] of [[rx, rx * 0.36], [rx * 0.72, rx * 0.72]]) {
            ctx.beginPath();
            ctx.ellipse(x, y, ex, ey, -0.42, 0, Math.PI * 2);
            ctx.stroke();
        }
        // electrons
        for (let i = 0; i < electrons; i++) {
            const ang = t * 1.35 + (i * Math.PI * 2) / electrons + bobPhase;
            const exX = x + Math.cos(ang) * rx;
            const exY = y + Math.sin(ang) * rx * 0.36;
            drawSprite(SP.white, exX, exY, 5.5, 0.95 * alpha);
        }
        ctx.globalAlpha = 1;
    };

    // ---------- render one frame ----------
    const render = (t: number) => {
        ctx.clearRect(0, 0, w, h);

        // loop seam fades
        const fadeIn = smoothstep(0, 0.5, t);
        const fadeOut = 1 - smoothstep(15.7, 17.7, t);
        const master = Math.min(fadeIn, fadeOut);
        if (master <= 0.004) return;

        const horizonY = 0.86 * h;

        // ---------- P4 horizon afterglow (warmest right after flash) ----------
        const after = Math.exp(-Math.max(0, t - 6.1) / 2.6) * smoothstep(6.0, 6.25, t);
        if (after > 0.01) {
            ctx.globalCompositeOperation = 'lighter';
            drawSprite(SP.deep, w / 2, horizonY, w * 1.35, 0.55 * after * master);
            drawSprite(SP.orange, w / 2, horizonY, w * 0.62, 0.4 * after * master);
            ctx.globalCompositeOperation = 'source-over';
        }

        // ---------- P0 idle atoms ----------
        const atomAlpha = (1 - smoothstep(4.15, 4.75, t)) * master;
        if (atomAlpha > 0.01) {
            const instability = smoothstep(3.55, 4.6, t);    // flicker ramp before criticality
            const flicker = instability > 0 ? (0.72 + 0.28 * Math.sin(t * 34) * Math.sin(t * 21 + 1.3)) : 1;
            atomAt(0.50, 0.375, S * 0.088, 3, t, 0.0, atomAlpha * flicker);
            atomAt(0.235, 0.225, S * 0.05, 2, t, 2.1, atomAlpha * 0.8);
            atomAt(0.775, 0.235, S * 0.05, 2, t, 4.4, atomAlpha * 0.8);
        }

        // ---------- P1 chain reaction ----------
        if (t > 2.15 && t < 6.4) {
            ctx.globalCompositeOperation = 'lighter';
            for (const ev of EVENTS) {
                const age = t - ev.t;
                if (age < 0 || age > 1.6) continue;
                const x = ev.x * w, y = ev.y * h;
                const born = Math.exp(-age * 4.2);
                // parent beam
                if (ev.p >= 0 && age < 0.55) {
                    const pa = EVENTS[ev.p];
                    drawBeam(pa.x * w, pa.y * h, x, y, clamp01(born * 1.15) * master);
                }
                // newborn flash + residual core
                drawSprite(SP.white, x, y, S * (0.05 + 0.09 * (1 - born) + born * 0.06), clamp01(born) * master);
                drawSprite(SP.cyan, x, y, S * 0.11, (0.75 * (1 - born * 0.25)) * master);
                // expanding ring pulse
                const ringA = Math.exp(-age * 2.6);
                if (ringA > 0.05) drawSprite(ringSprite, x, y, S * (0.05 + age * 0.42), ringA * 0.85 * master);
            }
            ctx.globalCompositeOperation = 'source-over';
        }

        // ---------- P2 flash ----------
        const flashT = t - 6.05;
        const flashTight = gauss(flashT, 0.10);
        const flashBroad = gauss(flashT, 0.34);
        if (flashTight > 0.01 || flashBroad > 0.01) {
            ctx.globalCompositeOperation = 'lighter';
            drawSprite(SP.glowWide, w / 2, 0.44 * h, w * (0.9 + 1.6 * flashBroad), 0.95 * flashBroad * master);
            drawSprite(SP.white, w / 2, 0.44 * h, w * (0.45 + 0.9 * flashTight), flashTight * master);
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = 0.28 * flashTight * master;
            ctx.fillStyle = '#fffdf4';
            ctx.fillRect(0, 0, w, h);
            ctx.globalAlpha = 1;
        }

        // ---------- P3 fireball + mushroom cloud ----------
        if (t > 6.15) {
            const rise = smoothstep(6.35, 9.3, t);
            const heat = clamp01(1.28 - (t - 6.25) / 3.6);            // 1 = white hot … 0 = cold smoke
            const fade = 1 - smoothstep(13.2, 16.2, t);                 // cloud slowly dissolves
            const cyc = fade * master;
            const cx = w / 2;
            const fbcy = lerp(0.685, 0.375, rise) * h;
            const r = (0.115 + 0.135 * rise) * S * (1 + 0.03 * Math.sin(t * 7.3));

            // shockwave ring along the ground
            const swP = clamp01((t - 6.15) / 2.3);
            if (swP > 0 && swP < 1) {
                const ringR = (0.10 + swP * 1.05) * w;
                const ringA = Math.pow(1 - swP, 2) * 0.8;
                ctx.globalAlpha = clamp01(ringA) * master;
                ctx.strokeStyle = '#ffd9a0';
                ctx.lineWidth = 3 + 7 * (1 - swP);
                ctx.beginPath();
                ctx.ellipse(cx, horizonY, ringR, ringR * 0.30, 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
            // scorched ground patch
            const scorch = smoothstep(6.4, 7.6, t) * (1 - smoothstep(13.5, 16.3, t)) * 0.5;
            if (scorch > 0.01) drawSprite(SP.smoke, cx, horizonY + 6, w * 0.9, scorch * master);

            // stem (turbulent column, wobbling)
            const stemTop = fbcy + r * 0.25;
            const stemBot = horizonY + 2;
            const stemW = r * (0.30 + 0.16 * rise);
            const wob = Math.sin(t * 2.1) * S * 0.008 + Math.sin(t * 5.7 + 1.2) * S * 0.004;
            const stemGrad = ctx.createLinearGradient(0, stemTop, 0, stemBot);
            stemGrad.addColorStop(0, `rgba(46,26,14,${0.95 * cyc})`);
            stemGrad.addColorStop(0.35, `rgba(34,20,12,${0.95 * cyc})`);
            stemGrad.addColorStop(1, `rgba(14,9,7,${0.98 * cyc})`);
            ctx.fillStyle = stemGrad;
            ctx.beginPath();
            ctx.moveTo(cx - stemW * 0.62 + wob, stemTop);
            ctx.bezierCurveTo(cx - stemW * (1.05 + 0.1 * Math.sin(t * 3.1)), stemTop + (stemBot - stemTop) * 0.38,
                              cx - stemW * 0.8 + wob * 0.4, stemTop + (stemBot - stemTop) * 0.72,
                              cx - stemW * 1.15, stemBot);
            ctx.lineTo(cx + stemW * 1.15, stemBot);
            ctx.bezierCurveTo(cx + stemW * 0.8 + wob * 0.4, stemTop + (stemBot - stemTop) * 0.72,
                              cx + stemW * (1.05 + 0.1 * Math.cos(t * 2.7)), stemTop + (stemBot - stemTop) * 0.38,
                              cx + stemW * 0.62 + wob, stemTop);
            ctx.closePath();
            ctx.fill();
            // hot glow low on the stem while the fireball lives
            if (heat > 0.05) {
                ctx.globalCompositeOperation = 'lighter';
                drawSprite(SP.orange, cx + wob * 0.5, stemTop + (stemBot - stemTop) * 0.30, stemW * 3.1, 0.5 * heat * cyc);
                ctx.globalCompositeOperation = 'source-over';
            }

            // fireball body (early) — layered additive lobes
            if (heat > 0.02) {
                ctx.globalCompositeOperation = 'lighter';
                drawSprite(SP.deep, cx, fbcy, r * 3.6, 0.8 * heat * cyc);
                // churning lobes orbiting the core
                for (let i = 0; i < 8; i++) {
                    const ang = (i * Math.PI) / 4 + t * 0.42 + Math.sin(t * 1.3 + i) * 0.15;
                    const churnR = r * (0.58 + 0.09 * Math.sin(t * 4.6 + i * 1.9));
                    const lx = cx + Math.cos(ang) * churnR;
                    const ly = fbcy + Math.sin(ang) * churnR * 0.82;
                    const lobeR = r * (0.62 + 0.16 * Math.sin(t * 6.1 + i * 2.9));
                    drawSprite(i % 3 === 0 ? SP.orange : (i % 3 === 1 ? SP.yellow : SP.deep), lx, ly, lobeR * 1.9, 0.62 * heat * cyc);
                }
                drawSprite(SP.yellow, cx, fbcy, r * 2.15, 0.85 * heat * cyc);
                drawSprite(SP.white, cx, fbcy, r * 1.18, 0.9 * heat * heat * cyc);
                ctx.globalCompositeOperation = 'source-over';
            }

            // mushroom cap lobes — start molten, end as dark smoke
            const capY = fbcy - r * 0.18;
            const capLobes: number[][] = [
                [-0.92, 0.16, 0.55], [0.92, 0.16, 0.55],
                [-0.48, -0.22, 0.62], [0.48, -0.22, 0.62],
                [0.0, -0.38, 0.72], [-0.18, -0.05, 0.6], [0.18, -0.05, 0.6]
            ];
            for (const [ox, oy, size] of capLobes) {
                const lx = cx + ox * r;
                const ly = capY + oy * r;
                const lobeSize = r * size * 1.55;
                if (heat > 0.03) drawSprite(SP.orange, lx, ly, lobeSize, 0.75 * heat * cyc);
                drawSprite(SP.smoke, lx, ly, lobeSize, (0.55 + 0.45 * (1 - heat)) * 0.92 * cyc);
            }
            // hot rim under the cap while cooling
            if (heat > 0.03) {
                ctx.globalCompositeOperation = 'lighter';
                drawSprite(SP.orange, cx - r * 0.5, capY + r * 0.34, r * 1.1, 0.5 * heat * cyc);
                drawSprite(SP.orange, cx + r * 0.5, capY + r * 0.34, r * 1.1, 0.5 * heat * cyc);
                ctx.globalCompositeOperation = 'source-over';
            }

            // rising embers
            if (t > 6.3 && t < 12.5) {
                ctx.globalCompositeOperation = 'lighter';
                for (const e of EMBERS) {
                    const et = (t - 6.3) * e.speed;
                    if (et <= 0) continue;
                    const ex = (e.x0 + e.vx * et * 0.16 + Math.sin(t * 2.2 + e.drift) * 0.018) * w;
                    const ey = (0.72 - et * e.rise * 0.16) * h;
                    if (ey < 0.06 * h) continue;
                    const flick = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 11 + e.phase));
                    const fadeE = clamp01((12.5 - t) / 2.2);
                    drawSprite(SP.ember, ex, ey, e.size * 3.1, flick * fadeE * master);
                }
                ctx.globalCompositeOperation = 'source-over';
            }
        }

        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
    };

    // ---------- loop driver ----------
    if (REDUCED) {
        render(2.0);  // one calm frame: idle atoms over the starfield
        return;
    }
    const t0 = performance.now();
    const tick = (now) => {
        const elapsed = (now - t0) / 1000;
        render(elapsed % LOOP);
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
})();
}

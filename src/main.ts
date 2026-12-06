import { Player } from '@gumlet/player.js';

export function initMain(): void {
// NS Ray — site engine
// Starfield + shooting star rendered from a C++ (WebAssembly) simulation.
// See src/particles.cpp — rebuild with the command in that file's header.

// ---------- C++ (WASM) ambience ----------
(async () => {
    const canvas = document.getElementById('stars') as HTMLCanvasElement | null;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    try {
        const response = await fetch('/assets/particles.wasm');
        if (!response.ok) throw new Error('wasm fetch failed: ' + response.status);
        const { instance } = await WebAssembly.instantiate(await response.arrayBuffer(), {});
        const ns: any = instance.exports;

        const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
        let w = 0, h = 0, dpr = 1;

        // pre-rendered soft glow sprite
        const sprite = document.createElement('canvas');
        sprite.width = sprite.height = 32;
        const sctx = sprite.getContext('2d');
        const grad = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        grad.addColorStop(0, 'rgba(220,240,255,1)');
        grad.addColorStop(0.35, 'rgba(170,215,255,0.55)');
        grad.addColorStop(1, 'rgba(170,215,255,0)');
        sctx.fillStyle = grad;
        sctx.fillRect(0, 0, 32, 32);

        const resize = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth; h = window.innerHeight;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            canvas.style.width = w + 'px';
            canvas.style.height = h + 'px';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        window.addEventListener('resize', resize);

        ns.nsray_init(0xC0FFEE);
        const count = ns.nsray_count();

        let last = performance.now();
        const tick = (now: number) => {
            let dt = (now - last) / 1000;
            last = now;
            if (dt > 0.05) dt = 0.05; // tab-switch clamp

            ns.nsray_step(dt);
            ctx.clearRect(0, 0, w, h);

            // stars
            for (let i = 0; i < count; i++) {
                const x = ns.nsray_px(i) * w;
                const y = ns.nsray_py(i) * h;
                const size = ns.nsray_ps(i);
                ctx.globalAlpha = ns.nsray_pa(i);
                const s = size * 6;
                ctx.drawImage(sprite, x - s / 2, y - s / 2, s, s);
            }

            // shooting star
            if (ns.nsray_shoot_active() === 1) {
                const tx = ns.nsray_shoot_x() * w;
                const ty = ns.nsray_shoot_y() * h;
                const tail = ns.nsray_shoot_tail();
                const dx = 0.42 * w * 0.22, dy = -0.30 * h * 0.22;
                const gradLine = ctx.createLinearGradient(tx, ty, tx + dx, ty + dy);
                gradLine.addColorStop(0, 'rgba(235,248,255,' + (0.95 * tail) + ')');
                gradLine.addColorStop(1, 'rgba(235,248,255,0)');
                ctx.globalAlpha = 1;
                ctx.strokeStyle = gradLine;
                ctx.lineWidth = 2.2;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(tx, ty);
                ctx.lineTo(tx + dx, ty + dy);
                ctx.stroke();
                ctx.globalAlpha = tail;
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.arc(tx, ty, 1.9, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.globalAlpha = 1;
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    } catch (err) {
        // C++ engine failed to load — the sky gradient still shows.
        canvas.style.display = 'none';
        console.warn('starfield engine unavailable:', err);
    }
})();

// ---------- Global restrictions (kept as requested) ----------
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('copy', e => e.preventDefault());
document.addEventListener('cut', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('gesturechange', e => e.preventDefault());
document.addEventListener('wheel', e => {
    if (e.ctrlKey) e.preventDefault();   // Ctrl + scroll zoom disabled; normal scrolling stays enabled
}, { passive: false });
// Block page zoom from multi-touch pinch, but NEVER block a single-finger pan:
// e.scale is undefined on normal TouchEvents, so the old check (e.scale !== 1)
// preventDefaulted every touchmove and killed scrolling on touch screens.
document.addEventListener('touchmove', e => {
    if (e.touches && e.touches.length > 1) e.preventDefault();
}, { passive: false });

// ---------- New video — protected Gumlet stream + reference box chrome ----------
(() => {
    const player = document.getElementById('nvPlayer') as HTMLElement | null;
    const frame = document.getElementById('nvFrame') as HTMLIFrameElement | null;
    if (!player || !frame) return;

    const toggleBtns = Array.from(player.querySelectorAll('[data-nv="toggle"]')) as HTMLElement[];
    const muteBtn = player.querySelector('[data-nv="mute"]') as HTMLElement | null;
    const fullBtn = player.querySelector('[data-nv="fullscreen"]') as HTMLElement | null;
    const seekWrap = player.querySelector('.nv-seek') as HTMLElement | null;
    const seekFill = player.querySelector('.nv-seek-fill') as HTMLElement | null;
    const seekKnob = player.querySelector('.nv-seek-knob') as HTMLElement | null;
    const fallback = document.getElementById('nvFallback');

    let api: any = null;
    let duration = 0;
    let currentTime = 0;
    let ready = false;

    const showFallback = () => { if (fallback) fallback.hidden = false; };

    const setSeekUI = (ratio: number) => {
        const pct = Math.max(0, Math.min(1, ratio)) * 100;
        if (seekFill) seekFill.style.width = pct + '%';
        if (seekKnob) seekKnob.style.left = pct + '%';
        if (seekWrap) seekWrap.setAttribute('aria-valuenow', String(Math.round(pct)));
    };

    // Poster/thumbnail state — shown at start and reset again when the video ends.
    const setIdleUI = () => {
        player.classList.add('is-idle', 'is-paused');
        player.classList.remove('is-playing');
        toggleBtns.forEach(b => b.setAttribute('aria-label', 'Play video'));
    };
    const setPlayingUI = (playing: boolean) => {
        player.classList.toggle('is-playing', playing);
        player.classList.toggle('is-paused', !playing);
        if (playing) player.classList.remove('is-idle');
        toggleBtns.forEach(b => b.setAttribute('aria-label', playing ? 'Pause video' : 'Play video'));
    };

    setIdleUI();

    const toggle = () => {
        if (!api) return;
        if (player.classList.contains('is-playing')) {
            api.pause();
        } else {
            // Play once: if the previous run ended, start over from the beginning.
            if (player.classList.contains('is-idle') && currentTime >= duration && duration > 0) {
                currentTime = 0;
                api.setCurrentTime(0);
                setSeekUI(0);
            }
            api.play();
        }
    };

    // Bridge to the protected Gumlet stream — the media file is never exposed
    // to the page, so there is nothing to save or download.
    try {
        api = new Player(frame);
        api.on('ready', () => {
            ready = true;
            if (fallback) fallback.hidden = true;
            // Sound on by default: the video must play with audio, not muted.
            Promise.resolve(api.unmute()).catch(() => {});
            api.on('volumeChange', (e: any) => {
                if (e && typeof e.muted === 'boolean') {
                    player.classList.toggle('is-muted', e.muted);
                }
            });
            api.on('play', () => setPlayingUI(true));
            api.on('pause', () => { if (!player.classList.contains('is-idle')) setPlayingUI(false); });
            api.on('ended', () => {
                // Play once — no looping: reset to the video thumbnail.
                try { api.pause(); } catch {}
                try { api.setCurrentTime(0); } catch {}
                currentTime = 0;
                setSeekUI(0);
                setIdleUI();
            });
            api.on('timeupdate', (e: any) => {
                if (e && typeof e.duration === 'number' && e.duration > 0) duration = e.duration;
                if (e && typeof e.seconds === 'number') currentTime = e.seconds;
                if (duration > 0) setSeekUI(currentTime / duration);
            });
            Promise.resolve(api.getDuration()).then((d: any) => {
                if (typeof d === 'number' && d > 0) duration = d;
            }).catch(() => {});
        });
        window.setTimeout(() => { if (!ready) showFallback(); }, 9000);
    } catch {
        showFallback();
    }

    toggleBtns.forEach(b => b.addEventListener('click', toggle));

    muteBtn && muteBtn.addEventListener('click', () => {
        if (!api) return;
        const muted = player.classList.toggle('is-muted');
        if (muted) api.mute(); else api.unmute();
        muteBtn.setAttribute('aria-label', muted ? 'Unmute video' : 'Mute video');
    });

    if (seekWrap) {
        const seekFromEvent = (e: any) => {
            const rect = seekWrap.getBoundingClientRect();
            const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
            const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
            setSeekUI(ratio);
            if (api && duration > 0) {
                currentTime = ratio * duration;
                api.setCurrentTime(currentTime);
            }
        };
        let seekScrub = false;
        seekWrap.addEventListener('pointerdown', (e: any) => {
            seekScrub = true;
            seekWrap.classList.add('is-scrub');
            seekWrap.setPointerCapture(e.pointerId);
            seekFromEvent(e);
        });
        seekWrap.addEventListener('pointermove', (e: any) => { if (seekScrub) seekFromEvent(e); });
        const endSeek = () => { seekScrub = false; seekWrap.classList.remove('is-scrub'); };
        seekWrap.addEventListener('pointerup', endSeek);
        seekWrap.addEventListener('pointercancel', endSeek);
    }

    fullBtn && fullBtn.addEventListener('click', () => {
        const fsEl = document.fullscreenElement || (document as any).webkitFullscreenElement;
        if (fsEl) {
            (document.exitFullscreen || (document as any).webkitExitFullscreen).call(document);
        } else if (player.requestFullscreen) {
            player.requestFullscreen();
        } else if ((player as any).webkitRequestFullscreen) {
            (player as any).webkitRequestFullscreen();
        }
    });

    player.addEventListener('keydown', (e) => {
        const tag = ((e.target as HTMLElement).tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea') return;
        if (e.code === 'Space' || e.key === 'k') { e.preventDefault(); toggle(); }
        else if (e.key === 'f') { e.preventDefault(); fullBtn && fullBtn.click(); }
        else if (e.key === 'm') { e.preventDefault(); muteBtn && muteBtn.click(); }
        else if (e.key === 'ArrowRight' && api && duration > 0) { e.preventDefault(); currentTime = Math.min(duration, currentTime + 5); api.setCurrentTime(currentTime); setSeekUI(currentTime / duration); }
        else if (e.key === 'ArrowLeft' && api && duration > 0) { e.preventDefault(); currentTime = Math.max(0, currentTime - 5); api.setCurrentTime(currentTime); setSeekUI(currentTime / duration); }
    });
})();

// ---------- Hamburger menu ----------
(() => {
    const btn = document.getElementById('hamburgerBtn') as HTMLButtonElement | null;
    const menu = document.getElementById('hamburgerMenu') as HTMLElement | null;
    if (!btn || !menu) return;

    const setOpen = (open: boolean) => {
        menu.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        btn.classList.toggle('is-open', open);
    };

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(Boolean(menu.hidden));
    });

    menu.addEventListener('click', (e) => {
        if ((e.target as HTMLElement | null)?.closest('a')) {
            setOpen(false);
        }
    });

    window.addEventListener('pageshow', () => setOpen(false));

    document.addEventListener('click', (e) => {
        if (!menu.hidden && !menu.contains(e.target as Node) && !btn.contains(e.target as Node)) {
            setOpen(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.hidden) {
            setOpen(false);
            btn.focus();
        }
    });
})();

// ---------- External link redirect confirmation overlay ----------
(() => {
    let pendingUrl: string | null = null;
    let pendingBlank = true;

    const overlay = document.createElement('div');
    overlay.className = 'ext-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'External website redirect notice');
    overlay.hidden = true;
    overlay.innerHTML = `
        <div class="ext-dialog">
            <p class="ext-body">You are being redirected to an external website. Please note that <a class="ext-site-link" href="https://nsray.vercel.app" target="_blank" rel="noopener noreferrer">Nabajit Shivam Ray (NS Ray)</a> is not responsible for external websites content &amp; privacy policies.</p>
            <div class="ext-actions">
                <button type="button" class="ext-btn" data-ext="ok">Okay</button>
                <button type="button" class="ext-btn" data-ext="cancel">Cancel</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);

    const okBtn = overlay.querySelector('[data-ext="ok"]') as HTMLButtonElement;
    const cancelBtn = overlay.querySelector('[data-ext="cancel"]') as HTMLButtonElement;

    const close = () => {
        overlay.hidden = true;
        pendingUrl = null;
        document.documentElement.classList.remove('ext-open');
        document.body.classList.remove('ext-open');
    };

    const open = (url: string, blank: boolean) => {
        pendingUrl = url;
        pendingBlank = blank;
        overlay.hidden = false;
        document.documentElement.classList.add('ext-open');
        document.body.classList.add('ext-open');
        okBtn.focus();
    };

    okBtn.addEventListener('click', () => {
        const url = pendingUrl;
        const blank = pendingBlank;
        close();
        if (!url) return;
        if (blank) window.open(url, '_blank', 'noopener,noreferrer');
        else window.location.href = url;
    });

    cancelBtn.addEventListener('click', close);

    document.addEventListener('click', (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const link = (e.target as HTMLElement | null)?.closest('a[href]') as HTMLAnchorElement | null;
        if (!link || overlay.contains(link)) return;
        const href = link.getAttribute('href') || '';
        if (!/^https?:\/\//i.test(href)) return;
        try {
            const target = new URL(href, window.location.href);
            if (target.origin === window.location.origin) return;
            e.preventDefault();
            open(target.href, link.target === '_blank');
        } catch {}
    });
})();
}

import { useEffect, useRef } from 'react';
import { useThemeToggle } from '../app/ThemeToggleProvider';

/**
 * Pure CSS/canvas background — no Three.js blobs.
 * Light mode : soft dot-grid + diagonal gradient wash
 * Dark mode  : deep dark with subtle glowing mesh lines + floating particles
 */
const HeroBackground3D = () => {
    const { darkMode } = useThemeToggle();
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animId;
        let w, h;

        const resize = () => {
            w = canvas.width  = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        // Particles
        const COUNT = 55;
        const particles = Array.from({ length: COUNT }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: Math.random() * 1.8 + 0.4,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            opacity: Math.random() * 0.5 + 0.15,
        }));

        const draw = () => {
            ctx.clearRect(0, 0, w, h);

            if (darkMode) {
                // ── Dark background ──
                const bg = ctx.createLinearGradient(0, 0, w, h);
                bg.addColorStop(0, '#08101f');
                bg.addColorStop(0.5, '#0a1628');
                bg.addColorStop(1, '#06100e');
                ctx.fillStyle = bg;
                ctx.fillRect(0, 0, w, h);

                // Dot grid
                const spacing = 38;
                for (let x = spacing / 2; x < w; x += spacing) {
                    for (let y = spacing / 2; y < h; y += spacing) {
                        ctx.beginPath();
                        ctx.arc(x, y, 0.9, 0, Math.PI * 2);
                        ctx.fillStyle = 'rgba(96,165,250,0.12)';
                        ctx.fill();
                    }
                }

                // Glow blobs — very subtle
                const drawBlob = (cx, cy, r, color) => {
                    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
                    g.addColorStop(0, color);
                    g.addColorStop(1, 'transparent');
                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(cx, cy, r, 0, Math.PI * 2);
                    ctx.fill();
                };
                drawBlob(w * 0.15, h * 0.25, 320, 'rgba(37,99,235,0.09)');
                drawBlob(w * 0.85, h * 0.65, 280, 'rgba(124,58,237,0.08)');
                drawBlob(w * 0.5,  h * 0.5,  200, 'rgba(5,150,105,0.05)');

                // Particles
                particles.forEach(p => {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(147,197,253,${p.opacity})`;
                    ctx.fill();
                    p.x += p.vx; p.y += p.vy;
                    if (p.x < 0) p.x = w;
                    if (p.x > w) p.x = 0;
                    if (p.y < 0) p.y = h;
                    if (p.y > h) p.y = 0;
                });

            } else {
                // ── Light background ──
                const bg = ctx.createLinearGradient(0, 0, w * 0.5, h);
                bg.addColorStop(0, '#f0f4ff');
                bg.addColorStop(0.6, '#f8faff');
                bg.addColorStop(1, '#f3f0ff');
                ctx.fillStyle = bg;
                ctx.fillRect(0, 0, w, h);

                // Dot grid
                const spacing = 36;
                for (let x = spacing / 2; x < w; x += spacing) {
                    for (let y = spacing / 2; y < h; y += spacing) {
                        ctx.beginPath();
                        ctx.arc(x, y, 0.8, 0, Math.PI * 2);
                        ctx.fillStyle = 'rgba(37,99,235,0.11)';
                        ctx.fill();
                    }
                }

                // Very soft glow zones
                const drawBlob = (cx, cy, r, color) => {
                    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
                    g.addColorStop(0, color);
                    g.addColorStop(1, 'transparent');
                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(cx, cy, r, 0, Math.PI * 2);
                    ctx.fill();
                };
                drawBlob(w * 0.08, h * 0.15, 380, 'rgba(37,99,235,0.055)');
                drawBlob(w * 0.9,  h * 0.7,  300, 'rgba(124,58,237,0.04)');
            }

            animId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
        };
    }, [darkMode]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0, left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0,
                pointerEvents: 'none',
            }}
        />
    );
};

export default HeroBackground3D;

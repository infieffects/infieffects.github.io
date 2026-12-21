import React, { useEffect, useRef } from 'react';

export default function ManifoldCanvas({ mode = 'surface' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };
    let tick = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);

    const draw = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      const isTransit = mode === 'transit';
      const cols = Math.max(10, Math.floor(width / 82));
      const rows = Math.max(6, Math.floor(height / 72));
      const spacingX = width / Math.max(1, cols - 1);
      const spacingY = height / Math.max(1, rows - 1);

      // Extremely subtle occasional phase tear in surface mode (1-2 frames every ~10 seconds)
      const phaseGlitch = !isTransit && Math.sin(tick * 0.7) > 0.996;

      const points = [];
      for (let r = 0; r < rows; r++) {
        const rowPts = [];
        for (let c = 0; c < cols; c++) {
          let x = c * spacingX;
          let y = r * spacingY;
          const wave =
            Math.sin(c * 0.45 + tick * (isTransit ? 1.8 : 0.85)) *
              Math.cos(r * 0.45 + tick * (isTransit ? 1.2 : 0.6)) *
              (isTransit ? 14 : 9);
          y += wave;

          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.hypot(dx, dy);
          const radius = isTransit ? 220 : 170;
          if (dist < radius && dist > 0.1) {
            const force = (1 - dist / radius) * (isTransit ? 28 : 16);
            // Subtle spatial folding pull toward pointer
            x += (dx / dist) * force * 0.55;
            y += (dy / dist) * force * 0.55;
          }

          if (phaseGlitch && r === Math.floor(rows / 2)) {
            x += 12;
          }

          rowPts.push({ x, y });
        }
        points.push(rowPts);
      }

      ctx.lineWidth = isTransit ? 1 : 0.85;
      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const p = points[r][c];
          if (c === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = isTransit
          ? 'rgba(56, 189, 248, 0.16)'
          : phaseGlitch
          ? 'rgba(14, 165, 233, 0.28)'
          : 'rgba(15, 23, 42, 0.065)';
        ctx.stroke();
      }

      for (let c = 0; c < cols; c++) {
        ctx.beginPath();
        for (let r = 0; r < rows; r++) {
          const p = points[r][c];
          if (r === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = isTransit
          ? 'rgba(244, 63, 94, 0.11)'
          : 'rgba(15, 23, 42, 0.045)';
        ctx.stroke();
      }

      // Draw focal manifold ring on the right side
      const cx = width * (isTransit ? 0.5 : 0.78);
      const cy = height * (isTransit ? 0.36 : 0.48);
      const baseR = Math.min(width, height) * (isTransit ? 0.24 : 0.27);
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const rx = baseR * (0.72 + i * 0.18);
        const ry = rx * (0.48 + Math.sin(tick * 0.5 + i) * 0.08);
        ctx.ellipse(
          cx,
          cy,
          rx,
          ry,
          tick * (i % 2 === 0 ? 0.18 : -0.14) + i * 0.8,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = isTransit
          ? i === 2
            ? 'rgba(244, 63, 94, 0.35)'
            : 'rgba(56, 189, 248, 0.28)'
          : phaseGlitch
          ? 'rgba(14, 165, 233, 0.38)'
          : 'rgba(15, 23, 42, 0.11)';
        ctx.lineWidth = isTransit ? 1.3 : 1;
        ctx.stroke();
      }

      // Siphon pulse nodes
      for (let r = 1; r < rows - 1; r += 2) {
        for (let c = 1; c < cols - 1; c += 3) {
          const p = points[r][c];
          const pulse = (Math.sin(tick * 2.2 + r + c) + 1) * 0.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, isTransit ? 1.8 + pulse : 1.3, 0, Math.PI * 2);
          ctx.fillStyle = isTransit
            ? `rgba(56, 189, 248, ${0.25 + pulse * 0.55})`
            : `rgba(15, 23, 42, ${0.08 + pulse * 0.12})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className="manifold-canvas" aria-hidden="true" />;
}

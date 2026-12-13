'use client'

import { useEffect, useRef } from "react";

function drawJet(ctx, cx, cy, scale, blurOffset = 0, alpha = 1) {
  ctx.save();
  ctx.translate(cx - blurOffset, cy);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  const metal = ctx.createLinearGradient(-110, -28, 92, 30);
  metal.addColorStop(0, "#5d6671");
  metal.addColorStop(0.25, "#edf2f4");
  metal.addColorStop(0.44, "#7d8793");
  metal.addColorStop(0.58, "#ffffff");
  metal.addColorStop(1, "#3f4854");

  const canopy = ctx.createLinearGradient(22, -22, 58, -6);
  canopy.addColorStop(0, "#061928");
  canopy.addColorStop(0.45, "#2de2ff");
  canopy.addColorStop(1, "#eaffff");

  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // Motion-smeared shadow under the airframe.
  ctx.globalAlpha = alpha * 0.18;
  ctx.fillStyle = "#111827";
  ctx.beginPath();
  ctx.ellipse(-10, 22, 108, 13, -0.02, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = alpha;

  // Rear stabilizers.
  ctx.fillStyle = "#737d88";
  ctx.strokeStyle = "rgba(25, 31, 40, 0.45)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-78, -9);
  ctx.lineTo(-118, -43);
  ctx.lineTo(-70, -26);
  ctx.lineTo(-30, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-80, 11);
  ctx.lineTo(-118, 42);
  ctx.lineTo(-68, 25);
  ctx.lineTo(-28, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Main wings.
  ctx.fillStyle = metal;
  ctx.beginPath();
  ctx.moveTo(-30, -7);
  ctx.lineTo(-88, -67);
  ctx.lineTo(8, -29);
  ctx.lineTo(42, -8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-32, 8);
  ctx.lineTo(-92, 66);
  ctx.lineTo(8, 28);
  ctx.lineTo(45, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Fuselage.
  ctx.fillStyle = metal;
  ctx.beginPath();
  ctx.moveTo(-126, -19);
  ctx.bezierCurveTo(-62, -33, 24, -31, 116, -6);
  ctx.quadraticCurveTo(138, 0, 116, 7);
  ctx.bezierCurveTo(24, 32, -62, 33, -126, 19);
  ctx.quadraticCurveTo(-145, 0, -126, -19);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Nose highlight.
  const noseGlow = ctx.createLinearGradient(62, -7, 135, 4);
  noseGlow.addColorStop(0, "rgba(255,255,255,0)");
  noseGlow.addColorStop(0.65, "rgba(255,255,255,0.72)");
  noseGlow.addColorStop(1, "rgba(255,255,255,0.1)");
  ctx.fillStyle = noseGlow;
  ctx.beginPath();
  ctx.moveTo(48, -7);
  ctx.quadraticCurveTo(92, -9, 125, -2);
  ctx.quadraticCurveTo(93, 7, 48, 7);
  ctx.closePath();
  ctx.fill();

  // Canopy.
  ctx.fillStyle = canopy;
  ctx.beginPath();
  ctx.moveTo(18, -17);
  ctx.bezierCurveTo(31, -35, 63, -28, 75, -8);
  ctx.bezierCurveTo(54, -8, 35, -8, 18, -17);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Engine ring.
  const engine = ctx.createRadialGradient(-134, 0, 4, -134, 0, 22);
  engine.addColorStop(0, "#fff7ad");
  engine.addColorStop(0.35, "#ff8a1c");
  engine.addColorStop(0.8, "#48130d");
  engine.addColorStop(1, "#161616");
  ctx.fillStyle = engine;
  ctx.beginPath();
  ctx.ellipse(-133, 0, 17, 21, 0, 0, Math.PI * 2);
  ctx.fill();

  // Thin metallic specular streaks.
  ctx.globalAlpha = alpha * 0.7;
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-48, -15);
  ctx.bezierCurveTo(10, -20, 62, -15, 104, -4);
  ctx.stroke();
  ctx.globalAlpha = alpha;

  ctx.restore();
}

function drawAfterburner(ctx, x, y, t, intensity) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  for (let i = 0; i < 7; i += 1) {
    const pulse = Math.sin(t * 0.011 + i * 1.7) * 0.5 + 0.5;
    const length = 120 + i * 19 + pulse * 30;
    const width = 16 + i * 4 + pulse * 10;
    const gradient = ctx.createLinearGradient(x, y, x - length, y);
    gradient.addColorStop(0, `rgba(255,255,235,${0.9 * intensity})`);
    gradient.addColorStop(0.16, `rgba(101,220,255,${0.7 * intensity})`);
    gradient.addColorStop(0.42, `rgba(255,128,28,${0.42 * intensity})`);
    gradient.addColorStop(0.78, `rgba(255,42,5,${0.13 * intensity})`);
    gradient.addColorStop(1, "rgba(255,42,5,0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(x, y - 9);
    ctx.bezierCurveTo(x - length * 0.28, y - width, x - length * 0.72, y - width * 0.66, x - length, y);
    ctx.bezierCurveTo(x - length * 0.72, y + width * 0.66, x - length * 0.28, y + width, x, y + 9);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

function drawHeatDistortion(ctx, w, h, cx, cy, t) {
  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.globalCompositeOperation = "screen";

  for (let i = 0; i < 22; i += 1) {
    const x = cx - 170 - i * 13 + Math.sin(t * 0.006 + i) * 8;
    const y = cy + Math.sin(t * 0.014 + i * 0.9) * 19;
    const r = 18 + Math.sin(t * 0.01 + i) * 8;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, "rgba(255,255,255,0.9)");
    gradient.addColorStop(0.45, "rgba(125,211,252,0.25)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.9, r * 0.55, Math.sin(t * 0.004 + i) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wavy slice offsets read as hot air shimmer.
  ctx.globalAlpha = 0.08;
  for (let i = 0; i < 9; i += 1) {
    const sy = Math.max(0, cy - 34 + i * 8);
    const offset = Math.sin(t * 0.018 + i) * 8;
    ctx.drawImage(ctx.canvas, 0, sy, w, 4, offset, sy, w, 4);
  }

  ctx.restore();
}

export default function FighterJetCanvas({ onActivate }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    let animationId = 0;
    let running = true;

    const render = (time) => {
      if (!running) {
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = rect.width;
      const h = rect.height;
      const cx = w * 0.55 + Math.sin(time * 0.042) * 1.8 + Math.sin(time * 0.19) * 0.65;
      const cy = h * 0.48 + Math.sin(time * 0.031) * 1.4 + Math.cos(time * 0.16) * 0.5;
      const scale = Math.min(w / 440, h / 190, 1.15);

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);

      // Depth layers: far atmosphere and high-speed streaks travel left while the camera holds the jet.
      for (let i = 0; i < 42; i += 1) {
        const depth = (i % 7) / 7;
        const speed = 0.34 + depth * 1.4;
        const x = (w - ((time * speed + i * 61) % (w + 220))) + 80;
        const y = (i * 37 + Math.sin(time * 0.002 + i) * 20) % h;
        const len = 44 + depth * 160;
        ctx.strokeStyle = `rgba(80,100,125,${0.05 + depth * 0.1})`;
        ctx.lineWidth = 0.6 + depth * 1.8;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - len, y + Math.sin(i) * 2);
        ctx.stroke();
      }

      // Contrails peel off behind the wings.
      ctx.save();
      ctx.globalAlpha = 0.36;
      ctx.lineCap = "round";
      for (let rail = -1; rail <= 1; rail += 2) {
        for (let i = 0; i < 9; i += 1) {
          const drift = (time * 0.22 + i * 30) % 310;
          const y = cy + rail * (38 + i * 1.2) + Math.sin(time * 0.01 + i) * 5;
          const gradient = ctx.createLinearGradient(cx - 70 - drift, y, cx - 250 - drift, y);
          gradient.addColorStop(0, "rgba(210,225,238,0.42)");
          gradient.addColorStop(1, "rgba(210,225,238,0)");
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2.5 + i * 0.25;
          ctx.beginPath();
          ctx.moveTo(cx - 70 - drift * 0.12, y);
          ctx.bezierCurveTo(cx - 120 - drift, y + rail * 6, cx - 205 - drift, y - rail * 4, cx - 310 - drift, y + rail * 12);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Motion blur silhouettes.
      for (let i = 5; i >= 1; i -= 1) {
        drawJet(ctx, cx, cy, scale, i * (10 + i * 2), 0.035 * i);
      }

      drawAfterburner(ctx, cx - 132 * scale, cy, time, 1);
      drawHeatDistortion(ctx, w, h, cx, cy, time);
      drawJet(ctx, cx, cy, scale, 0, 1);

      // Cinematic lens shimmer and a tiny shake-vignette.
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const flare = ctx.createRadialGradient(cx + 38 * scale, cy - 18 * scale, 0, cx + 38 * scale, cy - 18 * scale, 160 * scale);
      flare.addColorStop(0, "rgba(255,255,255,0.33)");
      flare.addColorStop(0.24, "rgba(125,211,252,0.16)");
      flare.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = flare;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      running = false;
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onActivate?.();
    }
  };

  return (
    <canvas
      ref={canvasRef}
      className="fighter-canvas"
      role="button"
      tabIndex={0}
      aria-label="Open the black hole animation"
      title="Black Hole"
      onClick={onActivate}
      onKeyDown={handleKeyDown}
    />
  );
}

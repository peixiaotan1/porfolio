(() => {
  const canvas = document.querySelector("canvas");
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return;

  const tau = Math.PI * 2;
  const tilt = -0.18;
  const horizon = 0.99;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const diskColors = ["#b14d2d", "#ff8950", "#ffc388", "#fff0d5"];
  const jetColors = ["#426793", "#688eb8", "#91ccec", "#dbf5ff"];
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

  function randomFrom(seed) {
    return () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  const random = randomFrom(104729);
  let width, height, scale, pixelRatio, sky, rearDisk, frontDisk, rim, jetLight;
  let lastTime = 0;
  let time = 0;
  let frameId = 0;

  function surface() {
    const layer = document.createElement("canvas");
    layer.width = canvas.width;
    layer.height = canvas.height;
    const ctx = layer.getContext("2d");
    ctx.scale(pixelRatio, pixelRatio);
    return ctx;
  }

  function local(ctx) {
    ctx.translate(width / 2, height * 0.5);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);
  }

  function haze(ctx, x, y, radius, color, squash) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, squash);
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, "transparent");
    ctx.fillStyle = gradient;
    ctx.fillRect(-radius, -radius, 2 * radius, 2 * radius);
    ctx.restore();
  }

  function paintSky() {
    const ctx = surface();
    ctx.fillStyle = "#05060b";
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    local(ctx);
    haze(ctx, 0, 0, 5.6, "rgba(83,42,34,.19)", 0.58);
    haze(ctx, 0, 0, 1.68, "rgba(133,74,52,.19)", 1);
    ctx.restore();

    const sample = randomFrom(87512);
    const count = Math.round(105 + width * height / 5500);
    for (let i = 0; i < count; i += 1) {
      const x = sample() * width;
      const y = sample() * height;
      const dx = x - width / 2;
      const dy = y - height / 2;
      const distance = Math.hypot(dx, dy) / scale;
      if (distance < 1.04) continue;
      const deflection = 1 + 0.13 / (distance * distance);
      const size = 0.42 + sample() ** 5 * 1.4;
      ctx.globalAlpha = 0.15 + sample() ** 2 * 0.52;
      ctx.fillStyle = i % 3 === 0 ? "#e6c3a3" : "#aec6e2";
      ctx.fillRect(width / 2 + dx * deflection, height / 2 + dy * deflection, size, size);
    }
    return ctx.canvas;
  }

  // Lift the far half of the disk into a lensed arc and reflect a fainter image below it.
  function diskY(radius, sine, image) {
    if (image === 1) return (1 + 0.24 * Math.exp(-0.7 * (radius - 1.1))) * -sine;
    const bend = sine < 0 ? 1.10 * Math.exp(-0.91 * (radius - 1.12)) * -sine : 0;
    return radius * sine * 0.25 - bend;
  }

  function soften(layer, amount, strength) {
    const ctx = surface();
    ctx.filter = `blur(${amount * pixelRatio}px)`;
    ctx.globalAlpha = strength;
    ctx.drawImage(layer, 0, 0, width, height);
    ctx.filter = "none";
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "lighter";
    ctx.drawImage(layer, 0, 0, width, height);
    return ctx.canvas;
  }

  function paintDisk(front) {
    const ctx = surface();
    local(ctx);
    ctx.globalCompositeOperation = "lighter";
    const sample = randomFrom(front ? 7489 : 25537);
    const count = front ? 680 : 730;

    for (let i = 0; i < count; i += 1) {
      const radius = 1.10 + 3.40 * sample() ** 1.74;
      const image = !front && i % 5 === 0 ? 1 : 0;
      const heat = Math.exp(-1.20 * (radius - 1.1));
      const start = (front ? 0 : Math.PI) + sample() * Math.PI;
      const end = Math.min(front ? Math.PI : tau, start + 0.10 + sample() * 1.2);
      const wave = sample() * tau;
      const side = (1 - Math.cos((start + end) / 2)) * 0.5;
      const band = 0.57 + 0.43 * Math.cos(18 * radius + 0.4 * Math.sin(wave));
      const color = clamp(Math.floor(heat * 3.8 + sample() ** 3), 0, 3);
      ctx.strokeStyle = diskColors[color];
      ctx.globalAlpha = (0.022 + heat * 0.050) * (0.42 + side * 0.67) * (0.36 + band * 0.64) * (image ? 0.33 : 1);
      ctx.lineWidth = (0.52 + sample() * 1.75) / scale;
      ctx.beginPath();
      const segments = Math.ceil((end - start) * 29);
      for (let j = 0; j <= segments; j += 1) {
        const angle = start + (end - start) * (j / segments);
        const ripple = 0.033 * Math.sin(angle * 7 + wave + radius * 9) + 0.013 * Math.sin(angle * 19 + wave);
        const r = radius + ripple;
        const x = r * Math.cos(angle) * (image ? 0.87 : 1);
        const y = diskY(r, Math.sin(angle), image) + 0.017 * Math.sin(angle * 4 + wave);
        if (j === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      if (i % 4 === 0) {
        ctx.strokeStyle = heat > 0.46 ? "#de7542" : "#9c413d";
        ctx.globalAlpha *= 0.55;
        ctx.lineWidth = (3.5 + 3.3 * heat) / scale;
        ctx.stroke();
      }
    }

    return soften(ctx.canvas, Math.max(2, scale * 0.074), front ? 0.68 : 0.77);
  }

  function paintRim() {
    const ctx = surface();
    local(ctx);
    for (let band = 0; band < 4; band += 1) {
      for (let i = 0; i < 128; i += 1) {
        const angle = i * tau / 128;
        const brightness = 0.13 + 0.87 * (0.5 + 0.5 * Math.cos(angle + 1.96)) ** 1.7;
        ctx.globalAlpha = brightness * [0.76, 0.43, 0.19, 0.075][band];
        ctx.strokeStyle = band === 0 ? "#fff4dc" : "#f39b5d";
        ctx.lineWidth = (0.85 + band * 0.43) / scale;
        ctx.beginPath();
        ctx.arc(0, 0, horizon + 0.015 + band * 0.019, angle, angle + tau / 124);
        ctx.stroke();
      }
    }
    return soften(ctx.canvas, Math.max(1.4, scale * 0.034), 0.92);
  }

  function paintJetLight() {
    const ctx = surface();
    local(ctx);
    ctx.globalCompositeOperation = "lighter";
    for (const pole of [-1, 1]) {
      haze(ctx, 0, pole * 1.29, 0.28, "rgba(127,195,247,.28)", 1.75);
      haze(ctx, pole * 0.052, pole * 1.88, 0.43, "rgba(61,111,175,.15)", 2.4);
      haze(ctx, pole * 0.11, pole * 2.88, 0.44, "rgba(63,108,164,.09)", 2.8);
      const gradient = ctx.createLinearGradient(0, pole * 0.9, 0, pole * 5.8);
      gradient.addColorStop(0, "rgba(145,211,255,.21)");
      gradient.addColorStop(0.18, "rgba(95,161,223,.13)");
      gradient.addColorStop(1, "rgba(57,106,169,0)");
      ctx.strokeStyle = gradient;
      for (let i = -3; i <= 3; i += 1) {
        ctx.lineWidth = (0.7 + (3 - Math.abs(i)) * 0.38) / scale;
        ctx.beginPath();
        ctx.moveTo(i * 0.021, pole * 0.91);
        ctx.bezierCurveTo(i * 0.015, pole * 1.8, i * 0.12 + pole * 0.15, pole * 3.8, i * 0.20 + pole * 0.11, pole * 5.9);
        ctx.stroke();
      }
    }
    return soften(ctx.canvas, Math.max(2, scale * 0.060), 0.81);
  }

  function seedOrbit(particle, initial) {
    particle.radius = initial ? 1.02 + 3.6 * random() ** 1.7 : 1.54 + random() ** 1.58 * 3.08;
    particle.angle = random() * tau;
    particle.height = (random() - 0.5) * (0.039 + 0.074 * random());
    particle.drag = 0.35 + random();
    particle.phase = random() * tau;
    particle.spark = random();
  }

  const orbiters = Array.from({ length: 1740 }, () => {
    const particle = {};
    seedOrbit(particle, true);
    return particle;
  });

  function seedJet(particle, initial) {
    particle.life = 1.5 + random() * 2.5;
    particle.speed = 0.62 + random() * 0.94;
    particle.phase = random() * tau;
    particle.spread = (random() - 0.5) * 2.2;
    particle.age = initial ? random() * particle.life : 0;
  }

  const jets = Array.from({ length: 1000 }, (_, index) => {
    const particle = { pole: index % 2 === 0 ? -1 : 1 };
    seedJet(particle, true);
    return particle;
  });

  function orbitPaths(dt) {
    const rear = diskColors.map(() => new Path2D());
    const front = diskColors.map(() => new Path2D());
    const rearTails = diskColors.map(() => new Path2D());
    const frontTails = diskColors.map(() => new Path2D());
    for (const particle of orbiters) {
      const radius = particle.radius;
      // Keplerian orbit speed with an inward drift that steepens towards the horizon.
      const omega = (1.97 / radius ** 1.5) * (1 + 0.27 / radius ** 4);
      const drift = particle.drag * (0.034 + 0.12 / radius ** 2.6);
      particle.radius -= drift * dt;
      particle.angle = (particle.angle + omega * dt) % tau;
      if (particle.radius < horizon) {
        seedOrbit(particle, false);
        continue;
      }

      const angle = particle.angle;
      const r = particle.radius;
      const sine = Math.sin(angle);
      const cosine = Math.cos(angle);
      const heat = Math.exp(-1.54 * Math.max(0, r - 1));
      const shimmer = 0.52 + Math.sin(time * 2.1 + particle.phase + r * 14) * 0.48;
      const brightness = heat * (0.79 - 0.19 * cosine) + particle.spark ** 3 * (0.25 + shimmer * 0.37);
      const shade = clamp(Math.floor(brightness * 4.6), 0, 3);
      const path = (sine >= 0 ? front : rear)[shade];
      const tail = (sine >= 0 ? frontTails : rearTails)[shade];
      const exposure = (0.014 + particle.spark ** 3 * 0.084) * (1 + heat * 0.54);
      const past = angle - omega * exposure;
      const pastRadius = r + drift * exposure;
      const pastX = pastRadius * Math.cos(past);
      const pastY = diskY(pastRadius, Math.sin(past), 0) + particle.height;
      const oldest = angle - omega * exposure * 1.9;
      const oldestRadius = r + drift * exposure * 1.9;
      tail.moveTo(oldestRadius * Math.cos(oldest), diskY(oldestRadius, Math.sin(oldest), 0) + particle.height);
      tail.lineTo(pastX, pastY);
      path.moveTo(pastX, pastY);
      path.lineTo(r * cosine, diskY(r, sine, 0) + particle.height);
    }
    return { rear, front, rearTails, frontTails };
  }

  function jetPaths(dt) {
    const paths = jetColors.map(() => new Path2D());
    for (const particle of jets) {
      particle.age += dt;
      if (particle.age >= particle.life) seedJet(particle, false);
      const age = particle.age;
      const distance = 0.79 + particle.speed * age + 0.27 * age * age;
      const speed = particle.speed + 0.54 * age;
      const phase = particle.phase + 2.9 * distance - age * 0.7;
      const opening = 0.042 + 0.055 * distance + 0.013 * distance * distance;
      const x = opening * (0.60 * Math.sin(phase) + particle.spread) + particle.pole * 0.031 * distance;
      const y = particle.pole * distance;
      const pulse = (0.5 + 0.5 * Math.cos(distance * 5.3 - time * 4.1 + particle.pole * 0.6)) ** 5;
      const fade = Math.max(0, 1 - age / particle.life);
      const brightness = fade * (0.48 + pulse * 0.48) * (0.63 + 0.37 * Math.cos(phase));
      const path = paths[clamp(Math.floor(brightness * 5.4), 0, 3)];
      const tail = speed * (0.025 + brightness * 0.038);
      path.moveTo(x - Math.cos(phase) * tail * opening, y - particle.pole * tail);
      path.lineTo(x, y);
    }
    return paths;
  }

  function streaks(paths, colors, opacity, stroke, tails) {
    context.lineCap = "round";
    for (let i = 0; i < paths.length; i += 1) {
      context.strokeStyle = colors[i];
      if (tails) {
        context.globalAlpha = opacity[i] * 0.26;
        context.lineWidth = (stroke + i * 0.07) / scale;
        context.stroke(tails[i]);
      }
      context.globalAlpha = opacity[i] * 0.21;
      context.lineWidth = (stroke + 2.25) / scale;
      context.stroke(paths[i]);
      context.globalAlpha = opacity[i];
      context.lineWidth = (stroke + i * 0.11) / scale;
      context.stroke(paths[i]);
    }
    context.globalAlpha = 1;
  }

  function paint(dt) {
    const paths = orbitPaths(dt);
    context.globalCompositeOperation = "source-over";
    context.drawImage(sky, 0, 0, width, height);
    context.globalCompositeOperation = "lighter";
    context.drawImage(rearDisk, 0, 0, width, height);
    context.drawImage(jetLight, 0, 0, width, height);
    context.save();
    local(context);
    streaks(paths.rear, diskColors, [0.15, 0.25, 0.45, 0.68], 0.66, paths.rearTails);
    streaks(jetPaths(dt), jetColors, [0.083, 0.22, 0.49, 0.73], 0.60);
    context.globalCompositeOperation = "source-over";
    context.fillStyle = "#010103";
    context.beginPath();
    context.arc(0, 0, horizon, 0, tau);
    context.fill();
    context.restore();

    context.drawImage(rim, 0, 0, width, height);
    context.drawImage(frontDisk, 0, 0, width, height);
    context.save();
    local(context);
    streaks(paths.front, diskColors, [0.18, 0.30, 0.51, 0.76], 0.73, paths.frontTails);
    context.restore();
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    scale = Math.min(width * 0.114, height * 0.154);
    pixelRatio = Math.min(devicePixelRatio || 1, 1.6, Math.sqrt(2400000 / (width * height)));
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    sky = paintSky();
    rearDisk = paintDisk(false);
    frontDisk = paintDisk(true);
    rim = paintRim();
    jetLight = paintJetLight();
    paint(0);
  }

  function animate(now) {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
    lastTime = now;
    time += dt;
    paint(dt);
    frameId = requestAnimationFrame(animate);
  }

  function syncMotion() {
    cancelAnimationFrame(frameId);
    lastTime = 0;
    if (!reducedMotion.matches) frameId = requestAnimationFrame(animate);
  }

  addEventListener("resize", resize);
  reducedMotion.addEventListener("change", syncMotion);
  resize();
  syncMotion();
})();

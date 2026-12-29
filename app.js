(() => {
  const canvas = document.getElementById("foundry-canvas");
  const ctx = canvas.getContext("2d");

  const tempReadout = document.getElementById("temp-readout");
  const fillReadout = document.getElementById("fill-readout");
  const alloyReadout = document.getElementById("alloy-readout");
  const ingotReadout = document.getElementById("ingot-readout");

  const alloySelect = document.getElementById("alloy-select");
  const heatSlider = document.getElementById("heat-slider");
  const pourBtn = document.getElementById("pour-btn");
  const skimBtn = document.getElementById("skim-btn");
  const rechargeBtn = document.getElementById("recharge-btn");

  const ALLOYS = {
    "cu-fe": {
      label: "Cu / Fe",
      baseColor: "#d95d24",
      topColor: "#ffb84d",
      glow: "rgba(255, 130, 40, 0.45)"
    },
    "au-ag": {
      label: "Au / Ag",
      baseColor: "#f5b82e",
      topColor: "#e6ecf5",
      glow: "rgba(255, 215, 90, 0.45)"
    },
    "bz-st": {
      label: "Bz / Steel",
      baseColor: "#c47f35",
      topColor: "#ff7033",
      glow: "rgba(255, 110, 50, 0.45)"
    }
  };

  const state = {
    width: 0,
    height: 0,
    time: 0,
    alloyKey: "cu-fe",
    heatPower: 65,
    temperature: 1180,
    crucibleFill: 0.85,
    slagLevel: 0.35,
    tiltAngle: 0,
    isPouring: false,
    moldFill: 0,
    moldHeat: 0,
    ingotsCast: 0,
    sparks: [],
    steam: []
  };

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    state.width = rect.width;
    state.height = rect.height;
  }

  window.addEventListener("resize", resize);
  resize();

  function spawnSpark(x, y, vxRange, vyRange, life = 1.1) {
    state.sparks.push({
      x,
      y,
      vx: (Math.random() - 0.5) * vxRange,
      vy: -Math.random() * vyRange - 0.6,
      life,
      maxLife: life,
      size: Math.random() * 2.5 + 1
    });
  }

  function update(dt) {
    state.time += dt;

    const targetTemp = 820 + state.heatPower * 6.8;
    state.temperature += (targetTemp - state.temperature) * Math.min(1, dt * 1.8);

    const targetTilt = state.isPouring && state.crucibleFill > 0.02 ? 0.58 : 0;
    state.tiltAngle += (targetTilt - state.tiltAngle) * Math.min(1, dt * 5);

    if (state.isPouring && state.crucibleFill > 0.02 && state.tiltAngle > 0.32) {
      const pourRate = 0.22 * dt;
      state.crucibleFill = Math.max(0, state.crucibleFill - pourRate);
      state.moldFill = Math.min(1, state.moldFill + pourRate * 1.35);
      state.moldHeat = 1;

      const cx = state.width * 0.48;
      const cy = state.height * 0.52;
      if (Math.random() < 0.75) {
        spawnSpark(cx + 85, cy + 115, 3.2, 2.8, 0.85);
      }

      if (state.moldFill >= 0.99) {
        state.ingotsCast += 1;
        state.moldFill = 0;
        state.moldHeat = 0.4;
      }
    } else {
      state.moldHeat = Math.max(0, state.moldHeat - dt * 0.22);
    }

    // Furnace ambient embers
    if (Math.random() < 0.3 + state.heatPower * 0.005) {
      spawnSpark(
        state.width * 0.17 + (Math.random() - 0.5) * 70,
        state.height * 0.68,
        1.6,
        2.6,
        1.5
      );
    }

    for (let i = state.sparks.length - 1; i >= 0; i--) {
      const s = state.sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.035;
      s.life -= dt;
      if (s.life <= 0) {
        state.sparks.splice(i, 1);
      }
    }

    // Update HUD
    tempReadout.textContent = `${Math.round(state.temperature).toLocaleString()} °C`;
    fillReadout.textContent = `${Math.round(state.crucibleFill * 100)}%`;
    alloyReadout.textContent = ALLOYS[state.alloyKey].label;
    ingotReadout.textContent = String(state.ingotsCast);
  }

  function drawHallBackground(w, h) {
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, "#120f0d");
    bgGrad.addColorStop(0.65, "#191411");
    bgGrad.addColorStop(1, "#0b0908");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Steel structural pillars
    ctx.fillStyle = "#161311";
    const pillarCount = 5;
    for (let i = 0; i < pillarCount; i++) {
      const px = (w / (pillarCount - 1)) * i - 14;
      ctx.fillRect(px, 0, 28, h * 0.82);
    }

    // Overhead gantry crane beam
    ctx.fillStyle = "#241e1a";
    ctx.fillRect(0, h * 0.1, w, 22);
    ctx.fillStyle = "#362c25";
    ctx.fillRect(0, h * 0.1 + 22, w, 4);

    // Foundry floor
    const floorY = h * 0.82;
    ctx.fillStyle = "#1c1714";
    ctx.fillRect(0, floorY, w, h - floorY);
    ctx.strokeStyle = "#362c25";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(w, floorY);
    ctx.stroke();
  }

  function drawFurnace(w, h) {
    const fx = w * 0.17;
    const fy = h * 0.82;
    const fw = 150;
    const fh = 220;

    // Furnace glow
    const glow = ctx.createRadialGradient(fx, fy - 75, 15, fx, fy - 75, 170);
    glow.addColorStop(0, `rgba(255, 130, 30, ${0.25 + state.heatPower * 0.003})`);
    glow.addColorStop(1, "rgba(255, 100, 10, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(fx - 180, fy - 250, 360, 260);

    // Furnace body
    ctx.fillStyle = "#26201c";
    ctx.strokeStyle = "#453930";
    ctx.lineWidth = 3;
    ctx.fillRect(fx - fw / 2, fy - fh, fw, fh);
    ctx.strokeRect(fx - fw / 2, fy - fh, fw, fh);

    // Chimney
    ctx.fillStyle = "#1d1815";
    ctx.fillRect(fx - 26, 0, 52, fy - fh);

    // Hearth opening
    const flicker = Math.sin(state.time * 12) * 6;
    const hearthGrad = ctx.createLinearGradient(fx, fy - 110, fx, fy - 25);
    hearthGrad.addColorStop(0, "#fff2b2");
    hearthGrad.addColorStop(0.5, "#ff7b1c");
    hearthGrad.addColorStop(1, "#9e2108");
    ctx.fillStyle = hearthGrad;
    ctx.beginPath();
    ctx.roundRect(fx - 42, fy - 105 - flicker * 0.2, 84, 75 + flicker * 0.2, [38, 38, 6, 6]);
    ctx.fill();
  }

  function drawCrucible(w, h) {
    const cx = w * 0.48;
    const cy = h * 0.52;
    const alloy = ALLOYS[state.alloyKey];

    // Gantry chains
    ctx.strokeStyle = "#574a40";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 56, h * 0.1 + 24);
    ctx.lineTo(cx - 56, cy - 20);
    ctx.moveTo(cx + 56, h * 0.1 + 24);
    ctx.lineTo(cx + 56, cy - 20);
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(state.tiltAngle);

    // Crucible outer shell
    ctx.fillStyle = "#2b2420";
    ctx.strokeStyle = "#5c4d42";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-58, -55);
    ctx.lineTo(58, -55);
    ctx.lineTo(42, 65);
    ctx.lineTo(-42, 65);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Molten bimetallic layers inside crucible
    if (state.crucibleFill > 0.01) {
      const fillH = 95 * state.crucibleFill;
      const topY = 58 - fillH;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-52, -50);
      ctx.lineTo(52, -50);
      ctx.lineTo(38, 60);
      ctx.lineTo(-38, 60);
      ctx.closePath();
      ctx.clip();

      // Base denser metal
      ctx.fillStyle = alloy.baseColor;
      ctx.fillRect(-60, topY + fillH * 0.42, 120, fillH * 0.6);

      // Top lighter metal
      ctx.fillStyle = alloy.topColor;
      ctx.fillRect(-60, topY, 120, fillH * 0.44);

      // Slag crust
      if (state.slagLevel > 0.02) {
        ctx.fillStyle = `rgba(55, 44, 38, ${0.4 + state.slagLevel * 0.5})`;
        ctx.fillRect(-55, topY - 4, 110, 7 * state.slagLevel + 2);
      }

      ctx.restore();
    }

    ctx.restore();

    // Pouring stream
    if (state.isPouring && state.crucibleFill > 0.02 && state.tiltAngle > 0.32) {
      const streamGrad = ctx.createLinearGradient(cx + 55, cy - 10, cx + 95, h * 0.82 - 30);
      streamGrad.addColorStop(0, alloy.topColor);
      streamGrad.addColorStop(1, alloy.baseColor);
      ctx.strokeStyle = streamGrad;
      ctx.lineWidth = 10;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx + 48, cy - 18);
      ctx.quadraticCurveTo(cx + 88, cy + 40, cx + 92, h * 0.82 - 22);
      ctx.stroke();
    }
  }

  function drawIngotMold(w, h) {
    const mx = w * 0.48 + 92;
    const my = h * 0.82;
    const alloy = ALLOYS[state.alloyKey];

    // Mold base
    ctx.fillStyle = "#26201c";
    ctx.strokeStyle = "#4d4036";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mx - 65, my - 34);
    ctx.lineTo(mx + 65, my - 34);
    ctx.lineTo(mx + 55, my);
    ctx.lineTo(mx - 55, my);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Molten pool in mold
    if (state.moldFill > 0.01) {
      const fillH = 26 * state.moldFill;
      ctx.fillStyle = alloy.baseColor;
      ctx.fillRect(mx - 52, my - fillH - 3, 104, fillH);
      ctx.fillStyle = alloy.topColor;
      ctx.fillRect(mx - 52, my - fillH - 3, 104, Math.max(3, fillH * 0.35));
    }
  }

  function drawSparks() {
    for (const s of state.sparks) {
      const alpha = Math.max(0, s.life / s.maxLife);
      ctx.fillStyle = `rgba(255, 190, 80, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function render() {
    const { width: w, height: h } = state;
    drawHallBackground(w, h);
    drawFurnace(w, h);
    drawCrucible(w, h);
    drawIngotMold(w, h);
    drawSparks();
  }

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Controls
  alloySelect.addEventListener("change", (e) => {
    state.alloyKey = e.target.value;
  });

  heatSlider.addEventListener("input", (e) => {
    state.heatPower = Number(e.target.value);
  });

  const startPour = () => { state.isPouring = true; };
  const stopPour = () => { state.isPouring = false; };

  pourBtn.addEventListener("mousedown", startPour);
  pourBtn.addEventListener("touchstart", (e) => { e.preventDefault(); startPour(); });
  window.addEventListener("mouseup", stopPour);
  window.addEventListener("touchend", stopPour);

  skimBtn.addEventListener("click", () => {
    state.slagLevel = Math.max(0, state.slagLevel - 0.35);
  });

  rechargeBtn.addEventListener("click", () => {
    state.crucibleFill = 0.9;
    state.slagLevel = 0.35;
  });

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      state.isPouring = true;
    } else if (e.key.toLowerCase() === "s") {
      state.slagLevel = Math.max(0, state.slagLevel - 0.35);
    } else if (e.key.toLowerCase() === "r") {
      state.crucibleFill = 0.9;
      state.slagLevel = 0.35;
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "Space") {
      state.isPouring = false;
    }
  });
})();

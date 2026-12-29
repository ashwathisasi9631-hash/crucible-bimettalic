(() => {
  const canvas = document.getElementById("foundry-canvas");
  const ctx = canvas.getContext("2d");

  const levelSubtitle = document.getElementById("level-subtitle");
  const scoreReadout = document.getElementById("score-readout");
  const ingotReadout = document.getElementById("ingot-readout");
  const tempReadout = document.getElementById("temp-readout");
  const latchReadout = document.getElementById("latch-readout");
  const statusBox = document.getElementById("status-box");

  const heatSlider = document.getElementById("heat-slider");
  const heatVal = document.getElementById("heat-val");
  const latchBtn = document.getElementById("latch-btn");
  const skimBtn = document.getElementById("skim-btn");
  const pourBtn = document.getElementById("pour-btn");
  const rechargeBtn = document.getElementById("recharge-btn");

  const LEVELS = [
    {
      name: "Level 1: Apprentice Smelter",
      alloy: "Cu / Fe",
      baseColor: "#d95d24",
      topColor: "#ffb84d",
      targetIngots: 2,
      minTemp: 980,
      maxTemp: 1220,
      slagRate: 0.035
    },
    {
      name: "Level 2: Journeyman Founder",
      alloy: "Au / Ag",
      baseColor: "#f5b82e",
      topColor: "#e6ecf5",
      targetIngots: 3,
      minTemp: 1040,
      maxTemp: 1200,
      slagRate: 0.055
    },
    {
      name: "Level 3: Master Metallurgist",
      alloy: "Bz / Steel",
      baseColor: "#c47f35",
      topColor: "#ff7033",
      targetIngots: 4,
      minTemp: 1100,
      maxTemp: 1230,
      slagRate: 0.075
    }
  ];

  const state = {
    width: 0,
    height: 0,
    time: 0,
    levelIdx: 0,
    score: 0,
    ingotsCast: 0,
    heatPower: 55,
    temperature: 1050,
    crucibleFill: 0.9,
    slagLevel: 0.25,
    slagPitFill: 0.15,
    latchArmed: false,
    thermalTripped: false,
    tiltAngle: 0,
    isPouring: false,
    moldFill: 0,
    sparks: []
  };

  function currentLevel() {
    return LEVELS[state.levelIdx];
  }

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

  function spawnSpark(x, y, vxRange, vyRange, life = 1.0) {
    state.sparks.push({
      x,
      y,
      vx: (Math.random() - 0.5) * vxRange,
      vy: -Math.random() * vyRange - 0.5,
      life,
      maxLife: life,
      size: Math.random() * 2.4 + 1
    });
  }

  function setStatus(msg) {
    statusBox.textContent = msg;
  }

  function toggleLatch() {
    if (state.thermalTripped) {
      setStatus("Thermal Trip active! Lower bellows temp before arming latch.");
      return;
    }
    state.latchArmed = !state.latchArmed;
    setStatus(state.latchArmed ? "Circuit Latch ARMED. Ready to pour." : "Circuit Latch DISARMED.");
  }

  function skimSlag() {
    if (state.slagLevel <= 0.05) return;
    state.slagLevel = Math.max(0, state.slagLevel - 0.4);
    state.slagPitFill = Math.min(1, state.slagPitFill + 0.14);
    state.score += 15;
    setStatus("Slag skimmed into the Slag Pit (+15 pts).");
  }

  function rechargeCrucible() {
    state.crucibleFill = 0.92;
    state.slagLevel = Math.max(state.slagLevel, 0.25);
    setStatus("Crucible recharged with fresh bimetallic charge.");
  }

  function advanceLevel() {
    if (state.levelIdx < LEVELS.length - 1) {
      state.levelIdx += 1;
      state.ingotsCast = 0;
      state.crucibleFill = 0.92;
      state.slagLevel = 0.25;
      state.latchArmed = false;
      setStatus(`Promoted to ${currentLevel().name}!`);
    } else {
      state.score += 200;
      state.ingotsCast = 0;
      state.levelIdx = 0;
      setStatus("Mastery Complete! (+200 bonus). Starting new foundry shift.");
    }
  }

  function update(dt) {
    state.time += dt;
    const lvl = currentLevel();

    // Temperature dynamics
    const targetTemp = 780 + state.heatPower * 6.2;
    state.temperature += (targetTemp - state.temperature) * Math.min(1, dt * 1.4);

    // Slag buildup
    if (state.crucibleFill > 0.1) {
      state.slagLevel = Math.min(1, state.slagLevel + lvl.slagRate * dt);
    }

    // Bimetallic thermal trip check
    if (state.temperature > lvl.maxTemp) {
      if (!state.thermalTripped) {
        state.thermalTripped = true;
        state.latchArmed = false;
        state.isPouring = false;
        setStatus("THERMAL TRIP! Bimetallic strip overheated and reset Circuit Latch.");
      }
    } else if (state.temperature < lvl.maxTemp - 35) {
      state.thermalTripped = false;
    }

    // Pouring gated by Circuit Latch
    const canPour = state.latchArmed && !state.thermalTripped && state.crucibleFill > 0.02;
    const targetTilt = state.isPouring && canPour ? 0.58 : 0;
    state.tiltAngle += (targetTilt - state.tiltAngle) * Math.min(1, dt * 5);

    if (state.isPouring && canPour && state.tiltAngle > 0.32) {
      const pourRate = 0.24 * dt;
      state.crucibleFill = Math.max(0, state.crucibleFill - pourRate);
      state.moldFill = Math.min(1, state.moldFill + pourRate * 1.4);

      const cx = state.width * 0.48;
      const cy = state.height * 0.52;
      if (Math.random() < 0.75) {
        spawnSpark(cx + 85, cy + 115, 3.2, 2.8, 0.85);
      }

      if (state.moldFill >= 0.99) {
        state.moldFill = 0;
        const inTempBand = state.temperature >= lvl.minTemp && state.temperature <= lvl.maxTemp;
        const cleanSlag = state.slagLevel < 0.45;

        if (inTempBand && cleanSlag) {
          state.ingotsCast += 1;
          state.score += 100;
          setStatus(`Clean ${lvl.alloy} ingot cast! (+100 pts)`);
          if (state.ingotsCast >= lvl.targetIngots) {
            advanceLevel();
          }
        } else {
          state.score = Math.max(0, state.score - 40);
          setStatus(
            !cleanSlag
              ? "Ingot contaminated by SLAG! Skim before pouring (-40 pts)."
              : "Poor bimetallic bond — temperature out of green band (-40 pts)."
          );
        }
      }
    }

    // Ambient furnace sparks
    if (Math.random() < 0.25 + state.heatPower * 0.005) {
      spawnSpark(
        state.width * 0.16 + (Math.random() - 0.5) * 65,
        state.height * 0.68,
        1.5,
        2.5,
        1.4
      );
    }

    for (let i = state.sparks.length - 1; i >= 0; i--) {
      const s = state.sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.035;
      s.life -= dt;
      if (s.life <= 0) state.sparks.splice(i, 1);
    }

    // HUD updates
    levelSubtitle.textContent = `${lvl.name} — ${lvl.alloy} (${lvl.minTemp}–${lvl.maxTemp} °C)`;
    scoreReadout.textContent = String(state.score);
    ingotReadout.textContent = `${state.ingotsCast} / ${lvl.targetIngots}`;
    tempReadout.textContent = `${Math.round(state.temperature).toLocaleString()} °C`;

    latchReadout.textContent = state.thermalTripped
      ? "TRIPPED"
      : state.latchArmed
      ? "ARMED"
      : "DISARMED";
    latchReadout.className = `value ${state.latchArmed && !state.thermalTripped ? "latch-on" : "latch-off"}`;
    latchBtn.classList.toggle("armed", state.latchArmed && !state.thermalTripped);
    latchBtn.textContent = state.latchArmed ? "RESET Circuit Latch (A)" : "SET Circuit Latch (A)";
  }

  function drawHallBackground(w, h) {
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, "#120f0d");
    bgGrad.addColorStop(0.65, "#191411");
    bgGrad.addColorStop(1, "#0b0908");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "#161311";
    for (let i = 0; i < 5; i++) {
      const px = (w / 4) * i - 14;
      ctx.fillRect(px, 0, 28, h * 0.82);
    }

    ctx.fillStyle = "#241e1a";
    ctx.fillRect(0, h * 0.1, w, 22);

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

  function drawFurnaceAndSlagPit(w, h) {
    const fx = w * 0.16;
    const fy = h * 0.82;

    const glow = ctx.createRadialGradient(fx, fy - 75, 15, fx, fy - 75, 165);
    glow.addColorStop(0, `rgba(255, 130, 30, ${0.22 + state.heatPower * 0.003})`);
    glow.addColorStop(1, "rgba(255, 100, 10, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(fx - 175, fy - 240, 350, 250);

    ctx.fillStyle = "#26201c";
    ctx.strokeStyle = "#453930";
    ctx.lineWidth = 3;
    ctx.fillRect(fx - 70, fy - 210, 140, 210);
    ctx.strokeRect(fx - 70, fy - 210, 140, 210);

    const flicker = Math.sin(state.time * 12) * 5;
    const hearthGrad = ctx.createLinearGradient(fx, fy - 105, fx, fy - 25);
    hearthGrad.addColorStop(0, "#fff2b2");
    hearthGrad.addColorStop(0.5, "#ff7b1c");
    hearthGrad.addColorStop(1, "#9e2108");
    ctx.fillStyle = hearthGrad;
    ctx.beginPath();
    ctx.roundRect(fx - 38, fy - 100 - flicker * 0.2, 76, 70 + flicker * 0.2, [34, 34, 6, 6]);
    ctx.fill();

    // Slag Pit Area
    const sx = w * 0.31;
    const sy = h * 0.82;
    ctx.fillStyle = "#171310";
    ctx.strokeStyle = "#4a3b31";
    ctx.lineWidth = 2;
    ctx.fillRect(sx - 48, sy - 22, 96, 22);
    ctx.strokeRect(sx - 48, sy - 22, 96, 22);

    if (state.slagPitFill > 0.02) {
      ctx.fillStyle = "#4d382b";
      ctx.fillRect(sx - 45, sy - 20 * state.slagPitFill, 90, 20 * state.slagPitFill);
    }

    ctx.fillStyle = "#9e8f82";
    ctx.font = "11px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SLAG PIT", sx, sy + 16);
  }

  function drawBimetallicStripAndCircuit(w, h) {
    const bx = w * 0.16;
    const by = h * 0.24;
    const lvl = currentLevel();

    // Panel backing
    ctx.fillStyle = "rgba(20, 17, 15, 0.88)";
    ctx.strokeStyle = "#453930";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx - 82, by - 46, 164, 96, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffb347";
    ctx.font = "bold 11px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("BIMETALLIC THERMAL STRIP", bx, by - 28);

    // Bending strip
    const normTemp = Math.max(0, Math.min(1, (state.temperature - 850) / 450));
    const bend = (normTemp - 0.5) * 28;
    ctx.strokeStyle = state.thermalTripped ? "#ff5c4d" : "#7df0a5";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(bx - 55, by + 6);
    ctx.quadraticCurveTo(bx, by + 6 - bend, bx + 55, by + 6 - bend * 1.4);
    ctx.stroke();

    // Circuit Latch indicator
    const inBand = state.temperature >= lvl.minTemp && state.temperature <= lvl.maxTemp;
    ctx.fillStyle = state.latchArmed && !state.thermalTripped ? "#5ce68a" : "#ff6b57";
    ctx.beginPath();
    ctx.arc(bx - 50, by + 30, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#d9cbbd";
    ctx.font = "11px Consolas, monospace";
    ctx.textAlign = "left";
    ctx.fillText(
      `LATCH:${state.latchArmed ? "SET" : "RST"} ${inBand ? "[OK]" : "[OUT]"}`,
      bx - 38,
      by + 34
    );
  }

  function drawCrucible(w, h) {
    const cx = w * 0.48;
    const cy = h * 0.52;
    const lvl = currentLevel();

    ctx.strokeStyle = "#574a40";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 56, h * 0.1 + 22);
    ctx.lineTo(cx - 56, cy - 20);
    ctx.moveTo(cx + 56, h * 0.1 + 22);
    ctx.lineTo(cx + 56, cy - 20);
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(state.tiltAngle);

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

      ctx.fillStyle = lvl.baseColor;
      ctx.fillRect(-60, topY + fillH * 0.42, 120, fillH * 0.6);
      ctx.fillStyle = lvl.topColor;
      ctx.fillRect(-60, topY, 120, fillH * 0.44);

      if (state.slagLevel > 0.02) {
        ctx.fillStyle = `rgba(60, 46, 38, ${0.45 + state.slagLevel * 0.5})`;
        ctx.fillRect(-55, topY - 4, 110, 9 * state.slagLevel + 2);
      }
      ctx.restore();
    }
    ctx.restore();

    if (state.isPouring && state.latchArmed && !state.thermalTripped && state.crucibleFill > 0.02 && state.tiltAngle > 0.32) {
      const streamGrad = ctx.createLinearGradient(cx + 55, cy - 10, cx + 95, h * 0.82 - 30);
      streamGrad.addColorStop(0, lvl.topColor);
      streamGrad.addColorStop(1, lvl.baseColor);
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
    const lvl = currentLevel();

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

    if (state.moldFill > 0.01) {
      const fillH = 26 * state.moldFill;
      ctx.fillStyle = lvl.baseColor;
      ctx.fillRect(mx - 52, my - fillH - 3, 104, fillH);
      ctx.fillStyle = lvl.topColor;
      ctx.fillRect(mx - 52, my - fillH - 3, 104, Math.max(3, fillH * 0.35));
    }

    ctx.fillStyle = "#9e8f82";
    ctx.font = "11px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("INGOT MOLD", mx, my + 16);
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
    drawFurnaceAndSlagPit(w, h);
    drawBimetallicStripAndCircuit(w, h);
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

  heatSlider.addEventListener("input", (e) => {
    state.heatPower = Number(e.target.value);
    heatVal.textContent = `${state.heatPower}%`;
  });

  latchBtn.addEventListener("click", toggleLatch);
  skimBtn.addEventListener("click", skimSlag);
  rechargeBtn.addEventListener("click", rechargeCrucible);

  const startPour = () => {
    if (!state.latchArmed) {
      setStatus("Cannot pour: Circuit Latch is DISARMED. Press SET (A) first.");
      return;
    }
    state.isPouring = true;
  };
  const stopPour = () => { state.isPouring = false; };

  pourBtn.addEventListener("mousedown", startPour);
  pourBtn.addEventListener("touchstart", (e) => { e.preventDefault(); startPour(); });
  window.addEventListener("mouseup", stopPour);
  window.addEventListener("touchend", stopPour);

  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      startPour();
    } else if (e.key.toLowerCase() === "a") {
      toggleLatch();
    } else if (e.key.toLowerCase() === "s") {
      skimSlag();
    } else if (e.key.toLowerCase() === "r") {
      rechargeCrucible();
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "Space") stopPour();
  });
})();

(() => {
  const canvas = document.getElementById("foundry-canvas");
  const ctx = canvas.getContext("2d");

  const levelSubtitle = document.getElementById("level-subtitle");
  const levelReadout = document.getElementById("level-readout");
  const scoreReadout = document.getElementById("score-readout");
  const ingotReadout = document.getElementById("ingot-readout");
  const tempReadout = document.getElementById("temp-readout");
  const latchReadout = document.getElementById("latch-readout");
  const waterReadout = document.getElementById("water-readout");
  const integrityReadout = document.getElementById("integrity-readout");
  const progressPct = document.getElementById("progress-pct");
  const progressFill = document.getElementById("progress-fill");
  const hudBanner = document.getElementById("hud-banner");
  const statusBox = document.getElementById("status-box");
  const endOverlay = document.getElementById("end-overlay");
  const endCard = document.getElementById("end-card");
  const endBadge = document.getElementById("end-badge");
  const endTitle = document.getElementById("end-title");
  const endReason = document.getElementById("end-reason");
  const endScore = document.getElementById("end-score");
  const endLevel = document.getElementById("end-level");
  const overlayRestartBtn = document.getElementById("overlay-restart-btn");
  const restartBtn = document.getElementById("restart-btn");
  const menuBtn = document.getElementById("menu-btn");
  const menuOverlay = document.getElementById("menu-overlay");
  const startBtn = document.getElementById("start-btn");
  const menuInstructionsBtn = document.getElementById("menu-instructions-btn");
  const menuSettingsBtn = document.getElementById("menu-settings-btn");
  const levelOverlay = document.getElementById("level-overlay");
  const levelClearTitle = document.getElementById("level-clear-title");
  const levelClearDesc = document.getElementById("level-clear-desc");
  const levelClearScore = document.getElementById("level-clear-score");
  const levelClearNext = document.getElementById("level-clear-next");
  const nextLevelBtn = document.getElementById("next-level-btn");
  const levelMenuBtn = document.getElementById("level-menu-btn");
  const endMenuBtn = document.getElementById("end-menu-btn");
  const endSettingsBtn = document.getElementById("end-settings-btn");
  const instructionsModal = document.getElementById("instructions-modal");
  const closeInstructionsBtn = document.getElementById("close-instructions-btn");
  const settingsModal = document.getElementById("settings-modal");
  const closeSettingsBtn = document.getElementById("close-settings-btn");
  const panelSettingsBtn = document.getElementById("panel-settings-btn");
  const panelHelpBtn = document.getElementById("panel-help-btn");
  const optFx = document.getElementById("opt-fx");
  const optShake = document.getElementById("opt-shake");
  const optDifficulty = document.getElementById("opt-difficulty");
  const menuLevelBtns = document.querySelectorAll("[data-start-level]");
  const panelLevelBtns = document.querySelectorAll("[data-jump-level]");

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
      minTemp: 1085,
      maxTemp: 1165,
      slagRate: 0.068,
      surgeInterval: 8
    },
    {
      name: "Level 3: Master Metallurgist",
      alloy: "Bz / Steel",
      baseColor: "#c47f35",
      topColor: "#ff7033",
      targetIngots: 4,
      minTemp: 1135,
      maxTemp: 1195,
      slagRate: 0.09,
      surgeInterval: 6.5
    }
  ];

  const state = {
    width: 0,
    height: 0,
    time: 0,
    levelIdx: 0,
    score: 0,
    ingotsCast: 0,
    integrity: 5,
    maxIntegrity: 5,
    floodLossTimer: 0,
    gameStatus: "menu",
    selectedStartLevel: 0,
    shakeTime: 0,
    settings: { fx: true, shake: true, difficulty: "normal" },
    heatPower: 55,
    temperature: 1050,
    crucibleFill: 0.9,
    slagLevel: 0.25,
    slagPitFill: 0.15,
    latchArmed: false,
    latchPulse: 0,
    thermalTripped: false,
    tiltAngle: 0,
    isPouring: false,
    moldFill: 0,
    thermalStringBend: 0,
    isDraggingString: false,
    secondaryLatchArmed: false,
    secondaryStripBend: 0,
    secondaryLatchPulse: 0,
    secondaryTargetsDone: 0,
    dualSyncTimer: 0,
    slagCrusts: [],
    slagSpawnTimer: 3.5,
    waterHeight: 0,
    waterSurgeTimer: 10,
    lowerLevers: [
      { id: "drain-lever", label: "Drain Lever", xRatio: 0.64, pulled: false },
      { id: "aux-lever", label: "Aux Heat Lever", xRatio: 0.76, pulled: false }
    ],
    sparks: [],
    keys: { left: false, right: false, jump: false, interact: false },
    player: {
      x: 240,
      y: 0,
      vx: 0,
      vy: 0,
      facing: 1,
      onGround: true,
      animTime: 0,
      interactTimer: 0,
      hitTimer: 0
    }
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
    if (state.player.y === 0 || state.player.y > state.height * 0.82) {
      state.player.y = state.height * 0.82;
    }
  }

  window.addEventListener("resize", resize);
  resize();

  function spawnSpark(x, y, vxRange, vyRange, life = 1.0) {
    if (!state.settings.fx && state.sparks.length > 10) return;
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

  function spawnBurst(x, y, count = 18) {
    if (!state.settings.fx) return;
    for (let i = 0; i < count; i++) {
      spawnSpark(x, y, 5.5, 4.2, 0.9 + Math.random() * 0.5);
    }
  }

  function triggerShake(duration = 0.22) {
    if (state.settings.shake) state.shakeTime = Math.max(state.shakeTime, duration);
  }

  let bannerTimer = null;
  function classifyStatus(msg) {
    const m = msg.toLowerCase();
    if (m.includes("trip") || m.includes("burned") || m.includes("ouch") || m.includes("floodwater") || m.includes("contaminated") || m.includes("expired") || m.includes("unlatched")) {
      return "danger";
    }
    if (m.includes("warning") || m.includes("too cold") || m.includes("outside") || m.includes("cannot") || m.includes("disarmed") || m.includes("submerged") || m.includes("surge") || m.includes("out of")) {
      return "warning";
    }
    if (m.includes("active") || m.includes("clean") || m.includes("promoted") || m.includes("complete") || m.includes("skimmed") || m.includes("pumped") || m.includes("stabilized") || m.includes("activated") || m.includes("+")) {
      return "success";
    }
    return "info";
  }

  function setStatus(msg, tone) {
    const kind = tone || classifyStatus(msg);
    statusBox.textContent = msg;
    statusBox.className = `status-box status-${kind}`;

    if (hudBanner && (kind === "success" || kind === "warning" || kind === "danger")) {
      hudBanner.textContent = msg;
      hudBanner.className = `hud-banner ${kind} visible`;
      clearTimeout(bannerTimer);
      bannerTimer = setTimeout(() => {
        hudBanner.classList.remove("visible");
      }, 2800);
    }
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

  function triggerEndState(status, reason) {
    if (state.gameStatus !== "playing") return;
    state.gameStatus = status;
    state.isPouring = false;
    state.isDraggingString = false;
    const isWin = status === "won";
    endCard.className = `end-card ${isWin ? "win" : "lose"}`;
    endBadge.textContent = isWin ? "SHIFT COMPLETE" : "SHIFT FAILED";
    endTitle.textContent = isWin ? "Victory!" : "Foundry Shutdown";
    endReason.textContent = reason;
    endScore.textContent = String(state.score);
    endLevel.textContent = `${state.levelIdx + 1} / ${LEVELS.length}`;
    overlayRestartBtn.textContent = isWin ? "Victory (Enter)" : "Restart (Enter)";
    endOverlay.hidden = false;
    setStatus(isWin ? `Victory! ${reason}` : `Game Over: ${reason}`, isWin ? "success" : "danger");
  }

  function damageIntegrity(amount, reason) {
    if (state.gameStatus !== "playing") return;
    state.integrity = Math.max(0, state.integrity - amount);
    triggerShake(0.28);
    if (state.integrity <= 0) {
      triggerEndState("lost", `${reason} Foundry integrity depleted — objectives can no longer be completed.`);
    }
  }

  function syncLevelButtons() {
    menuLevelBtns.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.startLevel) === state.selectedStartLevel);
    });
    panelLevelBtns.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.jumpLevel) === state.levelIdx);
    });
  }

  function resetLevelEntities() {
    state.ingotsCast = 0;
    state.crucibleFill = 0.92;
    state.slagLevel = 0.25;
    state.latchArmed = false;
    state.latchPulse = 0;
    state.thermalTripped = false;
    state.tiltAngle = 0;
    state.isPouring = false;
    state.moldFill = 0;
    state.thermalStringBend = 0;
    state.isDraggingString = false;
    state.secondaryLatchArmed = false;
    state.secondaryStripBend = 0;
    state.secondaryLatchPulse = 0;
    state.secondaryTargetsDone = 0;
    state.dualSyncTimer = 0;
    state.slagCrusts = [];
    state.slagSpawnTimer = 3.5;
    state.waterHeight = 0;
    state.floodLossTimer = 0;
    state.waterSurgeTimer = currentLevel().surgeInterval || 10;
    state.player.x = 240;
    state.player.y = state.height * 0.82;
    state.player.vx = 0;
    state.player.vy = 0;
    state.player.onGround = true;
    state.player.hitTimer = 0;
  }

  function startGame(levelIdx = state.selectedStartLevel) {
    state.levelIdx = levelIdx;
    state.score = 0;
    state.integrity = state.maxIntegrity;
    state.heatPower = 55;
    state.temperature = 1050;
    state.slagPitFill = 0.15;
    state.sparks = [];
    heatSlider.value = "55";
    heatVal.textContent = "55%";
    resetLevelEntities();
    menuOverlay.hidden = true;
    levelOverlay.hidden = true;
    endOverlay.hidden = true;
    state.gameStatus = "playing";
    syncLevelButtons();
    setStatus(`Shift started — ${currentLevel().name}!`, "info");
  }

  function jumpToLevel(idx) {
    state.levelIdx = idx;
    state.selectedStartLevel = idx;
    resetLevelEntities();
    menuOverlay.hidden = true;
    levelOverlay.hidden = true;
    endOverlay.hidden = true;
    state.gameStatus = "playing";
    syncLevelButtons();
    spawnBurst(state.width * 0.48, state.height * 0.45, 22);
    setStatus(`Entered ${currentLevel().name}!`, "info");
  }

  function showMenu() {
    state.gameStatus = "menu";
    state.isPouring = false;
    endOverlay.hidden = true;
    levelOverlay.hidden = true;
    menuOverlay.hidden = false;
    syncLevelButtons();
  }

  function restartGame() {
    startGame(0);
  }

  function advanceLevel() {
    if (state.levelIdx < LEVELS.length - 1) {
      const nextIdx = state.levelIdx + 1;
      const nextLvl = LEVELS[nextIdx];
      spawnBurst(state.width * 0.48, state.height * 0.48, 30);
      state.gameStatus = "levelup";
      state.isPouring = false;
      levelClearTitle.textContent = `${currentLevel().name} Cleared!`;
      levelClearDesc.textContent =
        nextIdx === 1
          ? "New features: Split Lanes, Secondary Bimetallic Valve (6s sync), Rising Water & Lower Control Levers."
          : "Final stage: Tightest heat band (1,135–1,195 °C), faster 6.5s water surges & heavy slag buildup.";
      levelClearScore.textContent = String(state.score);
      levelClearNext.textContent = `Level ${nextIdx + 1}: ${nextLvl.alloy}`;
      levelOverlay.hidden = false;
      setStatus(`Level ${state.levelIdx + 1} cleared! Click Enter Next Level.`, "success");
    } else {
      state.score += 200;
      spawnBurst(state.width * 0.48, state.height * 0.45, 45);
      triggerEndState("won", "All 3 bimetallic smelting levels mastered (+200 bonus pts)!");
    }
  }

  function update(dt) {
    if (state.gameStatus !== "playing") return;
    state.time += dt;
    const lvl = currentLevel();

    // Temperature dynamics
    const targetTemp = 780 + state.heatPower * 6.2;
    state.temperature += (targetTemp - state.temperature) * Math.min(1, dt * 1.4);

    // Slag buildup & thermal string relaxation
    const diffMult = state.settings.difficulty === "hard" ? 1.35 : 1;
    if (state.crucibleFill > 0.1) {
      state.slagLevel = Math.min(1, state.slagLevel + lvl.slagRate * diffMult * dt);
    }
    if (state.shakeTime > 0) state.shakeTime = Math.max(0, state.shakeTime - dt);
    if (!state.isDraggingString && state.thermalStringBend > 0) {
      state.thermalStringBend = Math.max(0, state.thermalStringBend - dt * 0.45);
    }
    if (state.secondaryStripBend > 0 && state.levelIdx === 1 && !state.secondaryLatchArmed) {
      state.secondaryStripBend = Math.max(0, state.secondaryStripBend - dt * 0.38);
    }
    if (state.secondaryLatchPulse > 0) {
      state.secondaryLatchPulse = Math.max(0, state.secondaryLatchPulse - dt * 1.4);
    }

    // Level 2: Exact heat threshold + tight 6s dual-sync window
    if (state.levelIdx === 1 && state.secondaryLatchArmed) {
      const exactBand = state.temperature >= lvl.minTemp && state.temperature <= lvl.maxTemp;
      if (!exactBand) {
        state.secondaryLatchArmed = false;
        state.secondaryStripBend = 0;
        state.dualSyncTimer = 0;
        setStatus("Temp drifted out of exact band! Secondary Valve UNLATCHED.");
      } else {
        state.dualSyncTimer -= dt;
        if (state.dualSyncTimer <= 0) {
          state.secondaryLatchArmed = false;
          state.secondaryStripBend = 0;
          state.dualSyncTimer = 0;
          setStatus("Dual-sync window expired! Re-activate both circuit targets faster.");
        }
      }
    }

    // Bimetallic thermal trip & auto-latch at exact required heat threshold
    if (state.temperature > lvl.maxTemp) {
      if (!state.thermalTripped) {
        state.thermalTripped = true;
        state.latchArmed = false;
        state.isPouring = false;
        setStatus("THERMAL TRIP! Bimetallic strip overheated and unlatched Circuit Latch.");
      }
    } else if (state.temperature >= lvl.minTemp && state.temperature <= lvl.maxTemp) {
      state.thermalTripped = false;
      if (!state.latchArmed) {
        state.latchArmed = true;
        state.latchPulse = 1;
        if (state.levelIdx === 0 && state.slagLevel < 0.45) {
          state.ingotsCast += 1;
          state.score += 100;
          setStatus(`Circuit Latch activated cleanly! (${state.ingotsCast}/${lvl.targetIngots})`);
          if (state.ingotsCast >= lvl.targetIngots) {
            advanceLevel();
          }
        } else {
          setStatus(`Threshold reached (${lvl.minTemp}–${lvl.maxTemp} °C): Circuit Latch ACTIVE!`);
        }
      }
    } else {
      state.thermalTripped = false;
      if (state.latchArmed) {
        state.latchArmed = false;
        state.isPouring = false;
        setStatus(`Below ${lvl.minTemp} °C threshold: Circuit Latch DISARMED.`);
      }
    }

    // Pouring gated by Circuit Latch (Level 2 also requires secondary bimetallic latch)
    const dualReady = state.levelIdx !== 1 || state.secondaryLatchArmed;
    const canPour = state.latchArmed && dualReady && !state.thermalTripped && state.crucibleFill > 0.02;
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
          state.waterHeight = Math.max(0, state.waterHeight - 30);
          if (state.levelIdx === 1) {
            state.secondaryLatchArmed = false;
            state.secondaryStripBend = 0;
            state.secondaryTargetsDone = Math.min(2, state.secondaryTargetsDone + 1);
            setStatus(`Dual-lane ${lvl.alloy} ingot cast! (+100 pts, water pumped down)`);
            if (state.ingotsCast >= lvl.targetIngots && state.secondaryTargetsDone >= 2) {
              advanceLevel();
            }
          } else {
            setStatus(`Clean ${lvl.alloy} ingot cast! (+100 pts, water pumped down)`);
            if (state.ingotsCast >= lvl.targetIngots) {
              advanceLevel();
            }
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

    // Player movement & physics
    const p = state.player;
    const floorY = state.height * 0.82;
    const speed = 260;
    if (state.keys.left) {
      p.vx = -speed;
      p.facing = -1;
    } else if (state.keys.right) {
      p.vx = speed;
      p.facing = 1;
    } else {
      p.vx *= Math.pow(0.001, dt);
      if (Math.abs(p.vx) < 4) p.vx = 0;
    }

    if (state.keys.jump && p.onGround) {
      p.vy = -440;
      p.onGround = false;
    }

    p.vy += 1100 * dt;
    const prevY = p.y;
    p.x += p.vx * dt;
    p.y += p.vy * dt;

    // Platform collisions (one-way top landing)
    p.onGround = false;
    const platforms = getPlatforms(state.width, state.height);
    for (const plat of platforms) {
      if (
        p.vy >= 0 &&
        p.x >= plat.x - 10 &&
        p.x <= plat.x + plat.w + 10 &&
        prevY <= plat.y + 4 &&
        p.y >= plat.y
      ) {
        p.y = plat.y;
        p.vy = 0;
        p.onGround = true;
      }
    }

    if (p.y >= floorY) {
      p.y = floorY;
      p.vy = 0;
      p.onGround = true;
    }

    // Direct collision with Molten Slag Pit (dangerous slag area)
    const pitX = state.width * 0.31;
    if (p.hitTimer <= 0 && Math.abs(p.x - pitX) < 42 && p.y >= floorY - 6) {
      p.hitTimer = 1.1;
      p.vy = -280;
      p.onGround = false;
      state.score = Math.max(0, state.score - 20);
      setStatus("Burned by Molten Slag Pit! (-20 pts) Jump over the pit!");
    }

    // Direct collision with Thermal Strips (bends when heated)
    const stripX = state.width * 0.31;
    const stripY = state.height * 0.56;
    if (Math.hypot(p.x - stripX, (p.y - 30) - stripY) < 48) {
      if (state.temperature >= lvl.minTemp && state.thermalStringBend < 0.75) {
        state.thermalStringBend = Math.min(1, state.thermalStringBend + dt * 1.8);
        if (state.thermalStringBend >= 0.75) {
          skimSlag();
          state.score += 10;
          setStatus("Player contact bent Thermal Strips! Slag Gate activated (+25 pts).");
        }
      }
    }

    // Direct collision with Circuit Latch panel
    const latchX = state.width * 0.16;
    const latchY = state.height * 0.24;
    if (Math.hypot(p.x - latchX, (p.y - 30) - latchY) < 55 && p.interactTimer <= 0) {
      if (!state.latchArmed && !state.thermalTripped && state.temperature >= lvl.minTemp) {
        state.latchArmed = true;
        state.latchPulse = 1;
        p.interactTimer = 0.5;
        setStatus("Circuit Latch triggered by player contact!");
      }
    }

    // Level 2: Direct collision with Secondary Bimetallic Valve (Right Split Lane)
    if (state.levelIdx === 1) {
      const secX = state.width * 0.72;
      const secY = state.height * 0.34;
      const exactBand = state.temperature >= lvl.minTemp && state.temperature <= lvl.maxTemp;
      if (Math.hypot(p.x - secX, (p.y - 30) - secY) < 56) {
        if (exactBand && !state.secondaryLatchArmed) {
          state.secondaryStripBend = Math.min(1, state.secondaryStripBend + dt * 1.4);
          if (state.secondaryStripBend >= 0.85) {
            state.secondaryLatchArmed = true;
            state.secondaryLatchPulse = 1;
            state.dualSyncTimer = 6.0;
            state.score += 50;
            setStatus("Secondary Valve ACTIVE at exact temp! 6s to pour dual-lane (+50 pts).");
          }
        }
      }
    }

    p.x = Math.max(36, Math.min(state.width - 36, p.x));
    if (Math.abs(p.vx) > 15 && p.onGround) {
      p.animTime += dt * 10;
    } else {
      p.animTime += dt * 2.5;
    }
    if (p.interactTimer > 0) p.interactTimer = Math.max(0, p.interactTimer - dt);
    if (p.hitTimer > 0) p.hitTimer = Math.max(0, p.hitTimer - dt);

    // Level 1 is a calm guided starter stage; hazards activate in Level 2+
    if (state.levelIdx > 0) {
      // Tighter water surge timing system
      const surgeInterval = lvl.surgeInterval || 8;
      state.waterSurgeTimer -= dt;
      if (state.waterSurgeTimer <= 0) {
        state.waterSurgeTimer = surgeInterval;
        const surgeAmount = 26 + state.levelIdx * 8;
        state.waterHeight = Math.min(state.height * 0.24, state.waterHeight + surgeAmount);
        const submerged = state.waterHeight >= 32;
        setStatus(
          submerged
            ? `${surgeInterval}s Water Surge! Lower control levers are now SUBMERGED!`
            : `${surgeInterval}s Water Surge! (+${surgeAmount}px) Lower levers still accessible.`
        );
      }

      // Faster rising water system (increases challenge, forces platforming)
      const waterRate = (3.6 + state.levelIdx * 1.6) * diffMult;
      const maxWater = state.height * 0.24;
      state.waterHeight = Math.min(maxWater, state.waterHeight + waterRate * dt);
      if (state.waterHeight >= maxWater - 2) {
        state.floodLossTimer += dt;
        if (state.floodLossTimer >= 5.0) {
          triggerEndState("lost", "Foundry flooded completely — lower controls permanently submerged!");
          return;
        }
      } else {
        state.floodLossTimer = Math.max(0, state.floodLossTimer - dt * 2);
      }
      const waterSurfaceY = floorY - state.waterHeight;
      if (state.waterHeight > 22 && p.y > waterSurfaceY + 12 && p.hitTimer <= 0) {
        p.hitTimer = 1.2;
        p.vy = -260;
        p.onGround = false;
        state.score = Math.max(0, state.score - 15);
        setStatus("Floodwater hazard! (-15 pts) Jump onto the catwalk platforms!");
        damageIntegrity(1, "Floodwater overwhelmed the worker.");
      }

      // Cooling slag crusts (hazards to jump over)
      state.slagSpawnTimer -= dt;
      if (state.slagSpawnTimer <= 0) {
        state.slagSpawnTimer = 4.2 - state.levelIdx * 0.6;
        const fromLeft = Math.random() < 0.5;
        state.slagCrusts.push({
          x: fromLeft ? state.width * 0.31 : state.width * 0.72,
          vx: fromLeft ? 75 + state.levelIdx * 18 : -(75 + state.levelIdx * 18),
          w: 32,
          h: 14
        });
      }
    }

    for (let i = state.slagCrusts.length - 1; i >= 0; i--) {
      const c = state.slagCrusts[i];
      c.x += c.vx * dt;
      if (p.hitTimer <= 0 && Math.abs(p.x - c.x) < 22 && p.y > floorY - 18) {
        p.hitTimer = 1.1;
        p.vy = -240;
        p.onGround = false;
        state.score = Math.max(0, state.score - 20);
        setStatus("Ouch! Touched a cooling slag crust (-20 pts). Jump over them!");
        damageIntegrity(1, "Cooling slag crust burned the crucible line.");
      }
      if (c.x < 40 || c.x > state.width - 40) {
        state.slagCrusts.splice(i, 1);
      }
    }

    if (state.latchPulse > 0) {
      state.latchPulse = Math.max(0, state.latchPulse - dt * 1.4);
    }

    // HUD updates
    levelSubtitle.textContent = `${lvl.name} — ${lvl.alloy} (${lvl.minTemp}–${lvl.maxTemp} °C)`;
    levelReadout.textContent = `${state.levelIdx + 1} / ${LEVELS.length}`;
    scoreReadout.textContent = String(state.score);

    let progressRatio = state.ingotsCast / lvl.targetIngots;
    if (state.levelIdx === 1) {
      progressRatio = (state.ingotsCast / lvl.targetIngots + state.secondaryTargetsDone / 2) / 2;
      ingotReadout.textContent = `A:${state.ingotsCast}/${lvl.targetIngots} B:${state.secondaryTargetsDone}/2`;
    } else {
      ingotReadout.textContent = `${state.ingotsCast} / ${lvl.targetIngots}`;
    }
    const pct = Math.min(100, Math.round(progressRatio * 100));
    progressPct.textContent = `${pct}%`;
    progressFill.style.width = `${pct}%`;

    const inTempBand = state.temperature >= lvl.minTemp && state.temperature <= lvl.maxTemp;
    const heatTag = state.thermalTripped ? "OVERHEAT" : inTempBand ? "OPTIMAL" : state.temperature < lvl.minTemp ? "LOW" : "HIGH";
    tempReadout.textContent = `${Math.round(state.temperature).toLocaleString()} °C (${heatTag})`;
    tempReadout.className = `value ${state.thermalTripped ? "danger" : inTempBand ? "ok" : "warn"}`;

    if (state.levelIdx === 1) {
      const bothOn = state.latchArmed && state.secondaryLatchArmed && !state.thermalTripped;
      latchReadout.textContent = state.thermalTripped
        ? "TRIPPED"
        : bothOn
        ? `DUAL ${state.dualSyncTimer.toFixed(1)}s`
        : state.latchArmed
        ? "A:ON / B:OFF"
        : "DISARMED";
      latchReadout.className = `value ${bothOn ? "latch-on" : state.latchArmed ? "warn" : "latch-off"}`;
    } else {
      latchReadout.textContent = state.thermalTripped
        ? "TRIPPED"
        : state.latchArmed
        ? "ARMED"
        : "DISARMED";
      latchReadout.className = `value ${state.latchArmed && !state.thermalTripped ? "latch-on" : "latch-off"}`;
    }

    if (state.levelIdx === 0) {
      waterReadout.textContent = "CALM (LVL 1)";
      waterReadout.className = "value ok";
    } else {
      const sub = state.waterHeight >= 32;
      waterReadout.textContent = `${Math.round(state.waterHeight)}px · ${Math.ceil(state.waterSurgeTimer)}s${sub ? "!" : ""}`;
      waterReadout.className = `value ${sub ? "danger" : "water"}`;
    }

    integrityReadout.textContent = `${state.integrity} / ${state.maxIntegrity}`;
    integrityReadout.className = `value ${state.integrity >= 4 ? "ok" : state.integrity >= 2 ? "warn" : "danger"}`;

    latchBtn.classList.toggle("armed", state.latchArmed && !state.thermalTripped);
    latchBtn.textContent = state.latchArmed ? "RESET Circuit Latch (L)" : "SET Circuit Latch (L)";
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

    // Slag Pit Area with animated glowing molten slag
    const sx = w * 0.31;
    const sy = h * 0.82;
    const slagGlow = ctx.createRadialGradient(sx, sy - 8, 8, sx, sy - 8, 70);
    slagGlow.addColorStop(0, `rgba(255, 110, 30, ${0.28 + Math.sin(state.time * 4) * 0.08})`);
    slagGlow.addColorStop(1, "rgba(255, 80, 10, 0)");
    ctx.fillStyle = slagGlow;
    ctx.fillRect(sx - 70, sy - 65, 140, 65);

    ctx.fillStyle = "#171310";
    ctx.strokeStyle = "#4a3b31";
    ctx.lineWidth = 2;
    ctx.fillRect(sx - 48, sy - 22, 96, 22);
    ctx.strokeRect(sx - 48, sy - 22, 96, 22);

    if (state.slagPitFill > 0.02) {
      const poolH = 20 * state.slagPitFill;
      const wave = Math.sin(state.time * 5) * 2;
      const poolGrad = ctx.createLinearGradient(sx, sy - poolH, sx, sy);
      poolGrad.addColorStop(0, "#ff9d3b");
      poolGrad.addColorStop(1, "#7a230b");
      ctx.fillStyle = poolGrad;
      ctx.fillRect(sx - 45, sy - poolH + wave * 0.3, 90, poolH - wave * 0.3);
    }

    ctx.fillStyle = "#9e8f82";
    ctx.font = "11px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("MOLTEN SLAG PIT", sx, sy + 16);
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

    // Circuit Latch indicator & Monitoring Gauge
    const inBand = state.temperature >= lvl.minTemp && state.temperature <= lvl.maxTemp;
    ctx.fillStyle = state.latchArmed && !state.thermalTripped ? "#5ce68a" : "#ff6b57";
    ctx.beginPath();
    ctx.arc(bx - 56, by + 26, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#d9cbbd";
    ctx.font = "11px Consolas, monospace";
    ctx.textAlign = "left";
    ctx.fillText(
      `LATCH:${state.latchArmed ? "ACTIVE" : "IDLE"} ${inBand ? "[THRESHOLD]" : "[OUT]"}`,
      bx - 44,
      by + 30
    );

    // Neat heat threshold progress bar
    const barX = bx - 64;
    const barY = by + 38;
    const barW = 128;
    ctx.fillStyle = "#14110f";
    ctx.fillRect(barX, barY, barW, 6);
    const minPos = Math.max(0, (lvl.minTemp - 850) / 450) * barW;
    const maxPos = Math.min(1, (lvl.maxTemp - 850) / 450) * barW;
    ctx.fillStyle = "rgba(92, 230, 138, 0.35)";
    ctx.fillRect(barX + minPos, barY, maxPos - minPos, 6);
    ctx.fillStyle = state.thermalTripped ? "#ff5c4d" : "#ffb347";
    ctx.fillRect(barX + normTemp * barW - 2, barY - 2, 4, 10);

    // Energized circuit trace to crucible
    const active = state.latchArmed && !state.thermalTripped;
    ctx.save();
    ctx.strokeStyle = active ? "#5ce68a" : "#3a322d";
    ctx.lineWidth = active ? 3 : 2;
    if (active) {
      ctx.shadowColor = "#5ce68a";
      ctx.shadowBlur = 10 + state.latchPulse * 14;
    }
    ctx.beginPath();
    ctx.moveTo(bx + 82, by);
    ctx.lineTo(w * 0.48 - 58, by);
    ctx.lineTo(w * 0.48 - 58, h * 0.52 - 55);
    ctx.stroke();
    ctx.restore();

    // Activation flash badge
    if (state.latchPulse > 0.05) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, state.latchPulse * 1.4);
      ctx.fillStyle = "#5ce68a";
      ctx.font = "bold 12px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("LATCH ACTIVATED!", bx, by - 56 - (1 - state.latchPulse) * 10);
      ctx.restore();
    }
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

  function getStations(w) {
    const stations = [
      { id: "bellows", label: "[E] Boost Bellows", x: w * 0.16 },
      { id: "slag", label: "[E] Skim Slag", x: w * 0.31 },
      { id: "latch", label: "[E] Toggle Latch", x: w * 0.42 },
      { id: "pour", label: "[E] Pour / Tilt", x: w * 0.56 }
    ];
    if (state.levelIdx === 1) {
      stations.push({ id: "sec-valve", label: "[E] Bend Valve Strip", x: w * 0.72 });
    }
    const submerged = state.waterHeight >= 32;
    if (!submerged) {
      for (const lv of state.lowerLevers) {
        stations.push({ id: lv.id, label: `[E] Pull ${lv.label}`, x: w * lv.xRatio });
      }
    }
    return stations;
  }

  function getNearbyStation() {
    const stations = getStations(state.width);
    let best = null;
    let bestDist = 68;
    for (const st of stations) {
      const d = Math.abs(state.player.x - st.x);
      if (d < bestDist) {
        bestDist = d;
        best = st;
      }
    }
    return best;
  }

  function interactWithNearby() {
    const st = getNearbyStation();
    state.player.interactTimer = 0.28;
    if (!st) {
      setStatus("Move closer to a foundry station (Furnace, Slag Pit, Latch, or Mold) to interact.");
      return;
    }
    if (st.id === "bellows") {
      state.heatPower = state.heatPower >= 90 ? 35 : Math.min(100, state.heatPower + 15);
      heatSlider.value = String(state.heatPower);
      heatVal.textContent = `${state.heatPower}%`;
      setStatus(`Bellows adjusted to ${state.heatPower}%.`);
    } else if (st.id === "slag") {
      const lvl = currentLevel();
      if (state.temperature < lvl.minTemp) {
        setStatus(`Too cold (${Math.round(state.temperature)} °C)! Heat furnace to ${lvl.minTemp} °C so thermal strips bend.`);
        return;
      }
      const heatFactor = Math.min(1.4, (state.temperature - lvl.minTemp) / 160 + 0.5);
      state.thermalStringBend = Math.min(1, state.thermalStringBend + 0.42 * heatFactor);
      if (state.thermalStringBend >= 0.75) {
        skimSlag();
        state.score += 10;
        setStatus("Thermal strips bent under heat! Molten Slag Gate activated (+25 pts).");
      } else {
        setStatus("Bending thermal strips... press [E] again or drag to activate!");
      }
    } else if (st.id === "latch") {
      toggleLatch();
    } else if (st.id === "pour") {
      if (!state.latchArmed) {
        setStatus("Cannot pour: Circuit Latch is DISARMED. Toggle Latch first!");
      } else {
        state.isPouring = !state.isPouring;
        setStatus(state.isPouring ? "Pouring molten bimetallic alloy..." : "Pouring stopped.");
      }
    } else if (st.id === "sec-valve") {
      const lvl = currentLevel();
      if (state.temperature < lvl.minTemp || state.temperature > lvl.maxTemp) {
        setStatus(`Outside exact band (${lvl.minTemp}–${lvl.maxTemp} °C)! Current: ${Math.round(state.temperature)} °C.`);
      } else {
        state.secondaryStripBend = Math.min(1, state.secondaryStripBend + 0.5);
        if (state.secondaryStripBend >= 0.85 && !state.secondaryLatchArmed) {
          state.secondaryLatchArmed = true;
          state.secondaryLatchPulse = 1;
          state.dualSyncTimer = 6.0;
          state.score += 50;
          setStatus("Secondary Valve ACTIVE at exact temp! 6s to pour dual-lane (+50 pts).");
        } else if (!state.secondaryLatchArmed) {
          setStatus("Bending Secondary Bimetallic Valve... press [E] again!");
        }
      }
    } else if (st.id === "drain-lever") {
      state.waterHeight = Math.max(0, state.waterHeight - 45);
      state.score += 30;
      setStatus("Emergency Drain Lever pulled! Water pumped down (+30 pts).");
    } else if (st.id === "aux-lever") {
      const lvl = currentLevel();
      state.temperature = (lvl.minTemp + lvl.maxTemp) / 2;
      state.score += 30;
      setStatus("Aux Heat Lever pulled! Furnace stabilized in target band (+30 pts).");
    }
  }

  function drawPlayer() {
    const p = state.player;
    const isMoving = Math.abs(p.vx) > 15 && p.onGround;
    const swing = isMoving ? Math.sin(p.animTime) * 10 : 0;
    const bob = p.onGround ? (isMoving ? Math.abs(Math.cos(p.animTime)) * 3 : Math.sin(p.animTime) * 1.5) : -4;
    const reach = p.interactTimer > 0 ? 10 : 0;

    ctx.save();
    ctx.translate(p.x, p.y - bob);
    ctx.scale(p.facing, 1);

    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.beginPath();
    ctx.ellipse(0, bob, 16, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.strokeStyle = "#3a322d";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-5, -22);
    ctx.lineTo(-5 - swing, -2);
    ctx.moveTo(5, -22);
    ctx.lineTo(5 + swing, -2);
    ctx.stroke();

    // Torso (heat-resistant apron)
    ctx.fillStyle = "#8c4a27";
    ctx.beginPath();
    ctx.roundRect(-11, -48, 22, 28, 4);
    ctx.fill();

    // Arm
    ctx.strokeStyle = "#d99b66";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(4, -42);
    ctx.lineTo(12 + reach, -26 - swing * 0.4 - reach * 0.5);
    ctx.stroke();

    // Helmet & Visor
    ctx.fillStyle = "#d4a037";
    ctx.beginPath();
    ctx.arc(0, -58, 11, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#2b2420";
    ctx.fillRect(-10, -58, 20, 9);
    ctx.fillStyle = "#7df0a5";
    ctx.fillRect(2, -56, 7, 4);

    ctx.restore();

    // Interaction prompt
    const near = getNearbyStation();
    if (near) {
      ctx.fillStyle = "rgba(18, 15, 13, 0.88)";
      ctx.strokeStyle = "#ffb347";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(p.x - 56, p.y - 96, 112, 22, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#ffb347";
      ctx.font = "bold 11px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(near.label, p.x, p.y - 81);
    }
  }

  function drawThermalStringsMechanism(w, h) {
    const mx = w * 0.31;
    const my = h * 0.56;
    const bendPx = state.thermalStringBend * 36;
    const active = state.thermalStringBend >= 0.75;

    // Frame
    ctx.fillStyle = "rgba(22, 18, 15, 0.9)";
    ctx.strokeStyle = active ? "#5ce68a" : "#5c4d42";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(mx - 62, my - 42, 124, 84, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = active ? "#5ce68a" : "#ffb347";
    ctx.font = "bold 10px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("THERMAL STRINGS", mx, my - 25);

    // Two bimetallic thermal strings that bend when pulled
    for (let i = -1; i <= 1; i += 2) {
      const sy = my + i * 11;
      ctx.strokeStyle = active ? "#5ce68a" : "#ff8c24";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(mx - 46, sy);
      ctx.quadraticCurveTo(mx, sy + bendPx, mx + 46, sy);
      ctx.stroke();
    }

    // Pull handle node
    ctx.fillStyle = active ? "#5ce68a" : "#ffd27d";
    ctx.beginPath();
    ctx.arc(mx, my + bendPx * 0.5, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#9e8f82";
    ctx.font = "10px Consolas, monospace";
    ctx.fillText(active ? "SLAG GATE OPEN" : "DRAG / [E] BEND", mx, my + 34);
  }

  function drawSlagCrusts(h) {
    const floorY = h * 0.82;
    for (const c of state.slagCrusts) {
      ctx.save();
      ctx.translate(c.x, floorY - c.h * 0.5);
      ctx.fillStyle = "#2b221e";
      ctx.strokeStyle = "#ff6b2b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-c.w / 2, -c.h / 2, c.w, c.h, 4);
      ctx.fill();
      ctx.stroke();

      // Glowing magma crack
      ctx.strokeStyle = "#ffb347";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.lineTo(0, -3);
      ctx.lineTo(8, 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function getPlatforms(w, h) {
    const plats = [
      { x: w * 0.08, y: h * 0.64, w: 140, h: 12 },
      { x: w * 0.08, y: h * 0.44, w: 150, h: 12 },
      { x: w * 0.24, y: h * 0.68, w: 130, h: 12 },
      { x: w * 0.52, y: h * 0.66, w: 140, h: 12 }
    ];
    if (state.levelIdx === 1) {
      // Split-lane catwalks leading to Right Secondary Bimetallic Valve
      plats.push({ x: w * 0.64, y: h * 0.50, w: 150, h: 12 });
      plats.push({ x: w * 0.34, y: h * 0.50, w: 110, h: 12 });
    }
    return plats;
  }

  function drawPlatforms(w, h) {
    const platforms = getPlatforms(w, h);
    for (const plat of platforms) {
      ctx.fillStyle = "#2d2520";
      ctx.strokeStyle = "#5c4d42";
      ctx.lineWidth = 2;
      ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
      ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);
    }
  }

  function drawRisingWater(w, h) {
    if (state.waterHeight <= 1) return;
    const floorY = h * 0.82;
    const topY = floorY - state.waterHeight;

    ctx.save();
    const waterGrad = ctx.createLinearGradient(0, topY, 0, floorY);
    waterGrad.addColorStop(0, "rgba(45, 165, 220, 0.45)");
    waterGrad.addColorStop(1, "rgba(18, 75, 115, 0.72)");
    ctx.fillStyle = waterGrad;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(0, topY);
    for (let x = 0; x <= w; x += 24) {
      const wave = Math.sin(x * 0.03 + state.time * 3.5) * 3;
      ctx.lineTo(x, topY + wave);
    }
    ctx.lineTo(w, floorY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(140, 225, 255, 0.65)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // 10-second surge countdown badge
    ctx.fillStyle = "rgba(18, 15, 13, 0.85)";
    ctx.fillRect(14, topY - 26, 138, 20);
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "bold 11px Consolas, monospace";
    ctx.textAlign = "left";
    ctx.fillText(`SURGE IN: ${Math.ceil(state.waterSurgeTimer)}s`, 22, topY - 12);
    ctx.restore();
  }

  function drawLowerLevers(w, h) {
    const floorY = h * 0.82;
    const submerged = state.waterHeight >= 32;
    for (const lv of state.lowerLevers) {
      const lx = w * lv.xRatio;
      ctx.save();
      ctx.fillStyle = "#2b2420";
      ctx.strokeStyle = submerged ? "#4a5a66" : "#ffb347";
      ctx.lineWidth = 2;
      ctx.fillRect(lx - 14, floorY - 10, 28, 10);
      ctx.strokeRect(lx - 14, floorY - 10, 28, 10);

      // Lever shaft
      ctx.strokeStyle = submerged ? "#5c6e7d" : "#d9cbbd";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(lx, floorY - 10);
      ctx.lineTo(lx + (submerged ? -8 : 10), floorY - 34);
      ctx.stroke();

      // Lever knob
      ctx.fillStyle = submerged ? "#5c6e7d" : "#ff8c24";
      ctx.beginPath();
      ctx.arc(lx + (submerged ? -8 : 10), floorY - 34, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = submerged ? "#ff6b57" : "#ffb347";
      ctx.font = "bold 10px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(submerged ? "SUBMERGED" : lv.label.toUpperCase(), lx, floorY + 14);
      ctx.restore();
    }
  }

  function drawSecondaryBimetallicLane(w, h) {
    if (state.levelIdx !== 1) return;
    const sx = w * 0.72;
    const sy = h * 0.34;
    const active = state.secondaryLatchArmed;
    const bend = state.secondaryStripBend * 22;

    // Split-lane visual divider banner
    ctx.save();
    ctx.strokeStyle = "rgba(255, 179, 71, 0.25)";
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.48, h * 0.14);
    ctx.lineTo(w * 0.48, h * 0.82);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "rgba(255, 179, 71, 0.65)";
    ctx.font = "bold 10px Consolas, monospace";
    ctx.textAlign = "center";
    ctx.fillText("LANE A: PRIMARY THERMAL", w * 0.24, h * 0.14);
    ctx.fillText("LANE B: SECONDARY VALVE", w * 0.72, h * 0.14);

    // Secondary Bimetallic Valve panel
    ctx.fillStyle = "rgba(20, 17, 15, 0.9)";
    ctx.strokeStyle = active ? "#5ce68a" : "#5c4d42";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(sx - 76, sy - 42, 152, 84, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = active ? "#5ce68a" : "#ffb347";
    ctx.font = "bold 10px Segoe UI, sans-serif";
    ctx.fillText("SECONDARY BIMETALLIC", sx, sy - 24);

    // Bendable bimetallic strip
    ctx.strokeStyle = active ? "#5ce68a" : "#f5b82e";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx - 48, sy);
    ctx.quadraticCurveTo(sx, sy + bend, sx + 48, sy - bend * 0.5);
    ctx.stroke();

    ctx.fillStyle = "#d9cbbd";
    ctx.font = "10px Consolas, monospace";
    ctx.fillText(
      active ? `SYNC: ${state.dualSyncTimer.toFixed(1)}s` : "EXACT TEMP + [E]",
      sx,
      sy + 28
    );

    // Energized trace to Crucible
    ctx.strokeStyle = active ? "#5ce68a" : "#3a322d";
    ctx.lineWidth = active ? 3 : 2;
    if (active) {
      ctx.shadowColor = "#5ce68a";
      ctx.shadowBlur = 10 + state.secondaryLatchPulse * 14;
    }
    ctx.beginPath();
    ctx.moveTo(sx - 76, sy);
    ctx.lineTo(w * 0.48 + 58, sy);
    ctx.lineTo(w * 0.48 + 58, h * 0.52 - 55);
    ctx.stroke();

    if (state.secondaryLatchPulse > 0.05) {
      ctx.globalAlpha = Math.min(1, state.secondaryLatchPulse * 1.4);
      ctx.fillStyle = "#5ce68a";
      ctx.font = "bold 11px Segoe UI, sans-serif";
      ctx.fillText("DUAL LATCH ACTIVE!", sx, sy - 52 - (1 - state.secondaryLatchPulse) * 8);
    }
    ctx.restore();
  }

  function drawGuidedOverlay() {
    if (state.levelIdx === 0) {
      ctx.save();
      ctx.fillStyle = "rgba(18, 15, 13, 0.84)";
      ctx.strokeStyle = "#ffb347";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(16, 16, 330, 74, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#ffb347";
      ctx.font = "bold 11px Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("LEVEL 1 OBJECTIVE: ACTIVATE 2 CIRCUIT LATCHES", 28, 34);

      ctx.fillStyle = "#e6d8cc";
      ctx.font = "11px Segoe UI, sans-serif";
      ctx.fillText("1. Keep slag skimmed (<45%) using Thermal Strings [E]/Drag", 28, 52);
      ctx.fillText("2. Heat Furnace (980-1220 C) to activate Circuit Latches", 28, 68);
      ctx.restore();
    } else if (state.levelIdx === 1) {
      const lvl = currentLevel();
      ctx.save();
      ctx.fillStyle = "rgba(18, 15, 13, 0.86)";
      ctx.strokeStyle = "#f5b82e";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(16, 16, 355, 86, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#f5b82e";
      ctx.font = "bold 11px Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("LEVEL 2: DUAL-TARGET SPLIT-LANE CHALLENGE", 28, 34);

      ctx.fillStyle = "#e6d8cc";
      ctx.font = "11px Consolas, monospace";
      ctx.fillText(`Target A (Ingots Cast):   ${state.ingotsCast} / ${lvl.targetIngots}`, 28, 52);
      ctx.fillText(`Target B (Dual Valves):   ${state.secondaryTargetsDone} / 2`, 28, 68);
      ctx.fillStyle = state.secondaryLatchArmed ? "#5ce68a" : "#7dd3fc";
      const syncTxt = state.secondaryLatchArmed ? `SYNC: ${state.dualSyncTimer.toFixed(1)}s` : `BAND: ${lvl.minTemp}-${lvl.maxTemp}C`;
      ctx.fillText(`${syncTxt} | Water: ${Math.round(state.waterHeight)}px`, 28, 86);
      ctx.restore();
    }
  }

  function render() {
    const { width: w, height: h } = state;
    ctx.save();
    if (state.shakeTime > 0 && state.settings.shake) {
      const mag = state.shakeTime * 18;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }
    drawHallBackground(w, h);
    drawPlatforms(w, h);
    drawFurnaceAndSlagPit(w, h);
    drawBimetallicStripAndCircuit(w, h);
    drawSecondaryBimetallicLane(w, h);
    drawThermalStringsMechanism(w, h);
    drawCrucible(w, h);
    drawIngotMold(w, h);
    drawLowerLevers(w, h);
    drawSlagCrusts(h);
    drawRisingWater(w, h);
    drawPlayer();
    drawSparks();
    drawGuidedOverlay();
    ctx.restore();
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
  restartBtn.addEventListener("click", restartGame);
  overlayRestartBtn.addEventListener("click", restartGame);
  menuBtn.addEventListener("click", showMenu);
  levelMenuBtn.addEventListener("click", showMenu);
  endMenuBtn.addEventListener("click", showMenu);
  startBtn.addEventListener("click", () => startGame(state.selectedStartLevel));
  nextLevelBtn.addEventListener("click", () => {
    const nextIdx = Math.min(LEVELS.length - 1, state.levelIdx + 1);
    jumpToLevel(nextIdx);
  });

  menuLevelBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedStartLevel = Number(btn.dataset.startLevel);
      syncLevelButtons();
    });
  });

  panelLevelBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      jumpToLevel(Number(btn.dataset.jumpLevel));
    });
  });

  const openInstructions = () => { instructionsModal.hidden = false; };
  const closeInstructions = () => { instructionsModal.hidden = true; };
  const openSettings = () => { settingsModal.hidden = false; };
  const closeSettings = () => {
    state.settings.fx = optFx.checked;
    state.settings.shake = optShake.checked;
    state.settings.difficulty = optDifficulty.value;
    settingsModal.hidden = true;
    setStatus(`Settings saved (FX: ${state.settings.fx ? "On" : "Off"}, Difficulty: ${state.settings.difficulty}).`, "info");
  };

  menuInstructionsBtn.addEventListener("click", openInstructions);
  panelHelpBtn.addEventListener("click", openInstructions);
  closeInstructionsBtn.addEventListener("click", closeInstructions);
  menuSettingsBtn.addEventListener("click", openSettings);
  panelSettingsBtn.addEventListener("click", openSettings);
  endSettingsBtn.addEventListener("click", openSettings);
  closeSettingsBtn.addEventListener("click", closeSettings);

  const startPour = () => {
    if (state.gameStatus !== "playing") return;
    if (!state.latchArmed) {
      setStatus("Cannot pour: Circuit Latch is DISARMED. Press SET (L) first.");
      return;
    }
    if (state.levelIdx === 1 && !state.secondaryLatchArmed) {
      setStatus("Level 2 Dual-Target: Activate Secondary Bimetallic Valve on Lane B first!");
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
    const k = e.key.toLowerCase();
    if (state.gameStatus === "menu" && e.code === "Enter") {
      startGame(state.selectedStartLevel);
      return;
    }
    if (state.gameStatus === "levelup" && e.code === "Enter") {
      jumpToLevel(Math.min(LEVELS.length - 1, state.levelIdx + 1));
      return;
    }
    if ((state.gameStatus === "won" || state.gameStatus === "lost") && (e.code === "Enter" || k === "x")) {
      restartGame();
      return;
    }
    if (k === "x") {
      restartGame();
      return;
    }
    if (state.gameStatus !== "playing") return;
    if (k === "a" || e.code === "ArrowLeft") {
      state.keys.left = true;
    } else if (k === "d" || e.code === "ArrowRight") {
      state.keys.right = true;
    } else if (k === "w" || e.code === "ArrowUp" || e.code === "Space") {
      e.preventDefault();
      state.keys.jump = true;
    } else if (k === "e") {
      interactWithNearby();
    } else if (k === "l") {
      toggleLatch();
    } else if (k === "k") {
      skimSlag();
    } else if (k === "p") {
      startPour();
    } else if (k === "r") {
      rechargeCrucible();
    }
  });

  window.addEventListener("keyup", (e) => {
    const k = e.key.toLowerCase();
    if (k === "a" || e.code === "ArrowLeft") {
      state.keys.left = false;
    } else if (k === "d" || e.code === "ArrowRight") {
      state.keys.right = false;
    } else if (k === "w" || e.code === "ArrowUp" || e.code === "Space") {
      state.keys.jump = false;
    } else if (k === "p") {
      stopPour();
    }
  });

  // Mouse interaction on canvas stations
  function getStationAtPoint(mx, my) {
    const w = state.width;
    const h = state.height;
    const hitboxes = [
      { id: "bellows", x: w * 0.16, y: h * 0.72, r: 75 },
      { id: "slag", x: w * 0.31, y: h * 0.80, r: 55 },
      { id: "latch", x: w * 0.16, y: h * 0.24, r: 85 },
      { id: "pour", x: w * 0.48, y: h * 0.55, r: 95 }
    ];
    if (state.levelIdx === 1) {
      hitboxes.push({ id: "sec-valve", x: w * 0.72, y: h * 0.34, r: 76 });
    }
    if (state.waterHeight < 32) {
      for (const lv of state.lowerLevers) {
        hitboxes.push({ id: lv.id, x: w * lv.xRatio, y: h * 0.80, r: 34 });
      }
    }
    for (const hb of hitboxes) {
      if (Math.hypot(mx - hb.x, my - hb.y) <= hb.r) return hb.id;
    }
    return null;
  }

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    if (state.isDraggingString) {
      const lvl = currentLevel();
      if (state.temperature < lvl.minTemp) {
        setStatus(`Too cold (${Math.round(state.temperature)} °C)! Heat furnace to ${lvl.minTemp} °C to bend strips.`);
        state.thermalStringBend = 0.1;
        return;
      }
      const centerY = state.height * 0.56;
      state.thermalStringBend = Math.max(0, Math.min(1, (my - centerY) / 48));
      if (state.thermalStringBend >= 0.75 && state.slagLevel > 0.05) {
        skimSlag();
        state.score += 10;
        setStatus("Thermal strips bent under heat! Molten Slag Gate activated (+25 pts).");
      }
      return;
    }
    const hit = getStationAtPoint(mx, my);
    canvas.style.cursor = hit ? "pointer" : "default";
  });

  canvas.addEventListener("mousedown", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const sx = state.width * 0.31;
    const sy = state.height * 0.56;
    if (Math.hypot(mx - sx, my - sy) <= 68) {
      state.isDraggingString = true;
    }
  });

  window.addEventListener("mouseup", () => {
    state.isDraggingString = false;
  });

  canvas.addEventListener("click", (e) => {
    if (state.gameStatus !== "playing") return;
    const rect = canvas.getBoundingClientRect();
    const id = getStationAtPoint(e.clientX - rect.left, e.clientY - rect.top);
    if (!id) return;
    state.player.interactTimer = 0.28;
    if (id === "bellows") {
      state.heatPower = state.heatPower >= 90 ? 35 : Math.min(100, state.heatPower + 15);
      heatSlider.value = String(state.heatPower);
      heatVal.textContent = `${state.heatPower}%`;
      setStatus(`Bellows adjusted to ${state.heatPower}%.`);
    } else if (id === "slag") {
      skimSlag();
    } else if (id === "latch") {
      toggleLatch();
    } else if (id === "pour") {
      if (!state.latchArmed) {
        setStatus("Cannot pour: Circuit Latch is DISARMED. Click Latch or press L/E.");
      } else if (state.levelIdx === 1 && !state.secondaryLatchArmed) {
        setStatus("Level 2 Dual-Target: Activate Secondary Bimetallic Valve on Lane B first!");
      } else {
        state.isPouring = !state.isPouring;
        setStatus(state.isPouring ? "Pouring molten bimetallic alloy..." : "Pouring stopped.");
      }
    } else if (id === "sec-valve") {
      const lvl = currentLevel();
      if (state.temperature < lvl.minTemp || state.temperature > lvl.maxTemp) {
        setStatus(`Outside exact band (${lvl.minTemp}–${lvl.maxTemp} °C)! Current: ${Math.round(state.temperature)} °C.`);
      } else {
        state.secondaryStripBend = Math.min(1, state.secondaryStripBend + 0.5);
        if (state.secondaryStripBend >= 0.85 && !state.secondaryLatchArmed) {
          state.secondaryLatchArmed = true;
          state.secondaryLatchPulse = 1;
          state.dualSyncTimer = 6.0;
          state.score += 50;
          setStatus("Secondary Valve ACTIVE at exact temp! 6s to pour dual-lane (+50 pts).");
        } else if (!state.secondaryLatchArmed) {
          setStatus("Bending Secondary Bimetallic Valve... click again or press [E]!");
        }
      }
    } else if (id === "drain-lever") {
      state.waterHeight = Math.max(0, state.waterHeight - 45);
      state.score += 30;
      setStatus("Emergency Drain Lever pulled! Water pumped down (+30 pts).");
    } else if (id === "aux-lever") {
      const lvl = currentLevel();
      state.temperature = (lvl.minTemp + lvl.maxTemp) / 2;
      state.score += 30;
      setStatus("Aux Heat Lever pulled! Furnace stabilized in target band (+30 pts).");
    }
  });
})();

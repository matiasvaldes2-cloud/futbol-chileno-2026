// ============================================================================
// MOTOR MODO DT / FOOTBALL MANAGER CHILE 2026 v5.0
// Incluye Simulador Visual 2D en Canvas con 22 Fichitas en Movimiento + Balón,
// control de velocidad (1x / 2x / 4x / Saltar), planteles cerrados 2026
// (18 jugadores por club) y cambios automáticos al minuto 65'.
// ============================================================================

(() => {
  const FM_DB = window.FM_CHILE_DATA;
  const SAVE_KEY = 'fq_fm2026_career_v2';

  // Coordenadas normalizadas (x: 0..1 de arco propio a rival, y: 0..1 arriba a abajo) para las 11 fichitas
  const FORMATIONS = {
    "4-3-3": {
      label: "4-3-3 Ofensivo",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "DEL", "DEL", "DEL"],
      rows: [[8, 9, 10], [5, 6, 7], [1, 2, 3, 4], [0]],
      coords: [
        [0.06, 0.50],
        [0.23, 0.16], [0.21, 0.38], [0.21, 0.62], [0.23, 0.84],
        [0.45, 0.25], [0.42, 0.50], [0.45, 0.75],
        [0.72, 0.20], [0.76, 0.50], [0.72, 0.80]
      ]
    },
    "4-4-2": {
      label: "4-4-2 Clásico",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "DEL", "DEL"],
      rows: [[9, 10], [5, 6, 7, 8], [1, 2, 3, 4], [0]],
      coords: [
        [0.06, 0.50],
        [0.23, 0.16], [0.21, 0.38], [0.21, 0.62], [0.23, 0.84],
        [0.48, 0.16], [0.45, 0.38], [0.45, 0.62], [0.48, 0.84],
        [0.75, 0.36], [0.75, 0.64]
      ]
    },
    "4-2-3-1": {
      label: "4-2-3-1 Control",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "MED", "DEL"],
      rows: [[10], [7, 8, 9], [5, 6], [1, 2, 3, 4], [0]],
      coords: [
        [0.06, 0.50],
        [0.23, 0.16], [0.21, 0.38], [0.21, 0.62], [0.23, 0.84],
        [0.39, 0.36], [0.39, 0.64],
        [0.60, 0.20], [0.58, 0.50], [0.60, 0.80],
        [0.78, 0.50]
      ]
    },
    "3-5-2": {
      label: "3-5-2 Carrileros",
      slots: ["ARQ", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "MED", "DEL", "DEL"],
      rows: [[9, 10], [4, 5, 6, 7, 8], [1, 2, 3], [0]],
      coords: [
        [0.06, 0.50],
        [0.22, 0.25], [0.20, 0.50], [0.22, 0.75],
        [0.49, 0.13], [0.44, 0.33], [0.42, 0.50], [0.44, 0.67], [0.49, 0.87],
        [0.75, 0.36], [0.75, 0.64]
      ]
    },
    "5-3-2": {
      label: "5-3-2 Muralla",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "DEL", "DEL"],
      rows: [[9, 10], [6, 7, 8], [1, 2, 3, 4, 5], [0]],
      coords: [
        [0.06, 0.50],
        [0.25, 0.12], [0.21, 0.31], [0.19, 0.50], [0.21, 0.69], [0.25, 0.88],
        [0.46, 0.26], [0.43, 0.50], [0.46, 0.74],
        [0.73, 0.36], [0.73, 0.64]
      ]
    }
  };

  const STYLES = {
    press:      { id: "press",      name: "🔥 Presión Alta",        beats: "possession", losesTo: "counter",    staminaCost: 13, linePush: +0.07, hint: "Ahoga a rivales de Posesión; vulnerable al Contragolpe." },
    possession: { id: "possession", name: "🧭 Posesión y Toque",    beats: "lowblock",   losesTo: "press",      staminaCost: 9,  linePush: +0.03, hint: "Abre rivales en Bloque Bajo; sufre ante Presión Alta." },
    lowblock:   { id: "lowblock",   name: "🛡️ Bloque Bajo y Orden", beats: "counter",    losesTo: "possession", staminaCost: 8,  linePush: -0.06, hint: "Anula el Contragolpe rival; cede terreno ante Posesión." },
    counter:    { id: "counter",    name: "⚡ Contragolpe Directo", beats: "press",      losesTo: "lowblock",   staminaCost: 10, linePush: -0.02, hint: "Letal contra Presión Alta; le cuesta ante Bloque Bajo." }
  };

  const MENTALITIES = {
    cautious:  { id: "cautious",  name: "🛡️ Cautelosa",   atkMod: -1.4, defMod: +2.6 },
    balanced:  { id: "balanced",  name: "⚖️ Equilibrada", atkMod: +0.6, defMod: +0.8 },
    attacking: { id: "attacking", name: "⚔️ Ofensiva",    atkMod: +2.8, defMod: -1.5 }
  };

  const PEP_TALKS = {
    calm:    { id: "calm",    name: "🧠 'Orden táctico y concentración los 90 minutos'" },
    passion: { id: "passion", name: "❤️ '¡Jueguen por esta camiseta y nuestra gente!'" },
    demand:  { id: "demand",  name: "🔥 '¡Salgan a presionar y ganar desde el minuto 1!'" }
  };

  function escapeHtml(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function generateSchedule(clubIds) {
    const teams = [...clubIds];
    const n = teams.length;
    const roundsFirstHalf = [];
    const rot = [...teams];

    for (let r = 0; r < n - 1; r++) {
      const matches = [];
      for (let i = 0; i < n / 2; i++) {
        const t1 = rot[i];
        const t2 = rot[n - 1 - i];
        if (r % 2 === 0) matches.push({ home: t1, away: t2 });
        else matches.push({ home: t2, away: t1 });
      }
      roundsFirstHalf.push(matches);
      const last = rot.pop();
      rot.splice(1, 0, last);
    }

    const roundsSecondHalf = roundsFirstHalf.map((matches) =>
      matches.map((m) => ({ home: m.away, away: m.home }))
    );

    return [...roundsFirstHalf, ...roundsSecondHalf];
  }

  function calcClubBaseRatings(players) {
    const byPos = (p) => players.filter((x) => x.pos === p).sort((a, b) => b.ovr - a.ovr);
    const avg = (arr) => (arr.length ? Math.round(arr.reduce((s, x) => s + x.ovr, 0) / arr.length) : 73);
    const atk = avg(byPos('DEL').slice(0, 3));
    const mid = avg(byPos('MED').slice(0, 4));
    const def = avg([...byPos('ARQ').slice(0, 1), ...byPos('DEF').slice(0, 4)]);
    return { atk, mid, def, ovr: Math.round((atk + mid + def) / 3) };
  }

  // ==========================================================================
  // ANIMADOR 2D DE CANCHA CON 22 FICHITAS Y BALÓN EN TIEMPO REAL (~32s a 1x)
  // ==========================================================================
  class Match2DPitchSimulator {
    constructor(canvas, report, homeClub, awayClub, onFinish) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.rep = report;
      this.homeClub = homeClub;
      this.awayClub = awayClub;
      this.onFinish = onFinish;

      this.speed = 1; // 1x (~32 seg por partido), 2x (~16 seg), 4x (~8 seg)
      this.matchMin = 0; // 0 .. 90
      this.stopped = false;
      this.lastTs = performance.now();

      // Colores de fichitas evitando choque cromático
      this.homeKit = window.getClubKitColors ? window.getClubKitColors(homeClub.name) : { primary: '#e11d48', secondary: '#ffffff', text: '#ffffff' };
      this.awayKit = window.getClubKitColors ? window.getClubKitColors(awayClub.name) : { primary: '#2563eb', secondary: '#facc15', text: '#ffffff' };
      if (this.homeKit.primary.toLowerCase() === this.awayKit.primary.toLowerCase()) {
        this.awayKit = {
          primary: this.awayKit.secondary !== this.homeKit.primary ? this.awayKit.secondary : '#facc15',
          secondary: '#0f172a',
          text: '#0f172a'
        };
      }

      const hCoords = (FORMATIONS[homeClub.formation] || FORMATIONS['4-3-3']).coords;
      const aCoords = (FORMATIONS[awayClub.formation] || FORMATIONS['4-3-3']).coords;
      const hPush = STYLES[homeClub.style]?.linePush || 0;
      const aPush = STYLES[awayClub.style]?.linePush || 0;

      this.homeTokens = homeClub.roster.slice(0, 11).map((p, i) => ({
        num: i + 1,
        name: p.name.split(' ').slice(-1)[0],
        pos: p.pos,
        baseX: i === 0 ? hCoords[i][0] : Math.min(0.84, Math.max(0.16, hCoords[i][0] + hPush)),
        baseY: hCoords[i][1],
        x: hCoords[i][0],
        y: hCoords[i][1],
        phase: Math.random() * Math.PI * 2
      }));

      this.awayTokens = awayClub.roster.slice(0, 11).map((p, i) => ({
        num: i + 1,
        name: p.name.split(' ').slice(-1)[0],
        pos: p.pos,
        baseX: i === 0 ? 1 - aCoords[i][0] : Math.min(0.84, Math.max(0.16, 1 - (aCoords[i][0] + aPush))),
        baseY: 1 - aCoords[i][1],
        x: 1 - aCoords[i][0],
        y: 1 - aCoords[i][1],
        phase: Math.random() * Math.PI * 2
      }));

      this.ball = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
      this.possTeam = 'home';
      this.carrierIdx = 6;
      this.passCooldown = 0;
      this.bannerText = '⚽ ¡PITAZO INICIAL!';
      this.bannerColor = '#38bdf8';
      this.bannerTimer = 1.8;
      this.triggeredEvents = new Set();

      this.setupHiDPI();
      this.frameLoop = this.frameLoop.bind(this);
      requestAnimationFrame(this.frameLoop);
    }

    setupHiDPI() {
      const dpr = window.devicePixelRatio || 1;
      const w = 620;
      const h = 360;
      this.w = w;
      this.h = h;
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    setSpeed(mult) {
      this.speed = mult;
    }

    skipToEnd() {
      this.stopped = true;
      this.onFinish();
    }

    updateSimulation(dt) {
      // A 1x: 90 minutos duran ~32 segundos => 2.8125 minutos de partido por segundo real
      const prevMin = this.matchMin;
      this.matchMin = Math.min(90, this.matchMin + dt * 2.82 * this.speed);

      if (this.bannerTimer > 0) {
        this.bannerTimer = Math.max(0, this.bannerTimer - dt);
      }

      // Verificar si hay un evento programado cerca o recién alcanzado
      const upcomingEvent = this.rep.timeline.find(
        (ev, idx) => !this.triggeredEvents.has(idx) && ev.min <= this.matchMin + 2.4 && ev.min >= this.matchMin - 0.5
      );

      // Disparar evento exacto al cruzar su minuto
      this.rep.timeline.forEach((ev, idx) => {
        if (!this.triggeredEvents.has(idx) && this.matchMin >= ev.min) {
          this.triggeredEvents.add(idx);
          if (ev.type === 'goal') {
            if (window.stadiumAudio) window.stadiumAudio.goal();
            this.bannerText = ev.text;
            this.bannerColor = '#10b981';
            this.bannerTimer = 2.6;
            // Balón dentro del arco rival
            this.ball.x = ev.side === 'home' ? 0.985 : 0.015;
            this.ball.y = 0.46 + Math.random() * 0.08;
            this.ball.tx = this.ball.x;
            this.ball.ty = this.ball.y;
          } else if (ev.type === 'save') {
            this.bannerText = ev.text;
            this.bannerColor = '#facc15';
            this.bannerTimer = 1.8;
          } else if (ev.type === 'sub') {
            this.bannerText = '🔄 65\' Triple Cambio Automático';
            this.bannerColor = '#38bdf8';
            this.bannerTimer = 2.0;
          }
          // Actualizar marcador y log lateral en DOM
          this.syncDomHud();
        }
      });

      if (Math.floor(prevMin) !== Math.floor(this.matchMin)) {
        this.syncDomHud();
      }

      // Movimiento táctico del balón
      this.passCooldown -= dt * this.speed;
      if (upcomingEvent && upcomingEvent.type === 'goal') {
        // Armar jugada de ataque hacia el arco correspondiente
        this.possTeam = upcomingEvent.side;
        const attackers = this.possTeam === 'home' ? this.homeTokens : this.awayTokens;
        this.carrierIdx = 8 + (upcomingEvent.min % 3); // uno de los atacantes
        const striker = attackers[Math.min(10, this.carrierIdx)];
        this.ball.tx = this.possTeam === 'home' ? 0.88 : 0.12;
        this.ball.ty = striker ? striker.y : 0.5;
      } else if (this.passCooldown <= 0 && this.bannerColor !== '#10b981') {
        this.passCooldown = 0.65 + Math.random() * 0.55;
        // Cambiar posesión según porcentaje real del partido
        if (Math.random() < 0.28) {
          this.possTeam = Math.random() * 100 < this.rep.possHome ? 'home' : 'away';
        }
        // Elegir nuevo receptor de pase (evitando arquero casi siempre)
        const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        this.carrierIdx = pool[Math.floor(Math.random() * pool.length)];
      }

      const activeTeam = this.possTeam === 'home' ? this.homeTokens : this.awayTokens;
      const carrier = activeTeam[this.carrierIdx] || activeTeam[6];

      if (!(this.bannerTimer > 1.4 && this.bannerColor === '#10b981')) {
        this.ball.tx = carrier.x + (this.possTeam === 'home' ? 0.018 : -0.018);
        this.ball.ty = carrier.y;
      }

      const ballLerp = Math.min(1, dt * 6.5 * this.speed);
      this.ball.x += (this.ball.tx - this.ball.x) * ballLerp;
      this.ball.y += (this.ball.ty - this.ball.y) * ballLerp;

      // Mover las 22 fichitas con desplazamiento colectivo hacia la zona del balón
      const shiftX = (this.ball.x - 0.5) * 0.24;
      const shiftY = (this.ball.y - 0.5) * 0.18;
      const tNow = performance.now() * 0.0025;

      const moveTokens = (tokens, isHome) => {
        tokens.forEach((tk, idx) => {
          if (idx === 0) {
            // Arquero sigue la coordenada Y del balón cerca de su línea
            const gkTargetX = isHome ? 0.045 : 0.955;
            const gkTargetY = Math.min(0.58, Math.max(0.42, 0.5 + (this.ball.y - 0.5) * 0.35));
            tk.x += (gkTargetX - tk.x) * Math.min(1, dt * 5 * this.speed);
            tk.y += (gkTargetY - tk.y) * Math.min(1, dt * 5 * this.speed);
            return;
          }

          const hasBallTeam = (isHome && this.possTeam === 'home') || (!isHome && this.possTeam === 'away');
          const attackPush = hasBallTeam ? (isHome ? 0.06 : -0.06) : (isHome ? -0.04 : 0.04);
          const wobbleX = Math.cos(tNow + tk.phase) * 0.018;
          const wobbleY = Math.sin(tNow * 1.2 + tk.phase) * 0.022;

          let tx = Math.min(0.93, Math.max(0.07, tk.baseX + shiftX + attackPush + wobbleX));
          let ty = Math.min(0.92, Math.max(0.08, tk.baseY + shiftY + wobbleY));

          // Si es el portador o presionador cercano, acercarse más a la jugada
          if (hasBallTeam && idx === this.carrierIdx) {
            tx = Math.min(0.92, Math.max(0.08, tx + (isHome ? 0.04 : -0.04)));
          }

          const pLerp = Math.min(1, dt * 3.4 * this.speed);
          tk.x += (tx - tk.x) * pLerp;
          tk.y += (ty - tk.y) * pLerp;
        });
      };

      moveTokens(this.homeTokens, true);
      moveTokens(this.awayTokens, false);
    }

    syncDomHud() {
      const minEl = document.getElementById('fm2dClock');
      const scoreEl = document.getElementById('fm2dScore');
      const logEl = document.getElementById('fm2dLog');
      if (!minEl || !scoreEl || !logEl) return;

      const curMin = Math.floor(this.matchMin);
      minEl.textContent = curMin >= 90 ? "FINAL 90'" : `${curMin}'`;

      const eventsSoFar = this.rep.timeline.filter((_, idx) => this.triggeredEvents.has(idx));
      const hNow = eventsSoFar.filter((e) => e.type === 'goal' && e.side === 'home').length;
      const aNow = eventsSoFar.filter((e) => e.type === 'goal' && e.side === 'away').length;
      scoreEl.textContent = `${hNow} - ${aNow}`;

      logEl.innerHTML =
        eventsSoFar.length > 0
          ? [...eventsSoFar]
              .reverse()
              .map((ev) => `<div class="fm-log-line">${escapeHtml(ev.text)}</div>`)
              .join('')
          : `<div class="fm-log-line muted">⚽ Balón en disputa · Posesión ${this.rep.possHome}% - ${this.rep.possAway}%</div>`;
    }

    drawPitch() {
      const ctx = this.ctx;
      const W = this.w;
      const H = this.h;
      const pad = 18;
      const pw = W - pad * 2;
      const ph = H - pad * 2;

      // Franjas de césped
      const stripes = 10;
      for (let i = 0; i < stripes; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#065f46' : '#047857';
        ctx.fillRect(pad + (pw / stripes) * i, pad, pw / stripes + 1, ph);
      }

      // Borde exterior oscuro
      ctx.fillStyle = '#052e16';
      ctx.fillRect(0, 0, W, pad);
      ctx.fillRect(0, H - pad, W, pad);
      ctx.fillRect(0, 0, pad, H);
      ctx.fillRect(W - pad, 0, pad, H);

      // Líneas de cal
      ctx.strokeStyle = 'rgba(255,255,255,0.78)';
      ctx.lineWidth = 2;
      ctx.strokeRect(pad, pad, pw, ph);

      // Línea media y círculo central
      ctx.beginPath();
      ctx.moveTo(W / 2, pad);
      ctx.lineTo(W / 2, H - pad);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 42, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 3, 0, Math.PI * 2);
      ctx.fill();

      // Áreas grandes y chicas
      const areaW = 86;
      const areaH = 176;
      const smallW = 32;
      const smallH = 88;
      ctx.strokeRect(pad, (H - areaH) / 2, areaW, areaH);
      ctx.strokeRect(W - pad - areaW, (H - areaH) / 2, areaW, areaH);
      ctx.strokeRect(pad, (H - smallH) / 2, smallW, smallH);
      ctx.strokeRect(W - pad - smallW, (H - smallH) / 2, smallW, smallH);

      // Arcos
      const goalH = 52;
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(pad - 10, (H - goalH) / 2, 10, goalH);
      ctx.fillRect(W - pad, (H - goalH) / 2, 10, goalH);
      ctx.strokeRect(pad - 10, (H - goalH) / 2, 10, goalH);
      ctx.strokeRect(W - pad, (H - goalH) / 2, 10, goalH);

      // Función auxiliar para convertir 0..1 a píxeles
      const toX = (nx) => pad + nx * pw;
      const toY = (ny) => pad + ny * ph;

      // Dibujar las 22 fichitas
      const drawToken = (tk, kit, isCarrier) => {
        const cx = toX(tk.x);
        const cy = toY(tk.y);

        // Sombra
        ctx.fillStyle = 'rgba(0,0,0,0.38)';
        ctx.beginPath();
        ctx.ellipse(cx, cy + 9, 10, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Halo si lleva la pelota
        if (isCarrier) {
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, 14, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Cuerpo de la fichita
        ctx.fillStyle = kit.primary;
        ctx.beginPath();
        ctx.arc(cx, cy, 10.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.lineWidth = 2.2;
        ctx.strokeStyle = kit.secondary || '#ffffff';
        ctx.stroke();

        // Número de dorsal
        ctx.fillStyle = kit.text;
        ctx.font = 'bold 9.5px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(tk.num), cx, cy + 0.5);

        // Apellido sobre el jugador activo
        if (isCarrier) {
          ctx.fillStyle = 'rgba(7,11,20,0.82)';
          const tw = ctx.measureText(tk.name).width + 10;
          ctx.fillRect(cx - tw / 2, cy - 25, tw, 13);
          ctx.fillStyle = '#fde047';
          ctx.font = 'bold 9px Arial, sans-serif';
          ctx.fillText(tk.name, cx, cy - 18.5);
        }
      };

      this.homeTokens.forEach((tk, i) => drawToken(tk, this.homeKit, this.possTeam === 'home' && this.carrierIdx === i));
      this.awayTokens.forEach((tk, i) => drawToken(tk, this.awayKit, this.possTeam === 'away' && this.carrierIdx === i));

      // Dibujar Balón
      const bx = toX(this.ball.x);
      const by = toY(this.ball.y);
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.beginPath();
      ctx.arc(bx + 1.5, by + 3, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(bx, by, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Banner de evento (GOL / ATAJADA / CAMBIOS)
      if (this.bannerTimer > 0 && this.bannerText) {
        ctx.save();
        ctx.fillStyle = 'rgba(7, 11, 20, 0.88)';
        ctx.strokeStyle = this.bannerColor;
        ctx.lineWidth = 2;
        const bw = Math.min(pw - 30, 440);
        const bx0 = (W - bw) / 2;
        ctx.fillRect(bx0, 26, bw, 32);
        ctx.strokeRect(bx0, 26, bw, 32);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12.5px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.bannerText.slice(0, 58), W / 2, 42);
        ctx.restore();
      }
    }

    frameLoop(now) {
      if (this.stopped) return;
      const dt = Math.min(0.08, (now - this.lastTs) / 1000);
      this.lastTs = now;

      this.updateSimulation(dt);
      this.drawPitch();

      if (this.matchMin >= 90 && this.bannerTimer <= 0.1) {
        this.stopped = true;
        this.onFinish();
        return;
      }
      requestAnimationFrame(this.frameLoop);
    }
  }

  // ==========================================================================
  // CLASE PRINCIPAL FOOTBALL MANAGER CHILE 2026
  // ==========================================================================
  class FootballManagerChile {
    constructor() {
      this.career = this.loadCareer();
      this.selectedLeaguePicker = 'primera';
      this.swapSourceIndex = null;
      this.activePitchSim = null;
      this.subTab = 'standings';
    }

    loadCareer() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (_) {
        return null;
      }
    }

    saveCareer() {
      if (this.career) localStorage.setItem(SAVE_KEY, JSON.stringify(this.career));
      else localStorage.removeItem(SAVE_KEY);
    }

    autoPickBestXI(roster, formationKey) {
      const slots = FORMATIONS[formationKey].slots;
      const pool = roster.map((p, i) => ({ ...p, origIdx: i }));
      const chosenIds = new Set();
      const starters = [];

      slots.forEach((neededPos) => {
        const candidates = pool
          .filter((p) => !chosenIds.has(p.uid))
          .sort((a, b) => {
            const aMatch = a.pos === neededPos ? 12 : (neededPos !== 'ARQ' && a.pos !== 'ARQ' ? 0 : -35);
            const bMatch = b.pos === neededPos ? 12 : (neededPos !== 'ARQ' && a.pos !== 'ARQ' ? 0 : -35);
            const aScore = a.ovr * (0.65 + (a.stamina / 100) * 0.35) + aMatch;
            const bScore = b.ovr * (0.65 + (b.stamina / 100) * 0.35) + bMatch;
            return bScore - aScore;
          });
        const pick = candidates[0];
        chosenIds.add(pick.uid);
        starters.push(roster.find((r) => r.uid === pick.uid));
      });

      const bench = roster.filter((r) => !chosenIds.has(r.uid)).sort((a, b) => b.ovr - a.ovr);
      return [...starters, ...bench];
    }

    startNewCareer(divisionKey, clubId) {
      if (this.activePitchSim) {
        this.activePitchSim.stopped = true;
        this.activePitchSim = null;
      }
      const clubsRaw = FM_DB[divisionKey];
      const clubs = {};
      const table = {};

      clubsRaw.forEach((c) => {
        let roster = c.players.map(([name, pos, ovr], idx) => ({
          uid: `${c.id}_${idx}`,
          name,
          pos,
          ovr,
          stamina: 100,
          goals: 0
        }));
        roster = this.autoPickBestXI(roster, c.aiFormation);

        clubs[c.id] = {
          id: c.id,
          name: c.name,
          stadium: c.stadium,
          boardGoal: c.boardGoal,
          formation: c.aiFormation,
          style: c.aiStyle,
          mentality: 'balanced',
          pepTalk: 'passion',
          morale: 78,
          roster
        };

        table[c.id] = {
          id: c.id,
          team: c.name,
          pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0, dif: 0, pts: 0,
          form: []
        };
      });

      const schedule = generateSchedule(clubsRaw.map((c) => c.id));

      this.career = {
        division: divisionKey,
        divisionTitle: divisionKey === 'primera' ? 'Liga de Primera 2026' : 'Primera B · Ascenso 2026',
        userClubId: clubId,
        round: 0,
        finished: false,
        clubs,
        table,
        schedule,
        lastRoundResults: [],
        lastMatchReport: null
      };

      this.swapSourceIndex = null;
      this.saveCareer();
      this.render();
    }

    evaluateTeamMatchStrength(club, opponent, isHome, isUser) {
      const slots = FORMATIONS[club.formation].slots;
      const starters = club.roster.slice(0, 11);

      let sumEff = 0;
      let outOfPosCount = 0;
      let tiredCount = 0;

      starters.forEach((p, idx) => {
        const slotPos = slots[idx];
        const stamFactor = p.stamina >= 75
          ? 0.96 + (p.stamina - 75) * 0.0024
          : 0.72 + (p.stamina / 75) * 0.24;
        if (p.stamina < 72) tiredCount++;

        let posMod = 0;
        if (p.pos !== slotPos) {
          outOfPosCount++;
          posMod = (p.pos === 'ARQ' || slotPos === 'ARQ') ? -14 : -4.5;
        }
        sumEff += p.ovr * stamFactor + posMod;
      });

      const baseXI = sumEff / 11;
      const myStyle = STYLES[club.style];
      let tacticBonus = 0;
      let tacticReason = '';

      if (myStyle.beats === opponent.style) {
        tacticBonus = isUser ? 4.5 : 3.2;
        tacticReason = `¡Acierto táctico! Tu ${myStyle.name} superó su ${STYLES[opponent.style].name}`;
      } else if (myStyle.losesTo === opponent.style) {
        tacticBonus = -3.0;
        tacticReason = `Su ${STYLES[opponent.style].name} complicó tu ${myStyle.name}`;
      }

      let managementBonus = 0;
      if (isUser) {
        if (outOfPosCount === 0 && tiredCount === 0) managementBonus += 2.2;
        if (club.morale >= 82) managementBonus += 1.1;
      }

      let pepBonus = 0;
      if (isUser) {
        const oppAvg = opponent.roster.slice(0, 11).reduce((s, p) => s + p.ovr, 0) / 11;
        const myRawAvg = starters.reduce((s, p) => s + p.ovr, 0) / 11;
        if (club.pepTalk === 'calm' && oppAvg > myRawAvg + 1.5) pepBonus = 1.9;
        else if (club.pepTalk === 'passion' && isHome) pepBonus = 1.7;
        else if (club.pepTalk === 'demand' && myRawAvg >= oppAvg) pepBonus = 1.6;
        else pepBonus = 0.7;
      }

      const homeBonus = isHome ? 1.6 : 0;
      const ment = MENTALITIES[club.mentality || 'balanced'];

      return {
        atkPower: baseXI + tacticBonus + managementBonus + pepBonus + homeBonus + ment.atkMod,
        defPower: baseXI + tacticBonus * 0.8 + managementBonus + pepBonus * 0.7 + homeBonus + ment.defMod,
        tacticReason
      };
    }

    pickScorer(activeEleven) {
      const weights = activeEleven.map((p) => {
        if (p.pos === 'DEL') return 48 + (p.ovr - 70) * 1.5;
        if (p.pos === 'MED') return 24 + (p.ovr - 70);
        if (p.pos === 'DEF') return 7;
        return 0.4;
      });
      const total = weights.reduce((a, b) => a + b, 0);
      let r = Math.random() * total;
      for (let i = 0; i < activeEleven.length; i++) {
        r -= weights[i];
        if (r <= 0) return activeEleven[i];
      }
      return activeEleven[activeEleven.length - 1];
    }

    performAutoSubs(club) {
      const starters = club.roster.slice(0, 11);
      const bench = club.roster.slice(11);
      const subsMade = [];
      const usedBench = new Set();

      const fieldIdxs = starters
        .map((p, idx) => ({ p, idx }))
        .filter((x) => x.p.pos !== 'ARQ')
        .sort((a, b) => a.p.stamina - b.p.stamina);

      for (const item of fieldIdxs) {
        if (subsMade.length >= 3) break;
        const samePosSub = bench
          .filter((b) => !usedBench.has(b.uid) && b.pos === item.p.pos && b.stamina >= item.p.stamina)
          .sort((a, b) => b.ovr - a.ovr)[0];
        const fallbackSub = bench
          .filter((b) => !usedBench.has(b.uid) && b.pos !== 'ARQ')
          .sort((a, b) => b.ovr - a.ovr)[0];
        const chosenSub = samePosSub || fallbackSub;
        if (chosenSub) {
          usedBench.add(chosenSub.uid);
          subsMade.push({ out: item.p, in: chosenSub });
        }
      }
      return subsMade;
    }

    simulateSingleMatch(homeId, awayId) {
      const C = this.career;
      const home = C.clubs[homeId];
      const away = C.clubs[awayId];
      const userIsHome = homeId === C.userClubId;
      const userIsAway = awayId === C.userClubId;

      if (!userIsHome) home.roster = this.autoPickBestXI(home.roster, home.formation);
      if (!userIsAway) away.roster = this.autoPickBestXI(away.roster, away.formation);

      const hEval = this.evaluateTeamMatchStrength(home, away, true, userIsHome);
      const aEval = this.evaluateTeamMatchStrength(away, home, false, userIsAway);

      const hDiff = hEval.atkPower - aEval.defPower;
      const aDiff = aEval.atkPower - hEval.defPower;

      const hLambda = Math.max(0.35, Math.min(3.3, 1.32 + hDiff * 0.105));
      const aLambda = Math.max(0.30, Math.min(3.1, 1.08 + aDiff * 0.105));

      let hGoals = 0;
      let aGoals = 0;
      const timeline = [];

      let hActive = [...home.roster.slice(0, 11)];
      let aActive = [...away.roster.slice(0, 11)];
      const hSubs = this.performAutoSubs(home);
      const aSubs = this.performAutoSubs(away);

      const checkpoints = [11, 24, 38, 53, 65, 75, 86];
      checkpoints.forEach((baseMin) => {
        const min = baseMin + Math.floor(Math.random() * 4);

        if (baseMin === 65) {
          if (userIsHome || userIsAway) {
            const mySubs = userIsHome ? hSubs : aSubs;
            if (mySubs.length > 0) {
              const names = mySubs.map((s) => `${s.in.name} por ${s.out.name}`).join(', ');
              timeline.push({ min: 65, type: 'sub', text: `🔄 65' Cambios automáticos: entran ${names}` });
            }
          }
          hSubs.forEach((s) => {
            const idx = hActive.findIndex((p) => p.uid === s.out.uid);
            if (idx !== -1) hActive[idx] = s.in;
          });
          aSubs.forEach((s) => {
            const idx = aActive.findIndex((p) => p.uid === s.out.uid);
            if (idx !== -1) aActive[idx] = s.in;
          });
        }

        const pHomeGoal = Math.min(0.46, hLambda / 6.4);
        const pAwayGoal = Math.min(0.44, aLambda / 6.4);

        if (Math.random() < pHomeGoal) {
          hGoals++;
          const scorer = this.pickScorer(hActive);
          scorer.goals = (scorer.goals || 0) + 1;
          timeline.push({
            min,
            type: 'goal',
            side: 'home',
            scorerName: scorer.name,
            text: `⚽ ${min}' ¡GOL de ${home.name}! ${scorer.name} (${hGoals}-${aGoals})`
          });
        } else if (Math.random() < pAwayGoal) {
          aGoals++;
          const scorer = this.pickScorer(aActive);
          scorer.goals = (scorer.goals || 0) + 1;
          timeline.push({
            min,
            type: 'goal',
            side: 'away',
            scorerName: scorer.name,
            text: `⚽ ${min}' ¡GOL de ${away.name}! ${scorer.name} (${hGoals}-${aGoals})`
          });
        } else if ((userIsHome || userIsAway) && Math.random() < 0.35) {
          const gk = (Math.random() < 0.5 ? hActive : aActive)[0];
          timeline.push({
            min,
            type: 'save',
            text: `🧤 ${min}' ¡Atajadón de ${gk.name} para salvar su arco!`
          });
        }
      });

      const updateRow = (row, gf, gc) => {
        row.pj++;
        row.gf += gf;
        row.gc += gc;
        row.dif = row.gf - row.gc;
        if (gf > gc) {
          row.g++;
          row.pts += 3;
          row.form = [...row.form.slice(-4), 'G'];
        } else if (gf === gc) {
          row.e++;
          row.pts += 1;
          row.form = [...row.form.slice(-4), 'E'];
        } else {
          row.p++;
          row.form = [...row.form.slice(-4), 'P'];
        }
      };

      updateRow(C.table[homeId], hGoals, aGoals);
      updateRow(C.table[awayId], aGoals, hGoals);

      const applyFatigue = (club, subs, won, drew) => {
        const cost = STYLES[club.style].staminaCost;
        const subbedOutIds = new Set(subs.map((s) => s.out.uid));
        const subbedInIds = new Set(subs.map((s) => s.in.uid));

        club.roster.forEach((p, idx) => {
          if (idx < 11) {
            const drop = p.pos === 'ARQ' ? 3 : subbedOutIds.has(p.uid) ? Math.round(cost * 0.65) : cost;
            p.stamina = Math.max(52, p.stamina - drop + Math.floor(Math.random() * 3));
          } else if (subbedInIds.has(p.uid)) {
            p.stamina = Math.min(100, p.stamina + 8);
          } else {
            p.stamina = Math.min(100, p.stamina + 22);
          }
          p.stamina = Math.min(100, p.stamina + 5);
        });

        if (won) club.morale = Math.min(99, club.morale + 6);
        else if (drew) club.morale = Math.min(95, Math.max(60, club.morale + 1));
        else club.morale = Math.max(52, club.morale - 6);
      };

      applyFatigue(home, hSubs, hGoals > aGoals, hGoals === aGoals);
      applyFatigue(away, aSubs, aGoals > hGoals, aGoals === hGoals);

      const possHome = Math.min(68, Math.max(32, Math.round(50 + (home.style === 'possession' ? 7 : home.style === 'lowblock' ? -6 : 0) + (hEval.atkPower - aEval.atkPower) * 0.6)));

      return {
        homeId,
        awayId,
        homeName: home.name,
        awayName: away.name,
        hGoals,
        aGoals,
        possHome,
        possAway: 100 - possHome,
        shotsHome: Math.max(hGoals + 2, Math.round(hLambda * 6.5)),
        shotsAway: Math.max(aGoals + 2, Math.round(aLambda * 6.5)),
        timeline,
        tacticFeedback: userIsHome ? hEval.tacticReason : userIsAway ? aEval.tacticReason : ''
      };
    }

    playCurrentRound(visual2D = true) {
      if (!this.career || this.career.finished || this.activePitchSim) return;
      const C = this.career;
      const fixtures = C.schedule[C.round];
      if (!fixtures) return;

      // Guardar snapshot pre-partido de los planteles titulares para dibujar las fichitas
      const myFx = fixtures.find((f) => f.home === C.userClubId || f.away === C.userClubId);
      const snapHome = JSON.parse(JSON.stringify(C.clubs[myFx.home]));
      const snapAway = JSON.parse(JSON.stringify(C.clubs[myFx.away]));

      const results = [];
      let userReport = null;

      fixtures.forEach((fx) => {
        const rep = this.simulateSingleMatch(fx.home, fx.away);
        results.push(rep);
        if (fx.home === C.userClubId || fx.away === C.userClubId) {
          userReport = rep;
        }
      });

      C.lastRoundResults = results;
      C.lastMatchReport = userReport;
      C.round++;
      if (C.round >= C.schedule.length) {
        C.finished = true;
      }
      this.saveCareer();

      if (!visual2D || !userReport) {
        if (window.stadiumAudio) window.stadiumAudio.whistle();
        this.render(true);
        this.celebrateIfChampion();
        return;
      }

      this.launch2DPitchMatch(userReport, snapHome, snapAway);
    }

    launch2DPitchMatch(rep, homeSnap, awaySnap) {
      if (window.stadiumAudio) window.stadiumAudio.whistle();
      const box = document.getElementById('fmLiveSimBox');
      if (!box) {
        this.render(true);
        return;
      }
      box.classList.remove('hidden');
      box.innerHTML = `
        <div class="fm-sim-header">
          <span class="live-chip" id="fm2dClock">0'</span>
          <div class="fm-speed-controls">
            <button class="len-pill active" data-sim-speed="1">1x Normal</button>
            <button class="len-pill" data-sim-speed="2">2x Rápido</button>
            <button class="len-pill" data-sim-speed="4">4x Turbo</button>
            <button class="len-pill" id="fmSkipMatchBtn">⏭️ Final 90'</button>
          </div>
        </div>

        <div class="fm-sim-scoreline">
          <div class="fm-sim-team">${window.renderClubCrestHTML(rep.homeName, '', 'club-crest-img')} <strong>${escapeHtml(rep.homeName)}</strong></div>
          <div class="fm-sim-digits" id="fm2dScore">0 - 0</div>
          <div class="fm-sim-team"><strong>${escapeHtml(rep.awayName)}</strong> ${window.renderClubCrestHTML(rep.awayName, '', 'club-crest-img')}</div>
        </div>

        <div class="fm-2d-canvas-wrap">
          <canvas id="fm2dMatchCanvas" class="fm-2d-canvas"></canvas>
        </div>

        ${rep.tacticFeedback ? `<div class="fm-tactic-banner">📋 ${escapeHtml(rep.tacticFeedback)}</div>` : ''}
        <div class="fm-sim-log" id="fm2dLog">
          <div class="fm-log-line muted">⚽ Rueda el balón en ${escapeHtml(homeSnap.stadium)}...</div>
        </div>
      `;

      const canvas = document.getElementById('fm2dMatchCanvas');
      this.activePitchSim = new Match2DPitchSimulator(canvas, rep, homeSnap, awaySnap, () => {
        this.activePitchSim = null;
        if (window.stadiumAudio) window.stadiumAudio.whistle();
        this.render(true);
        this.celebrateIfChampion();
      });

      box.querySelectorAll('[data-sim-speed]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!this.activePitchSim) return;
          this.activePitchSim.setSpeed(Number(btn.dataset.simSpeed));
          box.querySelectorAll('[data-sim-speed]').forEach((b) => b.classList.toggle('active', b === btn));
        });
      });

      document.getElementById('fmSkipMatchBtn').addEventListener('click', () => {
        if (this.activePitchSim) this.activePitchSim.skipToEnd();
      });
    }

    celebrateIfChampion() {
      if (!this.career?.finished) return;
      const sorted = this.getSortedStandings();
      if (sorted[0]?.id === this.career.userClubId && window.stadiumAudio) {
        window.stadiumAudio.champion();
      }
    }

    getSortedStandings() {
      return Object.values(this.career.table).sort(
        (a, b) => b.pts - a.pts || b.dif - a.dif || b.gf - a.gf
      );
    }

    getTopScorers() {
      const all = [];
      Object.values(this.career.clubs).forEach((c) => {
        c.roster.forEach((p) => {
          if (p.goals > 0) all.push({ name: p.name, club: c.name, pos: p.pos, ovr: p.ovr, goals: p.goals });
        });
      });
      return all.sort((a, b) => b.goals - a.goals || b.ovr - a.ovr).slice(0, 15);
    }

    render(keepSimLog = false) {
      if (this.activePitchSim) return; // no sobrescribir mientras corre el partido 2D
      const root = document.getElementById('fmRootContainer');
      if (!root) return;

      if (!this.career) this.renderClubSelectionScreen(root);
      else this.renderCareerDashboard(root, keepSimLog);
    }

    renderClubSelectionScreen(root) {
      const list = FM_DB[this.selectedLeaguePicker];
      root.innerHTML = `
        <div class="fm-picker-header">
          <div>
            <span class="live-chip">👔 MODO DT 2D · PLANTILLAS DE CIERRE 2026 (SIN FICHAJES)</span>
            <h2>Elige tu Club para Dirigir las 30 Fechas</h2>
            <p class="muted">Partidos simulados en cancha 2D con las <strong>22 fichitas en movimiento</strong>. Con buena lectura táctica, rotación de energía y esquema adecuado, <strong>cualquier equipo puede salir campeón</strong>.</p>
          </div>
          <div class="sofa-mode-tabs">
            <button class="sub-pill ${this.selectedLeaguePicker === 'primera' ? 'active' : ''}" data-fm-div="primera">
              🏆 Liga de Primera 2026 (16 Clubes)
            </button>
            <button class="sub-pill ${this.selectedLeaguePicker === 'primerab' ? 'active' : ''}" data-fm-div="primerab">
              ⬆️ Primera B Ascenso 2026 (16 Clubes)
            </button>
          </div>
        </div>

        <div class="fm-clubs-grid">
          ${list
            .map((club) => {
              const playersObj = club.players.map(([name, pos, ovr]) => ({ name, pos, ovr }));
              const r = calcClubBaseRatings(playersObj);
              return `
              <article class="fm-club-pick-card" data-pick-club="${club.id}">
                <div class="fm-pick-top">
                  ${window.renderClubCrestHTML(club.name, '', 'fm-big-crest')}
                  <div>
                    <h4>${escapeHtml(club.name)}</h4>
                    <span class="club-note">🏟️ ${escapeHtml(club.stadium)}</span>
                  </div>
                  <span class="sofa-rating rating-high">${r.ovr}</span>
                </div>
                <div class="fm-pick-ratings">
                  <span>⚔️ ATQ <strong>${r.atk}</strong></span>
                  <span>🎯 MED <strong>${r.mid}</strong></span>
                  <span>🛡️ DEF <strong>${r.def}</strong></span>
                </div>
                <div class="fm-pick-goal">🎯 Directiva: ${escapeHtml(club.boardGoal)}</div>
                <button class="cta-primary full-width">👔 Asumir Banca Técnica</button>
              </article>`;
            })
            .join('')}
        </div>
      `;

      root.querySelectorAll('[data-fm-div]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          this.selectedLeaguePicker = btn.dataset.fmDiv;
          this.render();
        });
      });

      root.querySelectorAll('[data-pick-club]').forEach((card) => {
        card.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.whistle();
          this.startNewCareer(this.selectedLeaguePicker, card.dataset.pickClub);
        });
      });
    }

    renderCareerDashboard(root, keepSimLog = false) {
      const C = this.career;
      const myClub = C.clubs[C.userClubId];
      const standings = this.getSortedStandings();
      const myPos = standings.findIndex((r) => r.id === C.userClubId) + 1;
      const myRow = C.table[C.userClubId];
      const formSpec = FORMATIONS[myClub.formation];

      let nextMatchHtml = '';
      if (!C.finished) {
        const fixtures = C.schedule[C.round];
        const myFx = fixtures.find((f) => f.home === C.userClubId || f.away === C.userClubId);
        const isHome = myFx.home === C.userClubId;
        const oppId = isHome ? myFx.away : myFx.home;
        const oppClub = C.clubs[oppId];
        const oppPos = standings.findIndex((r) => r.id === oppId) + 1;
        const oppStyle = STYLES[oppClub.style];
        const counterRec = Object.values(STYLES).find((s) => s.beats === oppClub.style);

        nextMatchHtml = `
          <div class="fm-next-card">
            <div class="fm-next-header">
              <span class="cat-badge">FECHA ${C.round + 1} DE 30 · ${isHome ? 'LOCAL' : 'VISITA'}</span>
              <span class="muted">🏟️ ${escapeHtml(C.clubs[myFx.home].stadium)}</span>
            </div>
            <div class="fm-versus-row">
              <div class="fm-vs-team">
                ${window.renderClubCrestHTML(C.clubs[myFx.home].name, '', 'fm-big-crest')}
                <strong>${escapeHtml(C.clubs[myFx.home].name)}</strong>
              </div>
              <div class="fm-vs-badge">VS</div>
              <div class="fm-vs-team">
                ${window.renderClubCrestHTML(C.clubs[myFx.away].name, '', 'fm-big-crest')}
                <strong>${escapeHtml(C.clubs[myFx.away].name)}</strong>
              </div>
            </div>

            <div class="fm-scout-box">
              <strong>🕵️ Informe del Rival (${escapeHtml(oppClub.name)} · ${oppPos}° lugar):</strong>
              <p>Esquema <strong>${oppClub.formation}</strong> con estilo <strong>${oppStyle.name}</strong>. 
              💡 <em>Clave táctica:</em> El estilo <strong>${counterRec.name}</strong> contrarresta su planteamiento.</p>
            </div>

            <div class="fm-sim-buttons">
              <button id="fmPlayAnimatedBtn" class="cta-primary">🏟️ Ver Partido 2D (Fichitas en Cancha)</button>
              <button id="fmPlayInstantBtn" class="cta-secondary">⏩ Resultado Instantáneo</button>
            </div>
          </div>
        `;
      } else {
        const champ = standings[0];
        const isChamp = champ.id === C.userClubId;
        nextMatchHtml = `
          <div class="fm-next-card" style="text-align:center;">
            <div style="font-size:52px;margin-bottom:8px;">${isChamp ? '🏆' : '🏁'}</div>
            <h3>${isChamp ? `¡CAMPEÓN CON ${escapeHtml(myClub.name).toUpperCase()}!` : `Temporada Finalizada · Terminaste ${myPos}°`}</h3>
            <p class="muted" style="margin:8px 0 16px;">Campeón: <strong>${escapeHtml(champ.team)} (${champ.pts} pts)</strong>. Tu campaña: ${myRow.pts} pts (${myRow.g}G - ${myRow.e}E - ${myRow.p}P).</p>
            <button id="fmNewSeasonSameBtn" class="cta-primary">🔄 Jugar Nueva Temporada con ${escapeHtml(myClub.name)}</button>
          </div>
        `;
      }

      const starters = myClub.roster.slice(0, 11);
      const bench = myClub.roster.slice(11);

      const pitchRowsHtml = formSpec.rows
        .map(
          (slotIndices) => `
        <div class="fm-pitch-line">
          ${slotIndices
            .map((sIdx) => {
              const p = starters[sIdx];
              const reqPos = formSpec.slots[sIdx];
              const wrongPos = p.pos !== reqPos;
              const isSelected = this.swapSourceIndex === sIdx;
              const lastName = p.name.split(' ').slice(-1)[0];
              return `
              <button class="fm-pitch-token ${isSelected ? 'selected' : ''} ${wrongPos ? 'out-pos' : ''}" data-roster-idx="${sIdx}" title="${escapeHtml(p.name)} (${p.pos}) · Media ${p.ovr} · Energía ${p.stamina}%">
                <span class="fm-token-ovr">${p.ovr}</span>
                <span class="fm-token-name">${escapeHtml(lastName)}</span>
                <span class="fm-token-stam" style="color:${p.stamina < 72 ? '#fda4af' : '#6ee7b7'}">⚡${p.stamina}%</span>
              </button>`;
            })
            .join('')}
        </div>`
        )
        .join('');

      let lastRepHtml = '';
      if (keepSimLog && C.lastMatchReport) {
        const rep = C.lastMatchReport;
        lastRepHtml = `
          <div class="fm-sim-header">
            <span class="live-chip">🏁 FINAL FECHA ${C.round}</span>
            <span>Posesión: ${rep.possHome}% - ${rep.possAway}% · Tiros: ${rep.shotsHome} - ${rep.shotsAway}</span>
          </div>
          <div class="fm-sim-scoreline">
            <div class="fm-sim-team">${window.renderClubCrestHTML(rep.homeName, '', 'club-crest-img')} <strong>${escapeHtml(rep.homeName)}</strong></div>
            <div class="fm-sim-digits">${rep.hGoals} - ${rep.aGoals}</div>
            <div class="fm-sim-team"><strong>${escapeHtml(rep.awayName)}</strong> ${window.renderClubCrestHTML(rep.awayName, '', 'club-crest-img')}</div>
          </div>
          ${rep.tacticFeedback ? `<div class="fm-tactic-banner">📋 ${escapeHtml(rep.tacticFeedback)}</div>` : ''}
          <div class="fm-sim-log">
            ${
              rep.timeline.length > 0
                ? rep.timeline.map((ev) => `<div class="fm-log-line">${escapeHtml(ev.text)}</div>`).join('')
                : '<div class="fm-log-line muted">Empate 0-0 muy cerrado en todas las líneas.</div>'
            }
          </div>`;
      }

      root.innerHTML = `
        <div class="fm-career-bar">
          <div class="fm-career-club">
            ${window.renderClubCrestHTML(myClub.name, '', 'fm-big-crest')}
            <div>
              <span class="live-chip" style="margin-bottom:4px;">👔 ${escapeHtml(C.divisionTitle)} · PLANTEL OFICIAL CERRADO</span>
              <h2>${escapeHtml(myClub.name)}</h2>
              <span class="muted">Posición: <strong>${myPos}°</strong> · <strong>${myRow.pts} PTS</strong> (${myRow.g}G ${myRow.e}E ${myRow.p}P) · Moral: <strong>${myClub.morale}%</strong></span>
            </div>
          </div>
          <div class="sofa-actions">
            <button id="fmAutoPickBtn" class="cta-secondary">🪄 Mejor XI Fresco</button>
            <button id="fmResetCareerBtn" class="back-pill">🆕 Cambiar de Club</button>
          </div>
        </div>

        <div class="fm-dashboard-grid">
          <div class="fm-left-col">
            <div class="fm-panel-card">
              <h3>📋 Pizarra Táctica &amp; 11 Titular</h3>
              <div class="fm-tactics-controls">
                <label>
                  <span>Esquema / Formación</span>
                  <select id="fmFormationSelect" class="fm-select">
                    ${Object.entries(FORMATIONS)
                      .map(([k, v]) => `<option value="${k}" ${myClub.formation === k ? 'selected' : ''}>${v.label}</option>`)
                      .join('')}
                  </select>
                </label>
                <label>
                  <span>Estilo Táctico</span>
                  <select id="fmStyleSelect" class="fm-select">
                    ${Object.values(STYLES)
                      .map((s) => `<option value="${s.id}" ${myClub.style === s.id ? 'selected' : ''}>${s.name}</option>`)
                      .join('')}
                  </select>
                </label>
                <label>
                  <span>Mentalidad</span>
                  <select id="fmMentalitySelect" class="fm-select">
                    ${Object.values(MENTALITIES)
                      .map((m) => `<option value="${m.id}" ${myClub.mentality === m.id ? 'selected' : ''}>${m.name}</option>`)
                      .join('')}
                  </select>
                </label>
                <label>
                  <span>Charla de Camarín</span>
                  <select id="fmPepSelect" class="fm-select">
                    ${Object.values(PEP_TALKS)
                      .map((p) => `<option value="${p.id}" ${myClub.pepTalk === p.id ? 'selected' : ''}>${p.name}</option>`)
                      .join('')}
                  </select>
                </label>
              </div>
              <p class="fm-style-hint">💡 ${escapeHtml(STYLES[myClub.style].hint)}</p>

              <div class="fm-pitch-2d">
                ${pitchRowsHtml}
              </div>

              <div class="fm-squad-help">
                <span>🔄 Haz clic en un jugador titular y luego en un suplente para cambiar tu once inicial (18 jugadores oficiales de cierre de temporada).</span>
              </div>

              <div class="fm-roster-columns">
                <div>
                  <h4 class="fm-subhead">🟢 11 Titular</h4>
                  <div class="fm-player-list">
                    ${starters
                      .map((p, idx) => {
                        const req = formSpec.slots[idx];
                        const wrong = p.pos !== req;
                        return `
                        <button class="fm-roster-row ${this.swapSourceIndex === idx ? 'selected' : ''}" data-roster-idx="${idx}">
                          <span class="pos-chip pos-${p.pos}">${req}</span>
                          <span class="fm-r-name">${escapeHtml(p.name)} ${wrong ? '<small style="color:#fda4af">(' + p.pos + ')</small>' : ''}</span>
                          <span class="fm-r-stam" style="color:${p.stamina < 72 ? '#fda4af' : '#6ee7b7'}">⚡${p.stamina}%</span>
                          <strong class="fm-r-ovr">${p.ovr}</strong>
                        </button>`;
                      })
                      .join('')}
                  </div>
                </div>

                <div>
                  <h4 class="fm-subhead">🪑 Banca Oficial (7 Suplentes)</h4>
                  <div class="fm-player-list">
                    ${bench
                      .map((p, bIdx) => {
                        const realIdx = 11 + bIdx;
                        return `
                        <button class="fm-roster-row bench ${this.swapSourceIndex === realIdx ? 'selected' : ''}" data-roster-idx="${realIdx}">
                          <span class="pos-chip pos-${p.pos}">${p.pos}</span>
                          <span class="fm-r-name">${escapeHtml(p.name)}</span>
                          <span class="fm-r-stam" style="color:#6ee7b7">⚡${p.stamina}%</span>
                          <strong class="fm-r-ovr">${p.ovr}</strong>
                        </button>`;
                      })
                      .join('')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="fm-right-col">
            <div id="fmLiveSimBox" class="fm-live-sim-box ${lastRepHtml ? '' : 'hidden'}">
              ${lastRepHtml}
            </div>

            ${nextMatchHtml}

            <div class="fm-panel-card">
              <div class="sofa-mode-tabs" style="margin-bottom:14px;">
                <button class="sub-pill ${this.subTab === 'standings' ? 'active' : ''}" data-fm-sub="standings">📋 Tabla (${C.round}/30)</button>
                <button class="sub-pill ${this.subTab === 'scorers' ? 'active' : ''}" data-fm-sub="scorers">⚽ Goleadores DT</button>
                <button class="sub-pill ${this.subTab === 'results' ? 'active' : ''}" data-fm-sub="results">📅 Última Fecha</button>
              </div>
              ${this.renderRightSubTabContent(standings)}
            </div>
          </div>
        </div>
      `;

      document.getElementById('fmFormationSelect').addEventListener('change', (e) => {
        myClub.formation = e.target.value;
        this.saveCareer();
        this.render(true);
      });
      document.getElementById('fmStyleSelect').addEventListener('change', (e) => {
        myClub.style = e.target.value;
        this.saveCareer();
        this.render(true);
      });
      document.getElementById('fmMentalitySelect').addEventListener('change', (e) => {
        myClub.mentality = e.target.value;
        this.saveCareer();
      });
      document.getElementById('fmPepSelect').addEventListener('change', (e) => {
        myClub.pepTalk = e.target.value;
        this.saveCareer();
      });

      document.getElementById('fmAutoPickBtn').addEventListener('click', () => {
        if (window.stadiumAudio) window.stadiumAudio.click();
        myClub.roster = this.autoPickBestXI(myClub.roster, myClub.formation);
        this.swapSourceIndex = null;
        this.saveCareer();
        this.render(true);
      });

      document.getElementById('fmResetCareerBtn').addEventListener('click', () => {
        if (confirm('¿Quieres cambiar de club e iniciar una nueva temporada de DT?')) {
          this.career = null;
          this.saveCareer();
          this.render();
        }
      });

      root.querySelectorAll('[data-roster-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          const idx = Number(btn.dataset.rosterIdx);
          if (this.swapSourceIndex === null) this.swapSourceIndex = idx;
          else if (this.swapSourceIndex === idx) this.swapSourceIndex = null;
          else {
            const arr = myClub.roster;
            [arr[this.swapSourceIndex], arr[idx]] = [arr[idx], arr[this.swapSourceIndex]];
            this.swapSourceIndex = null;
            this.saveCareer();
          }
          this.render(true);
        });
      });

      const playAnim = document.getElementById('fmPlayAnimatedBtn');
      if (playAnim) playAnim.addEventListener('click', () => this.playCurrentRound(true));

      const playInst = document.getElementById('fmPlayInstantBtn');
      if (playInst) playInst.addEventListener('click', () => this.playCurrentRound(false));

      const newSeasonSame = document.getElementById('fmNewSeasonSameBtn');
      if (newSeasonSame) {
        newSeasonSame.addEventListener('click', () => this.startNewCareer(C.division, C.userClubId));
      }

      root.querySelectorAll('[data-fm-sub]').forEach((b) => {
        b.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          this.subTab = b.dataset.fmSub;
          this.render(true);
        });
      });
    }

    renderRightSubTabContent(standings) {
      const C = this.career;
      if (this.subTab === 'scorers') {
        const scorers = this.getTopScorers();
        if (scorers.length === 0) return `<p class="muted">Juega la Fecha 1 para ver los goleadores de la temporada.</p>`;
        return `
          <div class="leader-bars">
            ${scorers
              .map(
                (s, i) => `
              <div class="leader-row">
                <div class="leader-meta">
                  <span><strong>${i + 1}. ${escapeHtml(s.name)}</strong> <span class="leader-team">(${escapeHtml(s.club)})</span></span>
                  <strong>${s.goals} goles</strong>
                </div>
                <div class="leader-bar-bg">
                  <div class="leader-bar-fill" style="width:${Math.round((s.goals / scorers[0].goals) * 100)}%"></div>
                </div>
              </div>`
              )
              .join('')}
          </div>`;
      }

      if (this.subTab === 'results') {
        if (!C.lastRoundResults || C.lastRoundResults.length === 0) {
          return `<p class="muted">Aún no se han disputado jornadas.</p>`;
        }
        return `
          <div class="fm-results-list">
            ${C.lastRoundResults
              .map((r) => {
                const isMine = r.homeId === C.userClubId || r.awayId === C.userClubId;
                return `
                <div class="fm-res-item ${isMine ? 'mine' : ''}">
                  <div class="fm-res-side">${window.renderClubCrestHTML(r.homeName, '', 'mini-crest')} <span>${escapeHtml(r.homeName)}</span></div>
                  <strong class="fm-res-score">${r.hGoals} - ${r.aGoals}</strong>
                  <div class="fm-res-side right"><span>${escapeHtml(r.awayName)}</span> ${window.renderClubCrestHTML(r.awayName, '', 'mini-crest')}</div>
                </div>`;
              })
              .join('')}
          </div>`;
      }

      return `
        <div class="table-responsive">
          <table class="standings-table">
            <thead>
              <tr><th>#</th><th>Club</th><th>J</th><th>G</th><th>E</th><th>P</th><th>GF</th><th>GC</th><th>DIF</th><th>PTS</th></tr>
            </thead>
            <tbody>
              ${standings
                .map((r, idx) => {
                  const pos = idx + 1;
                  const zone =
                    pos <= 2 ? 'libertadores' : pos === 3 ? 'prelibertadores' : pos <= 7 ? 'sudamericana' : pos >= 15 ? 'relegation' : 'mid';
                  const isMine = r.id === C.userClubId;
                  return `
                  <tr class="zone-${zone}" style="${isMine ? 'background:rgba(56,189,248,0.16);' : ''}">
                    <td><strong>${pos}</strong></td>
                    <td>
                      <div class="club-cell">
                        ${window.renderClubCrestHTML(r.team, '', 'mini-crest')}
                        <strong>${escapeHtml(r.team)} ${isMine ? '👔' : ''}</strong>
                      </div>
                    </td>
                    <td>${r.pj}</td>
                    <td>${r.g}</td>
                    <td>${r.e}</td>
                    <td>${r.p}</td>
                    <td>${r.gf}</td>
                    <td>${r.gc}</td>
                    <td>${r.dif > 0 ? '+' + r.dif : r.dif}</td>
                    <td class="pts-col">${r.pts}</td>
                  </tr>`;
                })
                .join('')}
            </tbody>
          </table>
        </div>`;
    }
  }

  window.fmChile = new FootballManagerChile();
})();

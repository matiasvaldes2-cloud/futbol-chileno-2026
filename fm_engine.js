// ============================================================================
// MOTOR MODO DT / FOOTBALL MANAGER CHILE 2026 (PLANTELES CERRADOS · 30 FECHAS)
// - Selección libre entre los 32 clubes (Liga de Primera o Primera B)
// - Sin fichajes: planteles oficiales tal como cerraron 2026
// - Gestión de 11 titular, formación, estilo táctico (sistema de contrarresto),
//   mentalidad y charla técnica: ¡cualquiera puede ganarle a cualquiera!
// - Simulación rápida (5s con relato) o instantánea (1 clic) con cambios automáticos
// ============================================================================

(() => {
  const FM_DB = window.FM_CHILE_DATA;
  const SAVE_KEY = 'fq_fm2026_career_v1';

  const FORMATIONS = {
    "4-3-3":   { label: "4-3-3 Ofensivo",   slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "DEL", "DEL", "DEL"], rows: [[8,9,10],[5,6,7],[1,2,3,4],[0]] },
    "4-4-2":   { label: "4-4-2 Clásico",    slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "DEL", "DEL"], rows: [[9,10],[5,6,7,8],[1,2,3,4],[0]] },
    "4-2-3-1": { label: "4-2-3-1 Control",  slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "MED", "DEL"], rows: [[10],[7,8,9],[5,6],[1,2,3,4],[0]] },
    "3-5-2":   { label: "3-5-2 Carrileros", slots: ["ARQ", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "MED", "DEL", "DEL"], rows: [[9,10],[4,5,6,7,8],[1,2,3],[0]] },
    "5-3-2":   { label: "5-3-2 Muralla",    slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "DEL", "DEL"], rows: [[9,10],[6,7,8],[1,2,3,4,5],[0]] }
  };

  // Rueda táctica: cada estilo domina a uno y sufre contra otro (+5.8 / -3.2 OVR efectivo)
  const STYLES = {
    press:      { id: "press",      name: "🔥 Presión Alta",        beats: "possession", losesTo: "counter",    staminaCost: 13, hint: "Ahoga a rivales de Posesión; vulnerable al Contragolpe." },
    possession: { id: "possession", name: "🧭 Posesión y Toque",    beats: "lowblock",   losesTo: "press",      staminaCost: 9,  hint: "Abre rivales en Bloque Bajo; sufre ante Presión Alta." },
    lowblock:   { id: "lowblock",   name: "🛡️ Bloque Bajo y Orden", beats: "counter",    losesTo: "possession", staminaCost: 8,  hint: "Anula el Contragolpe rival; cede terreno ante Posesión." },
    counter:    { id: "counter",    name: "⚡ Contragolpe Directo", beats: "press",      losesTo: "lowblock",   staminaCost: 10, hint: "Letal contra Presión Alta; le cuesta ante Bloque Bajo." }
  };

  const MENTALITIES = {
    cautious: { id: "cautious", name: "🛡️ Cautelosa", atkMod: -1.4, defMod: +2.6 },
    balanced: { id: "balanced", name: "⚖️ Equilibrada", atkMod: +0.6, defMod: +0.8 },
    attacking:{ id: "attacking",name: "⚔️ Ofensiva",   atkMod: +2.8, defMod: -1.5 }
  };

  const PEP_TALKS = {
    calm:    { id: "calm",    name: "🧠 'Orden táctico y concentración los 90 minutos'", bonusType: "underdog" },
    passion: { id: "passion", name: "❤️ '¡Jueguen por esta camiseta y nuestra gente!'", bonusType: "home" },
    demand:  { id: "demand",  name: "🔥 '¡Salgan a presionar y ganar desde el minuto 1!'", bonusType: "favorite" }
  };

  function escapeHtml(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Genera calendario round-robin de 30 fechas (Ida y Vuelta) para 16 clubes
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
      // Rotar dejando fijo el índice 0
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

  class FootballManagerChile {
    constructor() {
      this.career = this.loadCareer();
      this.selectedLeaguePicker = 'primera';
      this.swapSourceIndex = null; // índice en el plantel (0..10 titular o 11..15 suplente)
      this.simTimer = null;
      this.subTab = 'standings'; // 'standings' | 'scorers' | 'results'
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
      if (this.career) {
        localStorage.setItem(SAVE_KEY, JSON.stringify(this.career));
      } else {
        localStorage.removeItem(SAVE_KEY);
      }
    }

    // Construye el mejor XI respetando los puestos de la formación y la energía actual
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
            const bMatch = b.pos === neededPos ? 12 : (neededPos !== 'ARQ' && b.pos !== 'ARQ' ? 0 : -35);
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
        round: 0, // 0..29 (30 fechas)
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

    // Evalúa fuerza efectiva de ataque y defensa de un equipo en un partido
    evaluateTeamMatchStrength(club, opponent, isHome, isUser) {
      const slots = FORMATIONS[club.formation].slots;
      const starters = club.roster.slice(0, 11);

      let sumEff = 0;
      let outOfPosCount = 0;
      let tiredCount = 0;

      starters.forEach((p, idx) => {
        const slotPos = slots[idx];
        // Penalización por cansancio bajo 74%
        const stamFactor = p.stamina >= 75
          ? 0.96 + (p.stamina - 75) * 0.0024
          : 0.72 + (p.stamina / 75) * 0.24;
        if (p.stamina < 72) tiredCount++;

        // Penalización si está fuera de su línea natural
        let posMod = 0;
        if (p.pos !== slotPos) {
          outOfPosCount++;
          posMod = (p.pos === 'ARQ' || slotPos === 'ARQ') ? -14 : -4.5;
        }

        sumEff += p.ovr * stamFactor + posMod;
      });

      const baseXI = sumEff / 11;

      // 1) Bonus de contrarresto táctico (clave para que cualquiera le gane a cualquiera)
      const myStyle = STYLES[club.style];
      let tacticBonus = 0;
      let tacticReason = '';
      if (myStyle.beats === opponent.style) {
        tacticBonus = isUser ? 4.5 : 3.2;
        tacticReason = `¡Acierto táctico! Tu ${myStyle.name} neutralizó su ${STYLES[opponent.style].name}`;
      } else if (myStyle.losesTo === opponent.style) {
        tacticBonus = -3.0;
        tacticReason = `Su ${STYLES[opponent.style].name} complicó tu ${myStyle.name}`;
      }

      // 2) Bonus de orden posicional y frescura para el usuario que gestiona bien
      let managementBonus = 0;
      if (isUser) {
        if (outOfPosCount === 0 && tiredCount === 0) managementBonus += 2.2;
        if (club.morale >= 82) managementBonus += 1.1;
      }

      // 3) Bonus de charla técnica según contexto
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
        tacticReason,
        outOfPosCount,
        tiredCount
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

    // Ejecuta 3 cambios automáticos inteligentes alrededor del minuto 65
    performAutoSubs(club) {
      const starters = club.roster.slice(0, 11);
      const bench = club.roster.slice(11);
      const subsMade = [];
      const usedBench = new Set();

      // Ordenar titulares de campo del más cansado al más fresco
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

    // Simula un partido completo devolviendo goles, relato minuto a minuto, cambios automáticos y desgaste
    simulateSingleMatch(homeId, awayId) {
      const C = this.career;
      const home = C.clubs[homeId];
      const away = C.clubs[awayId];
      const userIsHome = homeId === C.userClubId;
      const userIsAway = awayId === C.userClubId;

      // IA ajusta su mejor XI fresco antes del partido
      if (!userIsHome) {
        home.roster = this.autoPickBestXI(home.roster, home.formation);
      }
      if (!userIsAway) {
        away.roster = this.autoPickBestXI(away.roster, away.formation);
      }

      const hEval = this.evaluateTeamMatchStrength(home, away, true, userIsHome);
      const aEval = this.evaluateTeamMatchStrength(away, home, false, userIsAway);

      // Diferencial suavizado para que siempre haya partido abierto pero premiando la gestión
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

      const checkpoints = [14, 29, 43, 58, 66, 77, 89];
      checkpoints.forEach((baseMin) => {
        const min = baseMin + Math.floor(Math.random() * 4);

        if (baseMin === 66) {
          // Aplicar cambios automáticos en cancha
          if (userIsHome || userIsAway) {
            const mySubs = userIsHome ? hSubs : aSubs;
            if (mySubs.length > 0) {
              const names = mySubs.map((s) => `${s.in.name} por ${s.out.name}`).join(', ');
              timeline.push({ min: 65, type: 'sub', text: `🔄 Cambios automáticos: entran ${names}` });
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
            text: `⚽ ${min}' ¡GOL de ${home.name}! Anota ${scorer.name} (${hGoals}-${aGoals})`
          });
        } else if (Math.random() < pAwayGoal) {
          aGoals++;
          const scorer = this.pickScorer(aActive);
          scorer.goals = (scorer.goals || 0) + 1;
          timeline.push({
            min,
            type: 'goal',
            side: 'away',
            text: `⚽ ${min}' ¡GOL de ${away.name}! Convierte ${scorer.name} (${hGoals}-${aGoals})`
          });
        } else if ((userIsHome || userIsAway) && Math.random() < 0.28) {
          const gk = (Math.random() < 0.5 ? hActive : aActive)[0];
          timeline.push({
            min,
            type: 'save',
            text: `🧤 ${min}' Notable intervención de ${gk.name} para evitar la caída de su pórtico.`
          });
        }
      });

      // Actualizar tabla de posiciones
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

      // Actualizar fatiga / recuperación de ambos planteles y moral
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
        });

        // Recuperación entre semana para todos (+5%)
        club.roster.forEach((p) => {
          p.stamina = Math.min(100, p.stamina + 5);
        });

        if (won) club.morale = Math.min(99, club.morale + 6);
        else if (drew) club.morale = Math.min(95, Math.max(60, club.morale + 1));
        else club.morale = Math.max(52, club.morale - 6);
      };

      applyFatigue(home, hSubs, hGoals > aGoals, hGoals === aGoals);
      applyFatigue(away, aSubs, aGoals > hGoals, hGoals === aGoals);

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

    playCurrentRound(animated = true) {
      if (!this.career || this.career.finished || this.simTimer) return;
      const C = this.career;
      const fixtures = C.schedule[C.round];
      if (!fixtures) return;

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

      if (!animated || !userReport) {
        if (window.stadiumAudio) window.stadiumAudio.whistle();
        this.render();
        this.celebrateIfChampion();
        return;
      }

      // Simulación rápida animada (4.5 segundos)
      this.runQuickMatchAnimation(userReport);
    }

    runQuickMatchAnimation(rep) {
      if (window.stadiumAudio) window.stadiumAudio.whistle();
      const box = document.getElementById('fmLiveSimBox');
      if (!box) {
        this.render();
        return;
      }
      box.classList.remove('hidden');

      const steps = [15, 30, 45, 65, 80, 90];
      let idx = 0;

      const renderFrame = (maxMin) => {
        const eventsSoFar = rep.timeline.filter((e) => e.min <= maxMin);
        const hNow = eventsSoFar.filter((e) => e.type === 'goal' && e.side === 'home').length;
        const aNow = eventsSoFar.filter((e) => e.type === 'goal' && e.side === 'away').length;

        box.innerHTML = `
          <div class="fm-sim-header">
            <span class="live-chip">⏱️ ${maxMin >= 90 ? 'FINAL 90\'' : `EN JUEGO · ${maxMin}'`}</span>
            <span>Posesión: ${rep.possHome}% - ${rep.possAway}% · Tiros: ${rep.shotsHome} - ${rep.shotsAway}</span>
          </div>
          <div class="fm-sim-scoreline">
            <div class="fm-sim-team">${window.renderClubCrestHTML(rep.homeName, '', 'club-crest-img')} <strong>${escapeHtml(rep.homeName)}</strong></div>
            <div class="fm-sim-digits">${hNow} - ${aNow}</div>
            <div class="fm-sim-team"><strong>${escapeHtml(rep.awayName)}</strong> ${window.renderClubCrestHTML(rep.awayName, '', 'club-crest-img')}</div>
          </div>
          ${rep.tacticFeedback ? `<div class="fm-tactic-banner">📋 ${escapeHtml(rep.tacticFeedback)}</div>` : ''}
          <div class="fm-sim-log">
            ${
              eventsSoFar.length > 0
                ? eventsSoFar.map((ev) => `<div class="fm-log-line">${escapeHtml(ev.text)}</div>`).join('')
                : '<div class="fm-log-line muted">Partido muy disputado en el mediocampo...</div>'
            }
          </div>
        `;
      };

      renderFrame(15);
      this.simTimer = setInterval(() => {
        idx++;
        if (idx < steps.length) {
          renderFrame(steps[idx]);
        } else {
          clearInterval(this.simTimer);
          this.simTimer = null;
          const userClubName = this.career.clubs[this.career.userClubId].name;
          const userWon =
            (rep.homeName === userClubName && rep.hGoals > rep.aGoals) ||
            (rep.awayName === userClubName && rep.aGoals > rep.hGoals);
          if (userWon && window.stadiumAudio) window.stadiumAudio.goal();
          this.render(true);
          this.celebrateIfChampion();
        }
      }, 680);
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

    // ---------- RENDERIZADO UI DEL MODO DT ----------
    render(keepSimLog = false) {
      const root = document.getElementById('fmRootContainer');
      if (!root) return;

      if (!this.career) {
        this.renderClubSelectionScreen(root);
      } else {
        this.renderCareerDashboard(root, keepSimLog);
      }
    }

    renderClubSelectionScreen(root) {
      const list = FM_DB[this.selectedLeaguePicker];
      root.innerHTML = `
        <div class="fm-picker-header">
          <div>
            <span class="live-chip">👔 MODO DT CHILE 2026 · PLANTELES OFICIALES CERRADOS (SIN FICHAJES)</span>
            <h2>Elige tu Club para Dirigir las 30 Fechas</h2>
            <p class="muted">Cada futbolista tiene su Media (OVR) calculada según su temporada 2026. Sin mercado de pases: con buena lectura táctica, rotación de energía y formación adecuada, <strong>cualquier equipo puede ganarle a cualquiera</strong>.</p>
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

      // Próximo rival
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
              <p>Juega con esquema <strong>${oppClub.formation}</strong> y estilo <strong>${oppStyle.name}</strong>. 
              💡 <em>Consejo del ayudante:</em> El estilo <strong>${counterRec.name}</strong> contrarresta su planteamiento (+ventaja táctica).</p>
            </div>

            <div class="fm-sim-buttons">
              <button id="fmPlayAnimatedBtn" class="cta-primary">⚡ Jugar Partido Rápido (Relato 5s)</button>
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
            <p class="muted" style="margin:8px 0 16px;">Campeón del torneo: <strong>${escapeHtml(champ.team)} (${champ.pts} pts)</strong>. Tu campaña: ${myRow.pts} pts (${myRow.g}G - ${myRow.e}E - ${myRow.p}P).</p>
            <button id="fmNewSeasonSameBtn" class="cta-primary">🔄 Jugar Nueva Temporada con ${escapeHtml(myClub.name)}</button>
          </div>
        `;
      }

      // Renderizar Pizarra Cancha 2D con los 11 titulares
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
              <button class="fm-pitch-token ${isSelected ? 'selected' : ''} ${wrongPos ? 'out-pos' : ''}" data-roster-idx="${sIdx}" title="${escapeHtml(p.name)} (${p.pos}) · Media ${p.ovr} · Energía ${p.stamina}%${wrongPos ? ' · ⚠️ Fuera de puesto (' + reqPos + ')' : ''}">
                <span class="fm-token-ovr">${p.ovr}</span>
                <span class="fm-token-name">${escapeHtml(lastName)}</span>
                <span class="fm-token-stam" style="color:${p.stamina < 72 ? '#fda4af' : '#6ee7b7'}">⚡${p.stamina}%</span>
              </button>`;
            })
            .join('')}
        </div>`
        )
        .join('');

      // Renderizar reporte último partido si existe
      let lastRepHtml = '';
      if (keepSimLog && C.lastMatchReport) {
        const rep = C.lastMatchReport;
        lastRepHtml = `
          <div class="fm-sim-header">
            <span class="live-chip">🏁 FINAL DEL PARTIDO · FECHA ${C.round}</span>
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
                : '<div class="fm-log-line muted">Empate sin goles muy táctico.</div>'
            }
          </div>`;
      }

      root.innerHTML = `
        <!-- Barra Superior de Carrera DT -->
        <div class="fm-career-bar">
          <div class="fm-career-club">
            ${window.renderClubCrestHTML(myClub.name, '', 'fm-big-crest')}
            <div>
              <span class="live-chip" style="margin-bottom:4px;">👔 ${escapeHtml(C.divisionTitle)} · PLANTEL OFICIAL CERRADO</span>
              <h2>${escapeHtml(myClub.name)}</h2>
              <span class="muted">Posición: <strong>${myPos}°</strong> · <strong>${myRow.pts} PTS</strong> (${myRow.g}G ${myRow.e}E ${myRow.p}P) · Moral Camarín: <strong>${myClub.morale}%</strong></span>
            </div>
          </div>
          <div class="sofa-actions">
            <button id="fmAutoPickBtn" class="cta-secondary">🪄 Mejor XI Fresco</button>
            <button id="fmResetCareerBtn" class="back-pill">🆕 Cambiar de Club</button>
          </div>
        </div>

        <div class="fm-dashboard-grid">
          <!-- COLUMNA IZQUIERDA: TÁCTICAS Y 11 TITULAR -->
          <div class="fm-left-col">
            <div class="fm-panel-card">
              <h3>📋 Pizarra Táctica &amp; Estilo</h3>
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

              <!-- Cancha 2D -->
              <div class="fm-pitch-2d">
                ${pitchRowsHtml}
              </div>

              <!-- Lista Titulares y Suplentes (Clic para intercambiar) -->
              <div class="fm-squad-help">
                <span>🔄 <strong>Elegir Titulares:</strong> Haz clic en un jugador y luego en otro para intercambiar titular/suplente (los cambios durante el partido son automáticos).</span>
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
                          <span class="fm-r-name">${escapeHtml(p.name)} ${wrong ? '<small style="color:#fda4af">(es ' + p.pos + ')</small>' : ''}</span>
                          <span class="fm-r-stam" style="color:${p.stamina < 72 ? '#fda4af' : '#6ee7b7'}">⚡${p.stamina}%</span>
                          <strong class="fm-r-ovr">${p.ovr}</strong>
                        </button>`;
                      })
                      .join('')}
                  </div>
                </div>

                <div>
                  <h4 class="fm-subhead">🪑 Banca Oficial (Sin Fichajes)</h4>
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

          <!-- COLUMNA DERECHA: PARTIDO Y TABLA DE LA TEMPORADA -->
          <div class="fm-right-col">
            ${nextMatchHtml}

            <div id="fmLiveSimBox" class="fm-live-sim-box ${lastRepHtml ? '' : 'hidden'}">
              ${lastRepHtml}
            </div>

            <div class="fm-panel-card">
              <div class="sofa-mode-tabs" style="margin-bottom:14px;">
                <button class="sub-pill ${this.subTab === 'standings' ? 'active' : ''}" data-fm-sub="standings">📋 Tabla (${C.round}/30 Fechas)</button>
                <button class="sub-pill ${this.subTab === 'scorers' ? 'active' : ''}" data-fm-sub="scorers">⚽ Goleadores DT</button>
                <button class="sub-pill ${this.subTab === 'results' ? 'active' : ''}" data-fm-sub="results">📅 Última Fecha</button>
              </div>

              ${this.renderRightSubTabContent(standings)}
            </div>
          </div>
        </div>
      `;

      // Listeners de controles tácticos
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
        if (confirm('¿Quieres salir al selector de clubes para iniciar una nueva carrera de DT?')) {
          this.career = null;
          this.saveCareer();
          this.render();
        }
      });

      // Intercambio de jugadores titular <-> suplente
      root.querySelectorAll('[data-roster-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          const idx = Number(btn.dataset.rosterIdx);
          if (this.swapSourceIndex === null) {
            this.swapSourceIndex = idx;
          } else if (this.swapSourceIndex === idx) {
            this.swapSourceIndex = null;
          } else {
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
        if (scorers.length === 0) {
          return `<p class="muted">Simula la Fecha 1 para inaugurar la tabla de goleadores.</p>`;
        }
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
          return `<p class="muted">Aún no se han jugado fechas en esta temporada.</p>`;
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

      // Tabla de posiciones DT con escudos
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

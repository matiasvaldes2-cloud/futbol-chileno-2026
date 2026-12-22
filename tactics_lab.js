// ============================================================================
// LABORATORIO TÁCTICO & ANALIZADOR ANIMADO 11 vs 11 · FÚTBOL CHILENO 2026
// 1) Analizador Animado 11 vs 11 de Formaciones y Variantes:
//    - Simulación 2D en vivo (60 FPS) del cruce de jugadas entre las 15
//      formaciones y sus variantes (Salida vs Presión, Zona 14, Desdoble en
//      Bandas y Centros, Pérdida y Contragolpe, Ataque Visitante y Ciclo 11v11).
//    - Plantillas completas oficiales ESPN 2026 (903 jugadores en los 32 clubes):
//      cambia cualquier jugador titular por suplentes/alternativas para ver en
//      vivo qué variante táctica aporta cada futbolista y cómo cambia la jugada.
// 2) Creador Libre de Formaciones (Dream Team con los 903 jugadores, Drag & Drop,
//    5 carriles verticales + Zona 14 y mutación Con Balón / Sin Balón).
// 100% autónomo (cero llamadas a APIs externas).
// ============================================================================

(() => {
  const SAVE_KEY = 'fq_tactics_lab_custom_v2';

  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  // Si un jugador (por ej. de Primera B) no trae objeto meta explícito, derivar perfil táctico coherente
  function ensurePlayerMeta(name, pos, ovr, rawMeta, idx) {
    if (rawMeta && rawMeta.trait && rawMeta.styleKey) return rawMeta;
    if (pos === 'ARQ') {
      return ovr >= 76
        ? { num: 1, age: 29, h: 185, nat: 'Chile', ap: 26, sub: 0, g: 0, a: 0, sv: 68, gc: 28, trait: '🧤 Muralla Bajo Palos', styleKey: 'wall_gk', note: 'Seguridad bajo los tres tubos y reflejos en el área chica.' }
        : { num: 12, age: 23, h: 184, nat: 'Chile', ap: 6, sub: 1, g: 0, a: 0, sv: 16, gc: 8, trait: '👟 Salida & Achique', styleKey: 'sweeper_gk', note: 'Ofrece apoyo de pase limpio para salir jugando.' };
    }
    if (pos === 'DEF') {
      if (idx % 3 === 0) {
        return { num: 4, age: 25, h: 176, nat: 'Chile', ap: 24, sub: 2, g: 1, a: 3, sv: 0, gc: 0, trait: '⚡ Lateral/Carrilero Proyectable', styleKey: 'wingback_atk', note: 'Gana la banda en ataque, desdobla y lanza centros al área.' };
      }
      if (idx % 3 === 1) {
        return { num: 2, age: 28, h: 186, nat: 'Chile', ap: 25, sub: 0, g: 2, a: 0, sv: 0, gc: 0, trait: '🗼 Torre Aérea & Duelos', styleKey: 'aerial_stopper', note: 'Fuerte en el juego aéreo defensivo y pelota detenida.' };
      }
      return { num: 6, age: 26, h: 181, nat: 'Chile', ap: 22, sub: 3, g: 0, a: 1, sv: 0, gc: 0, trait: '🧭 Central de Salida & Anticipo', styleKey: 'ball_cb', note: 'Anticipa entrelíneas y entrega limpia la primera pelota.' };
    }
    if (pos === 'MED') {
      if (ovr >= 76 || idx % 3 === 0) {
        return { num: 10, age: 27, h: 175, nat: 'Chile', ap: 26, sub: 2, g: 5, a: 6, sv: 0, gc: 0, trait: '🎩 Creador Zona 14 & Llegada', styleKey: 'zona14_creator', note: 'Filtra pases entre líneas en Zona 14 y llega al gol.' };
      }
      if (idx % 3 === 1) {
        return { num: 5, age: 28, h: 178, nat: 'Chile', ap: 25, sub: 1, g: 1, a: 2, sv: 0, gc: 0, trait: '🦁 Pivote de Corte & Presión', styleKey: 'destroyer_6', note: 'Equilibrio táctico, quite en el eje y cobertura tras pérdida.' };
      }
      return { num: 8, age: 24, h: 176, nat: 'Chile', ap: 21, sub: 5, g: 2, a: 3, sv: 0, gc: 0, trait: '🧭 Organizador & Pausa', styleKey: 'deep_regista', note: 'Maneja los tiempos del mediocampo y cambia de orientación.' };
    }
    // DEL
    if (ovr >= 77 || idx % 3 === 0) {
      return { num: 9, age: 28, h: 182, nat: 'Chile', ap: 27, sub: 1, g: 12, a: 3, sv: 0, gc: 0, trait: '🎯 Artillero Letal de Área', styleKey: 'lethal_9', note: 'Fija a los centrales y convierte ocasiones dentro del área.' };
    }
    if (idx % 3 === 1) {
      return { num: 7, age: 24, h: 174, nat: 'Chile', ap: 25, sub: 4, g: 5, a: 5, sv: 0, gc: 0, trait: '⚡ Extremo 1v1 & Diagonal', styleKey: 'winger_1v1', note: 'Encara en velocidad por banda y rompe defensas cerradas.' };
    }
    return { num: 19, age: 26, h: 185, nat: 'Chile', ap: 20, sub: 8, g: 5, a: 2, sv: 0, gc: 0, trait: '🗼 9 Boya & Juego Aéreo', styleKey: 'target_9', note: 'Aguanta de espaldas para activar volantes y gana de cabeza.' };
  }

  // Impacto cuantitativo de cada perfil de jugador en las 6 dimensiones tácticas del equipo
  const STYLE_VARIANT_WEIGHTS = {
    wall_gk:        { finish: 0,  zona14: 0,  flank: 0,  aerial: 3,  press: 2,  buildup: 2,  gkSave: 9 },
    aerial_gk:      { finish: 0,  zona14: 0,  flank: 0,  aerial: 8,  press: 2,  buildup: 4,  gkSave: 5 },
    sweeper_gk:     { finish: 0,  zona14: 2,  flank: 0,  aerial: 2,  press: 5,  buildup: 9,  gkSave: 4 },
    youth_gk:       { finish: 0,  zona14: 0,  flank: 0,  aerial: 2,  press: 2,  buildup: 2,  gkSave: 2 },
    wingback_atk:   { finish: 2,  zona14: 2,  flank: 10, aerial: 1,  press: 4,  buildup: 5,  gkSave: 0 },
    aerial_stopper: { finish: 2,  zona14: 0,  flank: 0,  aerial: 10, press: 5,  buildup: 3,  gkSave: 0 },
    ball_cb:        { finish: 0,  zona14: 4,  flank: 2,  aerial: 4,  press: 5,  buildup: 10, gkSave: 0 },
    speed_def:      { finish: 0,  zona14: 1,  flank: 4,  aerial: 2,  press: 8,  buildup: 4,  gkSave: 0 },
    zona14_creator: { finish: 6,  zona14: 11, flank: 4,  aerial: 0,  press: 2,  buildup: 6,  gkSave: 0 },
    destroyer_6:    { finish: 1,  zona14: 2,  flank: 1,  aerial: 4,  press: 11, buildup: 5,  gkSave: 0 },
    deep_regista:   { finish: 1,  zona14: 8,  flank: 3,  aerial: 1,  press: 4,  buildup: 11, gkSave: 0 },
    dynamic_mid:    { finish: 3,  zona14: 5,  flank: 5,  aerial: 2,  press: 7,  buildup: 5,  gkSave: 0 },
    lethal_9:       { finish: 12, zona14: 3,  flank: 2,  aerial: 6,  press: 3,  buildup: 1,  gkSave: 0 },
    target_9:       { finish: 7,  zona14: 4,  flank: 3,  aerial: 12, press: 3,  buildup: 4,  gkSave: 0 },
    winger_1v1:     { finish: 6,  zona14: 5,  flank: 12, aerial: 1,  press: 5,  buildup: 3,  gkSave: 0 },
    space_runner:   { finish: 8,  zona14: 3,  flank: 8,  aerial: 2,  press: 7,  buildup: 1,  gkSave: 0 }
  };

  function getAllClubsFlat() {
    const db = window.FM_CHILE_DATA || { primera: [], primerab: [] };
    const enrichClub = (c, division, divLabel) => {
      const enrichedPlayers = (c.players || []).map(([name, pos, ovr, rawMeta], idx) => {
        const meta = ensurePlayerMeta(name, pos, ovr, rawMeta, idx);
        return {
          uid: `${c.id}_${idx}`,
          name,
          pos,
          ovr,
          meta,
          clubId: c.id,
          clubName: c.name,
          division
        };
      });
      return { ...c, division, divLabel, rosterObjects: enrichedPlayers };
    };
    const p1 = (db.primera || []).map((c) => enrichClub(c, 'primera', 'Liga de Primera'));
    const p2 = (db.primerab || []).map((c) => enrichClub(c, 'primerab', 'Primera B'));
    return [...p1, ...p2];
  }

  class TacticsLabChile {
    constructor() {
      this.clubs = getAllClubsFlat();
      this.allPlayers = this.clubs
        .reduce((acc, c) => acc.concat(c.rosterObjects), [])
        .sort((a, b) => b.ovr - a.ovr || a.name.localeCompare(b.name));

      // Abrimos directamente en el Analizador Animado 11 vs 11 para ver cruces de jugadas y variantes
      this.mode = 'matchday'; // 'matchday' | 'builder'

      // Estado del Creador Libre de Formaciones
      this.builderPoolClub = 'all';
      this.builderFormation = '4-3-3';
      this.builderPhase = 'base';
      this.showChannels = true;
      this.selectedSlot = 9;
      this.playerSearch = '';
      this.playerPosFilter = 'ALL';
      this.customOffsets = {};
      this.lineup = [];
      this.draggingSlot = null;
      this.animTokens = Array.from({ length: 11 }, () => ({ x: 0.5, y: 0.5 }));
      this.animReq = null;
      this._windowListenersBound = false;

      // Estado del Analizador Animado 11 vs 11 y Variantes de Plantel
      this.mdHomeClubId = 'cc';
      this.mdAwayClubId = 'uch';
      this.mdHomeForm = '4-3-3-falso9';
      this.mdAwayForm = '3-5-2';
      this.mdHomeStyle = 'press';
      this.mdAwayStyle = 'possession';

      // Once titular editable (array de 11 uids) para Local y Visita + puesto enfocado para ver variantes
      this.mdHomeXIUids = [];
      this.mdAwayXIUids = [];
      this.mdHomeFocusSlot = 9; // delantero / figura por defecto
      this.mdAwayFocusSlot = 9;

      // Motor de Animación 11 vs 11 de Cruces de Jugadas
      this.mdScenario = 'cycle'; // 'cycle' | 'buildup' | 'zona14' | 'flanks' | 'away_counter' | 'away_attack'
      this.mdPlaying = true;
      this.mdSpeed = 1;
      this.mdShowZones = true;
      this.mdSimState = null;

      this.resetMatchdayXI('home');
      this.resetMatchdayXI('away');
      this.loadSavedLineupOrDefault();
    }

    getFormations() {
      return window.FM_FORMATIONS || {};
    }

    getStyles() {
      return window.FM_STYLES || {
        press: { id: 'press', name: '🔥 Presión Alta', beats: 'possession', losesTo: 'counter' },
        possession: { id: 'possession', name: '🧭 Posesión y Toque', beats: 'lowblock', losesTo: 'press' },
        lowblock: { id: 'lowblock', name: '🛡️ Bloque Bajo y Orden', beats: 'counter', losesTo: 'possession' },
        counter: { id: 'counter', name: '⚡ Contragolpe Directo', beats: 'press', losesTo: 'lowblock' }
      };
    }

    slotAccepts(spec, slotIdx, pos) {
      if (!spec || !spec.slots) return true;
      if (window.FM_SLOT_ACCEPTS) return window.FM_SLOT_ACCEPTS(spec, slotIdx, pos);
      if (spec.flexSlots && spec.flexSlots[slotIdx]) return spec.flexSlots[slotIdx].includes(pos);
      return spec.slots[slotIdx] === pos;
    }

    getClubById(id) {
      return this.clubs.find((c) => c.id === id) || this.clubs[0];
    }

    // Construye el mejor XI inicial del plantel completo del club según la formación elegida
    pickOptimalClubXIUids(club, formKey) {
      const forms = this.getFormations();
      const spec = forms[formKey] || forms['4-3-3'];
      if (!spec) return club.rosterObjects.slice(0, 11).map((p) => p.uid);
      const pool = club.rosterObjects;
      const used = new Set();

      return spec.slots.map((neededPos, sIdx) => {
        const roleLbl = ((spec.roles && spec.roles[sIdx]) || neededPos).toUpperCase();
        const pick = pool
          .filter((p) => !used.has(p.uid))
          .sort((a, b) => {
            const fitScore = (pl) => {
              let sc = pl.pos === neededPos ? 16 : this.slotAccepts(spec, sIdx, pl.pos) ? 11 : pl.pos !== 'ARQ' && neededPos !== 'ARQ' ? -2 : -45;
              // Pequeña afinidad por perfil táctico con el rol específico de la variante
              const sk = pl.meta?.styleKey || '';
              if (roleLbl.includes('CAR') && sk === 'wingback_atk') sc += 2.2;
              if ((roleLbl.includes('MCD') || roleLbl.includes('#6')) && (sk === 'destroyer_6' || sk === 'deep_regista')) sc += 1.8;
              if ((roleLbl.includes('MP') || roleLbl.includes('F9')) && sk === 'zona14_creator') sc += 2.0;
              if ((roleLbl.includes('EX') || roleLbl.includes('ED') || roleLbl.includes('EI')) && sk === 'winger_1v1') sc += 2.0;
              if (roleLbl.includes('DC') && (sk === 'lethal_9' || sk === 'target_9')) sc += 2.0;
              return pl.ovr + sc;
            };
            return fitScore(b) - fitScore(a);
          })[0] || pool[sIdx % pool.length];
        used.add(pick.uid);
        return pick.uid;
      });
    }

    resetMatchdayXI(side) {
      if (side === 'home') {
        const club = this.getClubById(this.mdHomeClubId);
        this.mdHomeXIUids = this.pickOptimalClubXIUids(club, this.mdHomeForm);
      } else {
        const club = this.getClubById(this.mdAwayClubId);
        this.mdAwayXIUids = this.pickOptimalClubXIUids(club, this.mdAwayForm);
      }
    }

    // Reordena los mismos 11 jugadores elegidos por el usuario cuando cambia de esquema,
    // para que mantenga sus nombres elegidos pero encajen en las nuevas posiciones
    realignExistingXIForFormation(club, currentUids, formKey) {
      const forms = this.getFormations();
      const spec = forms[formKey] || forms['4-3-3'];
      if (!spec || currentUids.length !== 11) return this.pickOptimalClubXIUids(club, formKey);
      const currentPlayers = currentUids
        .map((u) => club.rosterObjects.find((p) => p.uid === u))
        .filter(Boolean);
      if (currentPlayers.length !== 11) return this.pickOptimalClubXIUids(club, formKey);

      const used = new Set();
      return spec.slots.map((neededPos, sIdx) => {
        const best = currentPlayers
          .filter((p) => !used.has(p.uid))
          .sort((a, b) => {
            const aFit = a.pos === neededPos ? 20 : this.slotAccepts(spec, sIdx, a.pos) ? 14 : a.pos !== 'ARQ' && neededPos !== 'ARQ' ? 0 : -50;
            const bFit = b.pos === neededPos ? 20 : this.slotAccepts(spec, sIdx, b.pos) ? 14 : b.pos !== 'ARQ' && neededPos !== 'ARQ' ? 0 : -50;
            return (b.ovr + bFit) - (a.ovr + aFit);
          })[0];
        used.add(best.uid);
        return best.uid;
      });
    }

    getMatchdayXIObjects(side) {
      const club = this.getClubById(side === 'home' ? this.mdHomeClubId : this.mdAwayClubId);
      const uids = side === 'home' ? this.mdHomeXIUids : this.mdAwayXIUids;
      if (uids.length !== 11) {
        this.resetMatchdayXI(side);
      }
      const activeUids = side === 'home' ? this.mdHomeXIUids : this.mdAwayXIUids;
      return activeUids.map((u, idx) => club.rosterObjects.find((p) => p.uid === u) || club.rosterObjects[idx]);
    }

    swapMatchdayPlayer(side, slotIdx, newUid) {
      const arr = side === 'home' ? [...this.mdHomeXIUids] : [...this.mdAwayXIUids];
      const existingIdx = arr.indexOf(newUid);
      if (existingIdx !== -1 && existingIdx !== slotIdx) {
        const tmp = arr[slotIdx];
        arr[slotIdx] = newUid;
        arr[existingIdx] = tmp;
      } else {
        arr[slotIdx] = newUid;
      }
      if (side === 'home') {
        this.mdHomeXIUids = arr;
        this.mdHomeFocusSlot = slotIdx;
      } else {
        this.mdAwayXIUids = arr;
        this.mdAwayFocusSlot = slotIdx;
      }
    }

    // Calcula las 6 dimensiones tácticas del equipo según su Formación + Estilo + Variantes de los 11 Jugadores elegidos
    computeTeamVariantDimensions(club, xi, formKey, styleKey) {
      const forms = this.getFormations();
      const spec = forms[formKey] || forms['4-3-3'];
      let ovrSum = 0;
      let fitCount = 0;
      const sums = { finish: 0, zona14: 0, flank: 0, aerial: 0, press: 0, buildup: 0, gkSave: 0 };
      let tallPlayers = 0;
      let totalGoals2026 = 0;
      let totalAssists2026 = 0;

      xi.forEach((p, idx) => {
        const fits = this.slotAccepts(spec, idx, p.pos);
        if (fits) fitCount++;
        const effOvr = p.ovr - (fits ? 0 : p.pos === 'ARQ' || idx === 0 ? 15 : 4.5);
        ovrSum += effOvr;

        const w = STYLE_VARIANT_WEIGHTS[p.meta?.styleKey] || STYLE_VARIANT_WEIGHTS.dynamic_mid;
        const scale = (effOvr / 76) * (fits ? 1.0 : 0.74);
        sums.finish += w.finish * scale;
        sums.zona14 += w.zona14 * scale;
        sums.flank += w.flank * scale;
        sums.aerial += w.aerial * scale;
        sums.press += w.press * scale;
        sums.buildup += w.buildup * scale;
        sums.gkSave += w.gkSave * scale;

        if ((p.meta?.h || 0) >= 184) tallPlayers++;
        totalGoals2026 += p.meta?.g || 0;
        totalAssists2026 += p.meta?.a || 0;
      });

      const avgOvr = Math.round((ovrSum / 11) * 10) / 10;
      const chemistry = Math.round((fitCount / 11) * 100);

      // Bonos estructurales propios del dibujo y estilo
      const atkCoords = spec.coordsAttack || spec.coords;
      const centralAtk = atkCoords.filter(([x, y], i) => i > 0 && y >= 0.27 && y <= 0.73 && x >= 0.36 && x <= 0.78).length;
      const wideAtk = atkCoords.filter(([x, y], i) => i > 0 && (y <= 0.22 || y >= 0.78) && x >= 0.44).length;
      const restDef = atkCoords.filter(([x], i) => i > 0 && x <= 0.46).length;

      const stylePress = styleKey === 'press' ? 8 : styleKey === 'lowblock' ? 3 : 0;
      const stylePoss = styleKey === 'possession' ? 7 : styleKey === 'counter' ? -2 : 0;
      const styleCounter = styleKey === 'counter' ? 7 : 0;

      return {
        avgOvr,
        chemistry,
        tallPlayers,
        totalGoals2026,
        totalAssists2026,
        finish: clamp(Math.round(46 + sums.finish * 1.45 + Math.min(10, totalGoals2026 * 0.22) + (avgOvr - 74) * 1.2), 45, 99),
        zona14: clamp(Math.round(44 + sums.zona14 * 1.35 + centralAtk * 3.2 + stylePoss + Math.min(8, totalAssists2026 * 0.3)), 45, 99),
        flank: clamp(Math.round(44 + sums.flank * 1.35 + wideAtk * 4.5 + styleCounter * 0.6), 45, 99),
        aerial: clamp(Math.round(45 + sums.aerial * 1.35 + tallPlayers * 3.2), 45, 99),
        press: clamp(Math.round(46 + sums.press * 1.22 + stylePress + (chemistry - 85) * 0.25), 45, 99),
        buildup: clamp(Math.round(45 + sums.buildup * 1.18 + restDef * 2.8 + stylePoss + sums.gkSave * 0.4), 45, 99)
      };
    }

    // Calcula probabilidades en vivo de cada cruce táctico 11 vs 11
    computeMatchupProbabilities(hDim, aDim, hSpec, aSpec, hFormKey, aFormKey, hStyleKey, aStyleKey) {
      const styles = this.getStyles();
      const hStyle = styles[hStyleKey] || styles.press;
      const aStyle = styles[aStyleKey] || styles.possession;

      const hFormEdge = (hSpec.strongVs || []).includes(aFormKey) ? 6 : (aSpec.strongVs || []).includes(hFormKey) ? -6 : 0;
      const hStyleEdge = hStyle.beats === aStyleKey ? 5 : aStyle.beats === hStyleKey ? -5 : 0;

      const midPossHome = clamp(
        Math.round(50 + (hDim.zona14 + hDim.buildup - aDim.zona14 - aDim.press) * 0.38 + hFormEdge * 0.6 + hStyleEdge * 0.5),
        28,
        72
      );
      const homeZona14Success = clamp(
        Math.round(52 + (hDim.zona14 + hDim.finish * 0.5 - aDim.press * 0.9 - aDim.buildup * 0.5) * 0.55 + hFormEdge),
        24,
        88
      );
      const homeFlankAerialSuccess = clamp(
        Math.round(50 + (hDim.flank * 0.8 + hDim.aerial * 0.7 - aDim.aerial * 0.85 - aDim.press * 0.5) * 0.55 + (aSpec.wingbackSlots ? 4 : 0)),
        24,
        88
      );
      const awayCounterThreat = clamp(
        Math.round(48 + (aDim.flank * 0.6 + aDim.finish * 0.6 - hDim.buildup * 0.65 - hDim.press * 0.45) * 0.6 + (aStyleKey === 'counter' ? 8 : 0) + (hSpec.wingbackSlots ? 5 : 0) - hFormEdge * 0.5),
        22,
        88
      );
      const awayAttackThreat = clamp(
        Math.round(48 + (aDim.zona14 * 0.6 + aDim.finish * 0.65 - hDim.press * 0.6 - hDim.aerial * 0.5) * 0.55 - hFormEdge * 0.7 - hStyleEdge * 0.5),
        22,
        86
      );

      return {
        midPossHome,
        homeZona14Success,
        homeFlankAerialSuccess,
        awayCounterThreat,
        awayAttackThreat
      };
    }

    // Encuentra índices clave dentro de los 11 slots de cualquier formación para armar jugadas realistas
    pickKeySlotsForFormation(spec) {
      const coords = spec.coordsAttack || spec.coords;
      // Centrales / salida (slots 1..4 con menor x)
      let cbIdx = 1;
      let minCbX = 9;
      // Jugador más abierto arriba y abajo (bandas)
      let topWideIdx = 2;
      let minY = 9;
      let botWideIdx = 4;
      let maxY = -1;
      // Pivote / organizador central
      let pivotIdx = 5;
      let bestPivDist = 9;
      // Mediapunta / interior en Zona 14
      let creatorIdx = 7;
      let bestZ14Dist = 9;
      // Delantero referencia (#9)
      let strikerIdx = 9;
      let maxX = -1;
      let secondAtkIdx = 8;

      coords.forEach(([x, y], idx) => {
        if (idx === 0) return;
        if (x < minCbX && y >= 0.25 && y <= 0.75) {
          minCbX = x;
          cbIdx = idx;
        }
        if (y < minY && x > 0.24) {
          minY = y;
          topWideIdx = idx;
        }
        if (y > maxY && x > 0.24) {
          maxY = y;
          botWideIdx = idx;
        }
        const dPiv = Math.hypot(x - 0.44, y - 0.50);
        if (dPiv < bestPivDist) {
          bestPivDist = dPiv;
          pivotIdx = idx;
        }
        const dZ14 = Math.hypot(x - 0.68, y - 0.48);
        if (dZ14 < bestZ14Dist && idx !== pivotIdx) {
          bestZ14Dist = dZ14;
          creatorIdx = idx;
        }
        if (x > maxX) {
          maxX = x;
          strikerIdx = idx;
        }
      });

      if (creatorIdx === strikerIdx) creatorIdx = Math.max(5, strikerIdx - 1);
      // Segundo atacante cercano al área pero distinto de striker y creator
      let bestSec = -1;
      coords.forEach(([x], idx) => {
        if (idx > 0 && idx !== strikerIdx && idx !== creatorIdx && x > bestSec) {
          bestSec = x;
          secondAtkIdx = idx;
        }
      });

      return { cbIdx, topWideIdx, botWideIdx, pivotIdx, creatorIdx, strikerIdx, secondAtkIdx };
    }

    // Construye el guion animado paso a paso de un escenario 11 vs 11 usando las formaciones y jugadores actuales
    buildScenarioScript(scenarioKey, homeClub, awayClub, homeXI, awayXI, hSpec, aSpec, hDim, aDim, probs) {
      const hK = this.pickKeySlotsForFormation(hSpec);
      const aK = this.pickKeySlotsForFormation(aSpec);
      const sName = (p) => p ? p.name.split(' ').slice(-1)[0] : 'Jugador';
      const pTag = (p) => p ? `${p.name} (${p.meta?.trait || p.pos})` : 'Jugador';

      if (scenarioKey === 'buildup') {
        const gk = homeXI[0];
        const cb = homeXI[hK.cbIdx];
        const piv = homeXI[hK.pivotIdx];
        const cr = homeXI[hK.creatorIdx];
        const oppPresser = awayXI[aK.strikerIdx];
        const oppMid = awayXI[aK.creatorIdx];
        const breaksPress = hDim.buildup + (probs.midPossHome - 50) >= aDim.press - 2;

        if (breaksPress) {
          return {
            key: 'buildup',
            title: `🧭 Salida de ${homeClub.name} (${hSpec.morphAttackLabel}) vs Presión de ${awayClub.name}`,
            steps: [
              {
                dur: 2.3,
                phase: 'home_build',
                carrier: { side: 'home', idx: 0 },
                passTo: { side: 'home', idx: hK.cbIdx },
                pressers: [{ side: 'away', idx: aK.strikerIdx, targetSide: 'home', targetIdx: hK.cbIdx }],
                runs: [{ side: 'home', idx: hK.pivotIdx, dx: -0.05, dy: 0.03 }],
                banner: '',
                text: `1/3 · Salida desde el fondo: ${pTag(gk)} atrae la presión de ${sName(oppPresser)} y entrega limpio a ${sName(cb)}.`
              },
              {
                dur: 2.5,
                phase: 'home_build',
                carrier: { side: 'home', idx: hK.cbIdx },
                passTo: { side: 'home', idx: hK.pivotIdx },
                pressers: [
                  { side: 'away', idx: aK.strikerIdx, targetSide: 'home', targetIdx: hK.cbIdx },
                  { side: 'away', idx: aK.creatorIdx, targetSide: 'home', targetIdx: hK.pivotIdx }
                ],
                runs: [{ side: 'home', idx: hK.creatorIdx, dx: 0.06, dy: -0.04 }],
                banner: '🧭 TERCER HOMBRE',
                bannerColor: '#38bdf8',
                text: `2/3 · Triángulo de salida (${this.mdHomeForm}): ${pTag(piv)} se perfila detrás de ${sName(oppMid)} para romper la primera línea.`
              },
              {
                dur: 2.7,
                phase: 'home_atk',
                carrier: { side: 'home', idx: hK.pivotIdx },
                passTo: { side: 'home', idx: hK.creatorIdx },
                pressers: [{ side: 'away', idx: aK.pivotIdx, targetSide: 'home', targetIdx: hK.creatorIdx }],
                runs: [
                  { side: 'home', idx: hK.topWideIdx, dx: 0.11, dy: 0 },
                  { side: 'home', idx: hK.strikerIdx, dx: 0.07, dy: 0.02 }
                ],
                banner: '✅ ¡PRESIÓN SUPERADA!',
                bannerColor: '#10b981',
                text: `3/3 · ¡Progresión limpia! ${sName(piv)} conecta en ventaja con ${pTag(cr)} mientras ${homeClub.name} muta a ${hSpec.morphAttackLabel} en campo rival.`
              }
            ]
          };
        }

        return {
          key: 'buildup',
          title: `🔥 Robo Alto de ${awayClub.name} sobre la salida de ${homeClub.name}`,
          steps: [
            {
              dur: 2.3,
              phase: 'home_build',
              carrier: { side: 'home', idx: hK.cbIdx },
              passTo: { side: 'home', idx: hK.pivotIdx },
              pressers: [
                { side: 'away', idx: aK.strikerIdx, targetSide: 'home', targetIdx: hK.cbIdx },
                { side: 'away', idx: aK.creatorIdx, targetSide: 'home', targetIdx: hK.pivotIdx }
              ],
              runs: [],
              banner: '🔥 ASFIXIA ALTA',
              bannerColor: '#f59e0b',
              text: `1/3 · ${awayClub.name} (${this.mdAwayForm}) adelanta líneas: ${sName(oppPresser)} y ${sName(oppMid)} tapan la línea de pase interior.`
            },
            {
              dur: 2.4,
              phase: 'away_atk',
              carrier: { side: 'away', idx: aK.creatorIdx },
              passTo: { side: 'away', idx: aK.strikerIdx },
              pressers: [{ side: 'home', idx: hK.cbIdx, targetSide: 'away', targetIdx: aK.strikerIdx }],
              runs: [{ side: 'away', idx: aK.strikerIdx, dx: 0.09, dy: 0 }],
              banner: '🦁 ¡ROBO EN SALIDA!',
              bannerColor: '#ef4444',
              text: `2/3 · ¡Pérdida peligrosa! ${pTag(oppMid)} anticipa a ${sName(piv)} (Presión ${aDim.press} vs Salida ${hDim.buildup}) y habilita a ${sName(oppPresser)}.`
            },
            {
              dur: 2.5,
              phase: 'away_atk',
              carrier: { side: 'away', idx: aK.strikerIdx },
              shotGoal: { side: 'home', saved: (homeXI[0]?.ovr || 75) >= 80 },
              pressers: [],
              runs: [],
              banner: (homeXI[0]?.ovr || 75) >= 80 ? `🧤 ¡SALVADA DE ${sName(gk).toUpperCase()}!` : '⚽ ¡CASTIGO TRAS PÉRDIDA!',
              bannerColor: (homeXI[0]?.ovr || 75) >= 80 ? '#facc15' : '#ef4444',
              text: (homeXI[0]?.ovr || 75) >= 80
                ? `3/3 · ${sName(oppPresser)} define mano a mano, pero ${pTag(gk)} achica notable para salvar a ${homeClub.name}.`
                : `3/3 · ¡Gol táctico de ${awayClub.name}! ${pTag(oppPresser)} factura el robo alto ante una salida sin organizador limpio.`
            }
          ]
        };
      }

      if (scenarioKey === 'zona14') {
        const piv = homeXI[hK.pivotIdx];
        const cr = homeXI[hK.creatorIdx];
        const st = homeXI[hK.strikerIdx];
        const sec = homeXI[hK.secondAtkIdx];
        const opp6 = awayXI[aK.pivotIdx];
        const oppCb = awayXI[aK.cbIdx];
        const oppGk = awayXI[0];
        const cracksZone14 = probs.homeZona14Success >= 52;

        return {
          key: 'zona14',
          title: `🎩 Cruce en Zona 14: ${homeClub.name} (${hSpec.morphAttackLabel}) vs Bloque ${aSpec.morphDefendLabel}`,
          steps: [
            {
              dur: 2.3,
              phase: 'home_atk',
              carrier: { side: 'home', idx: hK.pivotIdx },
              passTo: { side: 'home', idx: hK.creatorIdx },
              pressers: [{ side: 'away', idx: aK.creatorIdx, targetSide: 'home', targetIdx: hK.pivotIdx }],
              runs: [
                { side: 'home', idx: hK.creatorIdx, dx: 0.05, dy: 0.02 },
                { side: 'home', idx: hK.secondAtkIdx, dx: 0.08, dy: -0.05 }
              ],
              banner: '',
              text: `1/3 · Instalación en campo rival: ${sName(piv)} busca entrelíneas en Zona 14 a ${pTag(cr)}.`
            },
            cracksZone14
              ? {
                  dur: 2.5,
                  phase: 'home_atk',
                  carrier: { side: 'home', idx: hK.creatorIdx },
                  passTo: { side: 'home', idx: hK.strikerIdx },
                  pressers: [
                    { side: 'away', idx: aK.pivotIdx, targetSide: 'home', targetIdx: hK.creatorIdx },
                    { side: 'away', idx: aK.cbIdx, targetSide: 'home', targetIdx: hK.strikerIdx }
                  ],
                  runs: [
                    { side: 'home', idx: hK.strikerIdx, dx: 0.10, dy: -0.03 },
                    { side: 'home', idx: hK.secondAtkIdx, dx: 0.10, dy: 0.04 }
                  ],
                  banner: '🎩 ¡FILTRADO EN ZONA 14!',
                  bannerColor: '#38bdf8',
                  text: `2/3 · ¡Superioridad interior (${probs.homeZona14Success}%)! ${sName(cr)} gira ante ${sName(opp6)}, fija a ${sName(oppCb)} con el movimiento de ${sName(sec)} y filtra para ${sName(st)}.`
                }
              : {
                  dur: 2.5,
                  phase: 'home_atk',
                  carrier: { side: 'home', idx: hK.creatorIdx },
                  passTo: { side: 'away', idx: aK.pivotIdx },
                  pressers: [
                    { side: 'away', idx: aK.pivotIdx, targetSide: 'home', targetIdx: hK.creatorIdx },
                    { side: 'away', idx: aK.cbIdx, targetSide: 'home', targetIdx: hK.strikerIdx }
                  ],
                  runs: [],
                  banner: `🦁 ¡CERROJO DE ${sName(opp6).toUpperCase()}!`,
                  bannerColor: '#f59e0b',
                  text: `2/3 · El bloque ${aSpec.morphDefendLabel} de ${awayClub.name} cierra Zona 14: ${pTag(opp6)} anticipa el pase filtrado de ${sName(cr)}.`
                },
            cracksZone14
              ? {
                  dur: 2.6,
                  phase: 'home_atk',
                  carrier: { side: 'home', idx: hK.strikerIdx },
                  shotGoal: { side: 'away', saved: hDim.finish < (oppGk?.ovr || 76) + 2 },
                  pressers: [{ side: 'away', idx: aK.cbIdx, targetSide: 'home', targetIdx: hK.strikerIdx }],
                  runs: [],
                  banner: hDim.finish >= (oppGk?.ovr || 76) + 2 ? `⚽ ¡GOL DE ${sName(st).toUpperCase()}!` : `🧤 ¡ATAJADÓN DE ${sName(oppGk).toUpperCase()}!`,
                  bannerColor: hDim.finish >= (oppGk?.ovr || 76) + 2 ? '#10b981' : '#facc15',
                  text: hDim.finish >= (oppGk?.ovr || 76) + 2
                    ? `3/3 · ¡Definición letal! ${pTag(st)} (${st.meta?.g || 0}G en 2026) define cruzado ante ${sName(oppGk)} culminando la jugada por dentro.`
                    : `3/3 · ${sName(st)} remata a quemarropa en el área, pero ${pTag(oppGk)} responde con reflejos felinos.`
                }
              : {
                  dur: 2.4,
                  phase: 'neutral',
                  carrier: { side: 'away', idx: aK.pivotIdx },
                  passTo: { side: 'away', idx: aK.topWideIdx },
                  pressers: [{ side: 'home', idx: hK.creatorIdx, targetSide: 'away', targetIdx: aK.pivotIdx }],
                  runs: [{ side: 'away', idx: aK.topWideIdx, dx: 0.12, dy: 0 }],
                  banner: '🛡️ ZONA CENTRAL BLINDADA',
                  bannerColor: '#38bdf8',
                  text: `3/3 · ${sName(opp6)} limpia hacia la banda. Sugerencia: prueba un Creador Zona 14 de mayor pase o ataca por fuera con carrileros.`
                }
          ]
        };
      }

      if (scenarioKey === 'flanks') {
        const wide = homeXI[hK.topWideIdx];
        const sup = homeXI[hK.creatorIdx];
        const st = homeXI[hK.strikerIdx];
        const farWide = homeXI[hK.botWideIdx];
        const oppWideDef = awayXI[aK.topWideIdx];
        const oppCb = awayXI[aK.cbIdx];
        const oppGk = awayXI[0];
        const winsFlank = probs.homeFlankAerialSuccess >= 50;
        const winsHeader = hDim.aerial + (st.meta?.h >= 183 ? 7 : 0) + (st.meta?.styleKey === 'lethal_9' ? 5 : 0) >= aDim.aerial + (oppCb.meta?.h >= 185 ? 5 : 0);

        return {
          key: 'flanks',
          title: `⚡ Sobrecarga en Banda & Centro: ${sName(wide)} → ${sName(st)} vs Zaga de ${awayClub.name}`,
          steps: [
            {
              dur: 2.3,
              phase: 'home_atk',
              carrier: { side: 'home', idx: hK.creatorIdx },
              passTo: { side: 'home', idx: hK.topWideIdx },
              pressers: [{ side: 'away', idx: aK.pivotIdx, targetSide: 'home', targetIdx: hK.creatorIdx }],
              runs: [{ side: 'home', idx: hK.topWideIdx, dx: 0.14, dy: -0.02 }],
              banner: '⚡ APERTURA A BANDA',
              bannerColor: '#38bdf8',
              text: `1/3 · ${sName(sup)} abre el campo hacia el carril exterior para la proyección de ${pTag(wide)}.`
            },
            {
              dur: 2.5,
              phase: 'home_atk',
              carrier: { side: 'home', idx: hK.topWideIdx },
              passTo: { side: 'home', idx: hK.strikerIdx },
              pressers: [{ side: 'away', idx: aK.topWideIdx, targetSide: 'home', targetIdx: hK.topWideIdx }],
              runs: [
                { side: 'home', idx: hK.topWideIdx, dx: 0.16, dy: 0.02 },
                { side: 'home', idx: hK.strikerIdx, dx: 0.11, dy: -0.03 },
                { side: 'home', idx: hK.botWideIdx, dx: 0.12, dy: -0.08 }
              ],
              banner: winsFlank ? '🔥 ¡DESBORDE 2v1 Y CENTRO!' : '🛡️ CENTRO FORZADO',
              bannerColor: winsFlank ? '#10b981' : '#f59e0b',
              text: winsFlank
                ? `2/3 · ¡Desequilibrio exterior (${probs.homeFlankAerialSuccess}%)! ${sName(wide)} supera a ${sName(oppWideDef)} y saca centro medido al punto penal donde cargan ${sName(st)} y ${sName(farWide)}.`
                : `2/3 · ${sName(oppWideDef)} aguanta el 1v1 en la banda y obliga a ${sName(wide)} a enviar un centro llovido e incómodo.`
            },
            winsFlank && winsHeader
              ? {
                  dur: 2.6,
                  phase: 'home_atk',
                  carrier: { side: 'home', idx: hK.strikerIdx },
                  shotGoal: { side: 'away', saved: false },
                  pressers: [{ side: 'away', idx: aK.cbIdx, targetSide: 'home', targetIdx: hK.strikerIdx }],
                  runs: [],
                  banner: `⚽ ¡CABEZAZO GOL DE ${sName(st).toUpperCase()}!`,
                  bannerColor: '#10b981',
                  text: `3/3 · ¡Imparable arriba! ${pTag(st)}${st.meta?.h ? ` (${(st.meta.h / 100).toFixed(2)}m)` : ''} se impone en el salto a ${sName(oppCb)} y vence a ${sName(oppGk)}.`
                }
              : {
                  dur: 2.5,
                  phase: 'home_atk',
                  carrier: { side: 'away', idx: (oppGk?.meta?.h || 0) >= 190 ? 0 : aK.cbIdx },
                  passTo: { side: 'away', idx: aK.pivotIdx },
                  pressers: [],
                  runs: [],
                  banner: (oppGk?.meta?.h || 0) >= 190 ? `🗼 ¡DESCUELGA ${sName(oppGk).toUpperCase()}!` : `🧱 ¡DESPEJE DE ${sName(oppCb).toUpperCase()}!`,
                  bannerColor: '#facc15',
                  text: (oppGk?.meta?.h || 0) >= 190
                    ? `3/3 · ${pTag(oppGk)} (${(oppGk.meta.h / 100).toFixed(2)}m) hace valer su envergadura y descuelga el centro arriba.`
                    : `3/3 · ${pTag(oppCb)} gana el duelo aéreo en el área chica (Aéreo visita ${aDim.aerial} vs local ${hDim.aerial}). Un 9 Boya más alto cambiaría este duelo.`
                }
          ]
        };
      }

      if (scenarioKey === 'away_counter') {
        const hLost = homeXI[hK.creatorIdx];
        const hBack = homeXI[hK.cbIdx];
        const hGk = homeXI[0];
        const aRec = awayXI[aK.pivotIdx];
        const aRunner = awayXI[aK.botWideIdx];
        const aSt = awayXI[aK.strikerIdx];
        const lethalCounter = probs.awayCounterThreat >= 51;

        return {
          key: 'away_counter',
          title: `🚀 Transición & Contragolpe de ${awayClub.name} (${this.mdAwayForm}) a espaldas del ${this.mdHomeForm}`,
          steps: [
            {
              dur: 2.2,
              phase: 'home_atk',
              carrier: { side: 'home', idx: hK.creatorIdx },
              passTo: { side: 'away', idx: aK.pivotIdx },
              pressers: [{ side: 'away', idx: aK.pivotIdx, targetSide: 'home', targetIdx: hK.creatorIdx }],
              runs: [{ side: 'home', idx: hK.topWideIdx, dx: 0.14, dy: 0 }],
              banner: '⚡ ROBO Y TRANSICIÓN',
              bannerColor: '#f59e0b',
              text: `1/3 · ${homeClub.name} está volcado en ${hSpec.morphAttackLabel}: ${pTag(aRec)} roba sobre ${sName(hLost)} e inicia la contra.`
            },
            {
              dur: 2.5,
              phase: 'away_counter',
              carrier: { side: 'away', idx: aK.pivotIdx },
              passTo: { side: 'away', idx: aK.botWideIdx },
              pressers: [{ side: 'home', idx: hK.pivotIdx, targetSide: 'away', targetIdx: aK.pivotIdx }],
              runs: [
                { side: 'away', idx: aK.botWideIdx, dx: 0.22, dy: -0.05 },
                { side: 'away', idx: aK.strikerIdx, dx: 0.20, dy: 0.02 }
              ],
              banner: '🚀 BALÓN AL ESPACIO LIBRE',
              bannerColor: '#ef4444',
              text: `2/3 · ¡Ataque a la grieta del ${this.mdHomeForm}! ${sName(aRec)} lanza largo al espacio libre para la carrera de ${pTag(aRunner)} (${probs.awayCounterThreat}% peligro).`
            },
            lethalCounter
              ? {
                  dur: 2.6,
                  phase: 'away_atk',
                  carrier: { side: 'away', idx: aK.botWideIdx },
                  passTo: { side: 'away', idx: aK.strikerIdx },
                  shotGoal: { side: 'home', saved: (hGk?.ovr || 75) >= 82 && aDim.finish < 82 },
                  pressers: [{ side: 'home', idx: hK.cbIdx, targetSide: 'away', targetIdx: aK.strikerIdx }],
                  runs: [{ side: 'away', idx: aK.strikerIdx, dx: 0.14, dy: 0 }],
                  banner: (hGk?.ovr || 75) >= 82 && aDim.finish < 82 ? `🧤 ¡ACHIQUE DE ${sName(hGk).toUpperCase()}!` : `⚽ ¡CONTRA LETAL DE ${sName(aSt).toUpperCase()}!`,
                  bannerColor: (hGk?.ovr || 75) >= 82 && aDim.finish < 82 ? '#facc15' : '#ef4444',
                  text: (hGk?.ovr || 75) >= 82 && aDim.finish < 82
                    ? `3/3 · ${sName(aRunner)} asiste al medio a ${sName(aSt)}, pero ${pTag(hGk)} salva el mano a mano.`
                    : `3/3 · ¡Contragolpe fulminante! ${sName(aRunner)} asiste a ${pTag(aSt)}, que castiga la espalda descubierta de ${homeClub.name}.`
                }
              : {
                  dur: 2.4,
                  phase: 'neutral',
                  carrier: { side: 'home', idx: hK.cbIdx },
                  passTo: { side: 'home', idx: hK.pivotIdx },
                  pressers: [{ side: 'away', idx: aK.botWideIdx, targetSide: 'home', targetIdx: hK.cbIdx }],
                  runs: [],
                  banner: `🛡️ ¡VIGILANCIA DE ${sName(hBack).toUpperCase()}!`,
                  bannerColor: '#10b981',
                  text: `3/3 · ¡Gran vigilancia defensiva (${hDim.buildup})! ${pTag(hBack)} corrige a tiempo y corta la transición de ${sName(aRunner)}.`
                }
          ]
        };
      }

      // 'away_attack'
      const aPiv = awayXI[aK.pivotIdx];
      const aCr = awayXI[aK.creatorIdx];
      const aSt = awayXI[aK.strikerIdx];
      const h6 = homeXI[hK.pivotIdx];
      const hCb = homeXI[hK.cbIdx];
      const hGk = homeXI[0];
      const awayBreaks = probs.awayAttackThreat >= 50;

      return {
        key: 'away_attack',
        title: `⚔️ Ataque Posicional de ${awayClub.name} (${aSpec.morphAttackLabel}) vs Repliegue ${hSpec.morphDefendLabel}`,
        steps: [
          {
            dur: 2.3,
            phase: 'away_atk',
            carrier: { side: 'away', idx: aK.pivotIdx },
            passTo: { side: 'away', idx: aK.creatorIdx },
            pressers: [{ side: 'home', idx: hK.strikerIdx, targetSide: 'away', targetIdx: aK.pivotIdx }],
            runs: [
              { side: 'away', idx: aK.topWideIdx, dx: 0.12, dy: 0 },
              { side: 'away', idx: aK.creatorIdx, dx: 0.08, dy: -0.03 }
            ],
            banner: '',
            text: `1/3 · ${awayClub.name} adelanta líneas en ${aSpec.morphAttackLabel} mientras ${homeClub.name} repliega en ${hSpec.morphDefendLabel}.`
          },
          awayBreaks
            ? {
                dur: 2.5,
                phase: 'away_atk',
                carrier: { side: 'away', idx: aK.creatorIdx },
                passTo: { side: 'away', idx: aK.strikerIdx },
                pressers: [{ side: 'home', idx: hK.pivotIdx, targetSide: 'away', targetIdx: aK.creatorIdx }],
                runs: [{ side: 'away', idx: aK.strikerIdx, dx: 0.11, dy: 0.03 }],
                banner: '🎯 RUPTURA VISITANTE',
                bannerColor: '#ef4444',
                text: `2/3 · ${pTag(aCr)} encuentra un callejón interior ante ${sName(h6)} y deja de cara al arco a ${sName(aSt)} (${probs.awayAttackThreat}%).`
              }
            : {
                dur: 2.5,
                phase: 'away_atk',
                carrier: { side: 'away', idx: aK.creatorIdx },
                passTo: { side: 'home', idx: hK.pivotIdx },
                pressers: [
                  { side: 'home', idx: hK.pivotIdx, targetSide: 'away', targetIdx: aK.creatorIdx },
                  { side: 'home', idx: hK.cbIdx, targetSide: 'away', targetIdx: aK.strikerIdx }
                ],
                runs: [],
                banner: `🧱 BLOQUE ${hSpec.morphDefendLabel} SÓLIDO`,
                bannerColor: '#10b981',
                text: `2/3 · ${pTag(h6)} y ${sName(hCb)} cierran líneas en ${hSpec.morphDefendLabel} y neutralizan el intento de ${sName(aCr)}.`
              },
          awayBreaks
            ? {
                dur: 2.5,
                phase: 'away_atk',
                carrier: { side: 'away', idx: aK.strikerIdx },
                shotGoal: { side: 'home', saved: (hGk?.ovr || 76) + 3 >= aDim.finish },
                pressers: [{ side: 'home', idx: hK.cbIdx, targetSide: 'away', targetIdx: aK.strikerIdx }],
                runs: [],
                banner: (hGk?.ovr || 76) + 3 >= aDim.finish ? `🧤 ¡MURALLA ${sName(hGk).toUpperCase()}!` : `⚽ ¡GOL VISITANTE DE ${sName(aSt).toUpperCase()}!`,
                bannerColor: (hGk?.ovr || 76) + 3 >= aDim.finish ? '#facc15' : '#ef4444',
                text: (hGk?.ovr || 76) + 3 >= aDim.finish
                  ? `3/3 · Remate potente de ${sName(aSt)}, pero ${pTag(hGk)} sostiene el cero de ${homeClub.name}.`
                  : `3/3 · ${pTag(aSt)} define con jerarquía para ${awayClub.name} rompiendo el bloque bajo.`
              }
            : {
                dur: 2.3,
                phase: 'neutral',
                carrier: { side: 'home', idx: hK.pivotIdx },
                passTo: { side: 'home', idx: hK.creatorIdx },
                pressers: [],
                runs: [{ side: 'home', idx: hK.strikerIdx, dx: 0.10, dy: 0 }],
                banner: '✅ RECUPERACIÓN Y SALIDA',
                bannerColor: '#10b981',
                text: `3/3 · ${homeClub.name} recupera limpio y prepara su transición ofensiva.`
              }
        ]
      };
    }

    diagnoseMatchup(homeClub, awayClub, hFormKey, aFormKey, hStyleKey, aStyleKey) {
      const forms = this.getFormations();
      const styles = this.getStyles();
      const hSpec = forms[hFormKey] || forms['4-3-3'];
      const aSpec = forms[aFormKey] || forms['4-3-3'];
      const hStyle = styles[hStyleKey] || styles.press;
      const aStyle = styles[aStyleKey] || styles.possession;

      let edgeSummary = '⚖️ Duelo táctico equilibrado en la pizarra inicial: las variantes individuales de los jugadores que elijas inclinarán el cruce.';
      if ((hSpec.strongVs || []).includes(aFormKey) && hStyle.beats === aStyleKey) {
        edgeSummary = `🟢 Ventaja táctica doble para ${homeClub.name}: su dibujo ${hFormKey} y su estilo ${hStyle.name} neutralizan tanto la estructura ${aFormKey} como el estilo ${aStyle.name} de ${awayClub.name}.`;
      } else if ((aSpec.strongVs || []).includes(hFormKey) && aStyle.beats === hStyleKey) {
        edgeSummary = `🔴 Ventaja táctica doble para ${awayClub.name}: su sistema ${aFormKey} junto a ${aStyle.name} castiga directamente la estructura ${hFormKey} de ${homeClub.name}.`;
      } else if ((hSpec.strongVs || []).includes(aFormKey)) {
        edgeSummary = `🟢 Ventaja estructural para ${homeClub.name}: el ${hFormKey} encaja favorablemente contra los espacios que concede el ${aFormKey} de ${awayClub.name}.`;
      } else if ((aSpec.strongVs || []).includes(hFormKey)) {
        edgeSummary = `🔴 Ventaja estructural para ${awayClub.name}: el ${aFormKey} explota naturalmente las grietas del ${hFormKey} de ${homeClub.name}.`;
      } else if (hStyle.beats === aStyleKey) {
        edgeSummary = `🟢 Ventaja de ritmo para ${homeClub.name}: ${hStyle.name} incomoda la propuesta de ${aStyle.name} de ${awayClub.name}.`;
      } else if (aStyle.beats === hStyleKey) {
        edgeSummary = `🔴 Ventaja de ritmo para ${awayClub.name}: ${aStyle.name} castiga la propuesta de ${hStyle.name} de ${homeClub.name}.`;
      }

      const countCentral = (spec) =>
        (spec.coordsAttack || spec.coords).filter(([x, y], i) => i > 0 && y >= 0.28 && y <= 0.72 && x >= 0.34 && x <= 0.74).length;
      const hMid = countCentral(hSpec);
      const aMid = countCentral(aSpec);
      const midBattle =
        hMid > aMid
          ? `${homeClub.name} acumula superioridad por dentro (${hMid} vs ${aMid} efectivos en pasillos interiores/eje central), ideal para dominar Zona 14.`
          : aMid > hMid
          ? `${awayClub.name} junta más efectivos en el cuadrado/eje central (${aMid} vs ${hMid}), obligando a ${homeClub.name} a progresar rápido por fuera.`
          : `Paridad numérica en los carriles interiores (${hMid} vs ${aMid}): el perfil de tus volantes (Creador Zona 14 vs Pivote de Corte) definirá quién manda.`;

      const flankBattle = `Al atacar, ${homeClub.name} muta a ${hSpec.morphAttackLabel} frente al bloque ${aSpec.morphDefendLabel} de ${awayClub.name}; tras pérdida, la visita lanza ${aSpec.morphAttackLabel} contra ${hSpec.morphDefendLabel}.`;

      return { edgeSummary, midBattle, flankBattle, hSpec, aSpec, hStyle, aStyle };
    }

    render() {
      const root = document.getElementById('tacticsLabRoot');
      if (!root) return;
      if (this.animReq) {
        cancelAnimationFrame(this.animReq);
        this.animReq = null;
      }

      root.innerHTML = `
        <div class="sofa-header-card">
          <div class="sofa-header-top">
            <div>
              <span class="live-chip">📋 PIZARRA ANIMADA 11 vs 11 · ${this.allPlayers.length} JUGADORES OFICIALES ESPN 2026</span>
              <h2>Analizador de Formaciones, Cruces de Jugadas &amp; Variantes por Jugador</h2>
              <p class="sofa-summary">Observa en <strong>animación 2D cómo se cruzan las jugadas en un 11 vs 11</strong> para las 15 formaciones y sus variantes, y <strong>cambia libremente a cualquier jugador de cada plantel</strong> para comparar qué variante táctica te aporta cada futbolista.</p>
            </div>
          </div>

          <div class="sofa-mode-tabs" style="margin-top:12px;">
            <button class="sub-pill ${this.mode === 'matchday' ? 'active' : ''}" data-tlab-mode="matchday">
              ⚔️ Analizador 11 vs 11 (Animación de Jugadas &amp; Variantes por Plantel)
            </button>
            <button class="sub-pill ${this.mode === 'builder' ? 'active' : ''}" data-tlab-mode="builder">
              🛠️ Creador Libre de Once Ideal (${this.allPlayers.length} Jugadores · Drag &amp; Drop)
            </button>
          </div>
        </div>

        <div id="tlabModeContent"></div>
      `;

      root.querySelectorAll('[data-tlab-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          this.mode = btn.dataset.tlabMode;
          this.render();
        });
      });

      const content = document.getElementById('tlabModeContent');
      if (this.mode === 'builder') this.renderBuilderMode(content);
      else this.renderMatchdayAnalyzerMode(content);
    }

    // ========================================================================
    // MODO ANALIZADOR ANIMADO 11 vs 11 + CAMBIO DE JUGADORES Y VARIANTES
    // ========================================================================
    renderSquadEditorColumn(side, club, xi, spec, dim) {
      const isHome = side === 'home';
      const focusSlot = isHome ? this.mdHomeFocusSlot : this.mdAwayFocusSlot;
      const focusedPlayer = xi[focusSlot] || xi[0];
      const focusedRole = (spec.roles && spec.roles[focusSlot]) || spec.slots[focusSlot];
      const neededPos = spec.slots[focusSlot];
      const xiSet = new Set(xi.map((p) => p.uid));

      // Ordenar todo el plantel del club para el selector de cada puesto: compatibles primero, luego por OVR
      const buildOptionsForSlot = (sIdx, activeUid) => {
        const reqPos = spec.slots[sIdx];
        const sortedPool = [...club.rosterObjects].sort((a, b) => {
          const aOk = a.pos === reqPos ? 2 : this.slotAccepts(spec, sIdx, a.pos) ? 1 : 0;
          const bOk = b.pos === reqPos ? 2 : this.slotAccepts(spec, sIdx, b.pos) ? 1 : 0;
          if (bOk !== aOk) return bOk - aOk;
          return b.ovr - a.ovr;
        });

        return sortedPool
          .map((p) => {
            const m = p.meta || {};
            const inXiMark = p.uid === activeUid ? '🟢 ' : xiSet.has(p.uid) ? '↔️ ' : '';
            const statBit =
              p.pos === 'ARQ'
                ? m.sv ? ` · ${m.sv} AT` : ''
                : (m.g || m.a) ? ` · ${m.g || 0}G/${m.a || 0}A` : m.ap ? ` · ${m.ap} PJ` : '';
            const numBit = m.num ? `#${m.num} ` : '';
            return `<option value="${p.uid}" ${p.uid === activeUid ? 'selected' : ''}>${inXiMark}${numBit}${escapeHtml(p.name)} (${p.ovr} ${p.pos}) · ${escapeHtml(m.trait || '')}${statBit}</option>`;
          })
          .join('');
      };

      // Buscar suplentes recomendados para comparar variantes en el puesto enfocado
      const benchAlternatives = club.rosterObjects
        .filter((p) => !xiSet.has(p.uid) && (this.slotAccepts(spec, focusSlot, p.pos) || (neededPos !== 'ARQ' && p.pos !== 'ARQ')))
        .sort((a, b) => {
          const aFit = this.slotAccepts(spec, focusSlot, a.pos) ? 12 : 0;
          const bFit = this.slotAccepts(spec, focusSlot, b.pos) ? 12 : 0;
          return (b.ovr + bFit) - (a.ovr + aFit);
        })
        .slice(0, 5);

      const fm = focusedPlayer.meta || {};
      const statBadges = [];
      if (fm.num) statBadges.push(`#${fm.num}`);
      if (fm.age) statBadges.push(`${fm.age} años`);
      if (fm.h) statBadges.push(`${(fm.h / 100).toFixed(2)} m`);
      if (fm.nat) statBadges.push(fm.nat);
      statBadges.push(`${fm.ap || 0} PJ${fm.sub ? ` (${fm.sub} supl.)` : ''}`);
      if (focusedPlayer.pos === 'ARQ') {
        statBadges.push(`🧤 ${fm.sv || 0} Atajadas`);
        statBadges.push(`${fm.gc || 0} GC`);
      } else {
        statBadges.push(`⚽ ${fm.g || 0} Goles`);
        statBadges.push(`🎯 ${fm.a || 0} Asist.`);
        if (fm.sh) statBadges.push(`💥 ${fm.sh} Tiros (${fm.sot || 0} arco)`);
      }

      return `
        <div class="tlab-squad-editor">
          <div class="fm-tg-head">
            <div>
              <span class="cat-badge">${isHome ? '🟢 PLANTEL LOCAL' : '🔴 PLANTEL VISITA'} · ${club.rosterObjects.length} JUGADORES</span>
              <h4 style="margin:4px 0 0;">${escapeHtml(club.name)} (Media ${dim.avgOvr} · Química ${dim.chemistry}%)</h4>
            </div>
            <button class="len-pill" data-md-reset-xi="${side}">🪄 Mejor XI</button>
          </div>

          <div class="tlab-stat-pills" style="margin-top:8px;">
            <span class="tlab-stat-pill">🎯 Área/Gol <strong>${dim.finish}</strong></span>
            <span class="tlab-stat-pill">🎩 Zona 14 <strong>${dim.zona14}</strong></span>
            <span class="tlab-stat-pill">⚡ Bandas <strong>${dim.flank}</strong></span>
            <span class="tlab-stat-pill">🗼 Aéreo <strong>${dim.aerial}</strong></span>
            <span class="tlab-stat-pill">🦁 Corte <strong>${dim.press}</strong></span>
            <span class="tlab-stat-pill">🧭 Salida <strong>${dim.buildup}</strong></span>
          </div>

          <div class="tlab-slot-list">
            ${xi
              .map((p, sIdx) => {
                const roleLbl = (spec.roles && spec.roles[sIdx]) || spec.slots[sIdx];
                const isFoc = sIdx === focusSlot;
                return `
                  <div class="tlab-slot-row ${isFoc ? 'active-focus' : ''}">
                    <span class="pos-chip pos-${p.pos}" title="Puesto #${sIdx + 1}: ${escapeHtml(roleLbl)}">${escapeHtml(roleLbl)}</span>
                    <select class="tlab-slot-select" data-md-side="${side}" data-md-slot="${sIdx}">
                      ${buildOptionsForSlot(sIdx, p.uid)}
                    </select>
                    <button class="tlab-slot-inspect-btn" data-md-inspect-side="${side}" data-md-inspect-slot="${sIdx}" title="Ver variantes que te da este puesto">🔍</button>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="tlab-variant-card">
            <div class="fm-tg-head">
              <strong>👟 Variante en ${escapeHtml(focusedRole)}: ${escapeHtml(focusedPlayer.name)} (Media ${focusedPlayer.ovr})</strong>
              <span class="cat-badge">${escapeHtml(fm.trait || focusedPlayer.pos)}</span>
            </div>
            <div class="tlab-stat-pills">
              ${statBadges.map((b) => `<span class="tlab-stat-pill">${escapeHtml(b)}</span>`).join('')}
            </div>
            <p style="font-size:12.5px; color:#cbd5e1; margin:4px 0 8px; line-height:1.45;">
              💡 <strong>Qué aporta en cancha:</strong> ${escapeHtml(fm.note || '')}
            </p>
            ${
              benchAlternatives.length
                ? `<div style="font-size:11.5px; font-weight:800; color:#7dd3fc;">🔄 Probar otra variante del plantel para ${escapeHtml(focusedRole)}:</div>
                   <div class="tlab-alt-chips">
                     ${benchAlternatives
                       .map((alt) => {
                         const am = alt.meta || {};
                         const diffStat =
                           alt.pos === 'ARQ'
                             ? `${am.sv || 0} AT`
                             : `${am.g || 0}G/${am.a || 0}A${am.h >= 185 ? ` · ${(am.h / 100).toFixed(2)}m` : ''}`;
                         return `<button class="tlab-alt-chip" data-md-alt-side="${side}" data-md-alt-slot="${focusSlot}" data-md-alt-uid="${alt.uid}">
                           <strong>${escapeHtml(alt.name)} (${alt.ovr})</strong> · ${escapeHtml(am.trait || alt.pos)} <small style="opacity:0.85;">(${escapeHtml(diffStat)})</small>
                         </button>`;
                       })
                       .join('')}
                   </div>`
                : ''
            }
          </div>
        </div>
      `;
    }

    renderMatchdayAnalyzerMode(container) {
      const forms = this.getFormations();
      const styles = this.getStyles();
      const homeClub = this.getClubById(this.mdHomeClubId);
      const awayClub = this.getClubById(this.mdAwayClubId);

      const diag = this.diagnoseMatchup(
        homeClub,
        awayClub,
        this.mdHomeForm,
        this.mdAwayForm,
        this.mdHomeStyle,
        this.mdAwayStyle
      );

      const homeXI = this.getMatchdayXIObjects('home');
      const awayXI = this.getMatchdayXIObjects('away');

      const hDim = this.computeTeamVariantDimensions(homeClub, homeXI, this.mdHomeForm, this.mdHomeStyle);
      const aDim = this.computeTeamVariantDimensions(awayClub, awayXI, this.mdAwayForm, this.mdAwayStyle);
      const probs = this.computeMatchupProbabilities(
        hDim,
        aDim,
        diag.hSpec,
        diag.aSpec,
        this.mdHomeForm,
        this.mdAwayForm,
        this.mdHomeStyle,
        this.mdAwayStyle
      );

      const scenariosList = [
        { id: 'cycle', label: '🔄 Ciclo Continuo 11 vs 11 (Todas las Jugadas)' },
        { id: 'buildup', label: `🧭 Salida ${homeClub.name} vs Presión` },
        { id: 'zona14', label: `🎩 Ataque Zona 14 (${diag.hSpec.morphAttackLabel})` },
        { id: 'flanks', label: '⚡ Desdoble en Bandas & Juego Aéreo' },
        { id: 'away_counter', label: `🚀 Pérdida & Contra de ${awayClub.name}` },
        { id: 'away_attack', label: `⚔️ Ataque ${awayClub.name} vs Bloque ${diag.hSpec.morphDefendLabel}` }
      ];

      container.innerHTML = `
        <div class="fm-panel-card">
          <div class="fm-tg-head">
            <h3 style="margin:0;">⚔️ Simulador Animado 11 vs 11: Cruce de Formaciones y Variantes</h3>
            <button id="tlabSwapTeamsBtn" class="len-pill">🔄 Invertir Local / Visita</button>
          </div>

          <div class="tlab-matchday-selectors">
            <div class="tlab-team-config home">
              <div class="tlab-tc-head">
                ${window.renderClubCrestHTML ? window.renderClubCrestHTML(homeClub.name, '', 'fm-big-crest') : ''}
                <div>
                  <span class="cat-badge">EQUIPO LOCAL · MEDIA XI ${hDim.avgOvr}</span>
                  <h4>${escapeHtml(homeClub.name)}</h4>
                </div>
              </div>
              <label>
                <span>Club Local (32 Planteles Oficiales)</span>
                <select id="tlabMdHomeClub" class="fm-select">
                  ${this.clubs.map((c) => `<option value="${c.id}" ${c.id === homeClub.id ? 'selected' : ''}>${escapeHtml(c.name)} (${c.rosterObjects.length} jug.)</option>`).join('')}
                </select>
              </label>
              <label>
                <span>Formación / Variante Local</span>
                <select id="tlabMdHomeForm" class="fm-select">
                  ${Object.entries(forms).map(([k, v]) => `<option value="${k}" ${k === this.mdHomeForm ? 'selected' : ''}>${escapeHtml(v.label.split(' (')[0])}</option>`).join('')}
                </select>
              </label>
              <label>
                <span>Estilo Táctico Local</span>
                <select id="tlabMdHomeStyle" class="fm-select">
                  ${Object.values(styles).map((s) => `<option value="${s.id}" ${s.id === this.mdHomeStyle ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
                </select>
              </label>
            </div>

            <div class="tlab-team-config away">
              <div class="tlab-tc-head">
                ${window.renderClubCrestHTML ? window.renderClubCrestHTML(awayClub.name, '', 'fm-big-crest') : ''}
                <div>
                  <span class="cat-badge">EQUIPO VISITA · MEDIA XI ${aDim.avgOvr}</span>
                  <h4>${escapeHtml(awayClub.name)}</h4>
                </div>
              </div>
              <label>
                <span>Club Visita (32 Planteles Oficiales)</span>
                <select id="tlabMdAwayClub" class="fm-select">
                  ${this.clubs.map((c) => `<option value="${c.id}" ${c.id === awayClub.id ? 'selected' : ''}>${escapeHtml(c.name)} (${c.rosterObjects.length} jug.)</option>`).join('')}
                </select>
              </label>
              <label>
                <span>Formación / Variante Visita</span>
                <select id="tlabMdAwayForm" class="fm-select">
                  ${Object.entries(forms).map(([k, v]) => `<option value="${k}" ${k === this.mdAwayForm ? 'selected' : ''}>${escapeHtml(v.label.split(' (')[0])}</option>`).join('')}
                </select>
              </label>
              <label>
                <span>Estilo Táctico Visita</span>
                <select id="tlabMdAwayStyle" class="fm-select">
                  ${Object.values(styles).map((s) => `<option value="${s.id}" ${s.id === this.mdAwayStyle ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
                </select>
              </label>
            </div>
          </div>

          <!-- Selector de Jugadas / Cruces Tácticos -->
          <div class="tlab-play-scenarios">
            ${scenariosList
              .map((sc) => `<button class="len-pill ${this.mdScenario === sc.id ? 'active' : ''}" data-md-scenario="${sc.id}">${escapeHtml(sc.label)}</button>`)
              .join('')}
          </div>

          <!-- Barra de Controles de Animación -->
          <div class="tlab-sim-toolbar">
            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <button id="tlabMdPlayPauseBtn" class="len-pill active">${this.mdPlaying ? '⏸️ Pausar Animación' : '▶️ Reproducir Jugada'}</button>
              <button id="tlabMdReplayBtn" class="len-pill">🔁 Repetir Cruce</button>
              <button id="tlabMdSpeedBtn" class="len-pill">${this.mdSpeed > 1 ? '⚡ Velocidad 1.6x' : '⏱️ Velocidad 1x'}</button>
              <button id="tlabMdZonesBtn" class="len-pill ${this.mdShowZones ? 'active' : ''}">📏 Carriles &amp; Zona 14</button>
            </div>
            <span class="muted" style="font-size:11.5px;">👆 Haz clic en cualquiera de los 22 jugadores en la cancha para ver o cambiar su variante</span>
          </div>

          <div class="fm-2d-canvas-wrap" style="margin-top:10px;">
            <canvas id="tlabMatchdayCanvas" class="fm-2d-canvas tlab-interactive-canvas"></canvas>
          </div>

          <!-- Relato Táctico en Vivo de la Jugada -->
          <div class="tlab-live-narration">
            <div class="tlab-narration-head">
              <span id="tlabLiveScenarioTitle">🎬 SIMULANDO CRUCE 11 vs 11 EN VIVO</span>
              <span id="tlabLiveStepBadge" class="cat-badge">PASO 1/3</span>
            </div>
            <div id="tlabLiveNarrationText" class="tlab-narration-body">
              Cargando secuencia táctica entre ${escapeHtml(homeClub.name)} y ${escapeHtml(awayClub.name)}...
            </div>
          </div>

          <!-- Medidores de Probabilidad en Vivo según Formaciones + Jugadores Elegidos -->
          <div class="tlab-prob-grid">
            <div class="tlab-prob-card">
              <div class="tlab-prob-top"><span>🧭 Control Mediocampo (${escapeHtml(homeClub.name)})</span><strong>${probs.midPossHome}% - ${100 - probs.midPossHome}%</strong></div>
              <div class="tlab-prob-track"><div class="tlab-prob-fill" style="width:${probs.midPossHome}%; background:#38bdf8;"></div></div>
            </div>
            <div class="tlab-prob-card">
              <div class="tlab-prob-top"><span>🎩 Ruptura por Zona 14 (Local)</span><strong>${probs.homeZona14Success}%</strong></div>
              <div class="tlab-prob-track"><div class="tlab-prob-fill" style="width:${probs.homeZona14Success}%; background:#10b981;"></div></div>
            </div>
            <div class="tlab-prob-card">
              <div class="tlab-prob-top"><span>⚡ Desborde &amp; Centros Aéreos (Local)</span><strong>${probs.homeFlankAerialSuccess}%</strong></div>
              <div class="tlab-prob-track"><div class="tlab-prob-fill" style="width:${probs.homeFlankAerialSuccess}%; background:#facc15;"></div></div>
            </div>
            <div class="tlab-prob-card">
              <div class="tlab-prob-top"><span>🚀 Peligro Contragolpe (${escapeHtml(awayClub.name)})</span><strong>${probs.awayCounterThreat}%</strong></div>
              <div class="tlab-prob-track"><div class="tlab-prob-fill" style="width:${probs.awayCounterThreat}%; background:#fb7185;"></div></div>
            </div>
          </div>
        </div>

        <!-- Editor Dual de Plantillas y Comparador de Variantes por Jugador -->
        <div class="fm-panel-card">
          <div class="fm-tg-head">
            <div>
              <h3 style="margin:0;">👟 Elige los Jugadores de Cada Plantilla y Compara sus Variantes</h3>
              <p class="muted" style="font-size:12.5px; margin:4px 0 0;">Cambia cualquier titular usando el selector de cada puesto o los botones de variantes sugeridas: los medidores y la animación 11 vs 11 se actualizan de inmediato.</p>
            </div>
          </div>
          <div class="tlab-dual-squad-grid">
            ${this.renderSquadEditorColumn('home', homeClub, homeXI, diag.hSpec, hDim)}
            ${this.renderSquadEditorColumn('away', awayClub, awayXI, diag.aSpec, aDim)}
          </div>
        </div>

        <!-- Diagnóstico Táctico Estructural Cara a Cara -->
        <div class="fm-panel-card" style="border-color:rgba(56,189,248,0.4);">
          <h3>🧠 Diagnóstico de Pizarra: ${escapeHtml(homeClub.name)} (${escapeHtml(this.mdHomeForm)}) vs ${escapeHtml(awayClub.name)} (${escapeHtml(this.mdAwayForm)})</h3>
          <div class="fm-tactic-banner" style="margin-bottom:12px;">${escapeHtml(diag.edgeSummary)}</div>
          <div class="tlab-strengths-grid">
            <div class="tlab-extra-note"><strong>🎯 Batalla en Mediocampo y Zona 14:</strong> ${escapeHtml(diag.midBattle)}</div>
            <div class="tlab-extra-note"><strong>⚡ Transiciones y Mutación de Fase:</strong> ${escapeHtml(diag.flankBattle)}</div>
          </div>

          <div class="tlab-matchday-selectors" style="margin-top:12px;">
            <div class="tlab-sw-card pro">
              <strong>🟢 ${escapeHtml(homeClub.name)} · ${escapeHtml(diag.hSpec.label.split(' (')[0])}</strong>
              <p style="margin-top:4px;"><strong>✅ Fortalezas:</strong> ${escapeHtml(diag.hSpec.pros)}</p>
              <p style="margin-top:4px;"><strong>⚠️ Riesgos:</strong> ${escapeHtml(diag.hSpec.cons)}</p>
            </div>
            <div class="tlab-sw-card con">
              <strong>🔴 ${escapeHtml(awayClub.name)} · ${escapeHtml(diag.aSpec.label.split(' (')[0])}</strong>
              <p style="margin-top:4px;"><strong>✅ Fortalezas:</strong> ${escapeHtml(diag.aSpec.pros)}</p>
              <p style="margin-top:4px;"><strong>⚠️ Riesgos:</strong> ${escapeHtml(diag.aSpec.cons)}</p>
            </div>
          </div>
        </div>
      `;

      // Eventos de cambio de club, formación y estilo
      document.getElementById('tlabMdHomeClub').addEventListener('change', (e) => {
        if (window.stadiumAudio) window.stadiumAudio.click();
        this.mdHomeClubId = e.target.value;
        const c = this.getClubById(this.mdHomeClubId);
        this.mdHomeForm = c.aiFormation;
        this.mdHomeStyle = c.aiStyle;
        this.resetMatchdayXI('home');
        this.render();
      });

      document.getElementById('tlabMdAwayClub').addEventListener('change', (e) => {
        if (window.stadiumAudio) window.stadiumAudio.click();
        this.mdAwayClubId = e.target.value;
        const c = this.getClubById(this.mdAwayClubId);
        this.mdAwayForm = c.aiFormation;
        this.mdAwayStyle = c.aiStyle;
        this.resetMatchdayXI('away');
        this.render();
      });

      document.getElementById('tlabMdHomeForm').addEventListener('change', (e) => {
        if (window.stadiumAudio) window.stadiumAudio.click();
        this.mdHomeForm = e.target.value;
        this.mdHomeXIUids = this.realignExistingXIForFormation(homeClub, this.mdHomeXIUids, this.mdHomeForm);
        this.render();
      });

      document.getElementById('tlabMdAwayForm').addEventListener('change', (e) => {
        if (window.stadiumAudio) window.stadiumAudio.click();
        this.mdAwayForm = e.target.value;
        this.mdAwayXIUids = this.realignExistingXIForFormation(awayClub, this.mdAwayXIUids, this.mdAwayForm);
        this.render();
      });

      document.getElementById('tlabMdHomeStyle').addEventListener('change', (e) => {
        this.mdHomeStyle = e.target.value;
        this.render();
      });

      document.getElementById('tlabMdAwayStyle').addEventListener('change', (e) => {
        this.mdAwayStyle = e.target.value;
        this.render();
      });

      document.getElementById('tlabSwapTeamsBtn').addEventListener('click', () => {
        if (window.stadiumAudio) window.stadiumAudio.click();
        [this.mdHomeClubId, this.mdAwayClubId] = [this.mdAwayClubId, this.mdHomeClubId];
        [this.mdHomeForm, this.mdAwayForm] = [this.mdAwayForm, this.mdHomeForm];
        [this.mdHomeStyle, this.mdAwayStyle] = [this.mdAwayStyle, this.mdHomeStyle];
        [this.mdHomeXIUids, this.mdAwayXIUids] = [this.mdAwayXIUids, this.mdHomeXIUids];
        this.render();
      });

      // Eventos de escenarios y controles de reproducción
      container.querySelectorAll('[data-md-scenario]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          this.mdScenario = btn.dataset.mdScenario;
          this.mdPlaying = true;
          this.render();
        });
      });

      document.getElementById('tlabMdPlayPauseBtn').addEventListener('click', (e) => {
        this.mdPlaying = !this.mdPlaying;
        e.currentTarget.textContent = this.mdPlaying ? '⏸️ Pausar Animación' : '▶️ Reproducir Jugada';
        e.currentTarget.classList.toggle('active', this.mdPlaying);
      });

      document.getElementById('tlabMdReplayBtn').addEventListener('click', () => {
        if (this.mdSimState) {
          this.mdSimState.stepIdx = 0;
          this.mdSimState.stepElapsed = 0;
          this.mdPlaying = true;
          const pp = document.getElementById('tlabMdPlayPauseBtn');
          if (pp) {
            pp.textContent = '⏸️ Pausar Animación';
            pp.classList.add('active');
          }
        }
      });

      document.getElementById('tlabMdSpeedBtn').addEventListener('click', (e) => {
        this.mdSpeed = this.mdSpeed === 1 ? 1.6 : 1;
        e.currentTarget.textContent = this.mdSpeed > 1 ? '⚡ Velocidad 1.6x' : '⏱️ Velocidad 1x';
      });

      document.getElementById('tlabMdZonesBtn').addEventListener('click', (e) => {
        this.mdShowZones = !this.mdShowZones;
        e.currentTarget.classList.toggle('active', this.mdShowZones);
      });

      // Eventos de cambio de jugadores en ambos planteles
      container.querySelectorAll('.tlab-slot-select').forEach((sel) => {
        sel.addEventListener('change', (e) => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          const side = sel.dataset.mdSide;
          const slot = Number(sel.dataset.mdSlot);
          this.swapMatchdayPlayer(side, slot, e.target.value);
          this.render();
        });
      });

      container.querySelectorAll('[data-md-inspect-side]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          const side = btn.dataset.mdInspectSide;
          const slot = Number(btn.dataset.mdInspectSlot);
          if (side === 'home') this.mdHomeFocusSlot = slot;
          else this.mdAwayFocusSlot = slot;
          this.render();
        });
      });

      container.querySelectorAll('[data-md-alt-uid]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          const side = btn.dataset.mdAltSide;
          const slot = Number(btn.dataset.mdAltSlot);
          const uid = btn.dataset.mdAltUid;
          this.swapMatchdayPlayer(side, slot, uid);
          this.render();
        });
      });

      container.querySelectorAll('[data-md-reset-xi]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          this.resetMatchdayXI(btn.dataset.mdResetXi);
          this.render();
        });
      });

      this.startMatchday22Animation(homeClub, awayClub, homeXI, awayXI, diag.hSpec, diag.aSpec, hDim, aDim, probs);
    }

    // Motor 60 FPS de animación 2D de los 22 jugadores, balón, vectores tácticos y cruces de jugadas
    startMatchday22Animation(homeClub, awayClub, homeXI, awayXI, hSpec, aSpec, hDim, aDim, probs) {
      const canvas = document.getElementById('tlabMatchdayCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      const W = 640;
      const H = 376;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = '100%';
      canvas.style.height = 'auto';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pad = 18;
      const pw = W - pad * 2;
      const ph = H - pad * 2;
      const toX = (nx) => pad + nx * pw;
      const toY = (ny) => pad + ny * ph;

      let homeKit = window.getClubKitColors
        ? window.getClubKitColors(homeClub.name)
        : { primary: '#e11d48', secondary: '#ffffff', text: '#ffffff' };
      let awayKit = window.getClubKitColors
        ? window.getClubKitColors(awayClub.name)
        : { primary: '#2563eb', secondary: '#facc15', text: '#ffffff' };
      if (homeKit.primary.toLowerCase() === awayKit.primary.toLowerCase()) {
        awayKit = {
          primary: awayKit.secondary !== homeKit.primary ? awayKit.secondary : '#facc15',
          secondary: '#0f172a',
          text: '#0f172a'
        };
      }

      const cycleOrder = ['buildup', 'zona14', 'flanks', 'away_counter', 'away_attack'];
      let cycleIdx = 0;

      const loadScript = (scKey) =>
        this.buildScenarioScript(scKey, homeClub, awayClub, homeXI, awayXI, hSpec, aSpec, hDim, aDim, probs);

      let activeScript = loadScript(this.mdScenario === 'cycle' ? cycleOrder[0] : this.mdScenario);

      // Coordenadas base en cancha compartida según la fase del paso actual
      const getSharedBaseTargets = (phaseName) => {
        let hRaw = hSpec.coords;
        let aRaw = aSpec.coords;
        let hScale = 0.56;
        let aScale = 0.56;
        let hShift = 0;
        let aShift = 0;

        if (phaseName === 'home_build') {
          hRaw = hSpec.coords;
          aRaw = aSpec.coordsDefend || aSpec.coords;
          hScale = 0.64;
          aScale = 0.62;
          aShift = -0.05; // visita presiona arriba
        } else if (phaseName === 'home_atk') {
          hRaw = hSpec.coordsAttack || hSpec.coords;
          aRaw = aSpec.coordsDefend || aSpec.coords;
          hScale = 0.90;
          aScale = 0.48;
          hShift = 0.04;
        } else if (phaseName === 'away_counter') {
          hRaw = hSpec.coordsAttack || hSpec.coords;
          aRaw = aSpec.coordsAttack || aSpec.coords;
          hScale = 0.80;
          aScale = 0.78;
        } else if (phaseName === 'away_atk') {
          hRaw = hSpec.coordsDefend || hSpec.coords;
          aRaw = aSpec.coordsAttack || aSpec.coords;
          hScale = 0.48;
          aScale = 0.90;
          aShift = -0.04;
        }

        const homeT = hRaw.map(([x, y], i) => [
          i === 0 ? 0.045 : clamp(x * hScale + hShift, 0.07, 0.90),
          clamp(y, 0.07, 0.93)
        ]);
        const awayT = aRaw.map(([x, y], i) => [
          i === 0 ? 0.955 : clamp(1 - x * aScale + aShift, 0.10, 0.93),
          clamp(1 - y, 0.07, 0.93)
        ]);
        return { homeT, awayT };
      };

      const initTargets = getSharedBaseTargets(activeScript.steps[0].phase);
      const homePos = initTargets.homeT.map(([x, y]) => ({ x, y }));
      const awayPos = initTargets.awayT.map(([x, y]) => ({ x, y }));

      this.mdSimState = {
        stepIdx: 0,
        stepElapsed: 0,
        ballX: homePos[0].x,
        ballY: homePos[0].y,
        lastNarrativeKey: ''
      };

      // Clic en cualquiera de los 22 jugadores en la cancha para enfocar su variante
      canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const sx = ((e.clientX - rect.left) / rect.width) * W;
        const sy = ((e.clientY - rect.top) / rect.height) * H;
        const nx = (sx - pad) / pw;
        const ny = (sy - pad) / ph;

        let hitSide = null;
        let hitIdx = -1;
        let bestD = 0.045;
        homePos.forEach((p, idx) => {
          const d = Math.hypot(p.x - nx, p.y - ny);
          if (d < bestD) {
            bestD = d;
            hitSide = 'home';
            hitIdx = idx;
          }
        });
        awayPos.forEach((p, idx) => {
          const d = Math.hypot(p.x - nx, p.y - ny);
          if (d < bestD) {
            bestD = d;
            hitSide = 'away';
            hitIdx = idx;
          }
        });

        if (hitSide) {
          if (window.stadiumAudio) window.stadiumAudio.click();
          if (hitSide === 'home') this.mdHomeFocusSlot = hitIdx;
          else this.mdAwayFocusSlot = hitIdx;
          this.render();
        }
      });

      const drawVectorArrow = (x1, y1, x2, y2, color, dashed) => {
        const dist = Math.hypot(x2 - x1, y2 - y1);
        if (dist < 10) return;
        const ang = Math.atan2(y2 - y1, x2 - x1);
        ctx.save();
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 2;
        if (dashed) ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - 8 * Math.cos(ang - 0.45), y2 - 8 * Math.sin(ang - 0.45));
        ctx.lineTo(x2 - 8 * Math.cos(ang + 0.45), y2 - 8 * Math.sin(ang + 0.45));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      const paintToken = (cx, cy, kit, p, roleLbl, isCarrier, isFocused) => {
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath();
        ctx.ellipse(cx, cy + 9, 10, 4.2, 0, 0, Math.PI * 2);
        ctx.fill();

        if (isCarrier) {
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(cx, cy, 15.5, 0, Math.PI * 2);
          ctx.stroke();
        } else if (isFocused) {
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(cx, cy, 15, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = kit.primary;
        ctx.beginPath();
        ctx.arc(cx, cy, 10.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = kit.secondary || '#ffffff';
        ctx.stroke();

        ctx.fillStyle = kit.text || '#ffffff';
        ctx.font = 'bold 9.5px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(p.ovr), cx, cy + 0.5);

        const lastName = p.name.split(' ').slice(-1)[0];
        const lbl = `${roleLbl}·${lastName}`;
        ctx.font = 'bold 8px system-ui, sans-serif';
        const tw = ctx.measureText(lbl).width + 8;
        ctx.fillStyle = isCarrier ? 'rgba(20, 83, 45, 0.92)' : 'rgba(6, 11, 23, 0.85)';
        ctx.fillRect(cx - tw / 2, cy + 12, tw, 11.5);
        ctx.fillStyle = isCarrier ? '#fde047' : isFocused ? '#7dd3fc' : '#f8fafc';
        ctx.fillText(lbl, cx, cy + 17.8);
      };

      let lastTs = performance.now();

      const loop = (now) => {
        if (!document.getElementById('tlabMatchdayCanvas')) return;
        const rawDt = Math.min(0.08, (now - lastTs) / 1000);
        lastTs = now;

        const st = this.mdSimState;
        let step = activeScript.steps[st.stepIdx] || activeScript.steps[0];

        if (this.mdPlaying) {
          st.stepElapsed += rawDt * this.mdSpeed;
          if (st.stepElapsed >= step.dur) {
            st.stepElapsed = 0;
            st.stepIdx++;
            if (st.stepIdx >= activeScript.steps.length) {
              st.stepIdx = 0;
              if (this.mdScenario === 'cycle') {
                cycleIdx = (cycleIdx + 1) % cycleOrder.length;
                activeScript = loadScript(cycleOrder[cycleIdx]);
              }
            }
            step = activeScript.steps[st.stepIdx];
          }
        }

        const prog = clamp(st.stepElapsed / Math.max(0.1, step.dur), 0, 1);

        // Actualizar texto de narración en vivo solo cuando cambia el paso
        const narrKey = `${activeScript.key}_${st.stepIdx}`;
        if (st.lastNarrativeKey !== narrKey) {
          st.lastNarrativeKey = narrKey;
          const titleEl = document.getElementById('tlabLiveScenarioTitle');
          const badgeEl = document.getElementById('tlabLiveStepBadge');
          const bodyEl = document.getElementById('tlabLiveNarrationText');
          if (titleEl) titleEl.textContent = activeScript.title;
          if (badgeEl) badgeEl.textContent = `PASO ${st.stepIdx + 1} / ${activeScript.steps.length}`;
          if (bodyEl) bodyEl.textContent = step.text;
        }

        // Calcular destinos de los 22 jugadores para este paso (base de fase + desmarques + presión)
        const baseT = getSharedBaseTargets(step.phase);
        const hTargets = baseT.homeT.map(([x, y]) => ({ x, y }));
        const aTargets = baseT.awayT.map(([x, y]) => ({ x, y }));

        (step.runs || []).forEach((r) => {
          const arr = r.side === 'home' ? hTargets : aTargets;
          const dirSign = r.side === 'home' ? 1 : -1;
          if (arr[r.idx]) {
            arr[r.idx].x = clamp(arr[r.idx].x + r.dx * dirSign * (0.35 + prog * 0.65), 0.06, 0.94);
            arr[r.idx].y = clamp(arr[r.idx].y + r.dy * (0.35 + prog * 0.65), 0.07, 0.93);
          }
        });

        (step.pressers || []).forEach((pr) => {
          const pArr = pr.side === 'home' ? hTargets : aTargets;
          const tArr = pr.targetSide === 'home' ? homePos : awayPos;
          const presser = pArr[pr.idx];
          const target = tArr[pr.targetIdx];
          if (presser && target) {
            presser.x += (target.x - presser.x) * 0.55;
            presser.y += (target.y - presser.y) * 0.55;
          }
        });

        const lerpK = Math.min(1, 0.09 * (this.mdSpeed > 1 ? 1.35 : 1));
        for (let i = 0; i < 11; i++) {
          homePos[i].x += (hTargets[i].x - homePos[i].x) * lerpK;
          homePos[i].y += (hTargets[i].y - homePos[i].y) * lerpK;
          awayPos[i].x += (aTargets[i].x - awayPos[i].x) * lerpK;
          awayPos[i].y += (aTargets[i].y - awayPos[i].y) * lerpK;
        }

        // Posición del balón e interpolación de pase o remate al arco
        const getSlotPos = (ref) => (ref.side === 'home' ? homePos[ref.idx] : awayPos[ref.idx]) || { x: 0.5, y: 0.5 };
        const fromP = getSlotPos(step.carrier);
        let toP = fromP;

        if (step.shotGoal) {
          const goalX = step.shotGoal.side === 'away' ? (step.shotGoal.saved ? 0.94 : 0.985) : (step.shotGoal.saved ? 0.06 : 0.015);
          toP = { x: goalX, y: 0.48 };
        } else if (step.passTo) {
          toP = getSlotPos(step.passTo);
        }

        const ballT = clamp((prog - 0.18) / 0.72, 0, 1);
        st.ballX = fromP.x + (toP.x - fromP.x) * ballT;
        st.ballY = fromP.y + (toP.y - fromP.y) * ballT;

        // 1) Dibujar cancha base (+ carriles y Zona 14 opcionales)
        this.drawBasePitch(ctx, W, H, pad, pw, ph, this.mdShowZones);

        // 2) Dibujar flechas de desmarques sin balón
        (step.runs || []).forEach((r) => {
          const curArr = r.side === 'home' ? homePos : awayPos;
          const tarArr = r.side === 'home' ? hTargets : aTargets;
          if (curArr[r.idx] && tarArr[r.idx]) {
            drawVectorArrow(
              toX(curArr[r.idx].x),
              toY(curArr[r.idx].y),
              toX(tarArr[r.idx].x),
              toY(tarArr[r.idx].y),
              r.side === 'home' ? 'rgba(110, 231, 183, 0.72)' : 'rgba(253, 164, 175, 0.72)',
              true
            );
          }
        });

        // 3) Dibujar línea punteada de pase o tiro activo
        if (step.passTo || step.shotGoal) {
          drawVectorArrow(
            toX(fromP.x),
            toY(fromP.y),
            toX(toP.x),
            toY(toP.y),
            step.shotGoal ? 'rgba(250, 204, 21, 0.9)' : 'rgba(125, 211, 252, 0.75)',
            false
          );
        }

        // 4) Dibujar los 22 jugadores
        const activeCarrierSide = ballT > 0.75 && step.passTo ? step.passTo.side : step.carrier.side;
        const activeCarrierIdx = ballT > 0.75 && step.passTo ? step.passTo.idx : step.carrier.idx;

        homePos.forEach((pt, idx) => {
          const role = (hSpec.roles && hSpec.roles[idx]) || hSpec.slots[idx];
          const isCar = activeCarrierSide === 'home' && activeCarrierIdx === idx;
          const isFoc = this.mdHomeFocusSlot === idx;
          paintToken(toX(pt.x), toY(pt.y), homeKit, homeXI[idx], role, isCar, isFoc);
        });

        awayPos.forEach((pt, idx) => {
          const role = (aSpec.roles && aSpec.roles[idx]) || aSpec.slots[idx];
          const isCar = activeCarrierSide === 'away' && activeCarrierIdx === idx;
          const isFoc = this.mdAwayFocusSlot === idx;
          paintToken(toX(pt.x), toY(pt.y), awayKit, awayXI[idx], role, isCar, isFoc);
        });

        // 5) Dibujar el balón
        const bx = toX(st.ballX);
        const by = toY(st.ballY);
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.ellipse(bx + 1, by + 5, 5.5, 2.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = '#0f172a';
        ctx.stroke();

        // 6) Encabezado superior y Banner de evento táctico
        ctx.fillStyle = 'rgba(6, 11, 23, 0.84)';
        ctx.fillRect(pad + 6, pad + 5, 238, 20);
        ctx.fillStyle = '#6ee7b7';
        ctx.font = 'bold 10px system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`🟢 ${homeClub.name} (${this.mdHomeForm}) →`, pad + 12, pad + 15);

        ctx.fillStyle = 'rgba(6, 11, 23, 0.84)';
        ctx.fillRect(W - pad - 244, pad + 5, 238, 20);
        ctx.fillStyle = '#fda4af';
        ctx.textAlign = 'right';
        ctx.fillText(`← 🔴 ${awayClub.name} (${this.mdAwayForm})`, W - pad - 12, pad + 15);

        if (step.banner && prog > 0.22) {
          ctx.font = 'bold 11.5px system-ui, sans-serif';
          const bw = ctx.measureText(step.banner).width + 26;
          const bx0 = W / 2 - bw / 2;
          const by0 = H - pad - 30;
          ctx.fillStyle = 'rgba(6, 11, 23, 0.92)';
          ctx.fillRect(bx0, by0, bw, 23);
          ctx.strokeStyle = step.bannerColor || '#38bdf8';
          ctx.lineWidth = 1.8;
          ctx.strokeRect(bx0, by0, bw, 23);
          ctx.fillStyle = step.bannerColor || '#38bdf8';
          ctx.textAlign = 'center';
          ctx.fillText(step.banner, W / 2, by0 + 11.5);
        }

        this.animReq = requestAnimationFrame(loop);
      };

      this.animReq = requestAnimationFrame(loop);
    }

    // ========================================================================
    // MODO 2: CREADOR LIBRE DE FORMACIONES (903 JUGADORES · DRAG & DROP)
    // ========================================================================
    loadSavedLineupOrDefault() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.formation && Array.isArray(parsed.uids) && parsed.uids.length === 11) {
            const forms = this.getFormations();
            if (forms[parsed.formation]) {
              this.builderFormation = parsed.formation;
              this.builderPoolClub = parsed.poolClub || 'all';
              this.customOffsets = parsed.customOffsets || {};
              const mapped = parsed.uids.map((u) => this.allPlayers.find((p) => p.uid === u)).filter(Boolean);
              if (mapped.length === 11) {
                this.lineup = mapped;
                this.snapTokensToTarget();
                return;
              }
            }
          }
        }
      } catch (_) {
        // continuar con default
      }
      this.autoBuildLineup();
    }

    saveCustomLineup() {
      try {
        localStorage.setItem(
          SAVE_KEY,
          JSON.stringify({
            formation: this.builderFormation,
            poolClub: this.builderPoolClub,
            customOffsets: this.customOffsets,
            uids: this.lineup.map((p) => p.uid)
          })
        );
      } catch (_) {
        // ignore storage quota errors
      }
    }

    autoBuildLineup() {
      const forms = this.getFormations();
      const spec = forms[this.builderFormation] || forms['4-3-3'];
      if (!spec) return;

      const pool =
        this.builderPoolClub === 'all'
          ? this.allPlayers
          : this.allPlayers.filter((p) => p.clubId === this.builderPoolClub);

      const used = new Set();
      const xi = [];

      spec.slots.forEach((neededPos, sIdx) => {
        const candidates = pool
          .filter((p) => !used.has(p.uid))
          .sort((a, b) => {
            const aFit = a.pos === neededPos ? 16 : this.slotAccepts(spec, sIdx, a.pos) ? 12 : a.pos !== 'ARQ' && neededPos !== 'ARQ' ? 0 : -40;
            const bFit = b.pos === neededPos ? 16 : this.slotAccepts(spec, sIdx, b.pos) ? 12 : b.pos !== 'ARQ' && neededPos !== 'ARQ' ? 0 : -40;
            return (b.ovr + bFit) - (a.ovr + aFit);
          });
        const pick = candidates[0] || this.allPlayers[sIdx];
        used.add(pick.uid);
        xi.push(pick);
      });

      this.lineup = xi;
      this.customOffsets = {};
      this.snapTokensToTarget();
    }

    getTargetCoordsForPhase(spec, phase) {
      const base =
        phase === 'attack'
          ? spec.coordsAttack || spec.coords
          : phase === 'defend'
          ? spec.coordsDefend || spec.coords
          : spec.coords;

      return base.map(([x, y], idx) => {
        const off = this.customOffsets[idx] || { dx: 0, dy: 0 };
        return [
          Math.min(0.94, Math.max(0.05, x + off.dx)),
          Math.min(0.93, Math.max(0.07, y + off.dy))
        ];
      });
    }

    snapTokensToTarget() {
      const forms = this.getFormations();
      const spec = forms[this.builderFormation] || forms['4-3-3'];
      if (!spec) return;
      const targets = this.getTargetCoordsForPhase(spec, this.builderPhase);
      this.animTokens = targets.map(([x, y]) => ({ x, y }));
    }

    computeLineupMetrics(spec) {
      if (!this.lineup.length || !spec) {
        return { avgOvr: 76, chemistry: 100, centralCtrl: 82, widthScore: 82, restDefense: 80 };
      }
      let ovrSum = 0;
      let fitHits = 0;
      const coords = this.getTargetCoordsForPhase(spec, 'attack');
      let centralCount = 0;
      let wideCount = 0;
      let restDefCount = 0;

      this.lineup.forEach((p, idx) => {
        const ok = this.slotAccepts(spec, idx, p.pos);
        if (ok) fitHits++;
        ovrSum += p.ovr - (ok ? 0 : 4);
        const [x, y] = coords[idx] || [0.5, 0.5];
        if (idx > 0 && y >= 0.27 && y <= 0.73 && x >= 0.34 && x <= 0.75) centralCount++;
        if (idx > 0 && (y < 0.22 || y > 0.78)) wideCount++;
        if (idx > 0 && x <= 0.48) restDefCount++;
      });

      const avgOvr = Math.round((ovrSum / 11) * 10) / 10;
      const chemistry = Math.round((fitHits / 11) * 100);
      const centralCtrl = Math.min(99, Math.max(58, Math.round(56 + centralCount * 7.2 + (avgOvr - 72) * 1.1)));
      const widthScore = Math.min(99, Math.max(55, Math.round(54 + wideCount * 10.5 + (avgOvr - 72))));
      const restDefense = Math.min(99, Math.max(55, Math.round(52 + restDefCount * 8.5 + (chemistry - 80) * 0.3)));

      return { avgOvr, chemistry, centralCtrl, widthScore, restDefense };
    }

    renderBuilderMode(container) {
      const forms = this.getFormations();
      const spec = forms[this.builderFormation] || forms['4-3-3'];
      const metrics = this.computeLineupMetrics(spec);
      const activeRole = (spec.roles && spec.roles[this.selectedSlot]) || spec.slots[this.selectedSlot];
      const activePlayer = this.lineup[this.selectedSlot];

      const query = this.playerSearch.trim().toLowerCase();
      const poolCandidates = this.allPlayers
        .filter((p) => {
          if (this.builderPoolClub !== 'all' && p.clubId !== this.builderPoolClub) return false;
          if (this.playerPosFilter !== 'ALL' && p.pos !== this.playerPosFilter) return false;
          if (query && !p.name.toLowerCase().includes(query) && !p.clubName.toLowerCase().includes(query) && !(p.meta?.trait || '').toLowerCase().includes(query)) return false;
          return true;
        })
        .slice(0, 45);

      const usedUids = new Set(this.lineup.map((p) => p.uid));

      container.innerHTML = `
        <div class="fm-dashboard-grid">
          <div class="fm-left-col">
            <div class="fm-panel-card">
              <div class="fm-tg-head">
                <h3 style="margin:0;">🏟️ Creador Libre de Formaciones</h3>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  <button id="tlabAutoXiBtn" class="len-pill">🪄 Auto Mejor XI</button>
                  <button id="tlabResetPosBtn" class="len-pill">📐 Reset Posiciones</button>
                  <button id="tlabSaveXiBtn" class="len-pill active">💾 Guardar Mi Once</button>
                </div>
              </div>

              <div class="fm-tactics-controls" style="margin-top:10px;">
                <label>
                  <span>Base de Jugadores (32 Clubes Completos)</span>
                  <select id="tlabClubPoolSelect" class="fm-select">
                    <option value="all" ${this.builderPoolClub === 'all' ? 'selected' : ''}>🌟 Todos los Jugadores (${this.allPlayers.length})</option>
                    <optgroup label="🏆 Liga de Primera (Planteles ESPN Completos)">
                      ${this.clubs
                        .filter((c) => c.division === 'primera')
                        .map((c) => `<option value="${c.id}" ${this.builderPoolClub === c.id ? 'selected' : ''}>${escapeHtml(c.name)} (${c.rosterObjects.length})</option>`)
                        .join('')}
                    </optgroup>
                    <optgroup label="⬆️ Primera B Ascenso (16 Clubes)">
                      ${this.clubs
                        .filter((c) => c.division === 'primerab')
                        .map((c) => `<option value="${c.id}" ${this.builderPoolClub === c.id ? 'selected' : ''}>${escapeHtml(c.name)} (${c.rosterObjects.length})</option>`)
                        .join('')}
                    </optgroup>
                  </select>
                </label>

                <label>
                  <span>Sistema Táctico (15 Formaciones y Variantes)</span>
                  <select id="tlabFormationSelect" class="fm-select">
                    ${Object.entries(forms)
                      .map(([k, v]) => `<option value="${k}" ${this.builderFormation === k ? 'selected' : ''}>${escapeHtml(v.label.split(' (')[0])}</option>`)
                      .join('')}
                  </select>
                </label>
              </div>

              <div class="tlab-phase-bar">
                <button class="len-pill ${this.builderPhase === 'base' ? 'active' : ''}" data-tlab-phase="base">📐 Dibujo Base (${escapeHtml(this.builderFormation)})</button>
                <button class="len-pill ${this.builderPhase === 'attack' ? 'active' : ''}" data-tlab-phase="attack">⚽ Con Balón (${escapeHtml(spec.morphAttackLabel)})</button>
                <button class="len-pill ${this.builderPhase === 'defend' ? 'active' : ''}" data-tlab-phase="defend">🛡️ Sin Balón (${escapeHtml(spec.morphDefendLabel)})</button>
                <button class="len-pill ${this.showChannels ? 'active' : ''}" id="tlabToggleChannelsBtn">📏 5 Carriles &amp; Zona 14</button>
              </div>

              <div class="fm-2d-canvas-wrap">
                <canvas id="tlabBuilderCanvas" class="fm-2d-canvas tlab-interactive-canvas"></canvas>
              </div>
              <p class="muted" style="font-size:11.5px; margin:8px 0 12px;">
                💡 Haz clic en cualquier fichita para cambiar al jugador en el panel derecho, o <strong>arrástrala con el mouse/dedo</strong> para ajustar su altura y amplitud.
              </p>

              <div class="tlab-metrics-strip">
                <div class="pm-kpi"><strong>${metrics.avgOvr}</strong><span>Media Once</span></div>
                <div class="pm-kpi"><strong>${metrics.chemistry}%</strong><span>Química Rol</span></div>
                <div class="pm-kpi"><strong>${metrics.centralCtrl}</strong><span>Control Central</span></div>
                <div class="pm-kpi"><strong>${metrics.widthScore}</strong><span>Amplitud Bandas</span></div>
                <div class="pm-kpi"><strong>${metrics.restDefense}</strong><span>Vigilancia</span></div>
              </div>

              <div class="tlab-xi-grid">
                ${this.lineup
                  .map((p, idx) => {
                    const roleLbl = (spec.roles && spec.roles[idx]) || spec.slots[idx];
                    const ok = this.slotAccepts(spec, idx, p.pos);
                    return `
                    <button class="fm-roster-row ${this.selectedSlot === idx ? 'selected' : ''}" data-tlab-slot="${idx}">
                      <span class="pos-chip pos-${p.pos}">${idx + 1}. ${escapeHtml(roleLbl)}</span>
                      <span class="fm-r-name">${escapeHtml(p.name)} <small class="muted">(${escapeHtml(p.meta?.trait || p.clubName)})</small> ${!ok ? '<small style="color:#fda4af">⚠️</small>' : ''}</span>
                      <strong class="fm-r-ovr">${p.ovr}</strong>
                    </button>`;
                  })
                  .join('')}
              </div>
            </div>
          </div>

          <div class="fm-right-col">
            <div class="fm-panel-card">
              <div class="fm-tg-head">
                <h3 style="margin:0;">👟 Asignar Jugador al Puesto #${this.selectedSlot + 1} (${escapeHtml(activeRole)})</h3>
                <span class="cat-badge">${escapeHtml(activePlayer ? `${activePlayer.name} · ${activePlayer.meta?.trait || ''}` : '')}</span>
              </div>

              <div class="tlab-picker-filters">
                <input type="search" id="tlabPlayerSearch" class="search-input" value="${escapeHtml(this.playerSearch)}" placeholder="🔍 Buscar nombre, club o variante (ej. Zampedri, Boya, Zona 14)...">
                <div class="pos-filter-group">
                  ${['ALL', 'ARQ', 'DEF', 'MED', 'DEL']
                    .map((pos) => `<button class="len-pill ${this.playerPosFilter === pos ? 'active' : ''}" data-tlab-pos="${pos}">${pos === 'ALL' ? 'Todos' : pos}</button>`)
                    .join('')}
                </div>
              </div>

              <div class="tlab-candidates-list">
                ${poolCandidates
                  .map((p) => {
                    const inXi = usedUids.has(p.uid);
                    const fits = this.slotAccepts(spec, this.selectedSlot, p.pos);
                    const m = p.meta || {};
                    const st = p.pos === 'ARQ' ? `${m.sv || 0} AT` : `${m.g || 0}G/${m.a || 0}A`;
                    return `
                    <button class="fm-roster-row ${inXi ? 'bench' : ''}" data-tlab-pick-uid="${p.uid}">
                      ${window.renderClubCrestHTML ? window.renderClubCrestHTML(p.clubName, '', 'mini-crest') : ''}
                      <span class="pos-chip pos-${p.pos}">${p.pos}</span>
                      <span class="fm-r-name">${escapeHtml(p.name)} <small class="muted">· ${escapeHtml(m.trait || p.clubName)} (${st})</small></span>
                      <span style="font-size:11px; color:${fits ? '#6ee7b7' : '#fda4af'}">${fits ? '✓ Rol' : 'Adapt.'}</span>
                      <strong class="fm-r-ovr">${p.ovr}</strong>
                    </button>`;
                  })
                  .join('')}
              </div>
            </div>

            <div class="fm-panel-card">
              <div class="fm-tg-head">
                <h3 style="margin:0;">📘 Análisis Profundo: ${escapeHtml(spec.label)}</h3>
              </div>
              <div class="fm-tg-morphs" style="margin:8px 0;">
                <span class="fm-morph-chip atk">⚽ Ataque: ${escapeHtml(spec.morphAttackLabel)}</span>
                <span class="fm-morph-chip def">🛡️ Defensa: ${escapeHtml(spec.morphDefendLabel)}</span>
              </div>
              <p style="font-size:13px; color:#e2e8f0; line-height:1.5; margin-bottom:10px;">${escapeHtml(spec.summary)}</p>

              <div class="tlab-strengths-grid">
                <div class="tlab-sw-card pro">
                  <strong>✅ Fortalezas del Sistema</strong>
                  <p>${escapeHtml(spec.pros)}</p>
                </div>
                <div class="tlab-sw-card con">
                  <strong>⚠️ Debilidades y Riesgos</strong>
                  <p>${escapeHtml(spec.cons)}</p>
                </div>
              </div>

              ${spec.buildUp ? `<div class="tlab-extra-note"><strong>🧭 Salida de Balón y Vigilancia:</strong> ${escapeHtml(spec.buildUp)}</div>` : ''}
              <div class="tlab-extra-note"><strong>🎯 Cómo Contrarrestarlo:</strong> ${escapeHtml(spec.counterTip || '')}</div>
              <div class="tlab-extra-note"><strong>👔 Entrenadores Referentes:</strong> ${escapeHtml(spec.coaches || '')}</div>
            </div>
          </div>
        </div>
      `;

      document.getElementById('tlabClubPoolSelect').addEventListener('change', (e) => {
        if (window.stadiumAudio) window.stadiumAudio.click();
        this.builderPoolClub = e.target.value;
        if (this.builderPoolClub !== 'all') {
          const c = this.clubs.find((x) => x.id === this.builderPoolClub);
          if (c && forms[c.aiFormation]) this.builderFormation = c.aiFormation;
        }
        this.autoBuildLineup();
        this.render();
      });

      document.getElementById('tlabFormationSelect').addEventListener('change', (e) => {
        if (window.stadiumAudio) window.stadiumAudio.click();
        this.builderFormation = e.target.value;
        this.autoBuildLineup();
        this.render();
      });

      document.getElementById('tlabAutoXiBtn').addEventListener('click', () => {
        if (window.stadiumAudio) window.stadiumAudio.click();
        this.autoBuildLineup();
        this.render();
      });

      document.getElementById('tlabResetPosBtn').addEventListener('click', () => {
        if (window.stadiumAudio) window.stadiumAudio.click();
        this.customOffsets = {};
        this.render();
      });

      document.getElementById('tlabSaveXiBtn').addEventListener('click', (e) => {
        if (window.stadiumAudio) window.stadiumAudio.whistle();
        this.saveCustomLineup();
        e.currentTarget.textContent = '✅ ¡Once Guardado!';
        setTimeout(() => {
          if (e.currentTarget) e.currentTarget.textContent = '💾 Guardar Mi Once';
        }, 1600);
      });

      container.querySelectorAll('[data-tlab-phase]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          this.builderPhase = btn.dataset.tlabPhase;
          container.querySelectorAll('[data-tlab-phase]').forEach((b) => b.classList.toggle('active', b === btn));
        });
      });

      document.getElementById('tlabToggleChannelsBtn').addEventListener('click', (e) => {
        this.showChannels = !this.showChannels;
        e.currentTarget.classList.toggle('active', this.showChannels);
      });

      container.querySelectorAll('[data-tlab-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.selectedSlot = Number(btn.dataset.tlabSlot);
          this.render();
        });
      });

      document.getElementById('tlabPlayerSearch').addEventListener('input', (e) => {
        this.playerSearch = e.target.value;
        this.updateCandidatesOnly(spec);
      });

      container.querySelectorAll('[data-tlab-pos]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.playerPosFilter = btn.dataset.tlabPos;
          this.render();
        });
      });

      this.bindCandidateClicks(container);
      this.setupBuilderCanvas(spec);
    }

    updateCandidatesOnly(spec) {
      const listEl = document.querySelector('.tlab-candidates-list');
      if (!listEl) return;
      const query = this.playerSearch.trim().toLowerCase();
      const usedUids = new Set(this.lineup.map((p) => p.uid));
      const poolCandidates = this.allPlayers
        .filter((p) => {
          if (this.builderPoolClub !== 'all' && p.clubId !== this.builderPoolClub) return false;
          if (this.playerPosFilter !== 'ALL' && p.pos !== this.playerPosFilter) return false;
          if (query && !p.name.toLowerCase().includes(query) && !p.clubName.toLowerCase().includes(query) && !(p.meta?.trait || '').toLowerCase().includes(query)) return false;
          return true;
        })
        .slice(0, 45);

      listEl.innerHTML = poolCandidates
        .map((p) => {
          const inXi = usedUids.has(p.uid);
          const fits = this.slotAccepts(spec, this.selectedSlot, p.pos);
          const m = p.meta || {};
          const st = p.pos === 'ARQ' ? `${m.sv || 0} AT` : `${m.g || 0}G/${m.a || 0}A`;
          return `
          <button class="fm-roster-row ${inXi ? 'bench' : ''}" data-tlab-pick-uid="${p.uid}">
            ${window.renderClubCrestHTML ? window.renderClubCrestHTML(p.clubName, '', 'mini-crest') : ''}
            <span class="pos-chip pos-${p.pos}">${p.pos}</span>
            <span class="fm-r-name">${escapeHtml(p.name)} <small class="muted">· ${escapeHtml(m.trait || p.clubName)} (${st})</small></span>
            <span style="font-size:11px; color:${fits ? '#6ee7b7' : '#fda4af'}">${fits ? '✓ Rol' : 'Adapt.'}</span>
            <strong class="fm-r-ovr">${p.ovr}</strong>
          </button>`;
        })
        .join('');
      this.bindCandidateClicks(listEl);
    }

    bindCandidateClicks(scope) {
      scope.querySelectorAll('[data-tlab-pick-uid]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          const picked = this.allPlayers.find((p) => p.uid === btn.dataset.tlabPickUid);
          if (!picked) return;
          const existingIdx = this.lineup.findIndex((p) => p.uid === picked.uid);
          if (existingIdx !== -1 && existingIdx !== this.selectedSlot) {
            const prev = this.lineup[this.selectedSlot];
            this.lineup[this.selectedSlot] = picked;
            this.lineup[existingIdx] = prev;
          } else {
            this.lineup[this.selectedSlot] = picked;
          }
          this.render();
        });
      });
    }

    setupBuilderCanvas(spec) {
      const canvas = document.getElementById('tlabBuilderCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      const W = 640;
      const H = 380;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = '100%';
      canvas.style.height = 'auto';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pad = 18;
      const pw = W - pad * 2;
      const ph = H - pad * 2;
      const toX = (nx) => pad + nx * pw;
      const toY = (ny) => pad + ny * ph;
      const fromPx = (px, py) => {
        const rect = canvas.getBoundingClientRect();
        const sx = ((px - rect.left) / rect.width) * W;
        const sy = ((py - rect.top) / rect.height) * H;
        return [(sx - pad) / pw, (sy - pad) / ph];
      };

      const findTokenAt = (nx, ny) => {
        let best = -1;
        let bestDist = 0.048;
        this.animTokens.forEach((tk, idx) => {
          const d = Math.hypot(tk.x - nx, tk.y - ny);
          if (d < bestDist) {
            bestDist = d;
            best = idx;
          }
        });
        return best;
      };

      this._onBuilderPointerMove = (clientX, clientY) => {
        if (this.draggingSlot === null) return;
        const cEl = document.getElementById('tlabBuilderCanvas');
        if (!cEl) return;
        const curForms = this.getFormations();
        const curSpec = curForms[this.builderFormation] || spec;
        const [nx, ny] = fromPx(clientX, clientY);
        const basePhaseCoords =
          this.builderPhase === 'attack'
            ? curSpec.coordsAttack || curSpec.coords
            : this.builderPhase === 'defend'
            ? curSpec.coordsDefend || curSpec.coords
            : curSpec.coords;
        const [bx, by] = basePhaseCoords[this.draggingSlot];
        this.customOffsets[this.draggingSlot] = {
          dx: Math.min(0.45, Math.max(-0.45, nx - bx)),
          dy: Math.min(0.45, Math.max(-0.45, ny - by))
        };
        this.animTokens[this.draggingSlot].x = Math.min(0.94, Math.max(0.05, nx));
        this.animTokens[this.draggingSlot].y = Math.min(0.93, Math.max(0.07, ny));
      };

      this._onBuilderPointerUp = () => {
        if (this.draggingSlot !== null) {
          this.draggingSlot = null;
          this.render();
        }
      };

      if (!this._windowListenersBound) {
        this._windowListenersBound = true;
        window.addEventListener('mousemove', (e) => {
          if (this._onBuilderPointerMove) this._onBuilderPointerMove(e.clientX, e.clientY);
        });
        window.addEventListener('mouseup', () => {
          if (this._onBuilderPointerUp) this._onBuilderPointerUp();
        });
      }

      const onPointerDown = (clientX, clientY) => {
        const [nx, ny] = fromPx(clientX, clientY);
        const hit = findTokenAt(nx, ny);
        if (hit !== -1) {
          this.draggingSlot = hit;
          this.selectedSlot = hit;
        }
      };

      canvas.addEventListener('mousedown', (e) => onPointerDown(e.clientX, e.clientY));
      canvas.addEventListener('touchstart', (e) => {
        if (e.touches[0]) onPointerDown(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      canvas.addEventListener('touchmove', (e) => {
        if (this.draggingSlot !== null && e.touches[0]) {
          e.preventDefault();
          this._onBuilderPointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: false });
      canvas.addEventListener('touchend', () => this._onBuilderPointerUp());

      const drawArrow = (x1, y1, x2, y2, color) => {
        const dist = Math.hypot(x2 - x1, y2 - y1);
        if (dist < 10) return;
        const ang = Math.atan2(y2 - y1, x2 - x1);
        ctx.save();
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - 8 * Math.cos(ang - 0.45), y2 - 8 * Math.sin(ang - 0.45));
        ctx.lineTo(x2 - 8 * Math.cos(ang + 0.45), y2 - 8 * Math.sin(ang + 0.45));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      const clubForKit =
        this.builderPoolClub !== 'all'
          ? this.clubs.find((c) => c.id === this.builderPoolClub)?.name
          : null;
      const defaultKit = clubForKit && window.getClubKitColors
        ? window.getClubKitColors(clubForKit)
        : { primary: '#e11d48', secondary: '#38bdf8', text: '#ffffff' };

      const loop = () => {
        if (!document.getElementById('tlabBuilderCanvas')) return;
        const targets = this.getTargetCoordsForPhase(spec, this.builderPhase);
        const baseTargets = this.getTargetCoordsForPhase(spec, 'base');

        this.animTokens.forEach((tk, idx) => {
          if (this.draggingSlot === idx) return;
          tk.x += (targets[idx][0] - tk.x) * 0.16;
          tk.y += (targets[idx][1] - tk.y) * 0.16;
        });

        this.drawBasePitch(ctx, W, H, pad, pw, ph, this.showChannels);

        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.lineWidth = 1.4;
        for (let i = 1; i < 11; i++) {
          for (let j = i + 1; j < 11; j++) {
            const d = Math.hypot(this.animTokens[i].x - this.animTokens[j].x, this.animTokens[i].y - this.animTokens[j].y);
            if (d < 0.26) {
              ctx.beginPath();
              ctx.moveTo(toX(this.animTokens[i].x), toY(this.animTokens[i].y));
              ctx.lineTo(toX(this.animTokens[j].x), toY(this.animTokens[j].y));
              ctx.stroke();
            }
          }
        }
        ctx.restore();

        if (this.builderPhase !== 'base') {
          const arrowColor = this.builderPhase === 'attack' ? 'rgba(52, 211, 153, 0.78)' : 'rgba(251, 113, 133, 0.78)';
          targets.forEach(([tx, ty], idx) => {
            const [bx, by] = baseTargets[idx];
            drawArrow(toX(bx), toY(by), toX(tx), toY(ty), arrowColor);
          });
        }

        this.animTokens.forEach((tk, idx) => {
          const p = this.lineup[idx];
          if (!p) return;
          const cx = toX(tk.x);
          const cy = toY(tk.y);
          const isSel = idx === this.selectedSlot;
          const roleLbl = (spec.roles && spec.roles[idx]) || spec.slots[idx];
          const kit =
            this.builderPoolClub === 'all' && window.getClubKitColors
              ? window.getClubKitColors(p.clubName)
              : defaultKit;

          ctx.fillStyle = 'rgba(0,0,0,0.38)';
          ctx.beginPath();
          ctx.ellipse(cx, cy + 10, 12, 5, 0, 0, Math.PI * 2);
          ctx.fill();

          if (isSel) {
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(cx, cy, 17, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = kit.primary;
          ctx.beginPath();
          ctx.arc(cx, cy, 12.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.lineWidth = 2.2;
          ctx.strokeStyle = kit.secondary || '#ffffff';
          ctx.stroke();

          ctx.fillStyle = kit.text || '#ffffff';
          ctx.font = 'bold 10px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(p.ovr), cx, cy + 0.5);

          const lastName = p.name.split(' ').slice(-1)[0];
          const tag = `${roleLbl} · ${lastName}`;
          ctx.font = 'bold 9px system-ui, sans-serif';
          const tw = ctx.measureText(tag).width + 10;
          ctx.fillStyle = 'rgba(6, 11, 23, 0.86)';
          ctx.fillRect(cx - tw / 2, cy + 15, tw, 13);
          ctx.fillStyle = isSel ? '#fde047' : '#f8fafc';
          ctx.fillText(tag, cx, cy + 21.5);
        });

        this.animReq = requestAnimationFrame(loop);
      };

      this.animReq = requestAnimationFrame(loop);
    }

    drawBasePitch(ctx, W, H, pad, pw, ph, showChannels) {
      const stripes = 10;
      for (let i = 0; i < stripes; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#065f46' : '#047857';
        ctx.fillRect(pad + (pw / stripes) * i, pad, pw / stripes + 1, ph);
      }

      ctx.fillStyle = '#052e16';
      ctx.fillRect(0, 0, W, pad);
      ctx.fillRect(0, H - pad, W, pad);
      ctx.fillRect(0, 0, pad, H);
      ctx.fillRect(W - pad, 0, pad, H);

      if (showChannels) {
        const ySplits = [0.20, 0.38, 0.62, 0.80];
        ctx.save();
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.28)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([5, 5]);
        ySplits.forEach((yf) => {
          ctx.beginPath();
          ctx.moveTo(pad, pad + yf * ph);
          ctx.lineTo(W - pad, pad + yf * ph);
          ctx.stroke();
        });
        ctx.setLineDash([]);

        const z14x = pad + pw * 0.68;
        const z14w = pw * 0.17;
        const z14y = pad + ph * 0.38;
        const z14h = ph * 0.24;
        ctx.fillStyle = 'rgba(250, 204, 21, 0.15)';
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.62)';
        ctx.lineWidth = 1.5;
        ctx.fillRect(z14x, z14y, z14w, z14h);
        ctx.strokeRect(z14x, z14y, z14w, z14h);

        ctx.fillStyle = 'rgba(254, 240, 138, 0.9)';
        ctx.font = 'bold 8.5px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ZONA 14', z14x + z14w / 2, z14y + 10);

        ctx.fillStyle = 'rgba(186, 230, 253, 0.60)';
        ctx.textAlign = 'left';
        ctx.fillText('CARRIL EXTERIOR', pad + 8, pad + ph * 0.10);
        ctx.fillText('PASILLO INTERIOR', pad + 8, pad + ph * 0.29);
        ctx.fillText('CARRIL CENTRAL', pad + 8, pad + ph * 0.50);
        ctx.fillText('PASILLO INTERIOR', pad + 8, pad + ph * 0.71);
        ctx.fillText('CARRIL EXTERIOR', pad + 8, pad + ph * 0.91);
        ctx.restore();
      }

      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 2;
      ctx.strokeRect(pad, pad, pw, ph);

      ctx.beginPath();
      ctx.moveTo(W / 2, pad);
      ctx.lineTo(W / 2, H - pad);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 42, 0, Math.PI * 2);
      ctx.stroke();

      const areaW = 88;
      const areaH = 180;
      const smallW = 32;
      const smallH = 88;
      ctx.strokeRect(pad, (H - areaH) / 2, areaW, areaH);
      ctx.strokeRect(W - pad - areaW, (H - areaH) / 2, areaW, areaH);
      ctx.strokeRect(pad, (H - smallH) / 2, smallW, smallH);
      ctx.strokeRect(W - pad - smallW, (H - smallH) / 2, smallW, smallH);
    }
  }

  window.tacticsLabChile = new TacticsLabChile();
})();

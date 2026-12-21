// ============================================================================
// LABORATORIO TÁCTICO & CREADOR DE FORMACIONES DEL FÚTBOL CHILENO 2026
// 1) Creador interactivo 2D con los 576 jugadores de los 32 clubes chilenos:
//    arrastrar fichitas, ver transiciones Con Balón / Sin Balón con flechas,
//    5 carriles verticales (half-spaces) + Zona 14, fortalezas y debilidades.
// 2) Analizador de Día de Partido (Local vs Visita): 22 jugadores en cancha 2D,
//    fortalezas y debilidades cara a cara y diagnóstico táctico del cruce.
// 100% autónomo (sin APIs externas).
// ============================================================================

(() => {
  const SAVE_KEY = 'fq_tactics_lab_custom_v1';

  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getAllClubsFlat() {
    const db = window.FM_CHILE_DATA || { primera: [], primerab: [] };
    const p1 = (db.primera || []).map((c) => ({ ...c, division: 'primera', divLabel: 'Liga de Primera' }));
    const p2 = (db.primerab || []).map((c) => ({ ...c, division: 'primerab', divLabel: 'Primera B' }));
    return [...p1, ...p2];
  }

  function getAll576Players(clubs) {
    const list = [];
    clubs.forEach((c) => {
      c.players.forEach(([name, pos, ovr], idx) => {
        list.push({
          uid: `${c.id}_${idx}`,
          name,
          pos,
          ovr,
          clubId: c.id,
          clubName: c.name,
          division: c.division
        });
      });
    });
    return list.sort((a, b) => b.ovr - a.ovr || a.name.localeCompare(b.name));
  }

  class TacticsLabChile {
    constructor() {
      this.clubs = getAllClubsFlat();
      this.allPlayers = getAll576Players(this.clubs);

      this.mode = 'builder'; // 'builder' | 'matchday'

      // Estado del Creador de Formaciones
      this.builderPoolClub = 'all'; // 'all' (576 jugadores) o id de club
      this.builderFormation = '4-3-3';
      this.builderPhase = 'base'; // 'base' | 'attack' | 'defend'
      this.showChannels = true;
      this.selectedSlot = 9; // slot activo para asignar jugador
      this.playerSearch = '';
      this.playerPosFilter = 'ALL';
      this.customOffsets = {}; // slotIdx -> { dx, dy } cuando el usuario arrastra una fichita
      this.lineup = []; // 11 objetos jugador

      // Estado de Drag en Canvas
      this.draggingSlot = null;
      this.animTokens = Array.from({ length: 11 }, () => ({ x: 0.5, y: 0.5 }));
      this.animReq = null;

      // Estado del Analizador de Día de Partido
      this.mdHomeClubId = 'cc';
      this.mdAwayClubId = 'uch';
      this.mdHomeForm = '4-3-3-falso9';
      this.mdAwayForm = '3-5-2';
      this.mdHomeStyle = 'press';
      this.mdAwayStyle = 'possession';
      this.mdPhase = 'neutral'; // 'neutral' | 'home_atk' | 'away_atk'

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
      if (window.FM_SLOT_ACCEPTS) return window.FM_SLOT_ACCEPTS(spec, slotIdx, pos);
      if (spec.flexSlots && spec.flexSlots[slotIdx]) return spec.flexSlots[slotIdx].includes(pos);
      return spec.slots[slotIdx] === pos;
    }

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
              <span class="live-chip">📋 LABORATORIO TÁCTICO · FÚTBOL CHILENO 2026 (15 SISTEMAS &amp; VARIANTES)</span>
              <h2>Pizarra Interactiva &amp; Analizador de Día de Partido</h2>
              <p class="sofa-summary">Crea tus propias formaciones con los <strong>576 jugadores oficiales del fútbol chileno</strong>, observa cómo se mueven las líneas con y sin balón, y analiza las <strong>fortalezas y debilidades</strong> de cualquier duelo de Día de Partido.</p>
            </div>
          </div>

          <div class="sofa-mode-tabs" style="margin-top:12px;">
            <button class="sub-pill ${this.mode === 'builder' ? 'active' : ''}" data-tlab-mode="builder">
              🛠️ Creador de Formaciones (Jugadores &amp; Transiciones 2D)
            </button>
            <button class="sub-pill ${this.mode === 'matchday' ? 'active' : ''}" data-tlab-mode="matchday">
              ⚔️ Analizador de Día de Partido (Fortalezas vs Debilidades)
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
    // MODO 1: CREADOR DE FORMACIONES CON JUGADORES DEL FÚTBOL CHILENO
    // ========================================================================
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
          if (query && !p.name.toLowerCase().includes(query) && !p.clubName.toLowerCase().includes(query)) return false;
          return true;
        })
        .slice(0, 40);

      const usedUids = new Set(this.lineup.map((p) => p.uid));

      container.innerHTML = `
        <div class="fm-dashboard-grid">
          <!-- Columna Izquierda: Pizarra 2D Interactiva + XI -->
          <div class="fm-left-col">
            <div class="fm-panel-card">
              <div class="fm-tg-head">
                <h3 style="margin:0;">🏟️ Pizarra Interactiva del Fútbol Chileno</h3>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  <button id="tlabAutoXiBtn" class="len-pill">🪄 Auto Mejor XI</button>
                  <button id="tlabResetPosBtn" class="len-pill">📐 Reset Posiciones</button>
                  <button id="tlabSaveXiBtn" class="len-pill active">💾 Guardar Mi Once</button>
                </div>
              </div>

              <div class="fm-tactics-controls" style="margin-top:10px;">
                <label>
                  <span>Base de Jugadores (32 Clubes o Selección Liga)</span>
                  <select id="tlabClubPoolSelect" class="fm-select">
                    <option value="all" ${this.builderPoolClub === 'all' ? 'selected' : ''}>🌟 Todos los Jugadores de Chile (576)</option>
                    <optgroup label="🏆 Liga de Primera (16 Clubes)">
                      ${this.clubs
                        .filter((c) => c.division === 'primera')
                        .map((c) => `<option value="${c.id}" ${this.builderPoolClub === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`)
                        .join('')}
                    </optgroup>
                    <optgroup label="⬆️ Primera B Ascenso (16 Clubes)">
                      ${this.clubs
                        .filter((c) => c.division === 'primerab')
                        .map((c) => `<option value="${c.id}" ${this.builderPoolClub === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`)
                        .join('')}
                    </optgroup>
                  </select>
                </label>

                <label>
                  <span>Sistema Táctico (15 Formaciones y Variantes)</span>
                  <select id="tlabFormationSelect" class="fm-select">
                    ${Object.entries(forms)
                      .map(([k, v]) => `<option value="${k}" ${this.builderFormation === k ? 'selected' : ''}>${escapeHtml(v.label)}</option>`)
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
                💡 <strong>Interactivo:</strong> Haz clic en cualquier fichita para cambiar al jugador en el panel derecho, o <strong>arrástrala con el mouse/dedo</strong> para ajustar libremente su altura y amplitud en la cancha.
              </p>

              <!-- Métricas de Equilibrio Táctico -->
              <div class="tlab-metrics-strip">
                <div class="pm-kpi"><strong>${metrics.avgOvr}</strong><span>Media Once</span></div>
                <div class="pm-kpi"><strong>${metrics.chemistry}%</strong><span>Química Rol</span></div>
                <div class="pm-kpi"><strong>${metrics.centralCtrl}</strong><span>Control Central</span></div>
                <div class="pm-kpi"><strong>${metrics.widthScore}</strong><span>Amplitud Bandas</span></div>
                <div class="pm-kpi"><strong>${metrics.restDefense}</strong><span>Vigilancia</span></div>
              </div>

              <!-- Lista rápida de los 11 puestos -->
              <div class="tlab-xi-grid">
                ${this.lineup
                  .map((p, idx) => {
                    const roleLbl = (spec.roles && spec.roles[idx]) || spec.slots[idx];
                    const ok = this.slotAccepts(spec, idx, p.pos);
                    return `
                    <button class="fm-roster-row ${this.selectedSlot === idx ? 'selected' : ''}" data-tlab-slot="${idx}">
                      <span class="pos-chip pos-${p.pos}">${idx + 1}. ${escapeHtml(roleLbl)}</span>
                      <span class="fm-r-name">${escapeHtml(p.name)} <small class="muted">(${escapeHtml(p.clubName)})</small> ${!ok ? '<small style="color:#fda4af">⚠️</small>' : ''}</span>
                      <strong class="fm-r-ovr">${p.ovr}</strong>
                    </button>`;
                  })
                  .join('')}
              </div>
            </div>
          </div>

          <!-- Columna Derecha: Selector de Jugadores + Radiografía Completa del Esquema -->
          <div class="fm-right-col">
            <div class="fm-panel-card">
              <div class="fm-tg-head">
                <h3 style="margin:0;">👟 Asignar Jugador al Puesto #${this.selectedSlot + 1} (${escapeHtml(activeRole)})</h3>
                <span class="cat-badge">Actual: ${escapeHtml(activePlayer ? activePlayer.name : '')}</span>
              </div>

              <div class="tlab-picker-filters">
                <input type="search" id="tlabPlayerSearch" class="search-input" value="${escapeHtml(this.playerSearch)}" placeholder="🔍 Buscar jugador o club (ej. Vidal, Zampedri, Aránguiz, Limache)...">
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
                    return `
                    <button class="fm-roster-row ${inXi ? 'bench' : ''}" data-tlab-pick-uid="${p.uid}">
                      ${window.renderClubCrestHTML ? window.renderClubCrestHTML(p.clubName, '', 'mini-crest') : ''}
                      <span class="pos-chip pos-${p.pos}">${p.pos}</span>
                      <span class="fm-r-name">${escapeHtml(p.name)} <small class="muted">· ${escapeHtml(p.clubName)}</small></span>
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

      // Eventos del Creador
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
          if (query && !p.name.toLowerCase().includes(query) && !p.clubName.toLowerCase().includes(query)) return false;
          return true;
        })
        .slice(0, 40);

      listEl.innerHTML = poolCandidates
        .map((p) => {
          const inXi = usedUids.has(p.uid);
          const fits = this.slotAccepts(spec, this.selectedSlot, p.pos);
          return `
          <button class="fm-roster-row ${inXi ? 'bench' : ''}" data-tlab-pick-uid="${p.uid}">
            ${window.renderClubCrestHTML ? window.renderClubCrestHTML(p.clubName, '', 'mini-crest') : ''}
            <span class="pos-chip pos-${p.pos}">${p.pos}</span>
            <span class="fm-r-name">${escapeHtml(p.name)} <small class="muted">· ${escapeHtml(p.clubName)}</small></span>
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
            // Intercambiar puestos si ya estaba en el once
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

      // Drag & Drop interactivo sobre las 11 fichitas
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

      const onPointerDown = (clientX, clientY) => {
        const [nx, ny] = fromPx(clientX, clientY);
        const hit = findTokenAt(nx, ny);
        if (hit !== -1) {
          this.draggingSlot = hit;
          this.selectedSlot = hit;
        }
      };

      const onPointerMove = (clientX, clientY) => {
        if (this.draggingSlot === null) return;
        const [nx, ny] = fromPx(clientX, clientY);
        const basePhaseCoords =
          this.builderPhase === 'attack'
            ? spec.coordsAttack || spec.coords
            : this.builderPhase === 'defend'
            ? spec.coordsDefend || spec.coords
            : spec.coords;
        const [bx, by] = basePhaseCoords[this.draggingSlot];
        this.customOffsets[this.draggingSlot] = {
          dx: Math.min(0.45, Math.max(-0.45, nx - bx)),
          dy: Math.min(0.45, Math.max(-0.45, ny - by))
        };
        this.animTokens[this.draggingSlot].x = Math.min(0.94, Math.max(0.05, nx));
        this.animTokens[this.draggingSlot].y = Math.min(0.93, Math.max(0.07, ny));
      };

      const onPointerUp = () => {
        if (this.draggingSlot !== null) {
          this.draggingSlot = null;
          this.render();
        }
      };

      canvas.addEventListener('mousedown', (e) => onPointerDown(e.clientX, e.clientY));
      window.addEventListener('mousemove', (e) => onPointerMove(e.clientX, e.clientY));
      window.addEventListener('mouseup', onPointerUp, { once: false });

      canvas.addEventListener('touchstart', (e) => {
        if (e.touches[0]) {
          onPointerDown(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });
      canvas.addEventListener('touchmove', (e) => {
        if (this.draggingSlot !== null && e.touches[0]) {
          e.preventDefault();
          onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: false });
      canvas.addEventListener('touchend', onPointerUp);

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

        // Triángulos / conexiones tácticas suaves entre compañeros cercanos
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.lineWidth = 1.4;
        for (let i = 1; i < 11; i++) {
          for (let j = i + 1; j < 11; j++) {
            const d = Math.hypot(this.animTokens[i].x - this.animTokens[j].x, this.animTokens[i].y - this.animTokens[j].y);
            if (d < 0.31) {
              ctx.beginPath();
              ctx.moveTo(toX(this.animTokens[i].x), toY(this.animTokens[i].y));
              ctx.lineTo(toX(this.animTokens[j].x), toY(this.animTokens[j].y));
              ctx.stroke();
            }
          }
        }
        ctx.restore();

        // Si estamos en Fase Con Balón o Sin Balón, dibujar flechas desde la posición base
        if (this.builderPhase !== 'base') {
          const arrowCol = this.builderPhase === 'attack' ? 'rgba(110, 231, 183, 0.85)' : 'rgba(253, 224, 71, 0.8)';
          baseTargets.forEach(([bx, by], idx) => {
            if (idx === 0) return;
            drawArrow(toX(bx), toY(by), toX(targets[idx][0]), toY(targets[idx][1]), arrowCol);
          });
        }

        // Dibujar las 11 fichitas
        this.animTokens.forEach((tk, idx) => {
          const p = this.lineup[idx];
          if (!p) return;
          const kit =
            this.builderPoolClub === 'all' && window.getClubKitColors
              ? window.getClubKitColors(p.clubName)
              : defaultKit;
          const cx = toX(tk.x);
          const cy = toY(tk.y);
          const isSel = this.selectedSlot === idx;
          const roleLbl = (spec.roles && spec.roles[idx]) || spec.slots[idx];

          ctx.fillStyle = 'rgba(0,0,0,0.38)';
          ctx.beginPath();
          ctx.ellipse(cx, cy + 11, 12, 5, 0, 0, Math.PI * 2);
          ctx.fill();

          if (isSel) {
            ctx.strokeStyle = '#facc15';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(cx, cy, 16.5, 0, Math.PI * 2);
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

          // Etiqueta con Rol + Apellido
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

      // 5 Carriles Verticales (Bandas, Half-Spaces / Pasillos Interiores, Centro) + Zona 14
      if (showChannels) {
        const ySplits = [0.20, 0.38, 0.62, 0.80];
        ctx.save();
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.30)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([5, 5]);
        ySplits.forEach((yf) => {
          ctx.beginPath();
          ctx.moveTo(pad, pad + yf * ph);
          ctx.lineTo(W - pad, pad + yf * ph);
          ctx.stroke();
        });
        ctx.setLineDash([]);

        // Zona 14 frente al área rival (derecha)
        const z14x = pad + pw * 0.68;
        const z14w = pw * 0.17;
        const z14y = pad + ph * 0.38;
        const z14h = ph * 0.24;
        ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.65)';
        ctx.lineWidth = 1.5;
        ctx.fillRect(z14x, z14y, z14w, z14h);
        ctx.strokeRect(z14x, z14y, z14w, z14h);

        ctx.fillStyle = 'rgba(254, 240, 138, 0.9)';
        ctx.font = 'bold 8.5px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ZONA 14', z14x + z14w / 2, z14y + 10);

        ctx.fillStyle = 'rgba(186, 230, 253, 0.65)';
        ctx.textAlign = 'left';
        ctx.fillText('CARRIL EXTERIOR (BANDA)', pad + 8, pad + ph * 0.10);
        ctx.fillText('PASILLO INTERIOR (HALF-SPACE)', pad + 8, pad + ph * 0.29);
        ctx.fillText('CARRIL CENTRAL', pad + 8, pad + ph * 0.50);
        ctx.fillText('PASILLO INTERIOR (HALF-SPACE)', pad + 8, pad + ph * 0.71);
        ctx.fillText('CARRIL EXTERIOR (BANDA)', pad + 8, pad + ph * 0.91);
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

    // ========================================================================
    // MODO 2: ANALIZADOR DE DÍA DE PARTIDO (LOCAL vs VISITA · FORTALEZAS Y DEBILIDADES)
    // ========================================================================
    buildClubXIForFormation(club, formKey) {
      const forms = this.getFormations();
      const spec = forms[formKey] || forms['4-3-3'];
      const pool = club.players.map(([name, pos, ovr], i) => ({ uid: `${club.id}_${i}`, name, pos, ovr }));
      const used = new Set();
      return spec.slots.map((neededPos, sIdx) => {
        const pick = pool
          .filter((p) => !used.has(p.uid))
          .sort((a, b) => {
            const aFit = a.pos === neededPos ? 15 : this.slotAccepts(spec, sIdx, a.pos) ? 11 : a.pos !== 'ARQ' && neededPos !== 'ARQ' ? 0 : -40;
            const bFit = b.pos === neededPos ? 15 : this.slotAccepts(spec, sIdx, b.pos) ? 11 : b.pos !== 'ARQ' && neededPos !== 'ARQ' ? 0 : -40;
            return (b.ovr + bFit) - (a.ovr + aFit);
          })[0];
        used.add(pick.uid);
        return pick;
      });
    }

    diagnoseMatchup(homeClub, awayClub, hFormKey, aFormKey, hStyleKey, aStyleKey) {
      const forms = this.getFormations();
      const styles = this.getStyles();
      const hSpec = forms[hFormKey] || forms['4-3-3'];
      const aSpec = forms[aFormKey] || forms['4-3-3'];
      const hStyle = styles[hStyleKey] || styles.press;
      const aStyle = styles[aStyleKey] || styles.possession;

      let edgeSummary = '⚖️ Duelo táctico equilibrado en la pizarra inicial: los detalles en transiciones y duelos individuales inclinarán la balanza.';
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
          ? `${homeClub.name} acumula superioridad por dentro (${hMid} vs ${aMid} efectivos en pasillos interiores/eje central), ideal para dominar posesión y Zona 14.`
          : aMid > hMid
          ? `${awayClub.name} junta más efectivos en el cuadrado/eje central (${aMid} vs ${hMid}), obligando a ${homeClub.name} a cerrar líneas o progresar rápido por fuera.`
          : `Paridad numérica en los carriles interiores (${hMid} vs ${hMid}): ganará quien perfile mejor los controles en diagonal y gane la segunda pelota.`;

      const flankBattle = `Cuando ${homeClub.name} ataca muta a ${hSpec.morphAttackLabel} frente al bloque ${aSpec.morphDefendLabel} de ${awayClub.name}; cuando la visita recupera, pasa a ${aSpec.morphAttackLabel} contra el repliegue ${hSpec.morphDefendLabel} local.`;

      return { edgeSummary, midBattle, flankBattle, hSpec, aSpec, hStyle, aStyle };
    }

    renderMatchdayAnalyzerMode(container) {
      const forms = this.getFormations();
      const styles = this.getStyles();
      const homeClub = this.clubs.find((c) => c.id === this.mdHomeClubId) || this.clubs[0];
      const awayClub = this.clubs.find((c) => c.id === this.mdAwayClubId) || this.clubs[1];

      const diag = this.diagnoseMatchup(
        homeClub,
        awayClub,
        this.mdHomeForm,
        this.mdAwayForm,
        this.mdHomeStyle,
        this.mdAwayStyle
      );

      const homeXI = this.buildClubXIForFormation(homeClub, this.mdHomeForm);
      const awayXI = this.buildClubXIForFormation(awayClub, this.mdAwayForm);
      const homeStars = [...homeXI].sort((a, b) => b.ovr - a.ovr).slice(0, 3);
      const awayStars = [...awayXI].sort((a, b) => b.ovr - a.ovr).slice(0, 3);

      container.innerHTML = `
        <div class="fm-panel-card">
          <div class="fm-tg-head">
            <h3 style="margin:0;">⚔️ Configurador de Día de Partido (32 Clubes del Fútbol Chileno)</h3>
            <button id="tlabSwapTeamsBtn" class="len-pill">🔄 Invertir Local / Visita</button>
          </div>

          <div class="tlab-matchday-selectors">
            <div class="tlab-team-config home">
              <div class="tlab-tc-head">
                ${window.renderClubCrestHTML ? window.renderClubCrestHTML(homeClub.name, '', 'fm-big-crest') : ''}
                <div>
                  <span class="cat-badge">EQUIPO LOCAL</span>
                  <h4>${escapeHtml(homeClub.name)}</h4>
                </div>
              </div>
              <label>
                <span>Club Local</span>
                <select id="tlabMdHomeClub" class="fm-select">
                  ${this.clubs.map((c) => `<option value="${c.id}" ${c.id === homeClub.id ? 'selected' : ''}>${escapeHtml(c.name)} (${c.divLabel})</option>`).join('')}
                </select>
              </label>
              <label>
                <span>Esquema Táctico Local</span>
                <select id="tlabMdHomeForm" class="fm-select">
                  ${Object.entries(forms).map(([k, v]) => `<option value="${k}" ${k === this.mdHomeForm ? 'selected' : ''}>${escapeHtml(v.label)}</option>`).join('')}
                </select>
              </label>
              <label>
                <span>Estilo de Juego Local</span>
                <select id="tlabMdHomeStyle" class="fm-select">
                  ${Object.values(styles).map((s) => `<option value="${s.id}" ${s.id === this.mdHomeStyle ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
                </select>
              </label>
            </div>

            <div class="tlab-team-config away">
              <div class="tlab-tc-head">
                ${window.renderClubCrestHTML ? window.renderClubCrestHTML(awayClub.name, '', 'fm-big-crest') : ''}
                <div>
                  <span class="cat-badge">EQUIPO VISITA</span>
                  <h4>${escapeHtml(awayClub.name)}</h4>
                </div>
              </div>
              <label>
                <span>Club Visita</span>
                <select id="tlabMdAwayClub" class="fm-select">
                  ${this.clubs.map((c) => `<option value="${c.id}" ${c.id === awayClub.id ? 'selected' : ''}>${escapeHtml(c.name)} (${c.divLabel})</option>`).join('')}
                </select>
              </label>
              <label>
                <span>Esquema Táctico Visita</span>
                <select id="tlabMdAwayForm" class="fm-select">
                  ${Object.entries(forms).map(([k, v]) => `<option value="${k}" ${k === this.mdAwayForm ? 'selected' : ''}>${escapeHtml(v.label)}</option>`).join('')}
                </select>
              </label>
              <label>
                <span>Estilo de Juego Visita</span>
                <select id="tlabMdAwayStyle" class="fm-select">
                  ${Object.values(styles).map((s) => `<option value="${s.id}" ${s.id === this.mdAwayStyle ? 'selected' : ''}>${escapeHtml(s.name)}</option>`).join('')}
                </select>
              </label>
            </div>
          </div>

          <div class="tlab-phase-bar" style="margin-top:14px;">
            <button class="len-pill ${this.mdPhase === 'neutral' ? 'active' : ''}" data-md-phase="neutral">📐 Bloques Iniciales (22 Jugadores)</button>
            <button class="len-pill ${this.mdPhase === 'home_atk' ? 'active' : ''}" data-md-phase="home_atk">⚽ Ataca ${escapeHtml(homeClub.name)} (${escapeHtml(diag.hSpec.morphAttackLabel)} vs ${escapeHtml(diag.aSpec.morphDefendLabel)})</button>
            <button class="len-pill ${this.mdPhase === 'away_atk' ? 'active' : ''}" data-md-phase="away_atk">⚽ Ataca ${escapeHtml(awayClub.name)} (${escapeHtml(diag.hSpec.morphDefendLabel)} vs ${escapeHtml(diag.aSpec.morphAttackLabel)})</button>
          </div>

          <div class="fm-2d-canvas-wrap">
            <canvas id="tlabMatchdayCanvas" class="fm-2d-canvas"></canvas>
          </div>
        </div>

        <!-- Diagnóstico Central del Partido -->
        <div class="fm-panel-card" style="border-color:rgba(56,189,248,0.4);">
          <h3>🧠 Diagnóstico Táctico del Día de Partido: ${escapeHtml(homeClub.name)} vs ${escapeHtml(awayClub.name)}</h3>
          <div class="fm-tactic-banner" style="margin-bottom:12px;">${escapeHtml(diag.edgeSummary)}</div>
          <div class="tlab-strengths-grid">
            <div class="tlab-extra-note"><strong>🎯 Batalla en Mediocampo y Zona 14:</strong> ${escapeHtml(diag.midBattle)}</div>
            <div class="tlab-extra-note"><strong>⚡ Transiciones y Mutación de Fase:</strong> ${escapeHtml(diag.flankBattle)}</div>
          </div>
        </div>

        <!-- Tarjetas Cara a Cara: Fortalezas y Debilidades de Cada Esquema -->
        <div class="tlab-matchday-selectors">
          <div class="fm-panel-card">
            <div class="fm-tg-head">
              <strong>🟢 ${escapeHtml(homeClub.name)} · ${escapeHtml(diag.hSpec.label)}</strong>
              <span class="cat-badge">${escapeHtml(diag.hStyle.name)}</span>
            </div>
            <div class="fm-tg-morphs" style="margin:8px 0;">
              <span class="fm-morph-chip atk">⚽ Con balón: ${escapeHtml(diag.hSpec.morphAttackLabel)}</span>
              <span class="fm-morph-chip def">🛡️ Sin balón: ${escapeHtml(diag.hSpec.morphDefendLabel)}</span>
            </div>
            <div class="tlab-sw-card pro" style="margin-bottom:8px;">
              <strong>✅ Fortalezas de ${escapeHtml(homeClub.name)} hoy</strong>
              <p>${escapeHtml(diag.hSpec.pros)}</p>
            </div>
            <div class="tlab-sw-card con" style="margin-bottom:8px;">
              <strong>⚠️ Debilidades Expuestas de su ${escapeHtml(this.mdHomeForm)}</strong>
              <p>${escapeHtml(diag.hSpec.cons)}</p>
            </div>
            <div class="tlab-extra-note"><strong>🎯 Cómo hacerle daño a ${escapeHtml(awayClub.name)}:</strong> ${escapeHtml(diag.aSpec.counterTip || '')}</div>
            <div class="tlab-extra-note"><strong>🌟 Piezas Clave en Cancha:</strong> ${homeStars.map((p) => `${escapeHtml(p.name)} (${p.pos} · ${p.ovr})`).join(' · ')}</div>
          </div>

          <div class="fm-panel-card">
            <div class="fm-tg-head">
              <strong>🔴 ${escapeHtml(awayClub.name)} · ${escapeHtml(diag.aSpec.label)}</strong>
              <span class="cat-badge">${escapeHtml(diag.aStyle.name)}</span>
            </div>
            <div class="fm-tg-morphs" style="margin:8px 0;">
              <span class="fm-morph-chip atk">⚽ Con balón: ${escapeHtml(diag.aSpec.morphAttackLabel)}</span>
              <span class="fm-morph-chip def">🛡️ Sin balón: ${escapeHtml(diag.aSpec.morphDefendLabel)}</span>
            </div>
            <div class="tlab-sw-card pro" style="margin-bottom:8px;">
              <strong>✅ Fortalezas de ${escapeHtml(awayClub.name)} hoy</strong>
              <p>${escapeHtml(diag.aSpec.pros)}</p>
            </div>
            <div class="tlab-sw-card con" style="margin-bottom:8px;">
              <strong>⚠️ Debilidades Expuestas de su ${escapeHtml(this.mdAwayForm)}</strong>
              <p>${escapeHtml(diag.aSpec.cons)}</p>
            </div>
            <div class="tlab-extra-note"><strong>🎯 Cómo hacerle daño a ${escapeHtml(homeClub.name)}:</strong> ${escapeHtml(diag.hSpec.counterTip || '')}</div>
            <div class="tlab-extra-note"><strong>🌟 Piezas Clave en Cancha:</strong> ${awayStars.map((p) => `${escapeHtml(p.name)} (${p.pos} · ${p.ovr})`).join(' · ')}</div>
          </div>
        </div>
      `;

      document.getElementById('tlabMdHomeClub').addEventListener('change', (e) => {
        this.mdHomeClubId = e.target.value;
        const c = this.clubs.find((x) => x.id === this.mdHomeClubId);
        if (c) {
          this.mdHomeForm = c.aiFormation;
          this.mdHomeStyle = c.aiStyle;
        }
        this.render();
      });

      document.getElementById('tlabMdAwayClub').addEventListener('change', (e) => {
        this.mdAwayClubId = e.target.value;
        const c = this.clubs.find((x) => x.id === this.mdAwayClubId);
        if (c) {
          this.mdAwayForm = c.aiFormation;
          this.mdAwayStyle = c.aiStyle;
        }
        this.render();
      });

      document.getElementById('tlabMdHomeForm').addEventListener('change', (e) => {
        this.mdHomeForm = e.target.value;
        this.render();
      });
      document.getElementById('tlabMdAwayForm').addEventListener('change', (e) => {
        this.mdAwayForm = e.target.value;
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
        [this.mdHomeClubId, this.mdAwayClubId] = [this.mdAwayClubId, this.mdHomeClubId];
        [this.mdHomeForm, this.mdAwayForm] = [this.mdAwayForm, this.mdHomeForm];
        [this.mdHomeStyle, this.mdAwayStyle] = [this.mdAwayStyle, this.mdHomeStyle];
        this.render();
      });

      container.querySelectorAll('[data-md-phase]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          this.mdPhase = btn.dataset.mdPhase;
          this.render();
        });
      });

      this.drawMatchday22Canvas(homeClub, awayClub, homeXI, awayXI, diag.hSpec, diag.aSpec);
    }

    drawMatchday22Canvas(homeClub, awayClub, homeXI, awayXI, hSpec, aSpec) {
      const canvas = document.getElementById('tlabMatchdayCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      const W = 640;
      const H = 370;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pad = 18;
      const pw = W - pad * 2;
      const ph = H - pad * 2;
      this.drawBasePitch(ctx, W, H, pad, pw, ph, true);

      let homeKit = window.getClubKitColors ? window.getClubKitColors(homeClub.name) : { primary: '#e11d48', secondary: '#ffffff', text: '#ffffff' };
      let awayKit = window.getClubKitColors ? window.getClubKitColors(awayClub.name) : { primary: '#2563eb', secondary: '#facc15', text: '#ffffff' };
      if (homeKit.primary.toLowerCase() === awayKit.primary.toLowerCase()) {
        awayKit = {
          primary: awayKit.secondary !== homeKit.primary ? awayKit.secondary : '#facc15',
          secondary: '#0f172a',
          text: '#0f172a'
        };
      }

      const hCoords =
        this.mdPhase === 'home_atk'
          ? hSpec.coordsAttack || hSpec.coords
          : this.mdPhase === 'away_atk'
          ? hSpec.coordsDefend || hSpec.coords
          : hSpec.coords;

      const aCoordsRaw =
        this.mdPhase === 'away_atk'
          ? aSpec.coordsAttack || aSpec.coords
          : this.mdPhase === 'home_atk'
          ? aSpec.coordsDefend || aSpec.coords
          : aSpec.coords;

      const toX = (nx) => pad + nx * pw;
      const toY = (ny) => pad + ny * ph;

      const paintToken = (nx, ny, p, roleLbl, kit) => {
        const cx = toX(nx);
        const cy = toY(ny);
        ctx.fillStyle = 'rgba(0,0,0,0.38)';
        ctx.beginPath();
        ctx.ellipse(cx, cy + 9, 10, 4.2, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = kit.primary;
        ctx.beginPath();
        ctx.arc(cx, cy, 10.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = kit.secondary || '#ffffff';
        ctx.stroke();

        ctx.fillStyle = kit.text || '#ffffff';
        ctx.font = 'bold 9px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(p.ovr), cx, cy + 0.5);

        const last = p.name.split(' ').slice(-1)[0];
        ctx.font = 'bold 8px system-ui, sans-serif';
        const tw = ctx.measureText(last).width + 6;
        ctx.fillStyle = 'rgba(5, 10, 22, 0.82)';
        ctx.fillRect(cx - tw / 2, cy + 12, tw, 11);
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(last, cx, cy + 17.5);
      };

      homeXI.forEach((p, i) => {
        const [hx, hy] = hCoords[i];
        paintToken(hx, hy, p, (hSpec.roles && hSpec.roles[i]) || p.pos, homeKit);
      });

      awayXI.forEach((p, i) => {
        const [ax, ay] = aCoordsRaw[i];
        paintToken(1 - ax, 1 - ay, p, (aSpec.roles && aSpec.roles[i]) || p.pos, awayKit);
      });
    }
  }

  window.tacticsLabChile = new TacticsLabChile();
})();

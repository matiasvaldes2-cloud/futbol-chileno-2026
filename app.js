// ============================================================================
// MOTOR INTERACTIVO v3.0: LA LIGA QUIZ CHILE 2026 (SOFASCORE 3 TORNEOS + ESPN)
// ============================================================================

(() => {
  const DATA = window.CHILE_DATA;
  const AUDIO = window.stadiumAudio;
  const LIVE = window.liveSync;

  // ---------- 1. MOTOR DE PARTÍCULAS Y CONFETI EN CANVAS ----------
  class StadiumFX {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.sparks = [];
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.initAmbientSparks();
      this.loop();
    }

    resize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }

    initAmbientSparks() {
      this.sparks = Array.from({ length: 28 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.8 + 0.6,
        vy: -(Math.random() * 0.35 + 0.1),
        vx: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.45 + 0.1
      }));
    }

    burstGoal(x = window.innerWidth / 2, y = window.innerHeight * 0.38, count = 65) {
      const palette = ['#e11d48', '#2563eb', '#f8fafc', '#facc15', '#10b981', '#38bdf8'];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 9 + 3;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.5,
          size: Math.random() * 8 + 5,
          color: palette[Math.floor(Math.random() * palette.length)],
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.25,
          life: 1,
          decay: Math.random() * 0.014 + 0.01,
          isBall: i % 14 === 0
        });
      }
    }

    loop() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      for (const s of this.sparks) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < -10) {
          s.y = this.canvas.height + 10;
          s.x = Math.random() * this.canvas.width;
        }
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.life -= p.decay;

        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.isBall) {
          ctx.font = '20px sans-serif';
          ctx.fillText('⚽', -10, 8);
        } else {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        }
        ctx.restore();
      }

      requestAnimationFrame(() => this.loop());
    }
  }

  const FX = new StadiumFX(document.getElementById('fxCanvas'));

  // ---------- 2. PERFIL DE JUGADOR, RANGOS Y TROFEOS ----------
  const RANKS = [
    { min: 0, name: "Juvenil Sub-21" },
    { min: 400, name: "Titular de Primera" },
    { min: 1000, name: "Figura de Clásicos" },
    { min: 2000, name: "Seleccionado La Roja" },
    { min: 3500, name: "Capitán Bicampeón" },
    { min: 5500, name: "Leyenda del Fútbol Chileno" }
  ];

  const TROPHIES = [
    { id: "debut", icon: "👟", title: "Debut en Primera", desc: "Completa tu primer partido en el modo Torneo Quiz." },
    { id: "experto_2026", icon: "🟢", title: "Analista SofaScore 2026", desc: "Logra 80% o más de precisión en el Especial SofaScore 2026." },
    { id: "buljubasich", icon: "🧤", title: "Récord de Buljubasich", desc: "Termina un Torneo Quiz completo con 100% de aciertos (arco invicto)." },
    { id: "riveros_streak", icon: "🔥", title: "Racha de la Liebre Riveros", desc: "Consigue una racha de 6 o más respuestas seguidas en el Quiz." },
    { id: "var_master", icon: "🖥️", title: "Juez del VAR", desc: "Utiliza la Revisión VAR y convierte el gol en esa misma jugada." },
    { id: "duel_king", icon: "⚡", title: "Invicto como Palestino 78", desc: "Alcanza una racha de 6 aciertos seguidos en ¿Quién Tiene Más?." },
    { id: "penalty_hero", icon: "🥅", title: "Héroe como Castellón y Peranic", desc: "Anota 4 o 5 goles en una Tanda de Penales." },
    { id: "historian", icon: "📊", title: "Scout Oficial SofaScore", desc: "Explora las métricas detalladas de jugadores y clubes en Central SofaScore." }
  ];

  const state = {
    xp: Number(localStorage.getItem('fq_xp') || 0),
    bestScore: Number(localStorage.getItem('fq_best_score') || 0),
    duelBest: Number(localStorage.getItem('fq_duel_best') || 0),
    trophies: JSON.parse(localStorage.getItem('fq_trophies') || '[]'),
    preferredQuizLen: Number(localStorage.getItem('fq_quiz_len') || 10)
  };

  function saveState() {
    localStorage.setItem('fq_xp', String(state.xp));
    localStorage.setItem('fq_best_score', String(state.bestScore));
    localStorage.setItem('fq_duel_best', String(state.duelBest));
    localStorage.setItem('fq_trophies', JSON.stringify(state.trophies));
    localStorage.setItem('fq_quiz_len', String(state.preferredQuizLen));
    updateHUD();
  }

  function addXP(amount) {
    state.xp += amount;
    saveState();
  }

  function unlockTrophy(id) {
    if (state.trophies.includes(id)) return;
    const trophy = TROPHIES.find((t) => t.id === id);
    if (!trophy) return;
    state.trophies.push(id);
    state.xp += 150;
    saveState();
    renderTrophies();
    showToast(trophy.icon, trophy.title, '¡TROFEO DESBLOQUEADO!', true);
  }

  let toastTimer = null;
  function showToast(icon, title, eyebrow = '¡TROFEO DESBLOQUEADO!', celebrate = false) {
    const el = document.getElementById('achievementToast');
    document.getElementById('toastIcon').textContent = icon;
    document.getElementById('toastEyebrow').textContent = eyebrow;
    document.getElementById('toastTitle').textContent = title;
    el.classList.remove('hidden');
    if (celebrate) {
      AUDIO.champion();
      FX.burstGoal(window.innerWidth - 140, window.innerHeight - 80, 40);
    } else {
      AUDIO.varScan();
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 3800);
  }

  function updateHUD() {
    let currentRank = RANKS[0];
    let nextRank = RANKS[1];
    for (let i = 0; i < RANKS.length; i++) {
      if (state.xp >= RANKS[i].min) {
        currentRank = RANKS[i];
        nextRank = RANKS[i + 1] || null;
      }
    }
    document.getElementById('playerRankName').textContent = currentRank.name;
    document.getElementById('playerXP').textContent = `${state.xp} XP`;
    document.getElementById('bestScoreBadge').textContent = state.bestScore.toLocaleString('es-CL');
    document.getElementById('duelBestStreak').textContent = String(state.duelBest);
    document.getElementById('trophyCountPill').textContent = `${state.trophies.length}/${TROPHIES.length}`;
    document.getElementById('totalQuestionsBadge').textContent =
      `⚽ ${DATA.questions.length} JUGADAS VERIFICADAS + SOFASCORE 3 TORNEOS`;

    if (nextRank) {
      const pct = Math.min(100, Math.max(8, ((state.xp - currentRank.min) / (nextRank.min - currentRank.min)) * 100));
      document.getElementById('xpFill').style.width = `${pct}%`;
    } else {
      document.getElementById('xpFill').style.width = '100%';
    }
  }

  // ---------- 3. UTILIDADES ----------
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function ratingClass(r) {
    const val = Number(r || 0);
    if (val >= 7.40) return 'rating-elite';
    if (val >= 7.00) return 'rating-high';
    if (val >= 6.80) return 'rating-good';
    return 'rating-avg';
  }

  function prepareQuestion(rawQ) {
    const indexed = rawQ.options.map((text, idx) => ({ text, isCorrect: idx === rawQ.correct }));
    const mixed = shuffle(indexed);
    return {
      ...rawQ,
      shuffledOptions: mixed.map((o) => o.text),
      correctIndex: mixed.findIndex((o) => o.isCorrect)
    };
  }

  // Cinta de noticias continua
  const baseTickerHTML = document.getElementById('tickerContent').innerHTML;
  function refreshTicker(liveNews = []) {
    const tickerEl = document.getElementById('tickerContent');
    let newsSpans = '';
    if (liveNews && liveNews.length > 0) {
      newsSpans = liveNews
        .slice(0, 4)
        .map((n) => `<span>📰 <strong>EN VIVO:</strong> ${escapeHtml(n.headline)}</span>`)
        .join('');
    }
    const combined = newsSpans + baseTickerHTML;
    tickerEl.innerHTML = combined + combined;
  }
  refreshTicker(LIVE.state.news);

  // Sonido
  const soundBtn = document.getElementById('soundToggleBtn');
  soundBtn.textContent = AUDIO.muted ? '🔇' : '🔊';
  soundBtn.addEventListener('click', () => {
    const muted = AUDIO.toggleMute();
    soundBtn.textContent = muted ? '🔇' : '🔊';
  });

  // Duración del partido
  document.querySelectorAll('.len-pill[data-qcount]').forEach((pill) => {
    pill.classList.toggle('active', Number(pill.dataset.qcount) === state.preferredQuizLen);
    pill.addEventListener('click', () => {
      AUDIO.click();
      state.preferredQuizLen = Number(pill.dataset.qcount);
      saveState();
      document.querySelectorAll('.len-pill[data-qcount]').forEach((p) =>
        p.classList.toggle('active', Number(p.dataset.qcount) === state.preferredQuizLen)
      );
    });
  });

  // Navegación
  const navTabs = document.querySelectorAll('.nav-tab');
  const views = document.querySelectorAll('.view');

  function switchView(viewName) {
    AUDIO.click();
    stopQuizTimer();
    navTabs.forEach((btn) => btn.classList.toggle('active', btn.dataset.view === viewName));
    views.forEach((v) => v.classList.toggle('active', v.id === `view-${viewName}`));

    if (viewName === 'manager' && window.fmChile) {
      window.fmChile.render(true);
    }
    if (viewName === 'sofascore') {
      unlockTrophy('historian');
      renderSofaHub();
    }
    if (viewName === 'duel' && !duelState.active) startDuelGame();
    if (viewName === 'penalties' && !penState.initialized) startPenaltiesGame();
    if (viewName === 'live') renderLiveCenter();
    if (viewName === 'trophies') renderTrophies();
  }

  navTabs.forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.view)));

  document.getElementById('brandHome').addEventListener('click', () => {
    switchView('home');
    showQuizLobby();
  });

  document.getElementById('goToFullTableBtn').addEventListener('click', () => {
    switchView('sofascore');
  });

  const mgrHeroBtn = document.getElementById('goToManagerHeroBtn');
  if (mgrHeroBtn) {
    mgrHeroBtn.addEventListener('click', () => switchView('manager'));
  }

  function renderHeroMiniStandings() {
    const container = document.getElementById('heroMiniStandings');
    const top5 = (DATA.sofascore?.primera?.standings || DATA.standings2026).slice(0, 5);
    container.innerHTML = top5
      .map((t) => {
        const iconHtml = window.renderClubCrestHTML
          ? window.renderClubCrestHTML(t.team, t.logo, 'mini-crest')
          : `<span class="team-dot" style="background:${t.colors?.[0] || '#2563eb'}"></span>`;
        return `
        <div class="mini-row">
          <div class="mini-team">
            <span>${t.pos}.</span>
            ${iconHtml}
            <span>${escapeHtml(t.team)}</span>
          </div>
          <span class="mini-pts">${t.pts} pts</span>
        </div>`;
      })
      .join('');
  }

  // ---------- 4. CENTRAL SOFASCORE (3 TORNEOS: PRIMERA, COPA CHILE, PRIMERA B) ----------
  const sofaUI = {
    league: 'primera', // 'primera' | 'copachile' | 'primerab'
    pane: 'sofa-pane-players',
    posFilter: 'ALL',
    playerSort: { key: 'rating', dir: 'desc' },
    teamSort: { key: 'rating', dir: 'desc' },
    tableSort: { key: 'pts', dir: 'desc' }
  };

  function getActiveSofaTournament() {
    return DATA.sofascore[sofaUI.league];
  }

  function renderSofaHub() {
    const tour = getActiveSofaTournament();
    if (!tour) return;

    document.getElementById('sofaTournamentTitle').textContent = tour.title;
    document.getElementById('sofaTournamentSummary').textContent = tour.summary;
    document.getElementById('sofaExternalLink').href = tour.url;

    document.querySelectorAll('.sofa-league-btn').forEach((b) =>
      b.classList.toggle('active', b.dataset.sofaLeague === sofaUI.league)
    );

    renderSofaPlayersTable();
    renderSofaTeamsTable();
    renderSofaStandingsOrCopa();
  }

  function renderSofaPlayersTable() {
    const tour = getActiveSofaTournament();
    const query = document.getElementById('sofaPlayerSearch').value.trim().toLowerCase();
    const pos = sofaUI.posFilter;

    const filtered = [...(tour.players || [])]
      .filter((p) => {
        if (pos !== 'ALL' && p.pos !== pos) return false;
        if (query && !p.name.toLowerCase().includes(query) && !p.team.toLowerCase().includes(query)) return false;
        return true;
      })
      .sort((a, b) => {
        const k = sofaUI.playerSort.key;
        const mult = sofaUI.playerSort.dir === 'asc' ? 1 : -1;
        const av = a[k] ?? 0;
        const bv = b[k] ?? 0;
        if (av === bv) return (b.rating || 0) - (a.rating || 0);
        return (av - bv) * mult;
      });

    const tbody = document.getElementById('sofaPlayersBody');
    tbody.innerHTML = filtered
      .map(
        (p, idx) => `
      <tr class="clickable-row" data-player-idx="${idx}">
        <td><strong>${idx + 1}</strong></td>
        <td>
          <div class="club-cell">
            ${window.renderClubCrestHTML ? window.renderClubCrestHTML(p.team, '', 'mini-crest') : ''}
            <div>
              <strong>${escapeHtml(p.name)}</strong>
              <span class="club-note">${escapeHtml(p.team)} · ${p.minutes ? p.minutes + "'" : p.pj + ' PJ'}</span>
            </div>
          </div>
        </td>
        <td><span class="pos-chip pos-${escapeHtml(p.pos)}">${escapeHtml(p.pos)}</span></td>
        <td><span class="sofa-rating ${ratingClass(p.rating)}">${Number(p.rating || 0).toFixed(2)}</span></td>
        <td>${p.pj ?? '-'}</td>
        <td><strong>${p.goals ?? 0}</strong></td>
        <td>${p.expectedGoals != null ? Number(p.expectedGoals).toFixed(1) : '-'}</td>
        <td><strong>${p.assists ?? 0}</strong></td>
        <td>${p.keyPasses ?? 0}</td>
        <td>${p.shotsOnTarget ?? 0}</td>
        <td>${p.dribbles ?? 0}</td>
        <td>${p.tackles ?? 0}</td>
        <td>${p.interceptions ?? 0}</td>
        <td>${p.cleanSheets ?? 0}</td>
        <td>${p.saves ?? 0}</td>
        <td>${p.passAcc ? p.passAcc + '%' : '-'}</td>
        <td>${p.yellows ?? 0}</td>
        <td>${p.reds ?? 0}</td>
      </tr>`
      )
      .join('');

    tbody.querySelectorAll('tr[data-player-idx]').forEach((tr) => {
      tr.addEventListener('click', () => {
        const player = filtered[Number(tr.dataset.playerIdx)];
        if (player) openPlayerModal(player, tour.title);
      });
    });
  }

  function openPlayerModal(p, tourTitle) {
    AUDIO.click();
    const initials = p.name.split(' ').map((w) => w[0]).slice(0, 2).join('');
    const avatarHtml = p.photo
      ? `<img src="${escapeHtml(p.photo)}" alt="${escapeHtml(p.name)}">`
      : initials;

    const isGK = p.pos === 'ARQ';
    const attackPct = isGK ? Math.min(100, (p.cleanSheets || 0) * 7.5) : Math.min(100, ((p.goals || 0) * 3.5) + ((p.shotsOnTarget || 0) * 1.1));
    const createPct = isGK ? Math.min(100, (p.saves || 0) * 1.05) : Math.min(100, ((p.assists || 0) * 6) + ((p.keyPasses || 0) * 1.1));
    const defPct = isGK ? Math.min(100, ((p.saves || 0) * 0.9) + ((p.cleanSheets || 0) * 3)) : Math.min(100, ((p.tackles || 0) + (p.interceptions || 0)) * 1.05);
    const passPct = Math.min(100, p.passAcc || 75);

    document.getElementById('playerModalContent').innerHTML = `
      <div class="pm-header">
        <div class="pm-avatar">${avatarHtml}</div>
        <div style="flex:1">
          <span class="pos-chip pos-${escapeHtml(p.pos)}">${escapeHtml(p.pos)}</span>
          <span class="muted" style="margin-left:8px;">${escapeHtml(tourTitle)}</span>
          <h3 style="font-size:22px; margin-top:4px;">${escapeHtml(p.name)}</h3>
          <div class="muted">${escapeHtml(p.team)} · ${p.pj || 0} Partidos (${p.minutes || 0} min)</div>
        </div>
        <div style="text-align:right">
          <div class="muted" style="font-size:10px; margin-bottom:4px;">SOFASCORE</div>
          <span class="sofa-rating ${ratingClass(p.rating)}" style="font-size:18px; padding:8px 12px;">
            ${Number(p.rating || 0).toFixed(2)}
          </span>
        </div>
      </div>

      <div class="pm-stats-kpi">
        <div class="pm-kpi">
          <strong>${isGK ? (p.cleanSheets ?? 0) : (p.goals ?? 0)}</strong>
          <span>${isGK ? 'Vallas Invictas' : `Goles (xG ${p.expectedGoals ?? '-'})`}</span>
        </div>
        <div class="pm-kpi">
          <strong>${isGK ? (p.saves ?? 0) : (p.assists ?? 0)}</strong>
          <span>${isGK ? 'Atajadas' : 'Asistencias'}</span>
        </div>
        <div class="pm-kpi">
          <strong>${isGK ? (p.passAcc ? p.passAcc + '%' : '-') : (p.keyPasses ?? 0)}</strong>
          <span>${isGK ? 'Precisión Pase' : 'Pases Clave'}</span>
        </div>
        <div class="pm-kpi">
          <strong>${(p.tackles || 0) + (p.interceptions || 0)}</strong>
          <span>Quites + Interc.</span>
        </div>
      </div>

      <div class="pm-radar-bars">
        <div class="pm-bar-row">
          <div class="pm-bar-lbl">
            <span>${isGK ? '🧤 Seguridad de Arco (Vallas Invictas)' : '⚽ Impacto Goleador & Remate'}</span>
            <span>${isGK ? `${p.cleanSheets} arcos en 0` : `${p.goals} goles · ${p.shotsOnTarget} tiros al arco`}</span>
          </div>
          <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${Math.max(10, Math.round(attackPct))}%"></div></div>
        </div>
        <div class="pm-bar-row">
          <div class="pm-bar-lbl">
            <span>${isGK ? '🥅 Volumen de Atajadas' : '🎯 Generación & Regates'}</span>
            <span>${isGK ? `${p.saves} atajadas` : `${p.assists} asist · ${p.keyPasses} pases clave · ${p.dribbles} regates`}</span>
          </div>
          <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${Math.max(10, Math.round(createPct))}%"></div></div>
        </div>
        <div class="pm-bar-row">
          <div class="pm-bar-lbl">
            <span>🧭 Precisión de Distribución</span>
            <span>${p.passAcc || 75}% pases completados</span>
          </div>
          <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${Math.round(passPct)}%"></div></div>
        </div>
        <div class="pm-bar-row">
          <div class="pm-bar-lbl">
            <span>🛡️ Recuperación & Disciplina</span>
            <span>${p.tackles || 0} quites · ${p.interceptions || 0} interc. · 🟨 ${p.yellows || 0} / 🟥 ${p.reds || 0}</span>
          </div>
          <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${Math.max(12, Math.round(defPct))}%"></div></div>
        </div>
      </div>
    `;

    document.getElementById('playerModal').classList.remove('hidden');
  }

  document.getElementById('closePlayerModalBtn').addEventListener('click', () => {
    document.getElementById('playerModal').classList.add('hidden');
  });
  document.getElementById('playerModal').addEventListener('click', (e) => {
    if (e.target.id === 'playerModal') {
      document.getElementById('playerModal').classList.add('hidden');
    }
  });

  function renderSofaTeamsTable() {
    const tour = getActiveSofaTournament();
    const query = document.getElementById('sofaTeamStatsSearch').value.trim().toLowerCase();

    const rows = [...(tour.teamStats || [])]
      .filter((t) => t.team.toLowerCase().includes(query))
      .sort((a, b) => {
        const k = sofaUI.teamSort.key;
        const mult = sofaUI.teamSort.dir === 'asc' ? 1 : -1;
        return ((a[k] ?? 0) - (b[k] ?? 0)) * mult;
      });

    const tbody = document.getElementById('sofaTeamsBody');
    tbody.innerHTML = rows
      .map((t, idx) => {
        const logoHtml = window.renderClubCrestHTML
          ? window.renderClubCrestHTML(t.team, t.logo, 'club-crest-img')
          : `<span class="club-badge">${escapeHtml(t.short || 'CL')}</span>`;
        return `
        <tr class="clickable-row" data-club-drill="${escapeHtml(t.team)}" title="Clic para filtrar los jugadores de ${escapeHtml(t.team)}">
          <td><strong>${idx + 1}</strong></td>
          <td>
            <div class="club-cell">
              ${logoHtml}
              <strong>${escapeHtml(t.team)}</strong>
            </div>
          </td>
          <td><span class="sofa-rating ${ratingClass(t.rating)}">${t.rating != null ? Number(t.rating).toFixed(2) : '-'}</span></td>
          <td>
            <div class="poss-bar-wrap">
              <strong>${t.possession != null ? t.possession + '%' : '-'}</strong>
              <div class="poss-mini-track"><div class="poss-mini-fill" style="width:${t.possession || 50}%"></div></div>
            </div>
          </td>
          <td><strong>${t.goalsPerGame != null ? Number(t.goalsPerGame).toFixed(2) : '-'}</strong></td>
          <td>${t.concededPerGame != null ? Number(t.concededPerGame).toFixed(2) : '-'}</td>
          <td>${t.shotsPerGame ?? '-'}</td>
          <td><strong>${t.cleanSheets ?? '-'}</strong></td>
          <td>${t.cornersPerGame ?? '-'}</td>
          <td>${t.passAcc != null ? t.passAcc + '%' : '-'}</td>
          <td>${t.yellows ?? '-'}</td>
          <td>${t.reds ?? '-'}</td>
        </tr>`;
      })
      .join('');

    // Al hacer clic en un club, abre la pestaña de jugadores filtrada por ese club
    tbody.querySelectorAll('tr[data-club-drill]').forEach((tr) => {
      tr.addEventListener('click', () => {
        AUDIO.click();
        const clubName = tr.dataset.clubDrill;
        document.getElementById('sofaPlayerSearch').value = clubName.replace(' CD', '');
        sofaUI.posFilter = 'ALL';
        document.querySelectorAll('#sofaPosFilters .len-pill').forEach((p) =>
          p.classList.toggle('active', p.dataset.pos === 'ALL')
        );
        activateSofaSubpane('sofa-pane-players');
        renderSofaPlayersTable();
      });
    });
  }

  function renderSofaStandingsOrCopa() {
    const tour = getActiveSofaTournament();
    const copaWrap = document.getElementById('sofaCopaBracketWrap');
    const leagueWrap = document.getElementById('sofaLeagueTableWrap');

    if (sofaUI.league === 'copachile') {
      copaWrap.classList.remove('hidden');
      leagueWrap.classList.add('hidden');

      document.getElementById('sofaCopaBracketGrid').innerHTML = (tour.knockoutBracket || [])
        .map(
          (k) => `
        <div class="honor-card">
          <div class="honor-trophy">${escapeHtml(k.stage)}</div>
          <div class="honor-winner">${escapeHtml(k.home)} vs ${escapeHtml(k.away)} · <span style="color:#38bdf8">${escapeHtml(k.score)}</span></div>
          <p class="honor-detail">${escapeHtml(k.detail)}</p>
        </div>`
        )
        .join('');

      document.getElementById('sofaCopaGroupsContainer').innerHTML = (tour.groups || [])
        .map(
          (g) => `
        <div class="copa-group-box">
          <h4>${escapeHtml(g.groupName)}</h4>
          <table class="standings-table">
            <thead>
              <tr><th>#</th><th>Club</th><th>J</th><th>G</th><th>E</th><th>P</th><th>DIF</th><th>PTS</th></tr>
            </thead>
            <tbody>
              ${g.rows
                .map(
                  (r) => `
                <tr class="zone-${r.zone}">
                  <td><strong>${r.pos}</strong></td>
                  <td>
                    <div class="club-cell">
                      ${window.renderClubCrestHTML ? window.renderClubCrestHTML(r.team, r.logo, 'mini-crest') : ''}
                      <strong>${escapeHtml(r.team)}</strong>
                    </div>
                  </td>
                  <td>${r.pj}</td>
                  <td>${r.g}</td>
                  <td>${r.e}</td>
                  <td>${r.p}</td>
                  <td>${r.dif > 0 ? '+' + r.dif : r.dif}</td>
                  <td class="pts-col">${r.pts}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>`
        )
        .join('');
    } else {
      copaWrap.classList.add('hidden');
      leagueWrap.classList.remove('hidden');
      document.getElementById('sofaStandingsSubTitle').textContent = `Tabla de Posiciones · ${tour.title}`;

      const query = document.getElementById('teamSearchInput').value.trim().toLowerCase();
      const rows = [...(tour.standings || [])]
        .filter((t) => t.team.toLowerCase().includes(query) || (t.note || '').toLowerCase().includes(query))
        .sort((a, b) => {
          const k = sofaUI.tableSort.key;
          const mult = sofaUI.tableSort.dir === 'asc' ? 1 : -1;
          if (a[k] === b[k]) return (b.dif - a.dif) * (k === 'pos' ? -1 : 1);
          return (a[k] - b[k]) * mult;
        });

      document.getElementById('standingsTableBody').innerHTML = rows
        .map((t) => {
          const badgeHtml = window.renderClubCrestHTML
            ? window.renderClubCrestHTML(t.team, t.logo, 'club-crest-img')
            : `<span class="club-badge">${escapeHtml(t.short)}</span>`;

          return `
          <tr class="zone-${t.zone}">
            <td><strong>${t.pos}</strong></td>
            <td>
              <div class="club-cell">
                ${badgeHtml}
                <div>
                  <strong>${escapeHtml(t.team)}</strong>
                  <span class="club-note">${escapeHtml(t.note)}</span>
                </div>
              </div>
            </td>
            <td>${t.pj}</td>
            <td>${t.g}</td>
            <td>${t.e}</td>
            <td>${t.p}</td>
            <td>${t.gf}</td>
            <td>${t.gc}</td>
            <td>${t.dif > 0 ? '+' + t.dif : t.dif}</td>
            <td class="pts-col">${t.pts}</td>
          </tr>`;
        })
        .join('');
    }
  }

  function activateSofaSubpane(paneId) {
    sofaUI.pane = paneId;
    document.querySelectorAll('[data-sofa-pane]').forEach((b) =>
      b.classList.toggle('active', b.dataset.sofaPane === paneId)
    );
    document.querySelectorAll('.sofa-pane').forEach((p) => {
      p.classList.toggle('hidden', p.id !== paneId);
      p.classList.toggle('active', p.id === paneId);
    });
  }

  document.querySelectorAll('.sofa-league-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      AUDIO.click();
      sofaUI.league = btn.dataset.sofaLeague;
      document.getElementById('sofaPlayerSearch').value = '';
      renderSofaHub();
    });
  });

  document.querySelectorAll('[data-sofa-pane]').forEach((btn) => {
    btn.addEventListener('click', () => {
      AUDIO.click();
      activateSofaSubpane(btn.dataset.sofaPane);
    });
  });

  document.querySelectorAll('#sofaPosFilters .len-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      AUDIO.click();
      sofaUI.posFilter = pill.dataset.pos;
      document.querySelectorAll('#sofaPosFilters .len-pill').forEach((p) =>
        p.classList.toggle('active', p.dataset.pos === sofaUI.posFilter)
      );
      renderSofaPlayersTable();
    });
  });

  document.getElementById('sofaPlayerSearch').addEventListener('input', renderSofaPlayersTable);
  document.getElementById('sofaTeamStatsSearch').addEventListener('input', renderSofaTeamsTable);
  document.getElementById('teamSearchInput').addEventListener('input', renderSofaStandingsOrCopa);

  // Ordenar columnas Jugadores SofaScore
  document.querySelectorAll('#sofaPlayersTable th[data-p-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      AUDIO.click();
      const key = th.dataset.pSort;
      if (sofaUI.playerSort.key === key) {
        sofaUI.playerSort.dir = sofaUI.playerSort.dir === 'desc' ? 'asc' : 'desc';
      } else {
        sofaUI.playerSort.key = key;
        sofaUI.playerSort.dir = 'desc';
      }
      document.querySelectorAll('#sofaPlayersTable th[data-p-sort]').forEach((h) => {
        h.classList.remove('active-sort');
        h.textContent = h.textContent.replace(/ [▲▼]$/, '');
      });
      th.classList.add('active-sort');
      th.textContent += sofaUI.playerSort.dir === 'desc' ? ' ▼' : ' ▲';
      renderSofaPlayersTable();
    });
  });

  // Ordenar columnas Equipos SofaScore
  document.querySelectorAll('#sofaTeamsTable th[data-t-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      AUDIO.click();
      const key = th.dataset.tSort;
      if (sofaUI.teamSort.key === key) {
        sofaUI.teamSort.dir = sofaUI.teamSort.dir === 'desc' ? 'asc' : 'desc';
      } else {
        sofaUI.teamSort.key = key;
        sofaUI.teamSort.dir = 'desc';
      }
      document.querySelectorAll('#sofaTeamsTable th[data-t-sort]').forEach((h) => {
        h.classList.remove('active-sort');
        h.textContent = h.textContent.replace(/ [▲▼]$/, '');
      });
      th.classList.add('active-sort');
      th.textContent += sofaUI.teamSort.dir === 'desc' ? ' ▼' : ' ▲';
      renderSofaTeamsTable();
    });
  });

  // Ordenar columnas Tabla Posiciones
  document.querySelectorAll('#standingsTable th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      AUDIO.click();
      const key = th.dataset.sort;
      if (sofaUI.tableSort.key === key) {
        sofaUI.tableSort.dir = sofaUI.tableSort.dir === 'desc' ? 'asc' : 'desc';
      } else {
        sofaUI.tableSort.key = key;
        sofaUI.tableSort.dir = key === 'pos' ? 'asc' : 'desc';
      }
      document.querySelectorAll('#standingsTable th[data-sort]').forEach((h) => {
        h.classList.remove('active-sort');
        h.textContent = h.textContent.replace(/ [▲▼]$/, '');
      });
      th.classList.add('active-sort');
      th.textContent += sofaUI.tableSort.dir === 'desc' ? ' ▼' : ' ▲';
      renderSofaStandingsOrCopa();
    });
  });

  // ---------- 5. MODO 1: TORNEO QUIZ ----------
  const quizState = {
    mode: 'all',
    deck: [],
    reserves: [],
    index: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    answered: false,
    timeLeft: 20,
    maxTime: 20,
    timerId: null,
    usedVarThisTurn: false,
    lifelines: { var: true, time: true, sub: true }
  };

  function stopQuizTimer() {
    if (quizState.timerId) {
      clearInterval(quizState.timerId);
      quizState.timerId = null;
    }
  }

  function showQuizLobby() {
    stopQuizTimer();
    document.getElementById('quizLobby').classList.remove('hidden');
    document.getElementById('quizArena').classList.add('hidden');
    document.getElementById('quizResults').classList.add('hidden');
  }

  function startQuiz(mode) {
    AUDIO.whistle();
    quizState.mode = mode;

    const filtered = mode === 'all' ? DATA.questions : DATA.questions.filter((q) => q.difficulty === mode);
    const totalCount = Math.min(state.preferredQuizLen, filtered.length);

    const shuffled = shuffle(filtered).map(prepareQuestion);
    quizState.deck = shuffled.slice(0, totalCount);
    quizState.reserves = shuffled.slice(totalCount);
    if (quizState.reserves.length === 0) {
      const others = DATA.questions.filter((q) => !quizState.deck.some((d) => d.id === q.id));
      quizState.reserves = shuffle(others).map(prepareQuestion);
    }

    quizState.index = 0;
    quizState.score = 0;
    quizState.streak = 0;
    quizState.bestStreak = 0;
    quizState.correctCount = 0;
    quizState.lifelines = { var: true, time: true, sub: true };

    document.getElementById('quizLobby').classList.add('hidden');
    document.getElementById('quizResults').classList.add('hidden');
    document.getElementById('quizArena').classList.remove('hidden');

    updateLifelineButtons();
    renderCurrentQuestion();
  }

  function updateLifelineButtons() {
    document.getElementById('lifelineVar').disabled = !quizState.lifelines.var || quizState.answered;
    document.getElementById('lifelineTime').disabled = !quizState.lifelines.time || quizState.answered;
    document.getElementById('lifelineSub').disabled =
      !quizState.lifelines.sub || quizState.answered || quizState.reserves.length === 0;
  }

  function renderCurrentQuestion() {
    stopQuizTimer();
    const q = quizState.deck[quizState.index];
    quizState.answered = false;
    quizState.usedVarThisTurn = false;
    quizState.maxTime = 20;
    quizState.timeLeft = 20;

    document.getElementById('addedTimePopup').classList.add('hidden');
    document.getElementById('factBox').classList.add('hidden');
    document.getElementById('quizCategoryLabel').textContent = q.category;
    document.getElementById('quizCounterLabel').textContent = `Jugada ${quizState.index + 1} / ${quizState.deck.length}`;
    document.getElementById('quizScoreValue').textContent = quizState.score.toLocaleString('es-CL');
    document.getElementById('quizStreakBadge').textContent = `🔥 x${quizState.streak}`;

    const card = document.getElementById('questionCard');
    card.classList.remove('shake');
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = '';

    document.getElementById('questionText').textContent = q.question;

    const keys = ['A', 'B', 'C', 'D'];
    const optionsEl = document.getElementById('optionsContainer');
    optionsEl.innerHTML = q.shuffledOptions
      .map(
        (opt, idx) => `
      <button class="option-btn" data-idx="${idx}">
        <span class="option-key">${keys[idx]}</span>
        <span>${escapeHtml(opt)}</span>
      </button>`
      )
      .join('');

    optionsEl.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleQuizAnswer(Number(btn.dataset.idx)));
    });

    updateLifelineButtons();
    startQuizTimer();
  }

  function startQuizTimer() {
    updateTimerUI();
    let lastWholeSec = Math.ceil(quizState.timeLeft);

    quizState.timerId = setInterval(() => {
      quizState.timeLeft = Math.max(0, quizState.timeLeft - 0.1);
      const whole = Math.ceil(quizState.timeLeft);
      if (whole !== lastWholeSec && whole <= 5 && whole > 0) {
        AUDIO.tick(true);
      }
      lastWholeSec = whole;
      updateTimerUI();

      if (quizState.timeLeft <= 0) {
        stopQuizTimer();
        handleQuizAnswer(-1);
      }
    }, 100);
  }

  function updateTimerUI() {
    const pct = Math.max(0, Math.min(100, (quizState.timeLeft / quizState.maxTime) * 100));
    const fill = document.getElementById('timerBarFill');
    fill.style.width = `${pct}%`;
    fill.classList.toggle('danger', quizState.timeLeft <= 6);
    document.getElementById('timerClockText').textContent = `⏱️ ${Math.ceil(quizState.timeLeft)}s`;
  }

  function handleQuizAnswer(selectedIdx) {
    if (quizState.answered) return;
    quizState.answered = true;
    stopQuizTimer();
    updateLifelineButtons();

    const q = quizState.deck[quizState.index];
    const isCorrect = selectedIdx === q.correctIndex;
    const buttons = document.querySelectorAll('#optionsContainer .option-btn');

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) btn.classList.add('correct');
      if (idx === selectedIdx && !isCorrect) btn.classList.add('wrong');
    });

    const chip = document.getElementById('factResultChip');
    const deltaEl = document.getElementById('factPointsDelta');

    if (isCorrect) {
      AUDIO.goal();
      quizState.streak++;
      quizState.bestStreak = Math.max(quizState.bestStreak, quizState.streak);
      quizState.correctCount++;

      const timeBonus = Math.round(quizState.timeLeft * 6);
      const streakBonus = (quizState.streak - 1) * 35;
      const earned = 120 + timeBonus + streakBonus;
      quizState.score += earned;
      addXP(35);

      const streakEl = document.getElementById('quizStreakBadge');
      streakEl.textContent = `🔥 x${quizState.streak}`;
      streakEl.classList.add('pop');
      setTimeout(() => streakEl.classList.remove('pop'), 300);

      document.getElementById('quizScoreValue').textContent = quizState.score.toLocaleString('es-CL');
      chip.textContent = quizState.streak >= 3 ? `¡GOOOOLAZO EN RACHA x${quizState.streak}! ⚽` : '¡GOOOOL! ⚽';
      chip.className = 'result-chip win';
      deltaEl.textContent = `+${earned} PTS`;

      FX.burstGoal();
      if (quizState.streak >= 6) unlockTrophy('riveros_streak');
      if (quizState.usedVarThisTurn) unlockTrophy('var_master');
    } else {
      AUDIO.miss();
      quizState.streak = 0;
      document.getElementById('quizStreakBadge').textContent = '🔥 x0';
      document.getElementById('questionCard').classList.add('shake');

      chip.textContent = selectedIdx === -1 ? '⏱️ ¡FIN DEL TIEMPO!' : '🟥 ¡FUERA / AL PALO!';
      chip.className = 'result-chip lose';
      deltaEl.textContent = '+0 PTS';
    }

    document.getElementById('factExplanation').textContent = q.fact;
    const nextBtn = document.getElementById('nextQuestionBtn');
    nextBtn.textContent =
      quizState.index + 1 >= quizState.deck.length ? '🏆 Ver Premiación Final' : 'Siguiente Jugada →';
    document.getElementById('factBox').classList.remove('hidden');
  }

  document.getElementById('lifelineVar').addEventListener('click', () => {
    if (!quizState.lifelines.var || quizState.answered) return;
    quizState.lifelines.var = false;
    quizState.usedVarThisTurn = true;
    updateLifelineButtons();
    AUDIO.varScan();

    const overlay = document.getElementById('varOverlay');
    overlay.classList.remove('hidden');

    setTimeout(() => {
      overlay.classList.add('hidden');
      const q = quizState.deck[quizState.index];
      const wrongIndices = [0, 1, 2, 3].filter((i) => i !== q.correctIndex);
      const toRemove = shuffle(wrongIndices).slice(0, 2);
      const buttons = document.querySelectorAll('#optionsContainer .option-btn');
      toRemove.forEach((idx) => {
        if (buttons[idx]) {
          buttons[idx].classList.add('var-offside');
          buttons[idx].disabled = true;
        }
      });
    }, 820);
  });

  document.getElementById('lifelineTime').addEventListener('click', () => {
    if (!quizState.lifelines.time || quizState.answered) return;
    quizState.lifelines.time = false;
    AUDIO.whistle();
    quizState.maxTime += 15;
    quizState.timeLeft += 15;
    updateTimerUI();
    updateLifelineButtons();
    document.getElementById('addedTimePopup').classList.remove('hidden');
  });

  document.getElementById('lifelineSub').addEventListener('click', () => {
    if (!quizState.lifelines.sub || quizState.answered || quizState.reserves.length === 0) return;
    quizState.lifelines.sub = false;
    AUDIO.click();
    const replacement = quizState.reserves.shift();
    quizState.deck[quizState.index] = replacement;
    renderCurrentQuestion();
  });

  document.getElementById('nextQuestionBtn').addEventListener('click', () => {
    AUDIO.click();
    if (quizState.index + 1 < quizState.deck.length) {
      quizState.index++;
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  });

  function finishQuiz() {
    stopQuizTimer();
    document.getElementById('quizArena').classList.add('hidden');
    document.getElementById('quizResults').classList.remove('hidden');

    const total = quizState.deck.length;
    const accuracy = Math.round((quizState.correctCount / total) * 100);

    if (quizState.score > state.bestScore) {
      state.bestScore = quizState.score;
    }
    addXP(100);

    unlockTrophy('debut');
    if (quizState.mode === '2026' && accuracy >= 80) unlockTrophy('experto_2026');
    if (accuracy === 100) unlockTrophy('buljubasich');

    let headline = '¡Buen Partido en Primera!';
    let emoji = '⚽';
    if (accuracy === 100) {
      headline = '¡CAMPEÓN INVICTO HISTÓRICO!';
      emoji = '🏆';
      AUDIO.champion();
      FX.burstGoal(window.innerWidth / 2, window.innerHeight / 3, 95);
    } else if (accuracy >= 75) {
      headline = '¡Clasificado a Copa Libertadores!';
      emoji = '🥇';
      AUDIO.champion();
      FX.burstGoal(window.innerWidth / 2, window.innerHeight / 3, 70);
    } else if (accuracy >= 50) {
      headline = '¡Cupo a Copa Sudamericana!';
      emoji = '🥈';
    } else {
      headline = '¡A entrenar para salvar el descenso!';
      emoji = '📋';
    }

    document.getElementById('resultsTrophyEmoji').textContent = emoji;
    document.getElementById('resultsHeadline').textContent = headline;
    document.getElementById('resFinalScore').textContent = quizState.score.toLocaleString('es-CL');
    document.getElementById('resAccuracy').textContent = `${accuracy}%`;
    document.getElementById('resBestStreak').textContent = String(quizState.bestStreak);
    document.getElementById('resCorrectCount').textContent = `${quizState.correctCount}/${total}`;
  }

  document.querySelectorAll('[data-start-quiz]').forEach((el) => {
    el.addEventListener('click', () => startQuiz(el.dataset.startQuiz));
  });

  document.getElementById('quitQuizBtn').addEventListener('click', showQuizLobby);
  document.getElementById('backToLobbyBtn').addEventListener('click', showQuizLobby);
  document.getElementById('replayQuizBtn').addEventListener('click', () => startQuiz(quizState.mode));

  window.addEventListener('keydown', (e) => {
    const homeActive = document.getElementById('view-home').classList.contains('active');
    const arenaVisible = !document.getElementById('quizArena').classList.contains('hidden');
    if (!homeActive || !arenaVisible) return;

    if (!quizState.answered && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const btn = document.querySelectorAll('#optionsContainer .option-btn')[idx];
      if (btn && !btn.disabled) handleQuizAnswer(idx);
    } else if (quizState.answered && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      document.getElementById('nextQuestionBtn').click();
    }
  });

  // ---------- 6. MODO 2: ¿QUIÉN TIENE MÁS? (9 MAZOS SOFASCORE + HISTÓRICOS) ----------
  function buildDuelDecks() {
    const sf = DATA.sofascore;
    return [
      {
        tag: 'SOFASCORE · RATING JUGADORES 2026',
        sub: 'Valoración promedio SofaScore en Liga de Primera 2026',
        unit: 'RATING SOFASCORE',
        isDecimal: true,
        items: sf.primera.players.slice(0, 22).map((p) => ({
          title: p.name,
          avatar: p.pos,
          photo: p.photo || '',
          value: p.rating,
          extra: p.team
        }))
      },
      {
        tag: 'SOFASCORE · POSESIÓN EQUIPOS 2026',
        sub: 'Porcentaje de posesión promedio en Liga de Primera 2026',
        unit: '% DE POSESIÓN',
        isDecimal: true,
        items: sf.primera.teamStats.map((t) => ({
          title: t.team,
          avatar: t.short,
          logo: t.logo || '',
          value: t.possession
        }))
      },
      {
        tag: 'SOFASCORE · PRIMERA B 2026 (#1240)',
        sub: 'Puntos totales en la Fase Regular de Primera B 2026',
        unit: 'PUNTOS EN PRIMERA B',
        items: sf.primerab.standings.map((t) => ({
          title: t.team,
          avatar: t.short,
          logo: t.logo || '',
          value: t.pts
        }))
      },
      {
        tag: 'GOLEADORES PRIMERA B 2026',
        sub: 'Goles anotados en la Liga de Ascenso 2026',
        unit: 'GOLES EN PRIMERA B',
        items: sf.primerab.players.filter((p) => p.goals >= 6).map((p) => ({
          title: p.name,
          avatar: '⚽',
          value: p.goals,
          extra: p.team
        }))
      },
      {
        tag: 'TABLA LIGA DE PRIMERA 2026 (#11653)',
        sub: 'Puntos totales en Primera División 2026',
        unit: 'PUNTOS',
        items: sf.primera.standings.map((t) => ({
          title: t.team,
          avatar: t.short,
          logo: t.logo || '',
          value: t.pts
        }))
      },
      {
        tag: 'GOLEADORES LIGA DE PRIMERA 2026',
        sub: 'Goles convertidos en Primera División 2026',
        unit: 'GOLES EN 2026',
        items: DATA.leaders2026.goals.map((g) => ({
          title: g.player,
          avatar: g.player.split(' ').map((w) => w[0]).slice(0, 2).join(''),
          value: g.value,
          extra: g.team
        }))
      },
      {
        tag: 'GOLEADORES HISTÓRICOS POR CLUB',
        sub: 'Goles oficiales anotados por un solo club chileno',
        unit: 'GOLES EN EL CLUB',
        items: DATA.clubAllTimeScorers.map((c) => ({
          title: c.player,
          avatar: '🛡️',
          value: c.goals,
          extra: c.club
        }))
      },
      {
        tag: 'RÉCORD DE TARJETAS ROJAS',
        sub: 'Expulsiones acumuladas en el campeonato chileno',
        unit: 'TARJETAS ROJAS',
        items: DATA.historicRedCards.map((r) => ({
          title: r.player,
          avatar: '🟥',
          value: r.reds,
          extra: r.role
        }))
      },
      {
        tag: 'CLUB DE LOS 100 · HISTÓRICO',
        sub: 'Goles históricos en Primera División de Chile',
        unit: 'GOLES HISTÓRICOS',
        items: DATA.historicScorers.slice(0, 42).map((s) => ({
          title: s.name,
          avatar: String(s.rank) + '°',
          value: s.goals,
          extra: s.years
        }))
      }
    ];
  }

  const duelState = {
    active: false,
    locking: false,
    streak: 0,
    decks: [],
    currentDeck: null,
    leftItem: null,
    rightItem: null
  };

  function pickNextDuelPair(keepLeft = false) {
    duelState.decks = buildDuelDecks();
    if (!keepLeft || !duelState.currentDeck || duelState.streak % 3 === 0) {
      duelState.currentDeck = duelState.decks[Math.floor(Math.random() * duelState.decks.length)];
      const pair = shuffle(duelState.currentDeck.items).slice(0, 2);
      duelState.leftItem = pair[0];
      duelState.rightItem = pair[1];
    } else {
      duelState.leftItem = duelState.rightItem;
      const candidates = duelState.currentDeck.items.filter((i) => i.title !== duelState.leftItem.title);
      duelState.rightItem = candidates[Math.floor(Math.random() * candidates.length)];
    }
    renderDuelCards();
  }

  function renderDuelAvatar(elId, item) {
    const el = document.getElementById(elId);
    if (item.photo) {
      el.innerHTML = `<img src="${escapeHtml(item.photo)}" alt="" style="width:54px;height:54px;object-fit:cover;border-radius:50%;">`;
    } else if (item.logo || (!item.extra && window.renderClubCrestHTML)) {
      el.innerHTML = window.renderClubCrestHTML(item.title, item.logo || '', 'fm-big-crest');
    } else if (item.extra && window.renderClubCrestHTML && !item.extra.includes('-')) {
      el.innerHTML = window.renderClubCrestHTML(item.extra, '', 'fm-big-crest');
    } else {
      el.textContent = item.avatar;
    }
  }

  function formatDuelVal(val, isDec) {
    return isDec ? Number(val).toFixed(2).replace(/\.00$/, '.0') : val;
  }

  function renderDuelCards() {
    const deck = duelState.currentDeck;
    const L = duelState.leftItem;
    const R = duelState.rightItem;

    document.getElementById('duelLeftCard').classList.remove('flash-win', 'flash-lose');
    document.getElementById('duelRightCard').classList.remove('flash-win', 'flash-lose');

    document.getElementById('duelLeftTag').textContent = deck.tag;
    renderDuelAvatar('duelLeftAvatar', L);
    document.getElementById('duelLeftTitle').textContent = L.title;
    document.getElementById('duelLeftSub').textContent = L.extra ? `${deck.sub} (${L.extra})` : deck.sub;
    document.getElementById('duelLeftValue').textContent = formatDuelVal(L.value, deck.isDecimal);
    document.getElementById('duelLeftUnit').textContent = deck.unit;

    document.getElementById('duelRightTag').textContent = deck.tag;
    renderDuelAvatar('duelRightAvatar', R);
    document.getElementById('duelRightTitle').textContent = R.title;
    document.getElementById('duelRightSub').textContent = R.extra ? `${deck.sub} (${R.extra})` : deck.sub;
    document.getElementById('duelRightUnit').textContent = deck.unit;

    document.getElementById('duelMysteryActions').classList.remove('hidden');
    document.getElementById('duelRevealBox').classList.add('hidden');
    document.getElementById('duelCurrentStreak').textContent = String(duelState.streak);
  }

  function startDuelGame() {
    duelState.active = true;
    duelState.locking = false;
    duelState.streak = 0;
    document.getElementById('duelGameOver').classList.add('hidden');
    pickNextDuelPair(false);
  }

  function guessDuel(choice) {
    if (duelState.locking) return;
    duelState.locking = true;

    const L = duelState.leftItem.value;
    const R = duelState.rightItem.value;
    const isDec = duelState.currentDeck.isDecimal;
    const win = choice === 'higher' ? R >= L : R <= L;

    document.getElementById('duelMysteryActions').classList.add('hidden');
    const revealBox = document.getElementById('duelRevealBox');
    const valEl = document.getElementById('duelRightValue');
    revealBox.classList.remove('hidden');

    let step = 0;
    const totalSteps = 12;
    const countTimer = setInterval(() => {
      step++;
      const cur = (R * step) / totalSteps;
      valEl.textContent = isDec ? cur.toFixed(2) : Math.round(cur);
      if (step >= totalSteps) {
        clearInterval(countTimer);
        valEl.textContent = formatDuelVal(R, isDec);
      }
    }, 22);

    const rightCard = document.getElementById('duelRightCard');

    if (win) {
      AUDIO.goal();
      rightCard.classList.add('flash-win');
      duelState.streak++;
      addXP(25);
      if (duelState.streak > state.duelBest) {
        state.duelBest = duelState.streak;
        saveState();
      }
      document.getElementById('duelCurrentStreak').textContent = String(duelState.streak);
      FX.burstGoal(window.innerWidth * 0.7, window.innerHeight * 0.45, 35);
      if (duelState.streak >= 6) unlockTrophy('duel_king');

      setTimeout(() => {
        duelState.locking = false;
        pickNextDuelPair(true);
      }, 1250);
    } else {
      AUDIO.miss();
      rightCard.classList.add('flash-lose');
      setTimeout(() => {
        document.getElementById('duelOverMsg').textContent = `${duelState.rightItem.title} registra ${formatDuelVal(R, isDec)} (${duelState.leftItem.title}: ${formatDuelVal(L, isDec)}). Lograste una racha de ${duelState.streak} aciertos.`;
        document.getElementById('duelGameOver').classList.remove('hidden');
        duelState.active = false;
      }, 850);
    }
  }

  document.getElementById('btnHigher').addEventListener('click', () => guessDuel('higher'));
  document.getElementById('btnLower').addEventListener('click', () => guessDuel('lower'));
  document.getElementById('restartDuelBtn').addEventListener('click', () => {
    AUDIO.whistle();
    startDuelGame();
  });

  // ---------- 7. MODO 3: TANDA DE PENALES ----------
  const penState = {
    initialized: false,
    round: 0,
    goals: 0,
    results: [],
    questions: [],
    awaitingShot: false
  };

  function startPenaltiesGame() {
    penState.initialized = true;
    penState.round = 0;
    penState.goals = 0;
    penState.results = [];
    penState.questions = shuffle(DATA.questions).slice(0, 5).map(prepareQuestion);
    penState.awaitingShot = false;

    document.getElementById('restartPenaltiesBtn').classList.add('hidden');
    updatePenaltyLights();
    loadPenaltyRound();
  }

  function updatePenaltyLights() {
    const dots = document.querySelectorAll('#penaltyLights .pen-dot');
    dots.forEach((dot, idx) => {
      dot.className = 'pen-dot';
      if (penState.results[idx] === 'goal') dot.classList.add('scored');
      if (penState.results[idx] === 'miss') dot.classList.add('missed');
    });
  }

  function resetGoalVisuals() {
    document.getElementById('goalkeeper').className = 'goalkeeper';
    document.getElementById('penaltyBall').className = 'penalty-ball';
    document.querySelectorAll('.target-zone').forEach((z) => z.classList.add('hidden'));
  }

  function loadPenaltyRound() {
    resetGoalVisuals();
    penState.awaitingShot = false;

    if (penState.round >= 5) {
      finishPenalties();
      return;
    }

    const q = penState.questions[penState.round];
    document.getElementById('penRoundBadge').textContent = `PENAL ${penState.round + 1} / 5`;
    document.getElementById('penScoreText').textContent = `Goles: ${penState.goals}`;
    document.getElementById('penQuestionText').textContent = q.question;
    document.getElementById('penaltyBannerMsg').textContent = `Penal ${penState.round + 1}: ¡Responde bien para habilitar los ángulos del arco!`;

    const list = document.getElementById('penOptionsList');
    list.innerHTML = q.shuffledOptions
      .map((opt, idx) => `<button class="option-btn" data-pidx="${idx}"><span>${escapeHtml(opt)}</span></button>`)
      .join('');

    list.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => handlePenaltyTrivia(Number(btn.dataset.pidx)));
    });
  }

  function handlePenaltyTrivia(idx) {
    const q = penState.questions[penState.round];
    const buttons = document.querySelectorAll('#penOptionsList .option-btn');
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === q.correctIndex) b.classList.add('correct');
      if (i === idx && i !== q.correctIndex) b.classList.add('wrong');
    });

    if (idx === q.correctIndex) {
      AUDIO.whistle();
      penState.awaitingShot = true;
      document.getElementById('penaltyBannerMsg').textContent = '🎯 ¡HABILITADO! Haz clic en uno de los 5 blancos del arco para patear';
      document.querySelectorAll('.target-zone').forEach((z) => z.classList.remove('hidden'));
    } else {
      AUDIO.miss();
      penState.results.push('miss');
      updatePenaltyLights();
      document.getElementById('penaltyBannerMsg').textContent = '❌ Respuesta incorrecta: ¡El remate se fue por arriba del travesaño!';
      setTimeout(() => {
        penState.round++;
        loadPenaltyRound();
      }, 1500);
    }
  }

  document.querySelectorAll('.target-zone').forEach((zoneBtn) => {
    zoneBtn.addEventListener('click', () => {
      if (!penState.awaitingShot) return;
      penState.awaitingShot = false;
      const chosen = zoneBtn.dataset.zone;
      document.querySelectorAll('.target-zone').forEach((z) => z.classList.add('hidden'));

      const zones = ['tl', 'tr', 'bl', 'br', 'c'];
      const keeperDive = zones[Math.floor(Math.random() * zones.length)];

      document.getElementById('penaltyBall').classList.add(`shoot-${chosen}`);
      document.getElementById('goalkeeper').classList.add(`dive-${keeperDive}`);

      const scored = chosen !== keeperDive;
      if (scored) {
        AUDIO.goal();
        penState.goals++;
        penState.results.push('goal');
        addXP(40);
        document.getElementById('penScoreText').textContent = `Goles: ${penState.goals}`;
        document.getElementById('penaltyBannerMsg').textContent = '⚽ ¡GOOOOLAZO! Engañaste por completo al arquero';
        FX.burstGoal(window.innerWidth * 0.35, window.innerHeight * 0.42, 48);
      } else {
        AUDIO.miss();
        penState.results.push('miss');
        document.getElementById('penaltyBannerMsg').textContent = '🧤 ¡ATAJADÓN DEL ARQUERO! Adivinó tu rincón';
      }

      updatePenaltyLights();

      setTimeout(() => {
        penState.round++;
        loadPenaltyRound();
      }, 1650);
    });
  });

  function finishPenalties() {
    document.getElementById('penOptionsList').innerHTML = '';
    const won = penState.goals >= 3;
    if (penState.goals >= 4) unlockTrophy('penalty_hero');
    if (won) {
      AUDIO.champion();
      FX.burstGoal(window.innerWidth / 2, window.innerHeight / 3, 80);
    }
    document.getElementById('penQuestionText').textContent = won
      ? `🏆 ¡CAMPEÓN EN PENALES! Convertiste ${penState.goals} de 5 disparos.`
      : `🧤 Fin de la tanda: anotaste ${penState.goals} de 5 penales. ¡Inténtalo de nuevo!`;
    document.getElementById('penaltyBannerMsg').textContent = `Resultado final de la tanda: ${penState.goals} - ${5 - penState.goals}`;
    document.getElementById('restartPenaltiesBtn').classList.remove('hidden');
  }

  document.getElementById('restartPenaltiesBtn').addEventListener('click', () => {
    AUDIO.whistle();
    startPenaltiesGame();
  });

  // ---------- 8. VISTA MARCADORES & NOTICIAS EN VIVO ----------
  function renderHonors2026() {
    document.getElementById('honors2026Grid').innerHTML = DATA.season2026Honors
      .map(
        (h) => `
      <div class="honor-card">
        <div class="honor-trophy">${escapeHtml(h.trophy)}</div>
        <div class="honor-winner">${escapeHtml(h.winner)}</div>
        <p class="honor-detail">${escapeHtml(h.detail)}</p>
      </div>`
      )
      .join('');
  }

  function renderLiveCenter() {
    const st = LIVE.state;
    const statusText = document.getElementById('livePanelStatusText');
    if (st.status === 'live') {
      const srcStr = (st.sourcesActive || []).join(' + ') || 'Red Deportiva';
      statusText.textContent = `🟢 Conectado (${srcStr}) · Última actualización: ${st.lastSync}`;
    } else if (st.status === 'syncing') {
      statusText.textContent = '🔄 Sincronizando SofaScore (11653, 1221, 1240) y ESPN Chile...';
    } else {
      statusText.textContent = st.lastSync
        ? `📦 Mostrando caché sincronizada (${st.lastSync}) + base SofaScore 2026 verificada.`
        : '📦 Base SofaScore 2026 completa activa (Primera, Copa Chile y Primera B).';
    }

    const matchesGrid = document.getElementById('liveMatchesGrid');
    if (st.matches && st.matches.length > 0) {
      document.getElementById('liveMatchesCountChip').textContent = `${st.matches.length} Partidos Sincronizados`;
      matchesGrid.innerHTML = st.matches
        .map((m) => {
          const homeIcon = m.home.logo ? `<img src="${escapeHtml(m.home.logo)}" alt="" class="mini-crest">` : '⚽';
          const awayIcon = m.away.logo ? `<img src="${escapeHtml(m.away.logo)}" alt="" class="mini-crest">` : '⚽';
          return `
          <article class="match-card">
            <div class="match-meta">
              <span>${escapeHtml(m.tournament)}</span>
              <span class="match-status ${escapeHtml(m.state)}">${escapeHtml(m.statusDetail)}</span>
            </div>
            <div class="match-team-row">
              <div class="match-team-info">${homeIcon} <span>${escapeHtml(m.home.name)}</span></div>
              <span class="match-score">${escapeHtml(m.home.score)}</span>
            </div>
            <div class="match-team-row">
              <div class="match-team-info">${awayIcon} <span>${escapeHtml(m.away.name)}</span></div>
              <span class="match-score">${escapeHtml(m.away.score)}</span>
            </div>
            <div class="match-venue">🏟️ ${escapeHtml(m.venue)} · ${escapeHtml(m.city)}</div>
          </article>`;
        })
        .join('');
    } else {
      document.getElementById('liveMatchesCountChip').textContent = 'Finales Oficiales 2026';
      matchesGrid.innerHTML = `
        <article class="match-card">
          <div class="match-meta"><span>Final Copa Chile 2026 (#89063)</span><span class="match-status">Penales 3-2</span></div>
          <div class="match-team-row"><div class="match-team-info">⚪ <span>Colo-Colo (Vidal 90+11')</span></div><span class="match-score">1 (2)</span></div>
          <div class="match-team-row"><div class="match-team-info">🔵 <span>U. de Chile 🏆 (Arce 23')</span></div><span class="match-score">1 (3)</span></div>
          <div class="match-venue">🏟️ Estadio El Teniente · Rancagua</div>
        </article>
        <article class="match-card">
          <div class="match-meta"><span>Final Liguilla Primera B (#89007)</span><span class="match-status">Global 2-1</span></div>
          <div class="match-team-row"><div class="match-team-info">🟡 <span>San Luis 🏆 (DT H. Suazo)</span></div><span class="match-score">2</span></div>
          <div class="match-team-row"><div class="match-team-info">🔵 <span>Deportes Antofagasta</span></div><span class="match-score">1</span></div>
          <div class="match-venue">🏟️ Lucio Fariña · Figura: Nicolás Peranic</div>
        </article>
        <article class="match-card">
          <div class="match-meta"><span>Desempate Campeón Primera B</span><span class="match-status">Penales</span></div>
          <div class="match-team-row"><div class="match-team-info">🟠 <span>Cobreloa 🏆 (Gotti 21 goles)</span></div><span class="match-score">57 pts (P)</span></div>
          <div class="match-team-row"><div class="match-team-info">🟡 <span>San Luis de Quillota</span></div><span class="match-score">57 pts</span></div>
          <div class="match-venue">🏟️ Estadio Santa Laura · Santiago</div>
        </article>`;
    }

    const newsGrid = document.getElementById('liveNewsGrid');
    if (st.news && st.news.length > 0) {
      newsGrid.innerHTML = st.news
        .map(
          (n) => `
        <a class="news-card" href="${escapeHtml(n.link)}" target="_blank" rel="noopener noreferrer">
          ${n.image ? `<img src="${escapeHtml(n.image)}" alt="" class="news-thumb">` : ''}
          <div class="news-body">
            <h4>${escapeHtml(n.headline)}</h4>
            <p>${escapeHtml(n.description)}</p>
            <span class="news-cta">Leer crónica completa →</span>
          </div>
        </a>`
        )
        .join('');
    } else {
      newsGrid.innerHTML = `
        <div class="vault-card">
          <span class="cat-badge">SofaScore 3 Torneos</span>
          <h5>Explora la pestaña "🟢 SofaScore (3 Ligas)"</h5>
          <p>Tienes cargadas todas las métricas detalladas de jugadores y equipos de Primera División (#11653), Copa Chile (#1221) y Primera B (#1240).</p>
        </div>`;
    }
  }

  async function triggerManualLiveSync() {
    AUDIO.click();
    const ok = await LIVE.syncNow();
    if (ok) {
      const src = (LIVE.state.sourcesActive || []).join(' + ');
      showToast('🟢', `${src} actualizado (${LIVE.state.lastSync})`, 'SINCRONIZACIÓN EN VIVO OK', false);
    } else {
      showToast('📦', 'Mostrando base completa SofaScore 2026 integrada', 'MODO LOCAL ACTIVO', false);
    }
  }

  document.getElementById('liveSyncTopBtn').addEventListener('click', triggerManualLiveSync);
  document.getElementById('refreshLivePanelBtn').addEventListener('click', triggerManualLiveSync);
  document.getElementById('sofaSyncBtn').addEventListener('click', triggerManualLiveSync);

  LIVE.onUpdate((liveState) => {
    const dot = document.getElementById('liveDotIndicator');
    const lbl = document.getElementById('liveSyncLabel');
    dot.className = 'live-dot';

    if (liveState.status === 'syncing') {
      dot.classList.add('is-syncing');
      lbl.textContent = 'Sincronizando...';
    } else if (liveState.status === 'live') {
      dot.classList.add('is-live');
      const hasSofa = (liveState.sourcesActive || []).some((s) => s.includes('SofaScore'));
      lbl.textContent = `${hasSofa ? 'SofaScore' : 'En Vivo'} · ${liveState.lastSync}`;
      document.getElementById('heroSyncChip').textContent = `🟢 En Vivo ${liveState.lastSync}`;
      refreshTicker(liveState.news);
    } else {
      dot.classList.add('is-offline');
      lbl.textContent = liveState.lastSync ? `Caché · ${liveState.lastSync}` : 'SofaScore 2026';
    }

    if (window.hydrateAllClubLogos) window.hydrateAllClubLogos();
    updateHUD();
    renderHeroMiniStandings();
    renderSofaHub();
    renderLiveCenter();
    renderVault();
  });

  // ---------- 9. RÉCORDS HISTÓRICOS & ENCICLOPEDIA ----------
  function renderLeaderBars(containerId, list, maxVal) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = list
      .map(
        (item, idx) => `
      <div class="leader-row">
        <div class="leader-meta">
          <span><strong>${item.rank || idx + 1}. ${escapeHtml(item.player)}</strong> <span class="leader-team">(${escapeHtml(item.team || item.club || item.role)})</span></span>
          <strong>${item.value ?? item.goals ?? item.reds}</strong>
        </div>
        <div class="leader-bar-bg">
          <div class="leader-bar-fill" style="width:${Math.round(((item.value ?? item.goals ?? item.reds) / maxVal) * 100)}%"></div>
        </div>
      </div>`
      )
      .join('');
  }

  function renderAllLeaders2026() {
    renderLeaderBars('leadersGoalsList', DATA.leaders2026.goals, 30);
    renderLeaderBars('leadersAssistsList', DATA.leaders2026.assists, 12);
    renderLeaderBars('leadersYellowsList', DATA.leaders2026.yellows, 13);
    renderLeaderBars('leadersRedsList', DATA.leaders2026.reds.slice(0, 9), 3);
    renderLeaderBars('clubHistoricalList', DATA.clubAllTimeScorers, 208);
    renderLeaderBars('historicRedsList', DATA.historicRedCards, 24);
  }

  function renderHistoricScorers() {
    const q = document.getElementById('scorerSearchInput').value.trim().toLowerCase();
    const list = DATA.historicScorers.filter(
      (s) => s.name.toLowerCase().includes(q) || s.years.toLowerCase().includes(q)
    );
    document.getElementById('historicScorersGrid').innerHTML = list
      .map((s) => {
        const isActive = s.years.toLowerCase().includes('act');
        return `
        <div class="scorer-item ${isActive ? 'active-player' : ''}">
          <div>
            <span class="scorer-rank">#${s.rank}</span>
            <strong>${escapeHtml(s.name)}</strong>
            <span class="scorer-years">${escapeHtml(s.years)} ${isActive ? '· ⚡ En actividad' : ''}</span>
          </div>
          <span class="scorer-goals">${s.goals}</span>
        </div>`;
      })
      .join('');
  }

  document.getElementById('scorerSearchInput').addEventListener('input', renderHistoricScorers);

  function renderVault() {
    const q = document.getElementById('vaultSearchInput').value.trim().toLowerCase();
    const list = DATA.questions.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.fact.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
    document.getElementById('vaultCardsGrid').innerHTML = list
      .map(
        (item) => `
      <article class="vault-card">
        <span class="cat-badge">${escapeHtml(item.category)}</span>
        <h5>${escapeHtml(item.question)}</h5>
        <p>${escapeHtml(item.fact)}</p>
      </article>`
      )
      .join('');
  }

  document.getElementById('vaultSearchInput').addEventListener('input', renderVault);

  document.querySelectorAll('#view-stats .sub-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      AUDIO.click();
      document.querySelectorAll('#view-stats .sub-pill').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('#view-stats .subtab-pane').forEach((p) => {
        p.classList.toggle('hidden', p.id !== btn.dataset.subtab);
        p.classList.toggle('active', p.id === btn.dataset.subtab);
      });
    });
  });

  // ---------- 10. VITRINA DE TROFEOS ----------
  function renderTrophies() {
    document.getElementById('trophiesGrid').innerHTML = TROPHIES.map((t) => {
      const unlocked = state.trophies.includes(t.id);
      return `
        <div class="trophy-card ${unlocked ? 'unlocked' : 'locked'}">
          <div class="trophy-icon">${t.icon}</div>
          <h4>${escapeHtml(t.title)}</h4>
          <p>${escapeHtml(t.desc)}</p>
        </div>`;
    }).join('');
  }

  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    if (confirm('¿Quieres reiniciar tus puntos XP, récords y trofeos desbloqueados?')) {
      state.xp = 0;
      state.bestScore = 0;
      state.duelBest = 0;
      state.trophies = [];
      saveState();
      renderTrophies();
    }
  });

  // ---------- 11. PWA & AUTO-SINCRONIZACIÓN ----------
  let deferredPrompt = null;
  const installBtn = document.getElementById('installPwaBtn');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.classList.remove('hidden');
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.classList.add('hidden');
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Inicialización general
  updateHUD();
  renderHonors2026();
  renderHeroMiniStandings();
  renderSofaHub();
  renderAllLeaders2026();
  renderHistoricScorers();
  renderVault();
  renderTrophies();
  renderLiveCenter();

  // Sincronización automática al abrir y cada 90 segundos
  LIVE.syncNow();
  setInterval(() => {
    if (document.visibilityState === 'visible') {
      LIVE.syncNow();
    }
  }, 90000);
})();

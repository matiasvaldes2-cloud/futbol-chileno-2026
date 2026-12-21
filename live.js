// ============================================================================
// MOTOR DE SINCRONIZACIÓN MULTI-FUENTE v3.0: SOFASCORE + ESPN CHILE API
// Torneos SofaScore sincronizados:
//  1) Primera División: unique-tournament/11653 · season/88493
//  2) Copa Chile:       unique-tournament/1221  · season/89063
//  3) Primera B:        unique-tournament/1240  · season/89007
// ============================================================================

class LiveChileSync {
  constructor() {
    this.tournaments = {
      primera: {
        key: 'primera',
        name: 'Liga de Primera 2026',
        utId: 11653,
        seasonId: 88493,
        webUrl: 'https://www.sofascore.com/football/tournament/chile/primera-division/11653#id:88493,tab:standings'
      },
      copachile: {
        key: 'copachile',
        name: 'Copa Chile 2026',
        utId: 1221,
        seasonId: 89063,
        webUrl: 'https://www.sofascore.com/football/tournament/chile/copa-chile/1221#id:89063'
      },
      primerab: {
        key: 'primerab',
        name: 'Primera B 2026',
        utId: 1240,
        seasonId: 89007,
        webUrl: 'https://www.sofascore.com/football/tournament/chile/primera-b/1240#id:89007'
      }
    };

    this.espnEndpoints = {
      standingsCurrent: 'https://site.web.api.espn.com/apis/v2/sports/soccer/chi.1/standings',
      standings2026: 'https://site.web.api.espn.com/apis/v2/sports/soccer/chi.1/standings?season=2026',
      scoreboardLiga: 'https://site.api.espn.com/apis/site/v2/sports/soccer/chi.1/scoreboard',
      scoreboardRecent2026: 'https://site.api.espn.com/apis/site/v2/sports/soccer/chi.1/scoreboard?dates=20261101-20261231&limit=20',
      scoreboardCopaChile: 'https://site.api.espn.com/apis/site/v2/sports/soccer/chi.copa_chile/scoreboard',
      newsLiga: 'https://site.api.espn.com/apis/site/v2/sports/soccer/chi.1/news?limit=12'
    };

    this.state = {
      status: 'idle', // 'idle' | 'syncing' | 'live' | 'offline'
      sourcesActive: JSON.parse(localStorage.getItem('fq_sources_active') || '[]'),
      lastSync: localStorage.getItem('fq_live_last_sync') || null,
      matches: JSON.parse(localStorage.getItem('fq_live_matches') || '[]'),
      news: JSON.parse(localStorage.getItem('fq_live_news') || '[]'),
      liveStandings: JSON.parse(localStorage.getItem('fq_live_standings') || 'null'),
      sofascoreLive: JSON.parse(localStorage.getItem('fq_sofascore_cache') || '{}'),
      seasonLabel: localStorage.getItem('fq_live_season') || 'Temporada Oficial 2026'
    };

    this.listeners = [];
  }

  onUpdate(fn) {
    this.listeners.push(fn);
  }

  notify() {
    this.listeners.forEach((fn) => {
      try { fn(this.state); } catch (_) {}
    });
  }

  async fetchJson(url, timeoutMs = 6500, withCreds = false) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        signal: ctrl.signal,
        cache: 'no-store',
        credentials: withCreds ? 'include' : 'omit',
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  // Intenta proxy Netlify (si está en la nube), www.sofascore.com/api/v1 y luego api.sofascore.com/api/v1
  async fetchSofaPath(path) {
    const bases = [];
    if (typeof location !== 'undefined' && location.protocol.startsWith('http')) {
      bases.push('/api/sofascore');
    }
    bases.push('https://www.sofascore.com/api/v1', 'https://api.sofascore.com/api/v1');

    for (const base of bases) {
      try {
        return await this.fetchJson(`${base}${path}`, 5800, base.includes('www.'));
      } catch (_) {}
    }
    throw new Error('SofaScore endpoint no accesible directamente');
  }

  parseSofaStandings(raw) {
    const tables = raw?.standings || [];
    if (!Array.isArray(tables) || tables.length === 0) return null;

    // Puede traer 1 tabla general (Liga / Primera B) o múltiples grupos (Copa Chile)
    return tables.map((tbl) => ({
      groupName: tbl.name || 'Tabla General',
      rows: (tbl.rows || []).map((r, idx) => {
        const team = r.team || {};
        const pos = r.position || idx + 1;
        const gf = r.scoresFor ?? 0;
        const gc = r.scoresAgainst ?? 0;
        return {
          pos,
          teamId: team.id,
          team: team.name || team.shortName || `Club ${pos}`,
          short: (team.nameCode || team.shortName || 'CL').slice(0, 3).toUpperCase(),
          logo: team.id ? `https://img.sofascore.com/api/v1/team/${team.id}/image` : '',
          colors: team.teamColors ? [team.teamColors.primary || '#2563eb', team.teamColors.secondary || '#0f172a'] : ['#2563eb', '#0f172a'],
          pj: r.matches ?? 0,
          g: r.wins ?? 0,
          e: r.draws ?? 0,
          p: r.losses ?? 0,
          gf,
          gc,
          dif: gf - gc,
          pts: r.points ?? 0,
          promotion: r.promotion?.text || '',
          zone: this.mapSofaPromotionZone(r.promotion?.text, pos, (tbl.rows || []).length),
          note: r.promotion?.text || 'Sincronizado desde SofaScore'
        };
      })
    }));
  }

  mapSofaPromotionZone(promoText = '', pos = 8, total = 16) {
    const t = promoText.toLowerCase();
    if (t.includes('libertadores') && (t.includes('qual') || t.includes('previa'))) return 'prelibertadores';
    if (t.includes('libertadores') || t.includes('ascenso') || t.includes('promotion') || t.includes('next round') || t.includes('octavos')) return 'libertadores';
    if (t.includes('sudamericana') || t.includes('playoff') || t.includes('liguilla')) return 'sudamericana';
    if (t.includes('relegation') || t.includes('descenso') || pos >= total - 1) return 'relegation';
    return 'mid';
  }

  // Convierte el endpoint /statistics?limit=100 o /top-players/overall en lista unificada de jugadores detallados
  parseSofaPlayers(statsRaw, topRaw) {
    const map = new Map();

    // 1) Tabla completa paginada /statistics
    const results = statsRaw?.results || [];
    results.forEach((row) => {
      const p = row.player || {};
      const t = row.team || p.team || {};
      if (!p.name) return;
      map.set(p.id || p.name, {
        id: p.id,
        name: p.name,
        team: t.name || t.shortName || 'Club',
        teamId: t.id,
        pos: this.translatePos(p.position),
        photo: p.id ? `https://img.sofascore.com/api/v1/player/${p.id}/image` : '',
        rating: Number((row.rating ?? 0).toFixed ? row.rating.toFixed(2) : row.rating || 0),
        pj: row.appearances ?? 0,
        minutes: row.minutesPlayed ?? 0,
        goals: row.goals ?? 0,
        expectedGoals: row.expectedGoals ? Number(Number(row.expectedGoals).toFixed(2)) : null,
        assists: row.assists ?? 0,
        keyPasses: row.keyPasses ?? 0,
        bigChancesCreated: row.bigChancesCreated ?? 0,
        shotsOnTarget: row.shotsOnTarget ?? 0,
        dribbles: row.successfulDribbles ?? 0,
        tackles: row.tackles ?? 0,
        interceptions: row.interceptions ?? 0,
        cleanSheets: row.cleanSheet ?? 0,
        saves: row.saves ?? 0,
        passAcc: row.accuratePassesPercentage ? Number(Number(row.accuratePassesPercentage).toFixed(1)) : 0,
        yellows: row.yellowCards ?? 0,
        reds: row.redCards ?? 0
      });
    });

    // 2) Enriquecer con /top-players/overall si vino disponible
    const tp = topRaw?.topPlayers || {};
    Object.keys(tp).forEach((metricKey) => {
      const arr = Array.isArray(tp[metricKey]) ? tp[metricKey] : [];
      arr.forEach((item) => {
        const p = item.player || {};
        const t = item.team || p.team || {};
        const st = item.statistics || {};
        if (!p.name) return;
        const key = p.id || p.name;
        const existing = map.get(key) || {
          id: p.id,
          name: p.name,
          team: t.name || t.shortName || 'Club',
          teamId: t.id,
          pos: this.translatePos(p.position),
          photo: p.id ? `https://img.sofascore.com/api/v1/player/${p.id}/image` : '',
          rating: 0, pj: st.appearances || 0, minutes: st.minutesPlayed || 0,
          goals: 0, assists: 0, keyPasses: 0, shotsOnTarget: 0, dribbles: 0,
          tackles: 0, interceptions: 0, cleanSheets: 0, saves: 0, passAcc: 0, yellows: 0, reds: 0
        };
        if (st.rating) existing.rating = Number(Number(st.rating).toFixed(2));
        if (st.goals != null) existing.goals = st.goals;
        if (st.assists != null) existing.assists = st.assists;
        if (st.keyPasses != null) existing.keyPasses = st.keyPasses;
        if (st.shotsOnTarget != null) existing.shotsOnTarget = st.shotsOnTarget;
        if (st.successfulDribbles != null) existing.dribbles = st.successfulDribbles;
        if (st.tackles != null) existing.tackles = st.tackles;
        if (st.interceptions != null) existing.interceptions = st.interceptions;
        if (st.cleanSheet != null) existing.cleanSheets = st.cleanSheet;
        if (st.saves != null) existing.saves = st.saves;
        if (st.yellowCards != null) existing.yellows = st.yellowCards;
        if (st.redCards != null) existing.reds = st.redCards;
        map.set(key, existing);
      });
    });

    const out = Array.from(map.values());
    return out.length > 0 ? out.sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.goals || 0) - (a.goals || 0)) : null;
  }

  parseSofaTopTeams(topTeamsRaw) {
    const tt = topTeamsRaw?.topTeams;
    if (!tt || typeof tt !== 'object') return null;
    const map = new Map();

    const ensure = (team) => {
      const id = team.id || team.name;
      if (!map.has(id)) {
        map.set(id, {
          teamId: team.id,
          team: team.name || team.shortName || 'Club',
          logo: team.id ? `https://img.sofascore.com/api/v1/team/${team.id}/image` : '',
          rating: null,
          possession: null,
          goalsPerGame: null,
          shotsPerGame: null,
          cleanSheets: null,
          cornersPerGame: null,
          passAcc: null,
          yellows: null,
          reds: null
        });
      }
      return map.get(id);
    };

    (tt.avgRating || []).forEach((e) => {
      const row = ensure(e.team || {});
      if (e.statistics?.rating) row.rating = Number(Number(e.statistics.rating).toFixed(2));
    });
    (tt.averageBallPossession || []).forEach((e) => {
      const row = ensure(e.team || {});
      if (e.statistics?.averageBallPossession) row.possession = Number(Number(e.statistics.averageBallPossession).toFixed(1));
    });
    (tt.goalsScored || []).forEach((e) => {
      const row = ensure(e.team || {});
      const m = e.statistics?.matches || 30;
      if (e.statistics?.goalsScored != null) row.goalsPerGame = Number((e.statistics.goalsScored / m).toFixed(2));
    });
    (tt.shots || []).forEach((e) => {
      const row = ensure(e.team || {});
      if (e.statistics?.shots != null) {
        const val = e.statistics.matches ? e.statistics.shots / e.statistics.matches : e.statistics.shots;
        row.shotsPerGame = Number(val.toFixed(1));
      }
    });
    (tt.cleanSheets || []).forEach((e) => {
      const row = ensure(e.team || {});
      if (e.statistics?.cleanSheets != null) row.cleanSheets = e.statistics.cleanSheets;
    });
    (tt.corners || []).forEach((e) => {
      const row = ensure(e.team || {});
      if (e.statistics?.corners != null) {
        const val = e.statistics.matches ? e.statistics.corners / e.statistics.matches : e.statistics.corners;
        row.cornersPerGame = Number(val.toFixed(1));
      }
    });
    (tt.accuratePasses || []).forEach((e) => {
      const row = ensure(e.team || {});
      if (e.statistics?.accuratePassesPercentage != null) {
        row.passAcc = Number(Number(e.statistics.accuratePassesPercentage).toFixed(1));
      }
    });
    (tt.yellowCards || []).forEach((e) => {
      const row = ensure(e.team || {});
      if (e.statistics?.yellowCards != null) row.yellows = e.statistics.yellowCards;
    });
    (tt.redCards || []).forEach((e) => {
      const row = ensure(e.team || {});
      if (e.statistics?.redCards != null) row.reds = e.statistics.redCards;
    });

    const list = Array.from(map.values());
    return list.length > 0 ? list : null;
  }

  translatePos(p) {
    const map = { G: 'ARQ', D: 'DEF', M: 'MED', F: 'DEL' };
    return map[p] || p || 'JUG';
  }

  async syncSingleSofaTournament(cfg) {
    const base = `/unique-tournament/${cfg.utId}/season/${cfg.seasonId}`;
    const [stRes, statsRes, topPRes, topTRes] = await Promise.allSettled([
      this.fetchSofaPath(`${base}/standings/total`),
      this.fetchSofaPath(`${base}/statistics?limit=100&order=-rating&accumulation=total`),
      this.fetchSofaPath(`${base}/top-players/overall`),
      this.fetchSofaPath(`${base}/top-teams/overall`)
    ]);

    const out = {};
    if (stRes.status === 'fulfilled') {
      const parsed = this.parseSofaStandings(stRes.value);
      if (parsed) out.standingsGroups = parsed;
    }
    const players = this.parseSofaPlayers(
      statsRes.status === 'fulfilled' ? statsRes.value : null,
      topPRes.status === 'fulfilled' ? topPRes.value : null
    );
    if (players) out.players = players;

    if (topTRes.status === 'fulfilled') {
      const teams = this.parseSofaTopTeams(topTRes.value);
      if (teams) out.teamStats = teams;
    }

    return Object.keys(out).length > 0 ? out : null;
  }

  // Fusiona los datos en vivo de SofaScore dentro de window.CHILE_DATA.sofascore
  applySofaDataToStore(sofaBundle) {
    if (!sofaBundle || !window.CHILE_DATA?.sofascore) return;
    Object.keys(sofaBundle).forEach((tKey) => {
      const liveT = sofaBundle[tKey];
      const target = window.CHILE_DATA.sofascore[tKey];
      if (!liveT || !target) return;

      if (liveT.standingsGroups && liveT.standingsGroups.length > 0) {
        if (tKey === 'copachile' && liveT.standingsGroups.length > 1) {
          target.groups = liveT.standingsGroups;
        } else {
          target.standings = liveT.standingsGroups[0].rows;
          if (tKey === 'primera') {
            window.CHILE_DATA.standings2026 = liveT.standingsGroups[0].rows;
          }
        }
      }
      if (liveT.players && liveT.players.length > 0) {
        target.players = liveT.players;
      }
      if (liveT.teamStats && liveT.teamStats.length > 0) {
        // Mezclar con métricas base para no perder columnas si un endpoint parcial omitió alguna
        const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
        liveT.teamStats.forEach((lt) => {
          const existing = (target.teamStats || []).find((et) => norm(et.team).includes(norm(lt.team)) || norm(lt.team).includes(norm(et.team)));
          if (existing) {
            Object.keys(lt).forEach((k) => {
              if (lt[k] != null) existing[k] = lt[k];
            });
          } else {
            target.teamStats.push(lt);
          }
        });
      }
    });
  }

  // ---------- MÉTODOS ESPN COMPLEMENTARIOS ----------
  parseEspnStandings(raw) {
    const entries = raw?.children?.[0]?.standings?.entries || raw?.standings?.entries || [];
    if (!Array.isArray(entries) || entries.length === 0) return null;

    const getStat = (stats, name, fallback = 0) => {
      const found = (stats || []).find((s) => s.name === name || s.abbreviation === name);
      return found && typeof found.value === 'number' ? found.value : fallback;
    };

    return entries
      .map((entry, idx) => {
        const team = entry.team || {};
        const stats = entry.stats || [];
        const pos = getStat(stats, 'rank', idx + 1);
        const pj = getStat(stats, 'gamesPlayed', 0);
        const g = getStat(stats, 'wins', 0);
        const e = getStat(stats, 'ties', 0);
        const p = getStat(stats, 'losses', 0);
        const gf = getStat(stats, 'pointsFor', 0);
        const gc = getStat(stats, 'pointsAgainst', 0);
        const dif = getStat(stats, 'pointDifferential', gf - gc);
        const pts = getStat(stats, 'points', g * 3 + e);
        const logo = team.logos?.[0]?.href || '';

        let zone = 'mid';
        if (pos <= 2) zone = 'libertadores';
        else if (pos === 3) zone = 'prelibertadores';
        else if (pos >= 4 && pos <= 7) zone = 'sudamericana';
        else if (pos >= entries.length - 1) zone = 'relegation';

        return {
          pos,
          team: team.displayName || team.name || `Equipo ${pos}`,
          short: (team.abbreviation || team.shortDisplayName || 'CL').slice(0, 3).toUpperCase(),
          logo,
          colors: team.color ? [`#${team.color}`, `#${team.alternateColor || '0f172a'}`] : ['#2563eb', '#0f172a'],
          pj, g, e, p, gf, gc, dif, pts, zone,
          note: entry.note?.description || 'Sincronizado en vivo'
        };
      })
      .sort((a, b) => a.pos - b.pos);
  }

  parseEspnEvents(raw, tournamentLabel = 'Liga de Primera') {
    const events = raw?.events || [];
    return events.slice(0, 14).map((ev) => {
      const comp = ev.competitions?.[0] || {};
      const competitors = comp.competitors || [];
      const home = competitors.find((c) => c.homeAway === 'home') || competitors[0] || {};
      const away = competitors.find((c) => c.homeAway === 'away') || competitors[1] || {};
      const statusType = comp.status?.type || ev.status?.type || {};

      return {
        id: ev.id,
        tournament: raw?.leagues?.[0]?.name || tournamentLabel,
        date: ev.date,
        state: statusType.state || 'post',
        statusDetail: statusType.shortDetail || statusType.description || 'Finalizado',
        venue: comp.venue?.fullName || 'Estadio Oficial',
        city: comp.venue?.address?.city || 'Chile',
        home: {
          name: home.team?.shortDisplayName || home.team?.displayName || 'Local',
          logo: home.team?.logos?.[0]?.href || home.team?.logo || '',
          score: home.score ?? '-'
        },
        away: {
          name: away.team?.shortDisplayName || away.team?.displayName || 'Visita',
          logo: away.team?.logos?.[0]?.href || away.team?.logo || '',
          score: away.score ?? '-'
        }
      };
    });
  }

  parseEspnNews(raw) {
    return (raw?.articles || []).slice(0, 9).map((art) => ({
      headline: art.headline || 'Actualidad del Fútbol Chileno',
      description: art.description || '',
      image: art.images?.[0]?.url || '',
      link: art.links?.web?.href || 'https://www.sofascore.com/football/tournament/chile/primera-division/11653#id:88493'
    }));
  }

  mergeLogosAcrossTables(logoEntries) {
    if (!logoEntries || !window.CHILE_DATA) return;
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
    const applyToList = (list) => {
      (list || []).forEach((row) => {
        if (row.logo) return;
        const nRow = norm(row.team);
        const found = logoEntries.find((l) => {
          const nL = norm(l.team);
          return nL.includes(nRow) || nRow.includes(nL);
        });
        if (found?.logo) row.logo = found.logo;
      });
    };

    applyToList(window.CHILE_DATA.standings2026);
    applyToList(window.CHILE_DATA.sofascore?.primera?.standings);
    applyToList(window.CHILE_DATA.sofascore?.primera?.teamStats);
    applyToList(window.CHILE_DATA.sofascore?.primerab?.standings);
    applyToList(window.CHILE_DATA.sofascore?.primerab?.teamStats);
  }

  async syncNow() {
    if (this.state.status === 'syncing') return false;
    this.state.status = 'syncing';
    this.notify();

    // Restaurar caché SofaScore previa si existe
    if (Object.keys(this.state.sofascoreLive || {}).length > 0) {
      this.applySofaDataToStore(this.state.sofascoreLive);
    }

    const sources = [];

    try {
      // 1) Intentar sincronizar los 3 torneos oficiales de SofaScore en paralelo
      const [sofaPrimera, sofaCopa, sofaPrimeraB] = await Promise.allSettled([
        this.syncSingleSofaTournament(this.tournaments.primera),
        this.syncSingleSofaTournament(this.tournaments.copachile),
        this.syncSingleSofaTournament(this.tournaments.primerab)
      ]);

      const sofaBundle = {};
      if (sofaPrimera.status === 'fulfilled' && sofaPrimera.value) sofaBundle.primera = sofaPrimera.value;
      if (sofaCopa.status === 'fulfilled' && sofaCopa.value) sofaBundle.copachile = sofaCopa.value;
      if (sofaPrimeraB.status === 'fulfilled' && sofaPrimeraB.value) sofaBundle.primerab = sofaPrimeraB.value;

      if (Object.keys(sofaBundle).length > 0) {
        sources.push('SofaScore API');
        this.state.sofascoreLive = sofaBundle;
        localStorage.setItem('fq_sofascore_cache', JSON.stringify(sofaBundle));
        this.applySofaDataToStore(sofaBundle);
      }

      // 2) Sincronizar marcadores, escudos y noticias complementarias en vivo (ESPN Chile)
      const [stCurrRes, st2026Res, sbLigaRes, sbCopaRes, newsRes] = await Promise.allSettled([
        this.fetchJson(this.espnEndpoints.standingsCurrent),
        this.fetchJson(this.espnEndpoints.standings2026),
        this.fetchJson(this.espnEndpoints.scoreboardLiga),
        this.fetchJson(this.espnEndpoints.scoreboardCopaChile),
        this.fetchJson(this.espnEndpoints.newsLiga)
      ]);

      let espnStandings = null;
      if (stCurrRes.status === 'fulfilled') {
        const cand = this.parseEspnStandings(stCurrRes.value);
        if (cand) {
          this.mergeLogosAcrossTables(cand);
          if (cand.some((r) => r.pj > 0)) espnStandings = cand;
        }
      }
      if (!espnStandings && st2026Res.status === 'fulfilled') {
        const cand26 = this.parseEspnStandings(st2026Res.value);
        if (cand26) {
          this.mergeLogosAcrossTables(cand26);
          if (cand26.some((r) => r.pj > 0)) espnStandings = cand26;
        }
      }

      let matches = [];
      if (sbLigaRes.status === 'fulfilled') matches = this.parseEspnEvents(sbLigaRes.value, 'Liga de Primera');
      if (sbCopaRes.status === 'fulfilled') matches = [...matches, ...this.parseEspnEvents(sbCopaRes.value, 'Copa Chile')];
      if (matches.length === 0) {
        try {
          const rec = await this.fetchJson(this.espnEndpoints.scoreboardRecent2026);
          matches = this.parseEspnEvents(rec, 'Liga de Primera 2026');
        } catch (_) {}
      }

      let news = [];
      if (newsRes.status === 'fulfilled') news = this.parseEspnNews(newsRes.value);

      if (espnStandings || matches.length > 0 || news.length > 0) {
        sources.push('ESPN Live');
      }

      if (sources.length === 0) {
        throw new Error('Sin conexión a fuentes externas');
      }

      const nowStr = new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      this.state.status = 'live';
      this.state.sourcesActive = sources;
      this.state.lastSync = nowStr;

      if (sofaBundle.primera?.standingsGroups?.[0]?.rows) {
        this.state.liveStandings = sofaBundle.primera.standingsGroups[0].rows;
        this.state.seasonLabel = 'SofaScore · Liga de Primera 2026 (#88493)';
      } else if (espnStandings) {
        this.state.liveStandings = espnStandings;
        this.state.seasonLabel = 'Liga de Primera 2026 · En Vivo';
      }

      if (matches.length > 0) {
        this.state.matches = matches;
        localStorage.setItem('fq_live_matches', JSON.stringify(matches));
      }
      if (news.length > 0) {
        this.state.news = news;
        localStorage.setItem('fq_live_news', JSON.stringify(news));
      }

      localStorage.setItem('fq_sources_active', JSON.stringify(sources));
      localStorage.setItem('fq_live_last_sync', nowStr);
      if (this.state.liveStandings) {
        localStorage.setItem('fq_live_standings', JSON.stringify(this.state.liveStandings));
      }
      this.notify();
      return true;
    } catch (_) {
      this.state.status = 'offline';
      this.notify();
      return false;
    }
  }
}

window.liveSync = new LiveChileSync();

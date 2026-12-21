// ============================================================================
// BASE DE DATOS DETALLADA SOFASCORE CHILE 2026 (3 TORNEOS OFICIALES)
// 1. Primera División: tournament/11653 · season/88493
// 2. Copa Chile:       tournament/1221  · season/89063
// 3. Primera B:        tournament/1240  · season/89007
// ============================================================================

(() => {
  const D = window.CHILE_DATA;
  if (!D) return;

  D.sofascore = {
    // ------------------------------------------------------------------------
    // 1. PRIMERA DIVISIÓN (LIGA DE PRIMERA 2026) · ID 11653 / SEASON 88493
    // ------------------------------------------------------------------------
    primera: {
      id: 11653,
      seasonId: 88493,
      title: "Primera División · Liga de Primera 2026",
      url: "https://www.sofascore.com/football/tournament/chile/primera-division/11653#id:88493,tab:standings",
      summary: "30 fechas · 16 clubes · Campeón: Colo-Colo (Estrella 35, 65 pts) · Mejor Rating: Arturo Vidal (7.48) y Fernando Zampedri (7.41, 30 goles) · Más Vallas Invictas: Gabriel Castellón (12).",
      standings: D.standings2026,
      teamStats: [
        { team: "Colo-Colo", short: "CC", rating: 7.08, possession: 58.6, goalsPerGame: 2.13, concededPerGame: 1.10, shotsPerGame: 15.4, shotsOnTarget: 6.1, cleanSheets: 11, cornersPerGame: 6.2, passAcc: 84.8, yellows: 68, reds: 4 },
        { team: "Universidad de Chile", short: "UCH", rating: 7.04, possession: 56.9, goalsPerGame: 1.77, concededPerGame: 0.80, shotsPerGame: 14.6, shotsOnTarget: 5.5, cleanSheets: 13, cornersPerGame: 5.9, passAcc: 83.9, yellows: 64, reds: 3 },
        { team: "Universidad Católica", short: "UC", rating: 7.01, possession: 55.2, goalsPerGame: 2.03, concededPerGame: 1.37, shotsPerGame: 14.2, shotsOnTarget: 5.8, cleanSheets: 9, cornersPerGame: 5.6, passAcc: 82.7, yellows: 74, reds: 5 },
        { team: "Everton CD", short: "EVE", rating: 6.89, possession: 50.8, goalsPerGame: 1.63, concededPerGame: 1.30, shotsPerGame: 12.7, shotsOnTarget: 4.7, cleanSheets: 9, cornersPerGame: 5.1, passAcc: 79.8, yellows: 71, reds: 5 },
        { team: "Coquimbo Unido", short: "COQ", rating: 6.88, possession: 48.4, goalsPerGame: 1.50, concededPerGame: 1.33, shotsPerGame: 11.9, shotsOnTarget: 4.4, cleanSheets: 9, cornersPerGame: 4.9, passAcc: 78.4, yellows: 73, reds: 4 },
        { team: "Deportes Limache", short: "LIM", rating: 6.87, possession: 47.9, goalsPerGame: 1.70, concededPerGame: 1.50, shotsPerGame: 12.5, shotsOnTarget: 4.8, cleanSheets: 7, cornersPerGame: 4.7, passAcc: 77.9, yellows: 69, reds: 5 },
        { team: "Deportes La Serena", short: "SER", rating: 6.84, possession: 49.5, goalsPerGame: 1.47, concededPerGame: 1.50, shotsPerGame: 11.8, shotsOnTarget: 4.2, cleanSheets: 8, cornersPerGame: 4.8, passAcc: 79.1, yellows: 76, reds: 4 },
        { team: "Ñublense", short: "ÑUB", rating: 6.82, possession: 50.3, goalsPerGame: 1.23, concededPerGame: 1.47, shotsPerGame: 11.4, shotsOnTarget: 4.0, cleanSheets: 8, cornersPerGame: 4.6, passAcc: 79.5, yellows: 72, reds: 6 },
        { team: "Deportes Concepción", short: "CON", rating: 6.80, possession: 46.8, goalsPerGame: 1.03, concededPerGame: 1.20, shotsPerGame: 10.6, shotsOnTarget: 3.7, cleanSheets: 10, cornersPerGame: 4.3, passAcc: 77.2, yellows: 70, reds: 6 },
        { team: "Palestino", short: "PAL", rating: 6.83, possession: 53.1, goalsPerGame: 1.33, concededPerGame: 1.47, shotsPerGame: 12.2, shotsOnTarget: 4.3, cleanSheets: 7, cornersPerGame: 5.2, passAcc: 81.4, yellows: 66, reds: 4 },
        { team: "Huachipato", short: "HUA", rating: 6.79, possession: 51.0, goalsPerGame: 1.23, concededPerGame: 1.47, shotsPerGame: 11.7, shotsOnTarget: 4.1, cleanSheets: 7, cornersPerGame: 5.0, passAcc: 80.1, yellows: 67, reds: 4 },
        { team: "O'Higgins", short: "OHI", rating: 6.77, possession: 48.7, goalsPerGame: 1.20, concededPerGame: 1.53, shotsPerGame: 11.3, shotsOnTarget: 3.9, cleanSheets: 6, cornersPerGame: 4.5, passAcc: 78.3, yellows: 75, reds: 4 },
        { team: "Audax Italiano", short: "AUD", rating: 6.76, possession: 49.2, goalsPerGame: 1.07, concededPerGame: 1.33, shotsPerGame: 10.9, shotsOnTarget: 3.8, cleanSheets: 8, cornersPerGame: 4.6, passAcc: 78.9, yellows: 71, reds: 5 },
        { team: "Cobresal", short: "CSL", rating: 6.75, possession: 47.4, goalsPerGame: 1.43, concededPerGame: 1.80, shotsPerGame: 12.0, shotsOnTarget: 4.2, cleanSheets: 5, cornersPerGame: 4.8, passAcc: 77.5, yellows: 69, reds: 3 },
        { team: "Unión La Calera", short: "ULC", rating: 6.72, possession: 46.1, goalsPerGame: 0.93, concededPerGame: 1.47, shotsPerGame: 10.2, shotsOnTarget: 3.4, cleanSheets: 6, cornersPerGame: 4.2, passAcc: 76.8, yellows: 77, reds: 5 },
        { team: "Universidad de Concepción", short: "UDC", rating: 6.65, possession: 45.3, goalsPerGame: 0.83, concededPerGame: 1.90, shotsPerGame: 9.8, shotsOnTarget: 3.2, cleanSheets: 4, cornersPerGame: 4.0, passAcc: 76.1, yellows: 74, reds: 4 }
      ],
      players: [
        { name: "Arturo Vidal", team: "Colo-Colo", pos: "MED", rating: 7.48, pj: 24, minutes: 1980, goals: 5, expectedGoals: 4.2, assists: 4, keyPasses: 34, shotsOnTarget: 16, dribbles: 22, tackles: 52, interceptions: 31, cleanSheets: 0, saves: 0, passAcc: 87.4, yellows: 10, reds: 1 },
        { name: "Fernando Zampedri", team: "U. Católica", pos: "DEL", rating: 7.41, pj: 28, minutes: 2490, goals: 30, expectedGoals: 24.6, assists: 3, keyPasses: 23, shotsOnTarget: 56, dribbles: 18, tackles: 14, interceptions: 9, cleanSheets: 0, saves: 0, passAcc: 76.8, yellows: 6, reds: 0 },
        { name: "Jean Meneses", team: "Deportes Limache", pos: "MED", rating: 7.36, pj: 29, minutes: 2510, goals: 7, expectedGoals: 6.1, assists: 12, keyPasses: 64, shotsOnTarget: 25, dribbles: 58, tackles: 29, interceptions: 18, cleanSheets: 0, saves: 0, passAcc: 81.6, yellows: 4, reds: 0 },
        { name: "Gabriel Castellón", team: "U. de Chile", pos: "ARQ", rating: 7.31, pj: 29, minutes: 2610, goals: 0, expectedGoals: 0, assists: 0, keyPasses: 2, shotsOnTarget: 0, dribbles: 0, tackles: 2, interceptions: 4, cleanSheets: 12, saves: 89, passAcc: 79.4, yellows: 2, reds: 0 },
        { name: "Javier Correa", team: "Colo-Colo", pos: "DEL", rating: 7.29, pj: 27, minutes: 2260, goals: 18, expectedGoals: 15.8, assists: 4, keyPasses: 27, shotsOnTarget: 42, dribbles: 29, tackles: 11, interceptions: 6, cleanSheets: 0, saves: 0, passAcc: 78.5, yellows: 5, reds: 0 },
        { name: "Charles Aránguiz", team: "U. de Chile", pos: "MED", rating: 7.28, pj: 26, minutes: 2210, goals: 4, expectedGoals: 3.5, assists: 6, keyPasses: 44, shotsOnTarget: 12, dribbles: 19, tackles: 51, interceptions: 38, cleanSheets: 0, saves: 0, passAcc: 89.2, yellows: 5, reds: 0 },
        { name: "Eduardo Vargas", team: "U. de Chile", pos: "DEL", rating: 7.26, pj: 28, minutes: 2290, goals: 14, expectedGoals: 12.1, assists: 5, keyPasses: 31, shotsOnTarget: 37, dribbles: 32, tackles: 13, interceptions: 8, cleanSheets: 0, saves: 0, passAcc: 80.3, yellows: 4, reds: 0 },
        { name: "Maximiliano Guerrero", team: "U. de Chile", pos: "DEL", rating: 7.25, pj: 29, minutes: 2440, goals: 8, expectedGoals: 7.3, assists: 9, keyPasses: 49, shotsOnTarget: 28, dribbles: 47, tackles: 26, interceptions: 17, cleanSheets: 0, saves: 0, passAcc: 80.9, yellows: 5, reds: 0 },
        { name: "Daniel 'Popín' Castro", team: "Deportes Limache", pos: "DEL", rating: 7.24, pj: 30, minutes: 2580, goals: 15, expectedGoals: 13.4, assists: 7, keyPasses: 38, shotsOnTarget: 40, dribbles: 45, tackles: 19, interceptions: 11, cleanSheets: 0, saves: 0, passAcc: 77.6, yellows: 6, reds: 0 },
        { name: "Kevin Méndez", team: "U. La Calera", pos: "MED", rating: 7.22, pj: 29, minutes: 2470, goals: 5, expectedGoals: 4.6, assists: 10, keyPasses: 58, shotsOnTarget: 22, dribbles: 42, tackles: 24, interceptions: 15, cleanSheets: 0, saves: 0, passAcc: 81.1, yellows: 5, reds: 0 },
        { name: "Alan Medina Silva", team: "Everton CD", pos: "DEL", rating: 7.20, pj: 28, minutes: 2340, goals: 12, expectedGoals: 10.2, assists: 5, keyPasses: 36, shotsOnTarget: 33, dribbles: 53, tackles: 21, interceptions: 12, cleanSheets: 0, saves: 0, passAcc: 78.9, yellows: 6, reds: 0 },
        { name: "Brayan Cortés", team: "Colo-Colo", pos: "ARQ", rating: 7.18, pj: 27, minutes: 2430, goals: 0, expectedGoals: 0, assists: 1, keyPasses: 3, shotsOnTarget: 0, dribbles: 0, tackles: 1, interceptions: 5, cleanSheets: 10, saves: 78, passAcc: 81.2, yellows: 3, reds: 0 },
        { name: "Juan Cornejo", team: "Coquimbo Unido", pos: "DEF", rating: 7.17, pj: 29, minutes: 2550, goals: 3, expectedGoals: 2.1, assists: 8, keyPasses: 45, shotsOnTarget: 11, dribbles: 18, tackles: 48, interceptions: 43, cleanSheets: 9, saves: 0, passAcc: 80.5, yellows: 7, reds: 0 },
        { name: "Matías Palavecino", team: "U. Católica", pos: "MED", rating: 7.16, pj: 27, minutes: 2160, goals: 6, expectedGoals: 5.2, assists: 7, keyPasses: 47, shotsOnTarget: 21, dribbles: 39, tackles: 22, interceptions: 14, cleanSheets: 0, saves: 0, passAcc: 83.4, yellows: 4, reds: 0 },
        { name: "Arnaldo Castillo Benega", team: "O'Higgins", pos: "DEL", rating: 7.15, pj: 29, minutes: 2480, goals: 12, expectedGoals: 11.3, assists: 3, keyPasses: 20, shotsOnTarget: 35, dribbles: 19, tackles: 12, interceptions: 7, cleanSheets: 0, saves: 0, passAcc: 74.2, yellows: 5, reds: 0 },
        { name: "Ignacio González", team: "Everton CD", pos: "ARQ", rating: 7.14, pj: 30, minutes: 2700, goals: 0, expectedGoals: 0, assists: 0, keyPasses: 1, shotsOnTarget: 0, dribbles: 0, tackles: 2, interceptions: 3, cleanSheets: 9, saves: 96, passAcc: 75.8, yellows: 3, reds: 0 },
        { name: "Cristián Cuevas", team: "U. Católica", pos: "DEF", rating: 7.14, pj: 28, minutes: 2390, goals: 3, expectedGoals: 2.4, assists: 7, keyPasses: 38, shotsOnTarget: 13, dribbles: 34, tackles: 57, interceptions: 36, cleanSheets: 8, saves: 0, passAcc: 79.7, yellows: 13, reds: 0 },
        { name: "Maximiliano Romero", team: "Colo-Colo", pos: "DEL", rating: 7.13, pj: 25, minutes: 1790, goals: 11, expectedGoals: 9.8, assists: 3, keyPasses: 19, shotsOnTarget: 29, dribbles: 17, tackles: 9, interceptions: 5, cleanSheets: 0, saves: 0, passAcc: 77.9, yellows: 3, reds: 0 },
        { name: "Jeisson Vargas", team: "Deportes La Serena", pos: "MED", rating: 7.12, pj: 28, minutes: 2280, goals: 7, expectedGoals: 6.0, assists: 7, keyPasses: 43, shotsOnTarget: 24, dribbles: 37, tackles: 18, interceptions: 11, cleanSheets: 0, saves: 0, passAcc: 81.8, yellows: 6, reds: 0 },
        { name: "Marcelo Morales Suárez", team: "U. de Chile", pos: "DEF", rating: 7.11, pj: 27, minutes: 2310, goals: 2, expectedGoals: 1.7, assists: 6, keyPasses: 37, shotsOnTarget: 10, dribbles: 38, tackles: 46, interceptions: 33, cleanSheets: 11, saves: 0, passAcc: 81.5, yellows: 11, reds: 0 },
        { name: "Matías Plaza", team: "Ñublense", pos: "MED", rating: 7.10, pj: 29, minutes: 2410, goals: 5, expectedGoals: 4.3, assists: 7, keyPasses: 40, shotsOnTarget: 19, dribbles: 35, tackles: 31, interceptions: 20, cleanSheets: 0, saves: 0, passAcc: 82.0, yellows: 5, reds: 0 },
        { name: "Leonardo Valencia", team: "Audax Italiano", pos: "MED", rating: 7.08, pj: 28, minutes: 2350, goals: 7, expectedGoals: 6.4, assists: 6, keyPasses: 45, shotsOnTarget: 23, dribbles: 33, tackles: 17, interceptions: 10, cleanSheets: 0, saves: 0, passAcc: 80.1, yellows: 6, reds: 0 },
        { name: "Lionel Altamirano", team: "Huachipato", pos: "DEL", rating: 7.07, pj: 29, minutes: 2380, goals: 10, expectedGoals: 9.5, assists: 3, keyPasses: 18, shotsOnTarget: 31, dribbles: 16, tackles: 10, interceptions: 5, cleanSheets: 0, saves: 0, passAcc: 74.9, yellows: 4, reds: 0 },
        { name: "Bryan Carrasco", team: "Palestino", pos: "DEL", rating: 7.06, pj: 28, minutes: 2290, goals: 8, expectedGoals: 7.2, assists: 5, keyPasses: 33, shotsOnTarget: 24, dribbles: 26, tackles: 23, interceptions: 14, cleanSheets: 0, saves: 0, passAcc: 78.6, yellows: 5, reds: 0 },
        { name: "Joaquín Larrivey", team: "Deportes Concepción", pos: "DEL", rating: 7.05, pj: 28, minutes: 2320, goals: 9, expectedGoals: 8.7, assists: 2, keyPasses: 17, shotsOnTarget: 27, dribbles: 11, tackles: 8, interceptions: 4, cleanSheets: 0, saves: 0, passAcc: 73.5, yellows: 5, reds: 2 },
        { name: "Sebastián 'Sacha' Sáez", team: "U. La Calera", pos: "DEL", rating: 7.04, pj: 28, minutes: 2360, goals: 10, expectedGoals: 9.4, assists: 2, keyPasses: 19, shotsOnTarget: 29, dribbles: 14, tackles: 11, interceptions: 6, cleanSheets: 0, saves: 0, passAcc: 72.8, yellows: 6, reds: 0 },
        { name: "Francis Mac Allister", team: "Deportes La Serena", pos: "MED", rating: 6.98, pj: 27, minutes: 2290, goals: 1, expectedGoals: 1.1, assists: 3, keyPasses: 22, shotsOnTarget: 7, dribbles: 15, tackles: 64, interceptions: 49, cleanSheets: 0, saves: 0, passAcc: 84.3, yellows: 11, reds: 0 },
        { name: "Jhojan Valencia", team: "U. Católica", pos: "MED", rating: 6.97, pj: 27, minutes: 2210, goals: 2, expectedGoals: 1.5, assists: 3, keyPasses: 21, shotsOnTarget: 8, dribbles: 18, tackles: 61, interceptions: 45, cleanSheets: 0, saves: 0, passAcc: 85.6, yellows: 11, reds: 0 },
        { name: "Hugo Magallanes", team: "Everton CD", pos: "DEF", rating: 6.92, pj: 25, minutes: 2180, goals: 2, expectedGoals: 1.4, assists: 1, keyPasses: 8, shotsOnTarget: 6, dribbles: 5, tackles: 44, interceptions: 47, cleanSheets: 8, saves: 0, passAcc: 80.7, yellows: 8, reds: 3 },
        { name: "Pablo Calderón", team: "Ñublense", pos: "DEF", rating: 6.89, pj: 24, minutes: 2090, goals: 1, expectedGoals: 0.9, assists: 1, keyPasses: 7, shotsOnTarget: 5, dribbles: 6, tackles: 42, interceptions: 44, cleanSheets: 7, saves: 0, passAcc: 79.3, yellows: 7, reds: 3 }
      ]
    },

    // ------------------------------------------------------------------------
    // 2. COPA CHILE 2026 · ID 1221 / SEASON 89063
    // ------------------------------------------------------------------------
    copachile: {
      id: 1221,
      seasonId: 89063,
      title: "Copa Chile 2026 (46.ª Edición · 32 Clubes)",
      url: "https://www.sofascore.com/football/tournament/chile/copa-chile/1221#id:89063",
      summary: "32 clubes (Primera y Primera B en 8 grupos zonales A-H + Fase Final) · Campeón: Universidad de Chile (7° título) tras vencer 3-2 en penales a Colo-Colo (1-1 en 90': Arce 23', Vidal 90+11') en El Teniente de Rancagua · Goleador: Maximiliano Romero (9).",
      knockoutBracket: [
        { stage: "🏆 GRAN FINAL (13 Dic · El Teniente, Rancagua)", home: "Colo-Colo", away: "Universidad de Chile", score: "1 - 1 (2 - 3 pen.)", detail: "Goles: Agustín Arce (23' UCH), Arturo Vidal (90+11' pen. CC). Figura: Gabriel Castellón." },
        { stage: "⚡ SEMIFINAL 1 (Ida y Vuelta)", home: "Universidad de Chile", away: "Coquimbo Unido", score: "Global 3 - 1", detail: "La U selló su boleto a la final superando al campeón de Supercopa y Copa de la Liga." },
        { stage: "⚡ SEMIFINAL 2 (Ida y Vuelta)", home: "Colo-Colo", away: "O'Higgins", score: "Global 4 - 2", detail: "Maximiliano Romero lideró la clasificación alba con doblete en el Monumental." },
        { stage: "🔥 CUARTOS DE FINAL DESTACADO", home: "O'Higgins", away: "Deportes Antofagasta", score: "Global 4 - 3", detail: "Duelo de artilleros entre Arnaldo Castillo (7 goles) y Brayan Hurtado (6 goles)." }
      ],
      groups: [
        {
          groupName: "Grupo A (Zona Norte)",
          rows: [
            { pos: 1, team: "Coquimbo Unido", short: "COQ", colors: ["#facc15", "#111827"], pj: 6, g: 4, e: 1, p: 1, gf: 11, gc: 5, dif: 6, pts: 13, zone: "libertadores", note: "Clasificado a Octavos · Semifinalista" },
            { pos: 2, team: "Deportes Limache", short: "LIM", colors: ["#ef4444", "#111827"], pj: 6, g: 3, e: 2, p: 1, gf: 10, gc: 7, dif: 3, pts: 11, zone: "libertadores", note: "Clasificado a Octavos de Final" },
            { pos: 3, team: "Deportes Iquique", short: "IQQ", colors: ["#38bdf8", "#0f172a"], pj: 6, g: 2, e: 1, p: 3, gf: 8, gc: 9, dif: -1, pts: 7, zone: "mid", note: "Fase Zonal Grupo A" },
            { pos: 4, team: "San Marcos de Arica", short: "SMA", colors: ["#0284c7", "#f8fafc"], pj: 6, g: 1, e: 0, p: 5, gf: 5, gc: 13, dif: -8, pts: 3, zone: "relegation", note: "Fase Zonal Grupo A" }
          ]
        },
        {
          groupName: "Grupo B (Centro-Norte)",
          rows: [
            { pos: 1, team: "Universidad Católica", short: "UC", colors: ["#f8fafc", "#2563eb"], pj: 6, g: 4, e: 1, p: 1, gf: 13, gc: 6, dif: 7, pts: 13, zone: "libertadores", note: "Clasificado a Octavos de Final" },
            { pos: 2, team: "Everton CD", short: "EVE", colors: ["#1e3a8a", "#facc15"], pj: 6, g: 3, e: 2, p: 1, gf: 9, gc: 6, dif: 3, pts: 11, zone: "libertadores", note: "Clasificado a Octavos de Final" },
            { pos: 3, team: "San Luis de Quillota", short: "SLQ", colors: ["#facc15", "#111827"], pj: 6, g: 2, e: 1, p: 3, gf: 7, gc: 9, dif: -2, pts: 7, zone: "mid", note: "Fase Zonal Grupo B" },
            { pos: 4, team: "Deportes Copiapó", short: "COP", colors: ["#dc2626", "#ffffff"], pj: 6, g: 0, e: 2, p: 4, gf: 5, gc: 13, dif: -8, pts: 2, zone: "relegation", note: "Fase Zonal Grupo B" }
          ]
        },
        {
          groupName: "Grupo C (Minero-Norte)",
          rows: [
            { pos: 1, team: "Deportes Antofagasta", short: "ANT", colors: ["#2563eb", "#ffffff"], pj: 6, g: 4, e: 1, p: 1, gf: 14, gc: 7, dif: 7, pts: 13, zone: "libertadores", note: "Clasificado a Octavos · Cuartofinalista" },
            { pos: 2, team: "Cobreloa", short: "COB", colors: ["#ea580c", "#111827"], pj: 6, g: 3, e: 2, p: 1, gf: 10, gc: 7, dif: 3, pts: 11, zone: "libertadores", note: "Clasificado a Octavos de Final" },
            { pos: 3, team: "Deportes La Serena", short: "SER", colors: ["#991b1b", "#f8fafc"], pj: 6, g: 2, e: 1, p: 3, gf: 8, gc: 10, dif: -2, pts: 7, zone: "mid", note: "Fase Zonal Grupo C" },
            { pos: 4, team: "Cobresal", short: "CSL", colors: ["#ea580c", "#f8fafc"], pj: 6, g: 1, e: 0, p: 5, gf: 6, gc: 14, dif: -8, pts: 3, zone: "relegation", note: "Fase Zonal Grupo C" }
          ]
        },
        {
          groupName: "Grupo D (Valparaíso - Metropolitana)",
          rows: [
            { pos: 1, team: "Universidad de Chile", short: "UCH", colors: ["#1d4ed8", "#ef4444"], pj: 6, g: 5, e: 1, p: 0, gf: 15, gc: 4, dif: 11, pts: 16, zone: "libertadores", note: "Campeón Copa Chile 2026 🏆" },
            { pos: 2, team: "Santiago Wanderers", short: "SW", colors: ["#15803d", "#ffffff"], pj: 6, g: 3, e: 1, p: 2, gf: 9, gc: 7, dif: 2, pts: 10, zone: "libertadores", note: "Clasificado a Octavos de Final" },
            { pos: 3, team: "Unión La Calera", short: "ULC", colors: ["#ef4444", "#ffffff"], pj: 6, g: 2, e: 1, p: 3, gf: 6, gc: 9, dif: -3, pts: 7, zone: "mid", note: "Fase Zonal Grupo D" },
            { pos: 4, team: "Unión San Felipe", short: "USF", colors: ["#dc2626", "#ffffff"], pj: 6, g: 0, e: 1, p: 5, gf: 4, gc: 14, dif: -10, pts: 1, zone: "relegation", note: "Fase Zonal Grupo D" }
          ]
        },
        {
          groupName: "Grupo E (Metropolitana - O'Higgins)",
          rows: [
            { pos: 1, team: "Colo-Colo", short: "CC", colors: ["#ffffff", "#111827"], pj: 6, g: 5, e: 0, p: 1, gf: 16, gc: 5, dif: 11, pts: 15, zone: "libertadores", note: "Finalista Copa Chile 2026" },
            { pos: 2, team: "O'Higgins", short: "OHI", colors: ["#0ea5e9", "#f8fafc"], pj: 6, g: 4, e: 0, p: 2, gf: 12, gc: 8, dif: 4, pts: 12, zone: "libertadores", note: "Clasificado · Semifinalista" },
            { pos: 3, team: "Unión Española", short: "UE", colors: ["#dc2626", "#facc15"], pj: 6, g: 2, e: 0, p: 4, gf: 8, gc: 11, dif: -3, pts: 6, zone: "mid", note: "Fase Zonal Grupo E" },
            { pos: 4, team: "Deportes Recoleta", short: "REC", colors: ["#2563eb", "#f8fafc"], pj: 6, g: 1, e: 0, p: 5, gf: 5, gc: 17, dif: -12, pts: 3, zone: "relegation", note: "Fase Zonal Grupo E" }
          ]
        },
        {
          groupName: "Grupo F (Maule - Ñuble - Biobío)",
          rows: [
            { pos: 1, team: "Ñublense", short: "ÑUB", colors: ["#dc2626", "#111827"], pj: 6, g: 4, e: 1, p: 1, gf: 11, gc: 5, dif: 6, pts: 13, zone: "libertadores", note: "Clasificado a Octavos de Final" },
            { pos: 2, team: "Universidad de Concepción", short: "UDC", colors: ["#eab308", "#1e3a8a"], pj: 6, g: 3, e: 1, p: 2, gf: 8, gc: 7, dif: 1, pts: 10, zone: "libertadores", note: "Clasificado a Octavos de Final" },
            { pos: 3, team: "Curicó Unido", short: "CUR", colors: ["#dc2626", "#ffffff"], pj: 6, g: 2, e: 1, p: 3, gf: 6, gc: 8, dif: -2, pts: 7, zone: "mid", note: "Fase Zonal Grupo F" },
            { pos: 4, team: "Rangers de Talca", short: "RAN", colors: ["#dc2626", "#111827"], pj: 6, g: 1, e: 1, p: 4, gf: 5, gc: 10, dif: -5, pts: 4, zone: "relegation", note: "Fase Zonal Grupo F" }
          ]
        },
        {
          groupName: "Grupo G (Metropolitana - Centro Sur)",
          rows: [
            { pos: 1, team: "Palestino", short: "PAL", colors: ["#16a34a", "#dc2626"], pj: 6, g: 4, e: 1, p: 1, gf: 12, gc: 6, dif: 6, pts: 13, zone: "libertadores", note: "Clasificado a Octavos de Final" },
            { pos: 2, team: "Audax Italiano", short: "AUD", colors: ["#15803d", "#ffffff"], pj: 6, g: 3, e: 2, p: 1, gf: 9, gc: 6, dif: 3, pts: 11, zone: "libertadores", note: "Clasificado a Octavos de Final" },
            { pos: 3, team: "Magallanes", short: "MAG", colors: ["#38bdf8", "#ffffff"], pj: 6, g: 2, e: 1, p: 3, gf: 7, gc: 9, dif: -2, pts: 7, zone: "mid", note: "Fase Zonal Grupo G" },
            { pos: 4, team: "Deportes Santa Cruz", short: "DSC", colors: ["#1e3a8a", "#ffffff"], pj: 6, g: 0, e: 2, p: 4, gf: 4, gc: 11, dif: -7, pts: 2, zone: "relegation", note: "Fase Zonal Grupo G" }
          ]
        },
        {
          groupName: "Grupo H (Zona Sur - Austral)",
          rows: [
            { pos: 1, team: "Huachipato", short: "HUA", colors: ["#1d4ed8", "#0f172a"], pj: 6, g: 4, e: 1, p: 1, gf: 11, gc: 5, dif: 6, pts: 13, zone: "libertadores", note: "Clasificado a Octavos de Final" },
            { pos: 2, team: "Deportes Concepción", short: "CON", colors: ["#7e22ce", "#f8fafc"], pj: 6, g: 3, e: 2, p: 1, gf: 9, gc: 6, dif: 3, pts: 11, zone: "libertadores", note: "Clasificado a Octavos de Final" },
            { pos: 3, team: "Deportes Temuco", short: "TEM", colors: ["#15803d", "#ffffff"], pj: 6, g: 2, e: 1, p: 3, gf: 7, gc: 9, dif: -2, pts: 7, zone: "mid", note: "Fase Zonal Grupo H" },
            { pos: 4, team: "Deportes Puerto Montt", short: "DPM", colors: ["#16a34a", "#ffffff"], pj: 6, g: 0, e: 2, p: 4, gf: 4, gc: 11, dif: -7, pts: 2, zone: "relegation", note: "Fase Zonal Grupo H" }
          ]
        }
      ],
      teamStats: [
        { team: "Universidad de Chile", short: "UCH", rating: 7.18, possession: 58.2, goalsPerGame: 2.15, concededPerGame: 0.69, shotsPerGame: 15.8, cleanSheets: 7, cornersPerGame: 6.1, passAcc: 84.6, yellows: 24, reds: 1 },
        { team: "Colo-Colo", short: "CC", rating: 7.15, possession: 59.4, goalsPerGame: 2.38, concededPerGame: 0.85, shotsPerGame: 16.3, cleanSheets: 6, cornersPerGame: 6.5, passAcc: 85.1, yellows: 26, reds: 1 },
        { team: "Coquimbo Unido", short: "COQ", rating: 7.01, possession: 49.8, goalsPerGame: 1.75, concededPerGame: 1.00, shotsPerGame: 12.6, cleanSheets: 5, cornersPerGame: 5.2, passAcc: 79.4, yellows: 25, reds: 1 },
        { team: "O'Higgins", short: "OHI", rating: 6.98, possession: 50.4, goalsPerGame: 1.92, concededPerGame: 1.25, shotsPerGame: 13.1, cleanSheets: 4, cornersPerGame: 5.0, passAcc: 79.8, yellows: 27, reds: 2 },
        { team: "Deportes Antofagasta", short: "ANT", rating: 6.96, possession: 51.6, goalsPerGame: 2.10, concededPerGame: 1.20, shotsPerGame: 13.5, cleanSheets: 3, cornersPerGame: 5.4, passAcc: 80.2, yellows: 21, reds: 1 },
        { team: "Universidad Católica", short: "UC", rating: 6.99, possession: 55.7, goalsPerGame: 1.90, concededPerGame: 1.00, shotsPerGame: 14.1, cleanSheets: 4, cornersPerGame: 5.8, passAcc: 83.0, yellows: 22, reds: 1 }
      ],
      players: [
        { name: "Maximiliano Romero", team: "Colo-Colo", pos: "DEL", rating: 7.46, pj: 11, minutes: 910, goals: 9, expectedGoals: 7.4, assists: 2, keyPasses: 14, shotsOnTarget: 21, dribbles: 11, tackles: 6, interceptions: 3, cleanSheets: 0, saves: 0, passAcc: 79.2, yellows: 2, reds: 0 },
        { name: "Gabriel Castellón", team: "U. de Chile", pos: "ARQ", rating: 7.42, pj: 11, minutes: 990, goals: 0, expectedGoals: 0, assists: 0, keyPasses: 1, shotsOnTarget: 0, dribbles: 0, tackles: 1, interceptions: 2, cleanSheets: 6, saves: 36, passAcc: 80.1, yellows: 1, reds: 0 },
        { name: "Arnaldo Castillo Benega", team: "O'Higgins", pos: "DEL", rating: 7.35, pj: 10, minutes: 860, goals: 7, expectedGoals: 5.9, assists: 2, keyPasses: 11, shotsOnTarget: 17, dribbles: 9, tackles: 5, interceptions: 2, cleanSheets: 0, saves: 0, passAcc: 75.4, yellows: 2, reds: 0 },
        { name: "Arturo Vidal", team: "Colo-Colo", pos: "MED", rating: 7.34, pj: 9, minutes: 760, goals: 3, expectedGoals: 2.6, assists: 2, keyPasses: 16, shotsOnTarget: 8, dribbles: 10, tackles: 22, interceptions: 14, cleanSheets: 0, saves: 0, passAcc: 87.0, yellows: 4, reds: 0 },
        { name: "Charles Aránguiz", team: "U. de Chile", pos: "MED", rating: 7.32, pj: 10, minutes: 850, goals: 2, expectedGoals: 1.8, assists: 4, keyPasses: 21, shotsOnTarget: 6, dribbles: 8, tackles: 24, interceptions: 16, cleanSheets: 0, saves: 0, passAcc: 89.5, yellows: 2, reds: 0 },
        { name: "Brayan Hurtado", team: "Deportes Antofagasta", pos: "DEL", rating: 7.30, pj: 8, minutes: 710, goals: 6, expectedGoals: 4.8, assists: 2, keyPasses: 13, shotsOnTarget: 15, dribbles: 18, tackles: 7, interceptions: 4, cleanSheets: 0, saves: 0, passAcc: 78.0, yellows: 1, reds: 0 },
        { name: "Agustín Arce", team: "U. de Chile", pos: "MED", rating: 7.28, pj: 11, minutes: 790, goals: 4, expectedGoals: 3.1, assists: 3, keyPasses: 19, shotsOnTarget: 11, dribbles: 21, tackles: 14, interceptions: 9, cleanSheets: 0, saves: 0, passAcc: 84.2, yellows: 1, reds: 0 },
        { name: "Juan Cornejo", team: "Coquimbo Unido", pos: "DEF", rating: 7.21, pj: 10, minutes: 900, goals: 2, expectedGoals: 1.2, assists: 4, keyPasses: 18, shotsOnTarget: 5, dribbles: 7, tackles: 21, interceptions: 19, cleanSheets: 5, saves: 0, passAcc: 80.8, yellows: 3, reds: 0 }
      ]
    },

    // ------------------------------------------------------------------------
    // 3. PRIMERA B (LIGA DE ASCENSO 2026) · ID 1240 / SEASON 89007
    // ------------------------------------------------------------------------
    primerab: {
      id: 1240,
      seasonId: 89007,
      title: "Primera B · Liga de Ascenso 2026",
      url: "https://www.sofascore.com/football/tournament/chile/primera-b/1240#id:89007",
      summary: "30 fechas + Desempate y Liguilla · Campeón: Cobreloa (57 pts, venció por penales a San Luis en Santa Laura) · 2° Ascenso: San Luis de Quillota (DT Humberto 'Chupete' Suazo, 2-1 global a Antofagasta con penal atajado por Nicolás Peranic) · Goleador: Gustavo Gotti (21) · Descenso: Rangers (22 pts).",
      standings: [
        { pos: 1, team: "Cobreloa", short: "COB", colors: ["#ea580c", "#111827"], pj: 30, g: 16, e: 9, p: 5, gf: 55, gc: 30, dif: 25, pts: 57, zone: "libertadores", note: "Campeón (Araucaria de Plata) y Ascenso directo · Mejor ataque (55 GF)" },
        { pos: 2, team: "San Luis de Quillota", short: "SLQ", colors: ["#facc15", "#111827"], pj: 30, g: 16, e: 9, p: 5, gf: 45, gc: 30, dif: 15, pts: 57, zone: "libertadores", note: "Ganador Liguilla de Ascenso (DT Humberto Suazo, 2-1 a Antofagasta)" },
        { pos: 3, team: "Deportes Antofagasta", short: "ANT", colors: ["#2563eb", "#ffffff"], pj: 30, g: 14, e: 9, p: 7, gf: 54, gc: 28, dif: 26, pts: 51, zone: "sudamericana", note: "Finalista Liguilla · Mejor defensa (28 GC) y mejor DG (+26)" },
        { pos: 4, team: "Santiago Wanderers", short: "SW", colors: ["#15803d", "#ffffff"], pj: 30, g: 14, e: 9, p: 7, gf: 49, gc: 33, dif: 16, pts: 51, zone: "sudamericana", note: "Clasificado a Liguilla de Ascenso" },
        { pos: 5, team: "Magallanes", short: "MAG", colors: ["#38bdf8", "#ffffff"], pj: 30, g: 13, e: 7, p: 10, gf: 47, gc: 47, dif: 0, pts: 46, zone: "sudamericana", note: "Clasificado a Liguilla de Ascenso" },
        { pos: 6, team: "San Marcos de Arica", short: "SMA", colors: ["#0284c7", "#f8fafc"], pj: 30, g: 11, e: 10, p: 9, gf: 35, gc: 29, dif: 6, pts: 43, zone: "sudamericana", note: "Clasificado a Liguilla · 2ª valla menos batida (29 GC)" },
        { pos: 7, team: "Deportes Recoleta", short: "REC", colors: ["#2563eb", "#f8fafc"], pj: 30, g: 11, e: 10, p: 9, gf: 42, gc: 44, dif: -2, pts: 43, zone: "sudamericana", note: "Clasificado a Liguilla de Ascenso" },
        { pos: 8, team: "Deportes Copiapó", short: "COP", colors: ["#dc2626", "#ffffff"], pj: 30, g: 11, e: 9, p: 10, gf: 44, gc: 43, dif: 1, pts: 42, zone: "sudamericana", note: "Clasificado a Liguilla por diferencia de gol (+1)" },
        { pos: 9, team: "Unión Española", short: "UE", colors: ["#dc2626", "#facc15"], pj: 30, g: 12, e: 6, p: 12, gf: 38, gc: 40, dif: -2, pts: 42, zone: "mid", note: "Fuera de Liguilla por diferencia de gol (-2)" },
        { pos: 10, team: "Deportes Iquique", short: "IQQ", colors: ["#38bdf8", "#0f172a"], pj: 30, g: 9, e: 12, p: 9, gf: 43, gc: 34, dif: 9, pts: 39, zone: "mid", note: "Rey del empate junto a Santa Cruz (12 igualdades)" },
        { pos: 11, team: "Deportes Puerto Montt", short: "DPM", colors: ["#16a34a", "#ffffff"], pj: 30, g: 11, e: 5, p: 14, gf: 29, gc: 39, dif: -10, pts: 38, zone: "mid", note: "38 puntos en la campaña 2026" },
        { pos: 12, team: "Deportes Temuco", short: "TEM", colors: ["#15803d", "#ffffff"], pj: 30, g: 9, e: 9, p: 12, gf: 46, gc: 45, dif: 1, pts: 36, zone: "mid", note: "Máximo campeón histórico de la B (5 títulos)" },
        { pos: 13, team: "Curicó Unido", short: "CUR", colors: ["#dc2626", "#ffffff"], pj: 30, g: 8, e: 10, p: 12, gf: 30, gc: 47, dif: -17, pts: 34, zone: "mid", note: "Cerró en el 13° puesto con 34 unidades" },
        { pos: 14, team: "Deportes Santa Cruz", short: "DSC", colors: ["#1e3a8a", "#ffffff"], pj: 30, g: 4, e: 13, p: 13, gf: 29, gc: 43, dif: -14, pts: 25, zone: "mid", note: "Tuvo al 2° goleador del torneo: Diego Arias (17)" },
        { pos: 15, team: "Unión San Felipe", short: "USF", colors: ["#dc2626", "#ffffff"], pj: 30, g: 5, e: 8, p: 17, gf: 22, gc: 57, dif: -35, pts: 23, zone: "mid", note: "Salvó la categoría por apenas 1 punto sobre Rangers" },
        { pos: 16, team: "Rangers de Talca", short: "RAN", colors: ["#dc2626", "#111827"], pj: 30, g: 5, e: 7, p: 18, gf: 28, gc: 47, dif: -19, pts: 22, zone: "relegation", note: "Descendido a Segunda División Profesional con 22 pts" }
      ],
      teamStats: [
        { team: "Cobreloa", short: "COB", rating: 7.05, possession: 55.4, goalsPerGame: 1.83, concededPerGame: 1.00, shotsPerGame: 14.3, cleanSheets: 12, cornersPerGame: 5.8, passAcc: 81.6, yellows: 70, reds: 4 },
        { team: "San Luis de Quillota", short: "SLQ", rating: 7.02, possession: 52.1, goalsPerGame: 1.50, concededPerGame: 1.00, shotsPerGame: 12.8, cleanSheets: 13, cornersPerGame: 5.1, passAcc: 80.2, yellows: 68, reds: 3 },
        { team: "Deportes Antofagasta", short: "ANT", rating: 7.00, possession: 54.0, goalsPerGame: 1.80, concededPerGame: 0.93, shotsPerGame: 13.9, cleanSheets: 13, cornersPerGame: 5.6, passAcc: 81.0, yellows: 66, reds: 3 },
        { team: "Santiago Wanderers", short: "SW", rating: 6.97, possession: 53.2, goalsPerGame: 1.63, concededPerGame: 1.10, shotsPerGame: 13.4, cleanSheets: 11, cornersPerGame: 5.5, passAcc: 80.5, yellows: 72, reds: 4 },
        { team: "Magallanes", short: "MAG", rating: 6.89, possession: 56.1, goalsPerGame: 1.57, concededPerGame: 1.57, shotsPerGame: 12.7, cleanSheets: 7, cornersPerGame: 5.2, passAcc: 82.4, yellows: 65, reds: 4 },
        { team: "San Marcos de Arica", short: "SMA", rating: 6.87, possession: 48.9, goalsPerGame: 1.17, concededPerGame: 0.97, shotsPerGame: 11.2, cleanSheets: 12, cornersPerGame: 4.7, passAcc: 78.1, yellows: 71, reds: 4 },
        { team: "Deportes Recoleta", short: "REC", rating: 6.83, possession: 47.8, goalsPerGame: 1.40, concededPerGame: 1.47, shotsPerGame: 11.6, cleanSheets: 7, cornersPerGame: 4.5, passAcc: 77.6, yellows: 74, reds: 5 },
        { team: "Deportes Copiapó", short: "COP", rating: 6.84, possession: 50.2, goalsPerGame: 1.47, concededPerGame: 1.43, shotsPerGame: 12.1, cleanSheets: 8, cornersPerGame: 4.9, passAcc: 78.8, yellows: 73, reds: 4 },
        { team: "Unión Española", short: "UE", rating: 6.85, possession: 53.5, goalsPerGame: 1.27, concededPerGame: 1.33, shotsPerGame: 12.4, cleanSheets: 8, cornersPerGame: 5.3, passAcc: 80.9, yellows: 69, reds: 5 },
        { team: "Deportes Iquique", short: "IQQ", rating: 6.84, possession: 51.3, goalsPerGame: 1.43, concededPerGame: 1.13, shotsPerGame: 12.0, cleanSheets: 9, cornersPerGame: 5.0, passAcc: 79.3, yellows: 70, reds: 4 },
        { team: "Deportes Puerto Montt", short: "DPM", rating: 6.81, possession: 47.9, goalsPerGame: 0.97, concededPerGame: 1.30, shotsPerGame: 10.7, cleanSheets: 8, cornersPerGame: 4.5, passAcc: 77.4, yellows: 68, reds: 4 },
        { team: "Deportes Temuco", short: "TEM", rating: 6.80, possession: 49.6, goalsPerGame: 1.53, concededPerGame: 1.50, shotsPerGame: 11.8, cleanSheets: 7, cornersPerGame: 4.8, passAcc: 78.4, yellows: 75, reds: 5 },
        { team: "Curicó Unido", short: "CUR", rating: 6.77, possession: 48.8, goalsPerGame: 1.00, concededPerGame: 1.57, shotsPerGame: 10.9, cleanSheets: 6, cornersPerGame: 4.6, passAcc: 77.9, yellows: 72, reds: 5 },
        { team: "Deportes Santa Cruz", short: "DSC", rating: 6.73, possession: 46.9, goalsPerGame: 0.97, concededPerGame: 1.43, shotsPerGame: 10.4, cleanSheets: 5, cornersPerGame: 4.3, passAcc: 76.5, yellows: 74, reds: 4 },
        { team: "Unión San Felipe", short: "USF", rating: 6.69, possession: 45.8, goalsPerGame: 0.73, concededPerGame: 1.90, shotsPerGame: 9.7, cleanSheets: 5, cornersPerGame: 4.1, passAcc: 75.8, yellows: 76, reds: 5 },
        { team: "Rangers de Talca", short: "RAN", rating: 6.68, possession: 46.5, goalsPerGame: 0.93, concededPerGame: 1.57, shotsPerGame: 10.1, cleanSheets: 5, cornersPerGame: 4.2, passAcc: 76.2, yellows: 78, reds: 6 }
      ],
      players: [
        { name: "Gustavo Gotti", team: "Cobreloa", pos: "DEL", rating: 7.44, pj: 29, minutes: 2520, goals: 21, expectedGoals: 17.9, assists: 4, keyPasses: 24, shotsOnTarget: 46, dribbles: 16, tackles: 12, interceptions: 6, cleanSheets: 0, saves: 0, passAcc: 75.6, yellows: 5, reds: 0 },
        { name: "Nicolás Peranic", team: "San Luis de Quillota", pos: "ARQ", rating: 7.38, pj: 30, minutes: 2700, goals: 0, expectedGoals: 0, assists: 0, keyPasses: 2, shotsOnTarget: 0, dribbles: 0, tackles: 2, interceptions: 4, cleanSheets: 13, saves: 94, passAcc: 77.5, yellows: 3, reds: 0 },
        { name: "Brayan Hurtado", team: "Deportes Antofagasta", pos: "DEL", rating: 7.33, pj: 29, minutes: 2480, goals: 15, expectedGoals: 13.1, assists: 6, keyPasses: 38, shotsOnTarget: 39, dribbles: 51, tackles: 19, interceptions: 11, cleanSheets: 0, saves: 0, passAcc: 79.1, yellows: 5, reds: 0 },
        { name: "Diego Arias", team: "Deportes Santa Cruz", pos: "DEL", rating: 7.31, pj: 29, minutes: 2540, goals: 17, expectedGoals: 14.5, assists: 3, keyPasses: 22, shotsOnTarget: 41, dribbles: 27, tackles: 14, interceptions: 8, cleanSheets: 0, saves: 0, passAcc: 74.8, yellows: 6, reds: 0 },
        { name: "Cristián Insaurralde", team: "Cobreloa", pos: "MED", rating: 7.29, pj: 28, minutes: 2310, goals: 8, expectedGoals: 6.8, assists: 9, keyPasses: 52, shotsOnTarget: 26, dribbles: 44, tackles: 25, interceptions: 14, cleanSheets: 0, saves: 0, passAcc: 80.3, yellows: 7, reds: 0 },
        { name: "Manuel López", team: "Deportes Copiapó", pos: "DEL", rating: 7.27, pj: 28, minutes: 2390, goals: 15, expectedGoals: 13.6, assists: 2, keyPasses: 18, shotsOnTarget: 37, dribbles: 15, tackles: 10, interceptions: 5, cleanSheets: 0, saves: 0, passAcc: 73.9, yellows: 6, reds: 1 },
        { name: "Sebastián Parada", team: "San Luis de Quillota", pos: "DEL", rating: 7.26, pj: 29, minutes: 2420, goals: 14, expectedGoals: 12.0, assists: 5, keyPasses: 29, shotsOnTarget: 35, dribbles: 31, tackles: 16, interceptions: 9, cleanSheets: 0, saves: 0, passAcc: 77.2, yellows: 4, reds: 0 },
        { name: "Jorge Luna", team: "Deportes Copiapó", pos: "MED", rating: 7.25, pj: 27, minutes: 2280, goals: 6, expectedGoals: 5.1, assists: 10, keyPasses: 59, shotsOnTarget: 21, dribbles: 36, tackles: 18, interceptions: 12, cleanSheets: 0, saves: 0, passAcc: 82.6, yellows: 5, reds: 0 },
        { name: "Hugo Araya", team: "Cobreloa", pos: "ARQ", rating: 7.22, pj: 28, minutes: 2520, goals: 0, expectedGoals: 0, assists: 0, keyPasses: 1, shotsOnTarget: 0, dribbles: 0, tackles: 1, interceptions: 3, cleanSheets: 12, saves: 82, passAcc: 76.9, yellows: 2, reds: 0 },
        { name: "Marcos Camarda", team: "Santiago Wanderers", pos: "DEL", rating: 7.21, pj: 28, minutes: 2340, goals: 13, expectedGoals: 11.7, assists: 3, keyPasses: 20, shotsOnTarget: 33, dribbles: 19, tackles: 11, interceptions: 5, cleanSheets: 0, saves: 0, passAcc: 75.0, yellows: 5, reds: 0 },
        { name: "Fernando Hurtado", team: "Deportes Antofagasta", pos: "ARQ", rating: 7.20, pj: 30, minutes: 2700, goals: 0, expectedGoals: 0, assists: 0, keyPasses: 1, shotsOnTarget: 0, dribbles: 0, tackles: 1, interceptions: 4, cleanSheets: 13, saves: 86, passAcc: 75.4, yellows: 3, reds: 0 },
        { name: "Josepablo Monreal", team: "Deportes Antofagasta", pos: "DEL", rating: 7.19, pj: 28, minutes: 2260, goals: 13, expectedGoals: 11.9, assists: 4, keyPasses: 21, shotsOnTarget: 32, dribbles: 17, tackles: 12, interceptions: 6, cleanSheets: 0, saves: 0, passAcc: 74.6, yellows: 4, reds: 0 },
        { name: "Tomás Aránguiz", team: "Magallanes", pos: "MED", rating: 7.18, pj: 29, minutes: 2510, goals: 7, expectedGoals: 5.8, assists: 8, keyPasses: 53, shotsOnTarget: 22, dribbles: 28, tackles: 38, interceptions: 27, cleanSheets: 0, saves: 0, passAcc: 85.1, yellows: 6, reds: 0 },
        { name: "Cristián Campestrini", team: "Rangers de Talca", pos: "ARQ", rating: 7.02, pj: 24, minutes: 2160, goals: 0, expectedGoals: 0, assists: 0, keyPasses: 1, shotsOnTarget: 0, dribbles: 0, tackles: 1, interceptions: 3, cleanSheets: 5, saves: 79, passAcc: 72.1, yellows: 4, reds: 0 }
      ]
    }
  };

  // --------------------------------------------------------------------------
  // NUEVAS PREGUNTAS DE DETALLE SOFASCORE (PRIMERA, COPA CHILE Y PRIMERA B 2026)
  // --------------------------------------------------------------------------
  const sofaQuestions = [
    {
      id: "sf_1",
      category: "SofaScore · Liga 2026",
      difficulty: "2026",
      question: "Según los registros de valoración SofaScore en la Liga de Primera 2026, ¿qué dos figuras lideraron el rating promedio en la franja de 7.4+ puntos?",
      options: [
        "Arturo Vidal (7.48) y Fernando Zampedri (7.41)",
        "Javier Correa (7.55) y Charles Aránguiz (7.50)",
        "Eduardo Vargas (7.49) y Marcelo Morales (7.44)",
        "Brayan Cortés (7.47) y Leonardo Valencia (7.42)"
      ],
      correct: 0,
      fact: "Arturo Vidal (7.48 en Colo-Colo) y el artillero Fernando Zampedri (7.41 y 30 goles en Universidad Católica) encabezaron las valoraciones SofaScore 2026."
    },
    {
      id: "sf_2",
      category: "SofaScore · Liga 2026",
      difficulty: "2026",
      question: "¿Qué guardameta lideró las vallas invictas en la Liga de Primera 2026 con 12 arcos en cero (23 goles recibidos en 29 PJ) y fue héroe en la final de Copa Chile?",
      options: ["Brayan Cortés", "Ignacio González", "Gabriel Castellón", "Sebastián Pérez"],
      correct: 2,
      fact: "Gabriel Castellón (Universidad de Chile) fue el arquero menos batido de la Liga 2026 con 12 vallas invictas y luego brilló en los penales de la final de Copa Chile en Rancagua."
    },
    {
      id: "sf_3",
      category: "SofaScore · Copa Chile 2026",
      difficulty: "2026",
      question: "¿Quién terminó como el máximo goleador exclusivo de la Copa Chile 2026 con 9 anotaciones?",
      options: ["Arnaldo Castillo", "Maximiliano Romero", "Brayan Hurtado", "Fernando Zampedri"],
      correct: 1,
      fact: "Maximiliano Romero (Colo-Colo) lideró la tabla de artilleros de la Copa Chile 2026 con 9 tantos, escoltado por Arnaldo Castillo (7 en O'Higgins) y Brayan Hurtado (6 en Antofagasta)."
    },
    {
      id: "sf_4",
      category: "SofaScore · Copa Chile 2026",
      difficulty: "2026",
      question: "En la final de la Copa Chile 2026 en El Teniente de Rancagua (1-1 en los 90 minutos), ¿quiénes anotaron los goles antes del 3-2 en penales de la U?",
      options: [
        "Eduardo Vargas (U) y Javier Correa (CC)",
        "Agustín Arce (23' U) y Arturo Vidal de penal (90+11' CC)",
        "Maximiliano Guerrero (U) y Maximiliano Romero (CC)",
        "Charles Aránguiz (U) y Carlos Palacios (CC)"
      ],
      correct: 1,
      fact: "El juvenil Agustín Arce puso el 1-0 para la U al minuto 23 y Arturo Vidal empató de penal al 90+11', antes de que Universidad de Chile ganara 3-2 en la tanda."
    },
    {
      id: "sf_5",
      category: "SofaScore · Copa Chile 2026",
      difficulty: "2026",
      question: "¿Cuáles fueron los 4 clubes que alcanzaron las semifinales de la Copa Chile 2026 (edición disputada por 32 equipos profesionales)?",
      options: [
        "U. de Chile, Colo-Colo, U. Católica y Cobreloa",
        "U. de Chile, Colo-Colo, Coquimbo Unido y O'Higgins",
        "U. de Chile, Colo-Colo, Everton y Palestino",
        "U. de Chile, U. Católica, Huachipato y Ñublense"
      ],
      correct: 1,
      fact: "Universidad de Chile, Colo-Colo, Coquimbo Unido y O'Higgins protagonizaron las semifinales de la 46.ª edición de la Copa Chile."
    },
    {
      id: "sf_6",
      category: "SofaScore · Primera B 2026",
      difficulty: "2026",
      question: "¿Quién se consagró como el máximo goleador absoluto de la Primera B 2026 con 21 goles llevando a Cobreloa al título?",
      options: ["Diego Arias", "Brayan Hurtado", "Gustavo Gotti", "Sebastián Parada"],
      correct: 2,
      fact: "Gustavo Gotti marcó 21 tantos para el campeón Cobreloa, superando a Diego Arias (17 en Santa Cruz), Brayan Hurtado (15 en Antofagasta) y Manuel López (15 en Copiapó)."
    },
    {
      id: "sf_7",
      category: "SofaScore · Primera B 2026",
      difficulty: "2026",
      question: "¿Qué histórico goleador chileno dirigió como director técnico a San Luis de Quillota para ganar la Liguilla de Ascenso 2026 ante Deportes Antofagasta?",
      options: ["Esteban Paredes", "Humberto 'Chupete' Suazo", "Héctor Tapia", "Miguel Ramírez"],
      correct: 1,
      fact: "Humberto 'Chupete' Suazo asumió como DT de San Luis de Quillota y logró el ascenso tras vencer 2-1 en el global a Deportes Antofagasta en la final de la Liguilla."
    },
    {
      id: "sf_8",
      category: "SofaScore · Primera B 2026",
      difficulty: "2026",
      question: "¿Qué arquero fue el gran héroe de San Luis de Quillota en la final de la Liguilla de Ascenso 2026 al atajar un penal clave a Josepablo Monreal y cerrar con arco en cero?",
      options: ["Fernando Hurtado", "Nicolás Peranic", "Hugo Araya", "Ignacio Silva"],
      correct: 1,
      fact: "Nicolás Peranic detuvo un penal decisivo en la victoria 2-1 en Antofagasta y mantuvo la valla invicta (0-0) en el Lucio Fariña de Quillota."
    },
    {
      id: "sf_9",
      category: "SofaScore · Primera B 2026",
      difficulty: "2026",
      question: "En la tabla regular de la Primera B 2026, ¿qué club tuvo la mejor defensa (28 GC) y mejor diferencia de gol (+26) terminando 3° con 51 puntos?",
      options: ["Santiago Wanderers", "Deportes Antofagasta", "San Marcos de Arica", "Magallanes"],
      correct: 1,
      fact: "Deportes Antofagasta finalizó 3° con 51 puntos (empatado en puntaje con Wanderers, 4°), registrando la valla menos batida de la B con 28 goles en contra."
    },
    {
      id: "sf_10",
      category: "SofaScore · Primera B 2026",
      difficulty: "2026",
      question: "¿Qué dos tradicionales clubes de Primera División disputaron la Primera B 2026 terminando 9° (42 pts) y 10° (39 pts) sin lograr entrar a la Liguilla?",
      options: [
        "Unión Española y Deportes Iquique",
        "Palestino y Audax Italiano",
        "Huachipato y Cobresal",
        "Everton y O'Higgins"
      ],
      correct: 0,
      fact: "Unión Española quedó 9° con 42 puntos (fuera de la Liguilla apenas por diferencia de gol detrás de Copiapó) y Deportes Iquique terminó 10° con 39 unidades."
    },
    {
      id: "sf_11",
      category: "SofaScore · Liga 2026",
      difficulty: "2026",
      question: "En la Liga de Primera 2026, además de Zampedri (30) y Correa (18), ¿qué delantero de Colo-Colo alcanzó los 11 goles en liga (además de ser goleador de Copa Chile con 9)?",
      options: ["Guillermo Paiva", "Maximiliano Romero", "Damián Pizarro", "Marcos Bolados"],
      correct: 1,
      fact: "Maximiliano Romero aportó 11 goles en la Liga de Primera 2026 y 9 goles en la Copa Chile 2026, redondeando 20 conquistas entre ambos torneos."
    },
    {
      id: "sf_12",
      category: "SofaScore · Liga 2026",
      difficulty: "2026",
      question: "¿Qué equipo de la Liga de Primera 2026 terminó como 'rey del empate' con 12 igualdades en 30 partidos, clasificando 7° a Copa Sudamericana?",
      options: ["Audax Italiano", "Ñublense", "Deportes La Serena", "Everton CD"],
      correct: 2,
      fact: "Deportes La Serena empató 12 de sus 30 encuentros (10G, 12E, 8P), sumando 42 puntos para quedarse con el 7° lugar y el último cupo a Copa Sudamericana."
    },
    // ==================== PIZARRA TÁCTICA: 4-1-4-1 · 3-5-2 · 3-4-3 ====================
    {
      id: "tac_1",
      category: "Pizarra Táctica · 4-1-4-1",
      difficulty: "tactics",
      question: "¿Cuál es la principal diferencia estructural entre la formación 4-1-4-1 y un 4-5-1 tradicional?",
      options: [
        "El escalonamiento del mediocampo gracias al pivote único (#6) situado entre las dos líneas de cuatro",
        "Que el 4-1-4-1 juega con tres defensas centrales y dos líberos",
        "Que el 4-1-4-1 utiliza dos delanteros centros fijos en el área",
        "Que en el 4-1-4-1 no existen laterales defensivos"
      ],
      correct: 0,
      fact: "A diferencia de la línea plana de cinco volantes del 4-5-1, el 4-1-4-1 ubica un mediocampista defensivo (pivote único o #6) protegiendo el espacio entre la zaga de cuatro y la línea de cuatro mediocampistas."
    },
    {
      id: "tac_2",
      category: "Pizarra Táctica · 4-1-4-1",
      difficulty: "tactics",
      question: "Cuando un equipo que parte en un 4-1-4-1 mantiene la posesión y ataca de forma prolongada, ¿en qué esquema suele transformarse naturalmente?",
      options: [
        "En un 4-3-3 (o 3-2-4-1 si un lateral se cierra como segundo pivote)",
        "En un 5-4-1 de bloque bajo",
        "En un 4-4-2 en rombo sin jugadores de banda",
        "En un 5-3-2 sin extremos"
      ],
      correct: 0,
      fact: "Al asegurar la posesión, los centrocampistas de banda del 4-1-4-1 se proyectan como extremos para formar un 4-3-3, o un lateral pasa al medio junto al pivote creando un 3-2-4-1."
    },
    {
      id: "tac_3",
      category: "Pizarra Táctica · 4-1-4-1",
      difficulty: "tactics",
      question: "Históricamente, ¿qué selección campeona del mundo en 1958 es considerada pionera del 4-3-3 (del cual deriva el repliegue defensivo 4-1-4-1) al transformar su 4-2-4?",
      options: ["Brasil", "Alemania Federal", "Hungría", "Italia"],
      correct: 0,
      fact: "Brasil en el Mundial de Suecia 1958 convirtió su 4-2-4 en el primer 4-3-3 real; con el tiempo, el repliegue de los extremos sin balón dio origen a la estructura defensiva 4-1-4-1."
    },
    {
      id: "tac_4",
      category: "Pizarra Táctica · 4-1-4-1",
      difficulty: "tactics",
      question: "En el Manchester City de Pep Guardiola antes de contar con Erling Haaland, ¿qué recurso usaba en su 4-1-4-1 inicial con jugadores como Foden, Gündogan o Sterling arriba?",
      options: [
        "Un falso nueve que descendía para generar superioridad en el medio mientras volantes de banda e interiores atacaban el espacio",
        "Dos delanteros tanques fijos para jugar solo al pelotazo largo",
        "Un líbero detrás de cinco defensores centrales",
        "Dejar a los laterales sin cruzar jamás la mitad de la cancha"
      ],
      correct: 0,
      fact: "Guardiola partía de un 4-1-4-1 con falso nueve y volantes de banda más retrasados para dominar el mediocampo; cuando el falso 9 conectaba, extremos e interiores rompían en profundidad."
    },
    {
      id: "tac_5",
      category: "Pizarra Táctica · 4-1-4-1",
      difficulty: "tactics",
      question: "En el Real Madrid de Carlo Ancelotti, cuando su 4-3-3 se replegaba en bloque 4-1-4-1 en noches europeas, ¿qué jugador solía tener licencia para quedarse más descolgado arriba y lanzar contragolpes?",
      options: ["Vinícius Júnior", "Casemiro", "Toni Kroos", "Dani Carvajal"],
      correct: 0,
      fact: "En el bloque 4-1-4-1 de Ancelotti, Vinícius por la izquierda gozaba de libertad para mantenerse más adelantado listo para castigar al contraataque mientras el resto del mediocampo basculaba."
    },
    {
      id: "tac_6",
      category: "Pizarra Táctica · 4-1-4-1",
      difficulty: "tactics",
      question: "¿Cuál es una de las principales desventajas tácticas de defender profundo en un sistema 4-1-4-1?",
      options: [
        "El único delantero centro puede quedar aislado y en inferioridad numérica al iniciar un contraataque directo",
        "El espacio frente a los defensas centrales queda totalmente vacío sin ningún mediocampista",
        "No existen jugadores para cubrir las bandas junto a los laterales",
        "Obliga a jugar sin arquero líbero"
      ],
      correct: 0,
      fact: "Al tener los volantes de banda hundidos ayudando a sus laterales, el único delantero centro del 4-1-4-1 puede quedar aislado en transiciones largas si los interiores no llegan rápido en apoyo."
    },
    {
      id: "tac_7",
      category: "Pizarra Táctica · 4-1-4-1",
      difficulty: "tactics",
      question: "En el Tottenham de José Mourinho, ¿qué ocurría a menudo cuando su pivote del 4-1-4-1 mantenía contacto ultra estrecho con los zagueros en bloque bajo?",
      options: [
        "Se incrustaba entre los centrales formando en la práctica una línea defensiva de cinco (o hasta seis) jugadores",
        "Pasaba a jugar como extremo derecho permanente",
        "Dejaba mano a mano a sus dos centrales en mitad de cancha",
        "Cambiaba a un 3-4-3 en rombo al estilo Cruyff"
      ],
      correct: 0,
      fact: "Mourinho pedía a su pivote proteger tan cerca a los centrales en su 4-1-4-1 que por momentos el bloque bajo terminaba formando una línea de cinco o seis defensores mientras un interior tapaba el carril central."
    },
    {
      id: "tac_8",
      category: "Pizarra Táctica · 3-5-2",
      difficulty: "tactics",
      question: "¿Qué entrenador consagró mundialmente el sistema 3-5-2 al ganar la Copa del Mundo de México 1986 con Argentina?",
      options: ["Carlos Salvador Bilardo", "César Luis Menotti", "Arrigo Sacchi", "Rinus Michels"],
      correct: 0,
      fact: "Carlos Bilardo revolucionó los Mundiales en México 1986 implantando el 3-5-2 con tres zagueros, dos carrileros, tres volantes centrales y Maradona suelto junto a Valdano en ataque (sistema también trabajado en Europa por Miroslav Blažević)."
    },
    {
      id: "tac_9",
      category: "Pizarra Táctica · 3-5-2",
      difficulty: "tactics",
      question: "En el sistema 3-5-2, ¿qué rol soporta la mayor exigencia física del equipo al ser el único responsable de dar amplitud a toda la banda tanto en ataque como en defensa?",
      options: ["Los dos carrileros", "El defensa central líbero", "El segundo delantero", "El pivote posicional"],
      correct: 0,
      fact: "Sin extremos ni laterales clásicos detrás, los dos carrileros del 3-5-2 deben recorrer los 100 metros de su banda: proyectarse como extremos con balón y bajar a formar línea de cinco (5-3-2) sin balón."
    },
    {
      id: "tac_10",
      category: "Pizarra Táctica · 3-5-2",
      difficulty: "tactics",
      question: "¿Qué gran ventaja numérica ofrece el 3-5-2 en la primera fase de salida de balón frente a un rival que presiona con dos delanteros (como un 4-4-2)?",
      options: [
        "Superioridad 3 contra 2 gracias a sus tres defensas centrales",
        "Superioridad 4 contra 1 con sus cuatro laterales",
        "Dos extremos pegados a los banderines de córner en campo propio",
        "Un doble enganche detrás del arquero"
      ],
      correct: 0,
      fact: "Los tres centrales del 3-5-2 generan un 3 contra 2 natural ante la presión de dos puntas rivales, permitiendo que uno de los centrales exteriores conduzca limpio hacia el mediocampo."
    },
    {
      id: "tac_11",
      category: "Pizarra Táctica · 3-5-2",
      difficulty: "tactics",
      question: "¿Cómo se denomina la variante del 3-5-2 muy utilizada por Antonio Conte en Juventus e Inter, donde el mediocampo forma un triángulo invertido con un regista/pivote atrás y dos interiores llegadores?",
      options: ["3-1-4-2", "3-4-1-2", "4-1-4-1", "4-2-2-2"],
      correct: 0,
      fact: "En el 3-1-4-2 de Conte, un pivote organizador (#6) se ubica delante de los tres centrales mientras dos interiores con gran llegada se alinean a la altura de los dos carrileros detrás de la dupla de ataque."
    },
    {
      id: "tac_12",
      category: "Pizarra Táctica · 3-5-2",
      difficulty: "tactics",
      question: "¿En qué variante del 3-5-2 (empleada por técnicos como Gasperini o Van Gaal) se juega con doble pivote y un mediapunta o enganche (#10) justo detrás de los dos delanteros?",
      options: ["3-4-1-2", "3-1-4-2", "5-4-1", "4-3-3"],
      correct: 0,
      fact: "El 3-4-1-2 arma el triángulo del mediocampo con el vértice hacia arriba: dos pivotes dan equilibrio detrás para liberar a un #10 conectado directamente con los dos puntas."
    },
    {
      id: "tac_13",
      category: "Pizarra Táctica · 3-5-2",
      difficulty: "tactics",
      question: "¿Cómo suele vulnerar un equipo con 4-3-3 a un rival plantado en 3-5-2 durante las transiciones?",
      options: [
        "Atacando con extremos el espacio libre a la espalda de los carrileros y haciendo cambios de orientación rápidos de banda a banda",
        "Acumulando los 11 jugadores en el círculo central sin abrir la cancha",
        "Retirando a sus extremos para jugar solo con pelotazos frontales al central líbero",
        "Dejando un solo volante contra los tres mediocampistas del 3-5-2"
      ],
      correct: 0,
      fact: "El punto débil clásico del 3-5-2 son los costados a la espalda de sus carrileros: los extremos de un 4-3-3 fijan o desbordan esas zonas y los cambios de frente obligan al bloque a bascular largas distancias."
    },
    {
      id: "tac_14",
      category: "Pizarra Táctica · 3-5-2",
      difficulty: "tactics",
      question: "En fase defensiva sin balón, ¿en qué dibujo se convierte habitualmente el 3-5-2 para proteger su propio campo?",
      options: [
        "En un 5-3-2 al replegarse ambos carrileros a la línea de los tres centrales",
        "En un 4-2-4 dejando cuatro delanteros descolgados",
        "En un 2-3-5 de presión ultra alta",
        "En un 4-1-4-1 con cuatro zagueros fijos"
      ],
      correct: 0,
      fact: "Cuando el rival progresa, los dos carrileros del 3-5-2 descienden a los costados de los tres centrales conformando una muralla de cinco defensores (5-3-2) respaldada por tres volantes internos."
    },
    {
      id: "tac_15",
      category: "Pizarra Táctica · 3-4-3",
      difficulty: "tactics",
      question: "¿Qué entrenador conquistó la Premier League 2016-17 con el Chelsea tras cambiar en pleno torneo a un 3-4-3 que se volvió referencia mundial?",
      options: ["Antonio Conte", "Arsène Wenger", "Rafael Benítez", "Claudio Ranieri"],
      correct: 0,
      fact: "Tras caer ante el Arsenal en septiembre de 2016, Antonio Conte pasó al 3-4-3 (con Victor Moses y Marcos Alonso de carrileros, Kanté-Matić en el doble pivote y Hazard-Diego Costa-Pedro arriba), encadenando 13 triunfos seguidos rumbo al título."
    },
    {
      id: "tac_16",
      category: "Pizarra Táctica · 3-4-3",
      difficulty: "tactics",
      question: "¿A qué se refiere el concepto táctico de 'amplitud en dos niveles' en la estructura ofensiva del 3-4-3?",
      options: [
        "A que los extremos dan amplitud alta (o atacan intervalos) mientras los carrileros aportan amplitud media, sumando 5 jugadores en ataque",
        "A que dos arqueros juegan adelantados en mitad de cancha",
        "A que los tres centrales suben como extremos por la misma banda",
        "A jugar sin ningún futbolista cerca de las líneas laterales"
      ],
      correct: 0,
      fact: "En el 3-4-3 convergen tres delanteros más dos carrileros (cinco atacantes), obligando a la defensa rival a vigilar dos alturas distintas por fuera y abriendo pasillos interiores."
    },
    {
      id: "tac_17",
      category: "Pizarra Táctica · 3-4-3",
      difficulty: "tactics",
      question: "¿Cuál es el principal riesgo en el centro del campo de un 3-4-3 plano frente a sistemas como el 4-3-3 o el 4-1-4-1?",
      options: [
        "Solo cuenta con dos mediocampistas centrales puros (doble pivote), pudiendo quedar en inferioridad numérica 2 contra 3 en la zona media",
        "No tiene delanteros para presionar la salida de los centrales rivales",
        "Carece de defensores centrales para despejar centros laterales",
        "No puede transformarse en línea de cinco al defender"
      ],
      correct: 0,
      fact: "Al destinar tres hombres arriba, tres centrales atrás y dos carrileros por fuera, el 3-4-3 deja solo dos mediocentros puros, quienes deben ser todoterreno para no ser superados 3v2 por dentro."
    },
    {
      id: "tac_18",
      category: "Pizarra Táctica · 3-4-3",
      difficulty: "tactics",
      question: "En fase defensiva de bloque medio o bajo, ¿en qué formación suele transformarse el 3-4-3 cuando bajan los carrileros y se repliegan los dos extremos?",
      options: ["5-4-1 (o 5-2-3 si los extremos se mantienen altos para presionar)", "4-4-2 en rombo", "4-1-2-1-2", "3-1-4-2"],
      correct: 0,
      fact: "Sin balón, los carrileros del 3-4-3 retroceden a la zaga formando línea de cinco y los dos extremos descienden a los costados del doble pivote para configurar un sólido 5-4-1 (o un 5-2-3 de espera y contragolpe)."
    },
    {
      id: "tac_19",
      category: "Pizarra Táctica · 3-4-3",
      difficulty: "tactics",
      question: "¿Qué leyenda de los banquillos popularizó en el FC Barcelona la variante ultra ofensiva del 3-4-3 con mediocampo en rombo (diamante) para dominar la posesión?",
      options: ["Johan Cruyff", "Helenio Herrera", "Fabio Capello", "Otto Rehhagel"],
      correct: 0,
      fact: "Johan Cruyff utilizó célebremente el 3-4-3 con rombo en el mediocampo (un pivote como Guardiola, dos interiores y un mediapunta detrás de dos extremos abiertos y un 9) en el 'Dream Team' del Barcelona."
    },
    {
      id: "tac_20",
      category: "Pizarra Táctica · Duelos de Sistemas",
      difficulty: "tactics",
      question: "Además de Antonio Conte, ¿qué entrenador alemán ganó la UEFA Champions League 2020-21 con el Chelsea utilizando un sistema 3-4-3 / 3-4-2-1 con dos mediapuntas interiores y carrileros profundos?",
      options: ["Thomas Tuchel", "Ottmar Hitzfeld", "Felix Magath", "Jupp Heynckes"],
      correct: 0,
      fact: "Thomas Tuchel conquistó la Champions League 2021 con el Chelsea empleando un 3-4-2-1 (variante del 3-4-3) con Reece James y Ben Chilwell como carrileros, Jorginho-Kanté en el doble pivote y dos mediapuntas detrás de Havertz/Werner."
    },
    // ==================== 3-4-3 COMPLETO · 3-4-2-1 (XABI ALONSO) · 3-2-4-1 · POSTECOGLOU ====================
    {
      id: "tac_21",
      category: "Pizarra Táctica · Orígenes W-M & 3-2-4-1",
      difficulty: "tactics",
      question: "¿De qué histórica formación de los años 30 (popularizada por Herbert Chapman en el Arsenal tras el cambio en la regla del fuera de juego) derivan las líneas de tres defensores del 3-4-3 y el moderno 3-2-4-1?",
      options: ["La formación W-M", "El Catenaccio 1-4-4-1", "La Pirámide 2-3-5", "El 4-4-2 inglés de los 90"],
      correct: 0,
      fact: "La formación W-M de Herbert Chapman en el Arsenal (década de 1930) fue el primer sistema en consolidar una línea de tres defensores detrás de un cuadrado de cuatro mediocampistas, exactamente la estructura del 3-2-4-1 actual."
    },
    {
      id: "tac_22",
      category: "Pizarra Táctica · 3-4-3",
      difficulty: "tactics",
      question: "En la selección de Inglaterra de Gareth Southgate cuando jugaba 3-4-3, ¿qué lateral velocísimo solía ubicarse como central derecho para cubrir las transiciones a espaldas del carrilero?",
      options: ["Kyle Walker", "Luke Shaw", "Trent Alexander-Arnold", "Ben Chilwell"],
      correct: 0,
      fact: "Gareth Southgate utilizó frecuentemente a Kyle Walker como central por la derecha en su línea de tres para aprovechar su velocidad de corrección mientras los carrileros se proyectaban a centrar."
    },
    {
      id: "tac_23",
      category: "Pizarra Táctica · 3-4-3",
      difficulty: "tactics",
      question: "¿Qué entrenador portugués hizo famoso su 3-4-3 bajo el lema 'no hay plan B' en el Sporting de Lisboa y Manchester United, mutando a 3-2-5 con balón y 5-2-3 sin balón?",
      options: ["Rúben Amorim", "Fernando Santos", "Carlos Queiroz", "Jorge Jesus"],
      correct: 0,
      fact: "Rúben Amorim convirtió el 3-4-3 (que ataca en 3-2-5 y se repliega en 5-2-3 con carrileros protagónicos) en su sello innegociable desde el Sporting de Lisboa hasta el Manchester United."
    },
    {
      id: "tac_24",
      category: "Pizarra Táctica · 3-4-3",
      difficulty: "tactics",
      question: "En qué histórico partido de Champions League recurrió Luis Enrique a un 3-4-3 ultra ofensivo en el FC Barcelona, cerrando a Messi y Neymar por dentro para completar una remontada épica?",
      options: ["El 6-1 ante el Paris Saint-Germain (2017)", "La final 3-1 ante Manchester United (2011)", "El 4-0 ante Bayern Múnich (2009)", "La final ante Arsenal en París (2006)"],
      correct: 0,
      fact: "Luis Enrique pasó del 4-3-3 a un audaz 3-4-3 con Messi y Neymar en zonas interiores e Iniesta/Rakitić proyectados, estructura clave para lograr la histórica remontada 6-1 sobre el PSG."
    },
    {
      id: "tac_25",
      category: "Pizarra Táctica · 3-4-2-1 (Xabi Alonso)",
      difficulty: "tactics",
      question: "En el Bayer Leverkusen campeón invicto de Xabi Alonso, ¿en qué estructura exacta se transformaba su 3-4-2-1 durante la fase de salida e iniciación con balón?",
      options: [
        "En un 3-2-5 (3 centrales + doble pivote Xhaka-Palacios atrás, y 2 carrileros + 2 mediapuntas + 1 punta arriba)",
        "En un 5-4-1 hundido en su propia área",
        "En un 4-4-2 clásico con pelotazos largos a las bandas",
        "En un 2-3-5 donde los tres centrales subían al área rival"
      ],
      correct: 0,
      fact: "En cuanto iniciaba jugada, el 3-4-2-1 de Xabi Alonso mutaba a 3-2-5: tres centrales y el doble pivote (Xhaka-Palacios) aseguraban salida de cinco, mientras Grimaldo, Frimpong, Wirtz, Hofmann y Boniface formaban una línea ofensiva de cinco."
    },
    {
      id: "tac_26",
      category: "Pizarra Táctica · 3-4-2-1 (Xabi Alonso)",
      difficulty: "tactics",
      question: "En el 3-4-2-1 de Xabi Alonso en Leverkusen, ¿cómo se diferenciaban los perfiles ofensivos de sus dos carrileros estrella, Álex Grimaldo y Jeremie Frimpong?",
      options: [
        "Grimaldo trazaba diagonales interiores con gran disparo lejano y balón parado, mientras Frimpong actuaba casi como extremo puro encarando en 1v1 pegado a la cal",
        "Ambos tenían prohibido pasar la mitad de la cancha para quedarse como laterales fijos",
        "Frimpong jugaba de líbero central y Grimaldo de delantero centro cabeceador",
        "Ninguno aportó goles ni asistencias porque solo defendían el segundo palo"
      ],
      correct: 0,
      fact: "Ambos firmaron dobles dígitos en goles y asistencias con roles asimétricos: Grimaldo aparecía por pasillos interiores y tiros libres con gran pegada, mientras Frimpong rompía al espacio por banda derecha como un extremo puro."
    },
    {
      id: "tac_27",
      category: "Pizarra Táctica · 3-4-2-1 (Xabi Alonso)",
      difficulty: "tactics",
      question: "¿Cuál es el rondo de juego de posición característico de los entrenamientos de Xabi Alonso para mecanizar el 'tac-tac-tac' a 1-2 toques y la presión inmediata tras pérdida?",
      options: [
        "4 contra 4 + 3 comodines (superioridad permanente de 7 contra 4)",
        "11 contra 0 sin balón durante 60 minutos",
        "1 contra 1 en toda la cancha con despejes largos",
        "8 arqueros contra 2 delanteros en el círculo central"
      ],
      correct: 0,
      fact: "Alonso entrena rondos de 4 contra 4 más 3 comodines con el equipo poseedor (7v4) para exigir decisiones a 1 o 2 toques ('tac-tac-tac'), búsqueda del hombre libre y cambio de rol instantáneo al perder la pelota."
    },
    {
      id: "tac_28",
      category: "Pizarra Táctica · 3-4-2-1 (Xabi Alonso)",
      difficulty: "tactics",
      question: "En la división vertical del campo en cinco zonas del modelo de Xabi Alonso, ¿por qué los 'pasillos interiores' (donde operaba Florian Wirtz) son tan determinantes?",
      options: [
        "Porque los pases desde el pasillo interior salen en diagonal, aportando profundidad y amplitud a la vez y siendo mucho más difíciles de defender",
        "Porque en los pasillos interiores no aplica la regla del fuera de juego",
        "Porque obligan al arquero rival a salir hasta el mediocampo",
        "Porque solo permiten dar pases hacia atrás a los defensas centrales"
      ],
      correct: 0,
      fact: "Entre la banda y el eje central están los pasillos interiores: operar allí con apoyos escalonados permite filtrar pases diagonales y activar el patrón de pase vertical entre líneas + descarga de cara al tercer hombre."
    },
    {
      id: "tac_29",
      category: "Pizarra Táctica · 3-4-2-1 (Xabi Alonso)",
      difficulty: "tactics",
      question: "Tras su etapa en Bayer Leverkusen y un paso por Real Madrid (donde adaptó defensa de cuatro), ¿a qué club londinense llegó Xabi Alonso en julio de 2026 retomando su estructura de tres centrales?",
      options: ["Chelsea FC", "Fulham FC", "West Ham United", "Crystal Palace"],
      correct: 0,
      fact: "Según la cronología táctica de 2026, tras adaptar línea de cuatro en el Real Madrid en 2025, Xabi Alonso asumió en el Chelsea FC en julio de 2026 retomando su sello de tres centrales, doble pivote y carrileros con llegada interior."
    },
    {
      id: "tac_30",
      category: "Pizarra Táctica · 3-4-2-1",
      difficulty: "tactics",
      question: "En la temporada 2013-14 de la Premier League, ¿qué técnico utilizó una variante innovadora del 3-4-2-1 en el Liverpool juntando a Philippe Coutinho y Adam Lallana/enganches creativos?",
      options: ["Brendan Rodgers", "Roy Hodgson", "Kenny Dalglish", "Gérard Houllier"],
      correct: 0,
      fact: "Además de Conte en Chelsea y Wenger en Arsenal, Brendan Rodgers empleó el 3-4-2-1 en el Liverpool combinando el talento creativo de Coutinho con el despliegue de un segundo mediapunta dinámico."
    },
    {
      id: "tac_31",
      category: "Pizarra Táctica · 3-4-2-1",
      difficulty: "tactics",
      question: "¿Cuál es el 'elefante en la habitación' o riesgo estructural propio del 3-4-2-1 al concentrar 8 de sus 10 jugadores de campo en carriles centrales?",
      options: [
        "La congestión central y falta de anchura si el rival cierra el medio en bloque bajo y controla a los dos carrileros",
        "Que deja el centro del campo completamente vacío sin ningún mediocampista",
        "Que obliga a jugar con cuatro extremos pegados a la raya de cal",
        "Que impide realizar triángulos de pases cortos en salida"
      ],
      correct: 0,
      fact: "Con 3 centrales, doble pivote, dos #10 y un 9 por dentro, un mal espaciado en el 3-4-2-1 puede provocar congestión central y aislar al delantero si el rival corta el suministro de los dos mediapuntas."
    },
    {
      id: "tac_32",
      category: "Pizarra Táctica · Cómo vencer al 3-4-2-1",
      difficulty: "tactics",
      question: "Además de atacar la espalda de sus carrileros, ¿qué rol específico en el mediocampo recomienda la teoría táctica para hacer daño entre líneas a un rival plantado en 3-4-2-1?",
      options: [
        "Un organizador profundo / regista (perfil Jorginho o Thiago) situado entre los delanteros interiores y el doble pivote rival",
        "Un segundo arquero jugando de delantero centro",
        "Eliminar todos los volantes centrales y jugar solo con seis laterales",
        "No dar ningún pase diagonal ni cambio de orientación"
      ],
      correct: 0,
      fact: "Un creador de juego profundo ubicado delante de la propia defensa y entre la línea de presión y el doble pivote del 3-4-2-1 obliga a sus tres atacantes a desgastarse o expone los espacios a los costados de sus dos mediocentros."
    },
    {
      id: "tac_33",
      category: "Pizarra Táctica · 3-2-4-1",
      difficulty: "tactics",
      question: "¿Cómo construye Pep Guardiola el 3-2-4-1 en posesión con el Manchester City partiendo desde una defensa nominal de cuatro zagueros?",
      options: [
        "Adelantando a un defensor central (como John Stones o Akanji) al doble pivote junto a Rodri, mientras los otros tres zagueros cierran línea de tres",
        "Haciendo que el arquero suba como extremo izquierdo permanente",
        "Retrasando a Erling Haaland como líbero detrás de la defensa",
        "Dejando un solo defensor atrás y nueve delanteros en línea"
      ],
      correct: 0,
      fact: "A diferencia de quienes invierten un lateral, Guardiola popularizó subir a un central con gran pie como John Stones junto a Rodri para completar el cuadrado de cuatro volantes centrales (3-2-4-1) mientras Walker, Dias y Aké cerraban atrás."
    },
    {
      id: "tac_34",
      category: "Pizarra Táctica · 3-2-4-1",
      difficulty: "tactics",
      question: "En el Arsenal de Mikel Arteta y el Chelsea de Enzo Maresca, ¿qué movimiento transforma su 4-3-3 o 4-2-3-1 defensivo en un 3-2-4-1 al atacar?",
      options: [
        "Un lateral (como Zinchenko/Lewis-Skelly en Arsenal, o Cucurella/Gusto en Chelsea) se invierte hacia el centro para formar el cuadrado con dos enganches",
        "Ambos extremos bajan a jugar de defensas centrales fijos",
        "El delantero centro se abre al córner para dejar el área sin nadie",
        "Los dos centrales suben como punteros y los laterales quedan de centrales"
      ],
      correct: 0,
      fact: "Arteta invierte a su lateral al doble pivote liberando un segundo #10 junto a Ødegaard, mientras Maresca incluso ha proyectado laterales como Malo Gusto o Cucurella a alturas de mediapunta junto a Cole Palmer."
    },
    {
      id: "tac_35",
      category: "Pizarra Táctica · Cómo vencer al 3-2-4-1",
      difficulty: "tactics",
      question: "¿Qué dibujo táctico han utilizado muchos entrenadores para contrarrestar la salida de un 3-2-4-1, emparejando laterales con extremos, doble pivote con los dos #10 y dos delanteros tapando al doble pivote?",
      options: ["El 4-2-4", "El 5-5-0 sin delanteros", "El 1-1-8", "El 3-1-4-2 sin presión"],
      correct: 0,
      fact: "Un 4-2-4 bloquea los pases cortos hacia el doble pivote del 3-2-4-1 con sus dos puntas, mantiene 2v1 de sus centrales contra el único 9 y obliga al 3-2-4-1 a lanzar pases largos hacia sus extremos aislados en la banda."
    },
    {
      id: "tac_36",
      category: "Pizarra Táctica · Ange Postecoglou",
      difficulty: "tactics",
      question: "Antes de ganar cinco títulos con el Celtic y conquistar la Europa League 2025 con Tottenham, ¿qué dos grandes trofeos ganó Ange Postecoglou con la selección de Australia (2015) y Yokohama F. Marinos (2019)?",
      options: [
        "La primera Copa Asiática en la historia de Australia y la J1 League de Japón tras 15 años de sequía",
        "La Copa América y la Superliga China",
        "La Eurocopa y la K-League de Corea del Sur",
        "La Copa Oro de Concacaf y la MLS Cup"
      ],
      correct: 0,
      fact: "Postecoglou llevó a los Socceroos a ganar su primera Copa de Asia en 2015 mutando del 4-2-3-1 al 4-3-3 de posesión, y luego rompió 15 años sin liga del Yokohama Marinos en Japón (2019) antes de brillar en Celtic y Spurs."
    },
    {
      id: "tac_37",
      category: "Pizarra Táctica · Ange Postecoglou",
      difficulty: "tactics",
      question: "En el Celtic de Ange Postecoglou (que rozó el 70% de posesión en liga), ¿qué rol cumplían sus laterales (Greg Taylor, Alistair Johnston o Juranovic) para dominar el juego y frenar contras?",
      options: [
        "Se cerraban como laterales invertidos en zonas interiores o como segundo pivote junto a Callum McGregor, formando un 3-2-4-1 / 3-3-4 con balón",
        "Se quedaban pegados a su área chica sin cruzar jamás el mediocampo",
        "Jugaban exclusivamente pegados al banderín del córner sin tocar zonas centrales",
        "Cambiaban de puesto con el arquero Joe Hart en cada tiro de esquina"
      ],
      correct: 0,
      fact: "Postecoglou utilizaba laterales invertidos por dentro para multiplicar líneas de pase centrales y formar un doble pivote protector que ahogaba cualquier transición rival tras pérdida."
    },
    {
      id: "tac_38",
      category: "Pizarra Táctica · Unai Emery (3-2-4-1)",
      difficulty: "tactics",
      question: "En el Aston Villa de Unai Emery, ¿cómo pasa el equipo de defender en un 4-4-2 / 4-4-1-1 compacto a atacar en estructura 3-2-4-1?",
      options: [
        "Proyectando al lateral izquierdo (como Lucas Digne) para dar toda la amplitud por banda mientras el volante izquierdo se cierra al cuadrado interior y los otros tres defensas basculan",
        "Sacando a su arquero al mediocampo para formar línea de cinco volantes",
        "Dejando a sus dos delanteros como laterales defensivos",
        "Sin mover a ningún jugador de su posición inicial de 4-4-2"
      ],
      correct: 0,
      fact: "Emery defiende en bloque de cuatro (4-4-2/4-4-1-1), pero al tener el balón adelanta a su lateral izquierdo bien abierto, mete a jugadores como McGinn, Ramsey o Rogers al pasillo interior y desplaza a los otros tres zagueros en línea de tres."
    },
    // ==================== PIZARRA TÁCTICA: 4-4-2 CLÁSICO & 4-4-2 EN ROMBO ====================
    {
      id: "tac_39",
      category: "Pizarra Táctica · Orígenes del 4-4-2",
      difficulty: "tactics",
      question: "¿Qué entrenador soviético del Dinamo de Kiev (fines de los años 60) originó el 4-4-2 moderno al retrasar a los dos extremos del 4-2-4 brasileño a la altura de los mediocentros e introducir una presión organizada?",
      options: ["Viktor Maslov", "Valeriy Lobanovskyi", "Gusztáv Sebes", "Gavriil Kachalin"],
      correct: 0,
      fact: "Viktor Maslov retrasó a los extremos del 4-2-4 para conformar la línea de cuatro mediocampistas del 4-4-2 y desarrolló la presión colectiva organizada, ganando tres ligas soviéticas seguidas con el Dinamo de Kiev."
    },
    {
      id: "tac_40",
      category: "Pizarra Táctica · Historia del 4-4-2",
      difficulty: "tactics",
      question: "¿Cómo apodaron a la selección de Inglaterra de Sir Alf Ramsey campeona del Mundial de 1966 tras prescindir de extremos puros y coronarse con un 4-4-2 / 4-1-3-2 desde cuartos de final?",
      options: ["The Wingless Wonders (Las Maravillas sin Extremos)", "El Fútbol Total", "La Naranja Mecánica", "El Catenaccio de Wembley"],
      correct: 0,
      fact: "Tras salir campeón inglés con el modesto Ipswich Town (1961-62), Alf Ramsey cambió al 4-4-2 sin extremos ortodoxos desde cuartos del Mundial 1966 (con Nobby Stiles, Alan Ball, Martin Peters, Hunt y Hurst), bautizados como 'Wingless Wonders'."
    },
    {
      id: "tac_41",
      category: "Pizarra Táctica · Arrigo Sacchi (4-4-2)",
      difficulty: "tactics",
      question: "En el legendario AC Milan de Arrigo Sacchi (1988-90), ¿qué distancia máxima buscaba mantener entre su línea defensiva y sus delanteros para achicar la cancha con marcaje zonal y trampa del fuera de juego?",
      options: [
        "No más de 15 a 25 metros entre defensa y ataque, eliminando además al líbero",
        "Entre 65 y 80 metros para estirar el campo a lo largo",
        "Dejar siempre dos líberos fijos dentro del área chica",
        "Marcaje individual al hombre por toda la cancha sin línea del offside"
      ],
      correct: 0,
      fact: "Sacchi eliminó el líbero en Italia, impuso marcaje zonal, línea adelantada con trampa del offside y un bloque ultra corto de apenas 15–25 metros entre sus tres líneas del 4-4-2, goleando 4-0 al Steaua en la final europea de 1989."
    },
    {
      id: "tac_42",
      category: "Pizarra Táctica · Leicester 2015-16 (4-4-2)",
      difficulty: "tactics",
      question: "¿Con qué porcentaje promedio de posesión ganó el Leicester City de Claudio Ranieri la Premier League 2015-16 usando un 4-4-2 de contragolpe en 35 de las 38 fechas?",
      options: ["42,4% de posesión (con N'Golo Kanté liderando la liga en entradas e intercepciones)", "71,8% de posesión estilo tiki-taka", "64,5% de posesión con defensa en mitad de cancha", "58,0% de posesión jugando sin delanteros"],
      correct: 0,
      fact: "El Leicester campeón sumó 81 puntos promediando apenas 42,4% de posesión: absorbía en dos líneas de cuatro (4-4-2 / 4-4-1-1), Kanté recuperaba todo (175 entradas y 156 intercepciones) y lanzaban contras letales para Mahrez y Vardy."
    },
    {
      id: "tac_43",
      category: "Pizarra Táctica · Atlético de Simeone (4-4-2)",
      difficulty: "tactics",
      question: "Cuando el Atlético de Madrid de Diego Simeone rompió la hegemonía de Barça y Real Madrid ganando La Liga 2013-14 con su compacto 4-4-2 (90 puntos), ¿cuántos goles recibió en todo el campeonato?",
      options: ["Solo 26 goles en contra en 38 jornadas", "49 goles en contra", "58 goles en contra", "11 goles en contra"],
      correct: 0,
      fact: "Con Courtois; Juanfran, Miranda, Godín, Filipe Luis; Gabi, Tiago, Koke, Arda Turan; David Villa y Diego Costa, el 4-4-2 del 'Cholo' Simeone recibió apenas 26 tantos en 38 fechas para conquistar La Liga."
    },
    {
      id: "tac_44",
      category: "Pizarra Táctica · Ferguson & Wenger (4-4-2)",
      difficulty: "tactics",
      question: "¿Qué dos históricos equipos campeones de Inglaterra consagraron el 4-4-2 al ganar el Triplete europeo de 1999 y la Premier League invicta de 2003-04 ('Los Invencibles'), respectivamente?",
      options: [
        "El Manchester United de Sir Alex Ferguson y el Arsenal de Arsène Wenger",
        "El Chelsea de Mourinho y el Manchester City de Guardiola",
        "El Liverpool de Benítez y el Tottenham de Pochettino",
        "El Leeds United de Bielsa y el Everton de Moyes"
      ],
      correct: 0,
      fact: "Ferguson dominó con su fluido 4-4-2 (Giggs, Beckham, Keane, Yorke-Cole) logrando el Triplete en 1999, mientras Wenger conquistó la Premier 2003-04 sin perder un solo partido con Henry, Bergkamp y Vieira en estructura 4-4-2."
    },
    {
      id: "tac_45",
      category: "Pizarra Táctica · Debilidad del 4-4-2 Plano",
      difficulty: "tactics",
      question: "¿Cuáles son las dos grandes vulnerabilidades estructurales que hicieron perder terreno al 4-4-2 plano frente al 4-3-3 y al 4-2-3-1?",
      options: [
        "La inferioridad numérica central (2 contra 3 volantes) y la falta de escalonamiento, donde un buen pase filtrado puede superar a cuatro jugadores en línea de un golpe",
        "La falta de defensores laterales para cubrir las bandas en bloque bajo",
        "Que solo tiene un delantero aislado contra los dos centrales rivales",
        "Que es imposible presionar o contraatacar con dos líneas de cuatro"
      ],
      correct: 0,
      fact: "En el 4-4-2 plano los dos mediocentros quedan en desventaja 2v3 ante trivotes y, al estar alineados a la misma altura sin un pivote escalonado detrás (como sí tiene el 4-1-4-1), un pase entre líneas rompe toda la fila."
    },
    {
      id: "tac_46",
      category: "Pizarra Táctica · Principios del 4-4-2",
      difficulty: "tactics",
      question: "¿A qué se refería el entrenador inglés Roy Hodgson con su célebre frase 'Al jugar 4-4-2 tienes parejas (twos) por toda la cancha'?",
      options: [
        "A que cada futbolista tiene un socio natural cercano: dos centrales, lateral + volante en cada banda, dos mediocentros y dos delanteros",
        "A que todos los partidos terminan empatados 2 a 2",
        "A que solo dos jugadores tienen permitido pasar la mitad de cancha",
        "A que se juega con dos arqueros titulares"
      ],
      correct: 0,
      fact: "La simetría del 4-4-2 organiza el campo en sociedades dobles naturales en cada sector, facilitando las coberturas en banda (donde rara vez el lateral queda en inferioridad) y las combinaciones entre los dos puntas."
    },
    {
      id: "tac_47",
      category: "Pizarra Táctica · Variantes del 4-4-2",
      difficulty: "tactics",
      question: "En la Premier League moderna, ¿cómo se diferenciaba el 4-4-2 de Ralph Hasenhüttl (Southampton) respecto al 4-4-2 de Sean Dyche (Burnley)?",
      options: [
        "Hasenhüttl aplicaba una presión alta agresiva curvada con salto del volante cercano, mientras Dyche esperaba en bloque medio/bajo buscando juego directo a dos nueves físicos (como Wood o Barnes)",
        "Dyche jugaba con 75% de posesión y falso nueve, mientras Hasenhüttl ponía cinco arqueros",
        "Ambos jugaban 3-4-3 en rombo sin laterales",
        "Hasenhüttl prohibía presionar en campo rival"
      ],
      correct: 0,
      fact: "El 4-4-2 admite alturas opuestas: Hasenhüttl asfixiaba arriba curvando la presión de sus dos puntas con apoyo del interior cercano, mientras Dyche protegía su campo en dos bancos compactos y atacaba con centros a delanteros dominantes por arriba."
    },
    {
      id: "tac_48",
      category: "Pizarra Táctica · Orígenes del 4-4-2 en Rombo",
      difficulty: "tactics",
      question: "¿Qué dos hitos tácticos de los Mundiales de Chile 1962 e Inglaterra 1966 convergieron para dar origen al sistema 4-4-2 en rombo (diamante)?",
      options: [
        "Mário Zagallo bajando del ataque al mediocampo en Brasil 1962 (como #10) y Nobby Stiles actuando como pivote defensivo fijo (#6) en Inglaterra 1966",
        "El líbero de Italia 1934 y los carrileros de Argentina 1986",
        "La jaula al arquero y el cambio de regla del pase atrás en 1992",
        "El 3-4-3 de Cruyff en 1992 y el 3-4-2-1 de Leverkusen en 2024"
      ],
      correct: 0,
      fact: "En Chile 1962 Zagallo retrocedía para generar superioridad como vértice ofensivo, y en 1966 Nobby Stiles consolidó el pivote único delante de la defensa; la fusión de ambos roles conformó el diamante del 4-4-2."
    },
    {
      id: "tac_49",
      category: "Pizarra Táctica · 4-4-2 en Rombo (Zona 14)",
      difficulty: "tactics",
      question: "En el 4-4-2 en rombo, ¿qué zona clave frente al área rival busca amenazar el mediapunta (#10) mientras los dos delanteros realizan movimientos de 'split strikers' (abriéndose a los costados)?",
      options: ["La Zona 14 (el carril central justo delante de la medialuna del área rival)", "La Zona 1 dentro de su propia área chica", "Los banderines del tiro de esquina propio", "Detrás de la línea de sus propios centrales"],
      correct: 0,
      fact: "Cuando los dos delanteros se dividen hacia los canales exteriores ('split strikers'), arrastran a los centrales rivales y abren la Zona 14 para que el #10 filtre el último pase o irrumpa de frente al arco."
    },
    {
      id: "tac_50",
      category: "Pizarra Táctica · Chileno en el 4-4-2 en Rombo",
      difficulty: "tactics",
      question: "Cuando Massimiliano Allegri transformó el 3-5-2 de la Juventus en un 4-4-2 en rombo en 2014-15 (ganando la Serie A y llegando a la final de Champions), ¿qué futbolista chileno brilló como mediapunta (#10) en la punta del diamante delante de Pirlo, Pogba y Marchisio?",
      options: ["Arturo Vidal", "Alexis Sánchez", "David Pizarro", "Gary Medel"],
      correct: 0,
      fact: "Allegri reemplazó un tercer central por el vértice ofensivo del rombo, ubicando a Arturo Vidal (o Pereyra) como #10 presionador y llegador detrás de Carlos Tévez y Álvaro Morata, con Pirlo en la base."
    },
    {
      id: "tac_51",
      category: "Pizarra Táctica · Klopp y el 4-4-2 en Rombo",
      difficulty: "tactics",
      question: "En el Liverpool de Jürgen Klopp, ¿qué atacante brasileño era clave al descolgarse como vértice (#10) para transformar el 4-3-3 en un 4-4-2 en rombo mientras Salah y Mané (o Darwin Núñez) atacaban al espacio?",
      options: ["Roberto Firmino", "Philippe Coutinho", "Richarlison", "Gabriel Jesus"],
      correct: 0,
      fact: "Roberto Firmino descendía al mediocampo formando la punta de un 4-4-2 en rombo, liberando las diagonales goleadoras de Salah/Mané (o la dupla Salah-Darwin Núñez) mientras Alexander-Arnold y Robertson daban toda la amplitud."
    },
    {
      id: "tac_52",
      category: "Pizarra Táctica · Presión en el 4-4-2 en Rombo",
      difficulty: "tactics",
      question: "A diferencia del 4-4-2 plano (que suele orientar al rival hacia las bandas), ¿hacia dónde fuerzan la presión los dos delanteros de un 4-4-2 en rombo cuando no tienen el balón?",
      options: [
        "De afuera hacia adentro, atrayendo al rival hacia una trampa de presión central donde esperan los cuatro volantes del diamante",
        "Hacia su propio arquero dejando libre todo el círculo central",
        "No presionan nunca porque bajan como laterales",
        "Solo marcan los saques de banda en campo propio"
      ],
      correct: 0,
      fact: "Como el rombo concentra cuatro mediocampistas por dentro (#10 sobre el pivote rival, dos #8 en pasillos interiores y un #6 delante de los centrales), los dos puntas presionan de fuera hacia dentro para activar una trampa central."
    },
    {
      id: "tac_53",
      category: "Pizarra Táctica · Debilidad del 4-4-2 en Rombo",
      difficulty: "tactics",
      question: "¿Cuál es el principal punto débil del 4-4-2 en rombo que los rivales buscan castigar en transiciones y ataques posicionales?",
      options: [
        "La falta de amplitud natural, que expone a sus laterales a sufrir superioridades 2 contra 1 en las bandas",
        "La inferioridad numérica en el círculo central frente a un 4-4-2 plano",
        "Tener un solo delantero en el área contra tres centrales",
        "No contar con ningún pivote defensivo delante de los centrales"
      ],
      correct: 0,
      fact: "Sin extremos ni volantes de banda puros, toda la anchura del 4-4-2 en rombo recae en los laterales, dejando pasillos exteriores libres para transiciones rivales y situaciones de 2v1 contra los defensores de banda."
    },
    {
      id: "tac_54",
      category: "Pizarra Táctica · Brighton de Graham Potter",
      difficulty: "tactics",
      question: "En el Brighton de Graham Potter cuando empleaba el 4-4-2 en rombo, ¿cómo se combinaban los 'split strikers' (Welbeck y Maupay) con laterales ofensivos como Marc Cucurella o Tariq Lamptey?",
      options: [
        "Los dos delanteros se abrían arrastrando a los centrales hacia las bandas para liberar carriles por donde irrumpían los mediocampistas y laterales",
        "Los laterales quedaban fijos en su área sin pasar nunca la línea media",
        "Welbeck jugaba de pivote defensivo y Cucurella de arquero líbero",
        "Jugaban exclusivamente al pelotazo frontal sin usar las bandas"
      ],
      correct: 0,
      fact: "Potter dividía a Welbeck y Maupay hacia afuera para estirar a los zagueros rivales, creando pasillos libres que eran atacados en velocidad por sus interiores y por laterales profundos como Cucurella y Lamptey."
    },
    {
      id: "tac_55",
      category: "Pizarra Táctica · Errores en el 4-4-2",
      difficulty: "tactics",
      question: "Según los manuales de entrenamiento del 4-4-2 clásico, ¿cuál es el 'Error #1' más frecuente de los entrenadores respecto al desgaste físico del sistema?",
      options: [
        "Subestimar el enorme desgaste físico de los volantes/interiores de banda, que deben defender con su lateral y ser la vía de amplitud y centros en ataque",
        "Creer que los arqueros corren más kilómetros que los mediocentros",
        "Hacer que los dos centrales suban como extremos los 90 minutos",
        "Entrenar la coordinación de la dupla de delanteros en situaciones de 2 contra 2"
      ],
      correct: 0,
      fact: "En el 4-4-2 los interiores o volantes de banda cumplen un doble rol agotador: auxiliar siempre al lateral ante extremos rivales y proyectarse para centrar o romper en contragolpe."
    },
    // ==================== PIZARRA TÁCTICA: 4-2-3-1 & 4-3-3 (20 JUGADAS) ====================
    {
      id: "tac_56",
      category: "Pizarra Táctica · Orígenes del 4-2-3-1",
      difficulty: "tactics",
      question: "¿Qué entrenador español (posteriormente asistente de Pep Guardiola en el Manchester City) es reconocido como uno de los grandes pioneros en introducir el 4-2-3-1 con presión alta desde su etapa en la Cultural Leonesa?",
      options: ["Juanma Lillo", "Vicente del Bosque", "Luis Aragonés", "Javier Clemente"],
      correct: 0,
      fact: "Juan Manuel 'Juanma' Lillo revolucionó los esquemas en España a fines de los 90 pasando del 4-4-2 al 4-2-3-1 para ocupar entrelíneas y sumar presión alta organizada."
    },
    {
      id: "tac_57",
      category: "Pizarra Táctica · Auge del 4-2-3-1",
      difficulty: "tactics",
      question: "Según el estudio de Mediacoach de LaLiga en 2012/13 (y en los Mundiales 2010 y 2014 ganados por España y Alemania), ¿qué porcentaje de clubes españoles llegó a usar el 4-2-3-1 como sistema principal?",
      options: ["Hasta un 80% de los equipos de LaLiga", "Apenas un 15% de los equipos", "Solo el Real Madrid de Mourinho", "Ningún equipo de Primera División"],
      correct: 0,
      fact: "El 4-2-3-1 dominó la década de 2010: lo usaba hasta el 80% de LaLiga, además de España campeona 2010 (Busquets-Xabi Alonso), el Inter de Mourinho 2010 y Alemania campeona 2014 (Kroos-Schweinsteiger detrás de Özil)."
    },
    {
      id: "tac_58",
      category: "Pizarra Táctica · Salida en el 4-2-3-1",
      difficulty: "tactics",
      question: "En la salida de balón de un 4-2-3-1, ¿por qué los entrenadores piden que el doble pivote (#6 y #8) se ubique escalonado y cuál es su regla defensiva innegociable?",
      options: [
        "Para ofrecer siempre una línea de pase en diagonal (evitando que un salto rival tape a ambos en paralelo) y bajo la regla de que nunca se van los dos al ataque a la vez",
        "Para que ambos suban juntos al área chica rival dejando solos a los centrales",
        "Para no formar nunca un cuadrado con los dos defensas centrales",
        "Para chocar en la misma baldosa con el delantero centro"
      ],
      correct: 0,
      fact: "Los dos centrales y los dos pivotes forman un cuadrado de salida (o salida lavolpiana si uno baja entre centrales), pero deben escalonarse en diagonal y respetar la ley de oro: si el #8 rompe, el #6 guarda vigilancia."
    },
    {
      id: "tac_59",
      category: "Pizarra Táctica · Defensa del 4-2-3-1",
      difficulty: "tactics",
      question: "Cuando un equipo en 4-2-3-1 pierde la posesión, ¿en qué bloque defensivo suele transformarse y cómo se reparten la presión el #9 y el #10?",
      options: [
        "En un 4-4-1-1 (los extremos bajan a la línea de los pivotes), donde el #9 curva su carrera sobre el central con balón y el #10 apaga al mediocentro (#6) rival",
        "En un 2-3-5 dejando cinco atacantes parados en mitad de cancha",
        "En un 5-3-2 donde el #10 baja a jugar de líbero detrás de los centrales",
        "Los dos pivotes se abren a los córners y dejan vacío el carril central"
      ],
      correct: 0,
      fact: "El paso inmediato al 4-4-1-1 es la gran red de seguridad del 4-2-3-1: extremos a la altura del doble pivote, el #10 bloqueando al pivote rival y el #9 orientando la salida hacia la banda."
    },
    {
      id: "tac_60",
      category: "Pizarra Táctica · Vigilancias (4-2-3-1)",
      difficulty: "tactics",
      question: "Cuando un 4-2-3-1 ataca con extremos a pierna cambiada por dentro, ¿en qué consiste la estructura de vigilancia defensiva ('rest defense') denominada 3+2 contra extremos rivales rápidos?",
      options: [
        "Un lateral dobla por fuera mientras el lateral del lado opuesto se queda cerrado junto a los dos centrales (3) respaldados por el doble pivote (2)",
        "Tres arqueros y dos delanteros esperando en el círculo central",
        "Subir a los cuatro defensas al área rival y dejar solo al #10 atrás",
        "Jugar con tres delanteros centros y dos enganches sin mediocentros"
      ],
      correct: 0,
      fact: "Con vigilancia 3+2 (un lateral cerrado + dos centrales + los dos pivotes detrás de la línea del balón), el equipo ataca con cinco hombres manteniendo blindada la transición defensiva."
    },
    {
      id: "tac_61",
      category: "Pizarra Táctica · Hansi Flick (4-2-3-1)",
      difficulty: "tactics",
      question: "En el 4-2-3-1 de Hansi Flick en el FC Barcelona, ¿cuál es su principio geométrico de partida y cuál es el detonante colectivo de su trampa sistemática del fuera de juego?",
      options: [
        "Adelantar la defensa hasta mitad de cancha para comprimir el juego en ~30 metros, dando un central la voz de mando para salir en bloque cuando el pasador rival baja la cabeza",
        "Hundir a los cuatro defensas dentro del área chica propia durante los 90 minutos",
        "Hacer que cada defensor tire el fuera de juego por su cuenta sin mirarse",
        "Renunciar a presionar al poseedor del balón para dejarlo lanzar pelotazos cómodos"
      ],
      correct: 0,
      fact: "A diferencia de Klopp (donde la línea alta nace de la presión tras pérdida), en Flick la línea adelantada en mitad de cancha es el punto de partida para achicar el campo a 30m, sostenida por presión asfixiante, centrales veloces y arquero-líbero."
    },
    {
      id: "tac_62",
      category: "Pizarra Táctica · Bayern de Flick (4-2-3-1)",
      difficulty: "tactics",
      question: "En el Bayern Múnich de Hansi Flick campeón de la Champions 2019/20 (que goleó 8-2 al Barcelona), ¿qué rol cumplía Thomas Müller detrás de Robert Lewandowski en el 4-2-3-1?",
      options: [
        "Un mediapunta móvil que rompía incluso más allá de Lewandowski, atacaba el área e intercambiaba posiciones con Gnabry, Coman o Perišić",
        "Un pivote defensivo fijo incrustado entre los dos centrales",
        "Un lateral izquierdo encargado de marcar la banda toda la noche",
        "Un líbero barredor detrás de Thiago Alcántara"
      ],
      correct: 0,
      fact: "Con Thiago marcando el ritmo junto a Goretzka o Kimmich y Pavard-Davies proyectados, el movimiento indetectable de Thomas Müller alrededor y por delante de Lewandowski destrozó las defensas europeas."
    },
    {
      id: "tac_63",
      category: "Pizarra Táctica · Klopp BVB & Arne Slot (4-2-3-1)",
      difficulty: "tactics",
      question: "¿En qué dibujo ultra ofensivo se transformaba en cancha el 4-2-3-1 de 'gegenpressing' del Borussia Dortmund bicampeón de Jürgen Klopp (con Lewandowski, Götze, Reus y Błaszczykowski)?",
      options: [
        "En un 2-2-6 al proyectarse ambos laterales y cerrarse los extremos junto al 9 y el 10, quedando 2 centrales y el doble pivote en vigilancia",
        "En un 5-4-1 de repliegue pasivo",
        "En un 4-5-1 sin laterales ofensivos",
        "En un 1-4-4-1 con líbero clásico"
      ],
      correct: 0,
      fact: "El Dortmund de Klopp volcaba seis atacantes con gegenpressing furioso (2-2-6), tradición del 4-2-3-1 que años después entrenadores como Arne Slot en Liverpool (con Gravenberch y Mac Allister) adaptaron con pases rápidos y control."
    },
    {
      id: "tac_64",
      category: "Pizarra Táctica · Pochettino & Southgate (4-2-3-1)",
      difficulty: "tactics",
      question: "En el Tottenham de Mauricio Pochettino armado en 4-2-3-1, ¿qué mediapunta irrumpía constantemente superando la línea de Harry Kane mientras Eriksen caía de banda al centro y Dier-Dembélé blindaban el eje?",
      options: ["Dele Alli", " Moussa Sissoko", "Victor Wanyama", "Hugo Lloris"],
      correct: 0,
      fact: "Dele Alli atacaba el espacio más allá de Harry Kane como segundo goleador, Son amenazaba en transición, Eriksen organizaba entre líneas y Walker-Rose aportaban toda la amplitud exterior."
    },
    {
      id: "tac_65",
      category: "Pizarra Táctica · Comparativa 4-2-3-1 vs 4-3-3",
      difficulty: "tactics",
      question: "Estructuralmente, ¿cuál es la diferencia exacta en el triángulo del mediocampo entre un 4-2-3-1 y un 4-3-3 clásico?",
      options: [
        "El triángulo está invertido: el 4-2-3-1 usa dos pivotes atrás y un #10 adelante, mientras el 4-3-3 usa un solo pivote (#6) atrás y dos interiores (#8) adelante",
        "El 4-2-3-1 juega con cuatro mediocentros defensivos y ningún atacante de banda",
        "El 4-3-3 juega con tres defensas centrales y dos líberos",
        "No existe ninguna diferencia en la posición de los mediocampistas"
      ],
      correct: 0,
      fact: "Ambos suman tres volantes centrales, pero con el triángulo invertido: el 4-2-3-1 protege mejor la zona delante de los centrales con doble pivote, mientras el 4-3-3 instala dos interiores entre líneas."
    },
    {
      id: "tac_66",
      category: "Pizarra Táctica · Orígenes del 4-3-3",
      difficulty: "tactics",
      question: "Tras los antecedentes de Brasil 1962 (Zagallo) e Inglaterra 1966, ¿qué escuela de los años 70 liderada por Rinus Michels, Ștefan Kovács y Johan Cruyff convirtió el 4-3-3 en el plano del 'Fútbol Total'?",
      options: [
        "El Ajax de Ámsterdam y la selección de los Países Bajos (cuyo ADN Cruyff llevó luego a La Masia del FC Barcelona)",
        "El Catenaccio del Inter de Helenio Herrera",
        "El Wimbledon del juego directo inglés",
        "La selección de Grecia campeona de 2004"
      ],
      correct: 0,
      fact: "Michels y Cruyff usaron la geometría de triángulos del 4-3-3 en el Ajax y Países Bajos para el intercambio fluido de posiciones (Totaalvoetbal), semilla directa del Juego de Posición de Pep Guardiola."
    },
    {
      id: "tac_67",
      category: "Pizarra Táctica · Chileno en el 4-3-3 de Guardiola",
      difficulty: "tactics",
      question: "En el 4-3-3 del FC Barcelona de Pep Guardiola, ¿qué delantero chileno era utilizado bien abierto en banda para fijar a la línea defensiva rival y abrir los pasillos interiores a Xavi, Iniesta y al Falso 9 Lionel Messi?",
      options: ["Alexis Sánchez", "Iván Zamorano", "Carlos Caszely", "Humberto Suazo"],
      correct: 0,
      fact: "Tal como destaca Coaches' Voice, extremos abiertos y profundos como Alexis Sánchez, Pedro o David Villa estiraban y fijaban a los cuatro defensas rivales para que Xavi, Iniesta y Messi dominaran por dentro."
    },
    {
      id: "tac_68",
      category: "Pizarra Táctica · Barça vs Liverpool en 4-3-3",
      difficulty: "tactics",
      question: "¿Cómo se diferenciaba el tridente y la amplitud del 4-3-3 de Jürgen Klopp en Liverpool (campeón Champions 2019) respecto al 4-3-3 clásico de extremos pegados a la cal?",
      options: [
        "Salah y Mané atacaban cerrados hacia el gol aprovechando el descenso de Firmino (Falso 9), mientras toda la amplitud creativa la daban los laterales Alexander-Arnold y Robertson",
        "Salah y Mané jugaban de laterales defensivos y los centrales tiraban los centros",
        "Firmino jugaba fijo en el área chica sin tocar nunca el mediocampo",
        "Los laterales de Klopp tenían prohibido pasar la mitad de la cancha"
      ],
      correct: 0,
      fact: "Dos equipos que anuncian 4-3-3 pueden atacar de forma opuesta: Klopp cerraba a Salah y Mané como flechas diagonales en el área tras el arrastre de Firmino y convertía a sus dos laterales en los grandes asistentes por banda."
    },
    {
      id: "tac_69",
      category: "Pizarra Táctica · 4-3-3 Asimétrico de Sarri",
      difficulty: "tactics",
      question: "En el recordado 4-3-3 asimétrico del Napoli de Maurizio Sarri, ¿cómo se compensaban ambas bandas entre Insigne-Ghoulam-Hamšík (izquierda) y Callejón-Hysaj (derecha)?",
      options: [
        "Por izquierda Insigne recortaba adentro con doblaje ofensivo de Ghoulam y apoyo de Hamšík, mientras por derecha Callejón daba la amplitud y el lateral Hysaj quedaba más conservador",
        "Los once jugadores atacaban únicamente por el carril central sin tocar las bandas",
        "Ambos laterales subían al área chica dejando un solo defensor atrás",
        "Insigne jugaba de pivote defensivo detrás de los centrales"
      ],
      correct: 0,
      fact: "La asimetría de Sarri evitaba quedar desprotegido en transición: sobrecargaba y rotaba el costado izquierdo (Insigne-Hamšík-Ghoulam), equilibraba con Hysaj atrás por derecha y buscaba diagonales al segundo palo para Callejón."
    },
    {
      id: "tac_70",
      category: "Pizarra Táctica · Roles del 4-3-3 (Mezzala)",
      difficulty: "tactics",
      question: "En la terminología táctica italiana aplicada al trío de mediocampistas del 4-3-3, ¿qué nombre recibe el interior (#8) que parte del centro pero cae y ataca con dinamismo hacia los medios espacios y bandas?",
      options: ["Mezzala", "Libero", "Trequartista fijo", "Catennaciere"],
      correct: 0,
      fact: "Junto al pivote único (#6) que ancla el eje central, los interiores del 4-3-3 operan en los medios espacios (half-spaces); cuando ese #8 rompe con recorrido hacia zonas exteriores y el área se le denomina 'mezzala'."
    },
    {
      id: "tac_71",
      category: "Pizarra Táctica · Geometría del 4-3-3",
      difficulty: "tactics",
      question: "Desde el análisis táctico moderno, ¿qué figura geométrica natural y cuántos carriles verticales ocupa simultáneamente un 4-3-3 bien estructurado en ataque?",
      options: [
        "Genera triángulos de pase constantes (2 a 3 opciones diagonales para el poseedor) y ocupa los 5 carriles verticales (2 bandas, 2 medios espacios y el centro)",
        "Forma líneas rectas paralelas sin ángulos diagonales y ocupa solo 2 carriles",
        "Acumula a los 10 jugadores de campo en un único carril lateral",
        "Elimina los medios espacios para jugar solo de arquero a delantero"
      ],
      correct: 0,
      fact: "La ocupación simultánea de los cinco canales (banda izq., half-space izq., centro, half-space der., banda der.) mediante triángulos permite estirar al máximo cualquier defensa de cuatro."
    },
    {
      id: "tac_72",
      category: "Pizarra Táctica · Salida desde Atrás en 4-3-3",
      difficulty: "tactics",
      question: "En un saque de meta de un 4-3-3 frente a la presión alta de tres delanteros rivales, ¿para qué se juega primero un pase corto al central dentro del área con devolución al arquero perfilado?",
      options: [
        "Para atraer ('invitar') el salto de presión del tridente rival y cambiar rápido con alta velocidad de balón hacia el central y el lateral libre del lado débil (2v1 en banda)",
        "Para hacer tiempo y regalarle un tiro de esquina al rival",
        "Para que el arquero salga gambeteando hasta el área contraria",
        "Porque está prohibido pasar la pelota a los laterales"
      ],
      correct: 0,
      fact: "Invitar la presión con pase corto hace saltar al bloque rival, abriendo espacio a su espalda o en el lado opuesto para que el arquero cambie de orientación a velocidad alta y active un 2 contra 1 exterior."
    },
    {
      id: "tac_73",
      category: "Pizarra Táctica · Salida 4-3-3 vs 4-4-2",
      difficulty: "tactics",
      question: "Cuando un 4-3-3 sale jugando desde el fondo ante los dos delanteros de un 4-4-2 y filtra el pase al pivote (#6) de espaldas bajo presión inmediata, ¿cuál es el recurso de 'tercer hombre / rebote'?",
      options: [
        "Descargar de primera ('rebotar' a alta velocidad) hacia uno de los centrales abierto por fuera de la sombra de los dos puntas rivales para progresar de frente",
        "Quedarse parado reteniendo la pelota entre tres rivales sin pasarla",
        "Tirarla afuera al saque de banda propio",
        "Pedirle a los dos extremos que bajen adentro del área chica propia"
      ],
      correct: 0,
      fact: "Si el #6 no puede girar al recibir entre los dos puntas del 4-4-2, su rebote de primera intención hacia el central perfilado por fuera rompe la primera línea de presión y deja al equipo conduciendo de cara."
    },
    {
      id: "tac_74",
      category: "Pizarra Táctica · Debilidades del 4-3-3",
      difficulty: "tactics",
      question: "¿Cuál es la vulnerabilidad estructural más delicada que sufre el pivote único (#6) de un 4-3-3 cuando los dos interiores y los laterales se proyectan demasiado?",
      options: [
        "El enorme césped libre a ambos costados del #6 y a la espalda de los laterales, donde mediapuntas o extremos rivales pueden girarse y encarar directo a los centrales",
        "Tener demasiados defensores acumulados dentro del área propia",
        "Que es imposible presionar arriba con tres delanteros",
        "Que los extremos chocan con sus propios centrales en salida"
      ],
      correct: 0,
      fact: "Separar demasiado al pivote único de sus interiores o subir a los dos laterales sin vigilancia (2+3 o lateral invertido) deja al #6 defendiendo un océano de césped en las transiciones."
    },
    {
      id: "tac_75",
      category: "Pizarra Táctica · Evolución Moderna del 4-3-3",
      difficulty: "tactics",
      question: "¿Qué innovación introdujeron entrenadores como Pep Guardiola y Mikel Arteta para blindar las transiciones defensivas del 4-3-3 sin perder presencia ofensiva?",
      options: [
        "Invertir a un lateral o adelantar un central junto al #6 en posesión, transformando el 4-3-3 en un 3-2-4-1 con cuadrado central protector",
        "Eliminar a los extremos y volver al 2-3-5 de 1930 con ocho atacantes fijos",
        "Prohibir que los mediocampistas crucen la línea central",
        "Jugar sin pivote defensivo y con cuatro delanteros centro en el área chica"
      ],
      correct: 0,
      fact: "Al cerrar un lateral/central junto al #6 (como Walker/Stones o Zinchenko), el 4-3-3 muta en posesión a 3-2-4-1: mantiene 5 atacantes en los 5 carriles arriba y asegura un cuadrado central que ahoga los contragolpes."
    }
  ];

  // Evitar duplicados si se recarga
  const existingIds = new Set(D.questions.map((q) => q.id));
  sofaQuestions.forEach((sq) => {
    if (!existingIds.has(sq.id)) D.questions.push(sq);
  });
})();

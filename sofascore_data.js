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
        "Marcelo Correa (7.55) y Charles Aránguiz (7.50)",
        "Eduardo Vargas (7.49) y Marcelo Morales (7.44)",
        "Fernando de Paul (7.47) y Leonardo Valencia (7.42)"
      ],
      correct: 0,
      fact: "Arturo Vidal (7.48 en Colo-Colo) y el artillero Fernando Zampedri (7.41 y 30 goles en Universidad Católica) encabezaron las valoraciones SofaScore 2026."
    },
    {
      id: "sf_2",
      category: "SofaScore · Liga 2026",
      difficulty: "2026",
      question: "¿Qué guardameta lideró las vallas invictas en la Liga de Primera 2026 con 12 arcos en cero (23 goles recibidos en 29 PJ) y fue héroe en la final de Copa Chile?",
      options: ["Fernando de Paul", "Ignacio González", "Gabriel Castellón", "Sebastián Pérez"],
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
        "Eduardo Vargas (U) y Marcelo Correa (CC)",
        "Agustín Arce (23' U) y Arturo Vidal de penal (90+11' CC)",
        "Maximiliano Guerrero (U) y Maximiliano Romero (CC)",
        "Charles Aránguiz (U) y Claudio Aquino (CC)"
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
    }
  ];

  // Evitar duplicados si se recarga
  const existingIds = new Set(D.questions.map((q) => q.id));
  sofaQuestions.forEach((sq) => {
    if (!existingIds.has(sq.id)) D.questions.push(sq);
  });
})();

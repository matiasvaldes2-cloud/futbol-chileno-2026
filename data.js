// ============================================================================
// BASE DE DATOS MAESTRA: TEMPORADA 2026 + HISTORIA COMPLETA DEL FÚTBOL CHILENO
// ============================================================================

window.CHILE_DATA = {
  // 1. TABLA DE POSICIONES PRIMERA DIVISIÓN: LIGA CHILENA 2026
  standings2026: [
    { pos: 1, team: "Colo-Colo", short: "CC", colors: ["#ffffff", "#111827"], pj: 30, g: 20, e: 5, p: 5, gf: 64, gc: 33, dif: 31, pts: 65, zone: "libertadores", note: "Campeón Liga de Primera 2026 (Huemul de Plata) · Mejor ataque (64 GF)" },
    { pos: 2, team: "Universidad de Chile", short: "UCH", colors: ["#1d4ed8", "#ef4444"], pj: 30, g: 17, e: 6, p: 7, gf: 53, gc: 24, dif: 29, pts: 57, zone: "libertadores", note: "Subcampeón y Campeón Copa Chile 2026 · Valla menos batida (24 GC)" },
    { pos: 3, team: "Universidad Católica", short: "UC", colors: ["#f8fafc", "#2563eb"], pj: 30, g: 17, e: 4, p: 9, gf: 61, gc: 41, dif: 20, pts: 55, zone: "prelibertadores", note: "Estrenó Claro Arena · Goleador del torneo: Zampedri (30)" },
    { pos: 4, team: "Everton CD", short: "EVE", colors: ["#1e3a8a", "#facc15"], pj: 30, g: 12, e: 8, p: 10, gf: 49, gc: 39, dif: 10, pts: 44, zone: "sudamericana", note: "Clasificado a Copa Sudamericana" },
    { pos: 5, team: "Coquimbo Unido", short: "COQ", colors: ["#facc15", "#111827"], pj: 30, g: 13, e: 5, p: 12, gf: 45, gc: 40, dif: 5, pts: 44, zone: "sudamericana", note: "Campeón Supercopa 2026 y Copa de la Liga 2026" },
    { pos: 6, team: "Deportes Limache", short: "LIM", colors: ["#ef4444", "#111827"], pj: 30, g: 13, e: 4, p: 13, gf: 51, gc: 45, dif: 6, pts: 43, zone: "sudamericana", note: "Campaña revelación · Clasificado a Copa Sudamericana" },
    { pos: 7, team: "Deportes La Serena", short: "SER", colors: ["#991b1b", "#f8fafc"], pj: 30, g: 10, e: 12, p: 8, gf: 44, gc: 45, dif: -1, pts: 42, zone: "sudamericana", note: "Clasificado a Sudamericana · Más empates (12)" },
    { pos: 8, team: "Ñublense", short: "ÑUB", colors: ["#dc2626", "#111827"], pj: 30, g: 11, e: 9, p: 10, gf: 37, gc: 44, dif: -7, pts: 42, zone: "mid", note: "Octavo puesto por diferencia de gol" },
    { pos: 9, team: "Deportes Concepción", short: "CON", colors: ["#7e22ce", "#f8fafc"], pj: 30, g: 11, e: 6, p: 13, gf: 31, gc: 36, dif: -5, pts: 39, zone: "mid", note: "El León de Collao firme en Primera con 39 pts" },
    { pos: 10, team: "Palestino", short: "PAL", colors: ["#16a34a", "#dc2626"], pj: 30, g: 11, e: 5, p: 14, gf: 40, gc: 44, dif: -4, pts: 38, zone: "mid", note: "Dueño del récord histórico de 44 invictos (1977-78)" },
    { pos: 11, team: "Huachipato", short: "HUA", colors: ["#1d4ed8", "#0f172a"], pj: 30, g: 10, e: 8, p: 12, gf: 37, gc: 44, dif: -7, pts: 38, zone: "mid", note: "Acereros en mitad de tabla con 38 pts" },
    { pos: 12, team: "O'Higgins", short: "OHI", colors: ["#0ea5e9", "#f8fafc"], pj: 30, g: 10, e: 5, p: 15, gf: 36, gc: 46, dif: -10, pts: 35, zone: "mid", note: "El Capo de Provincia cerró con 35 unidades" },
    { pos: 13, team: "Audax Italiano", short: "AUD", colors: ["#15803d", "#ffffff"], pj: 30, g: 8, e: 10, p: 12, gf: 32, gc: 40, dif: -8, pts: 34, zone: "mid", note: "34 puntos y 10 empates en el torneo" },
    { pos: 14, team: "Cobresal", short: "CSL", colors: ["#ea580c", "#f8fafc"], pj: 30, g: 9, e: 6, p: 15, gf: 43, gc: 54, dif: -11, pts: 33, zone: "mid", note: "Salvó la categoría por diferencia de gol (-11)" },
    { pos: 15, team: "Unión La Calera", short: "ULC", colors: ["#ef4444", "#ffffff"], pj: 30, g: 9, e: 6, p: 15, gf: 28, gc: 44, dif: -16, pts: 33, zone: "relegation", note: "Descenso a Primera B por diferencia de gol (-16)" },
    { pos: 16, team: "Universidad de Concepción", short: "UDC", colors: ["#eab308", "#1e3a8a"], pj: 30, g: 7, e: 5, p: 18, gf: 25, gc: 57, dif: -32, pts: 26, zone: "relegation", note: "Descenso a Primera B · Colista con 26 pts" }
  ],

  // 2. RESUMEN DE CAMPEONES Y MOVIMIENTOS TEMPORADA 2026
  season2026Honors: [
    { trophy: "🏆 Liga de Primera 2026 (Huemul de Plata)", winner: "Colo-Colo", detail: "65 puntos en 30 fechas (+31 DIF). Subcampeón: U. de Chile (57 pts)." },
    { trophy: "🇨🇱 Copa Chile 2026 (7° Título Azul)", winner: "Universidad de Chile", detail: "Venció 3-2 por penales a Colo-Colo tras empatar 1-1 (Arce 23', Vidal 90+11') en El Teniente de Rancagua." },
    { trophy: "⚡ Supercopa de Chile 2026", winner: "Coquimbo Unido", detail: "Los piratas sumaron la Supercopa tras su histórico título de liga 2025." },
    { trophy: "🆕 Copa de la Liga 2026 (1ª Edición)", winner: "Coquimbo Unido", detail: "Campeón inaugural del trofeo de bronce bañado en plata fabricado en Lo Espejo." },
    { trophy: "⬆️ Ascensos Primera B 2026 (Araucaria de Plata)", winner: "Cobreloa y San Luis", detail: "Empataron líderes con 57 pts; Cobreloa fue campeón por penales en Santa Laura y San Luis subió por Liguilla." },
    { trophy: "⬆️ Campeón Segunda División 2026 (Cóndor de Plata)", winner: "Trasandino de Los Andes", detail: "Regresa a Primera B tras 35 años con la planilla más baja y el plantel más joven." },
    { trophy: "⬇️ Descensos 2026", winner: "U. La Calera, UdeC y Rangers", detail: "La Calera y UdeC bajaron a Primera B; Rangers cayó a Segunda División en la última fecha con 22 pts." }
  ],

  // 3. LÍDERES ESTADÍSTICOS LIGA CHILENA 2026
  leaders2026: {
    goals: [
      { rank: 1, player: "Fernando Zampedri", team: "U. Católica", value: 30 },
      { rank: 2, player: "Marcelo Correa", team: "Colo-Colo", value: 18 },
      { rank: 3, player: "Daniel 'Popín' Castro", team: "Deportes Limache", value: 15 },
      { rank: 4, player: "Eduardo Vargas", team: "U. de Chile", value: 14 },
      { rank: 5, player: "Alan Medina", team: "Everton CD", value: 12 },
      { rank: 5, player: "Arnaldo Castillo", team: "O'Higgins", value: 12 },
      { rank: 7, player: "Maxi Romero", team: "Colo-Colo", value: 11 },
      { rank: 8, player: "Sebastián 'Sacha' Sáez", team: "U. La Calera", value: 10 },
      { rank: 8, player: "Lionel Altamirano", team: "Huachipato", value: 10 }
    ],
    assists: [
      { rank: 1, player: "Jean Meneses", team: "Deportes Limache", value: 10 },
      { rank: 2, player: "Maximiliano Guerrero", team: "U. de Chile", value: 9 },
      { rank: 3, player: "Kevin Méndez", team: "U. La Calera", value: 8 },
      { rank: 4, player: "Cristián Cuevas", team: "U. Católica", value: 7 },
      { rank: 4, player: "Daniel Castro", team: "Deportes Limache", value: 7 },
      { rank: 6, player: "Álvaro Madrid", team: "Colo-Colo", value: 6 },
      { rank: 6, player: "Víctor Méndez", team: "Colo-Colo", value: 6 },
      { rank: 6, player: "Marcelo Morales", team: "U. de Chile", value: 6 },
      { rank: 6, player: "Justo Giani", team: "U. Católica", value: 6 },
      { rank: 6, player: "Matías Palavecino", team: "U. Católica", value: 6 }
    ],
    yellows: [
      { rank: 1, player: "Cristián Cuevas", team: "U. Católica", value: 13 },
      { rank: 2, player: "Francis Manuel Mac Allister", team: "La Serena", value: 11 },
      { rank: 2, player: "Jhojan Valencia", team: "U. Católica", value: 11 },
      { rank: 2, player: "Marcelo Morales Suárez", team: "U. de Chile", value: 11 },
      { rank: 5, player: "Arturo Vidal", team: "Colo-Colo", value: 10 },
      { rank: 5, player: "Cristhofer Mesías", team: "Univ. Concepción", value: 10 },
      { rank: 5, player: "Daniel Gutiérrez", team: "U. La Calera", value: 10 },
      { rank: 5, player: "Luis Pavez Muñoz", team: "O'Higgins", value: 10 },
      { rank: 9, player: "Felipe Chamorro", team: "La Serena", value: 9 }
    ],
    reds: [
      { rank: 1, player: "Hugo Magallanes", team: "Everton", value: 3 },
      { rank: 1, player: "Pablo Calderón", team: "Ñublense", value: 3 },
      { rank: 3, player: "Axel Alfonzo", team: "Deportes Limache", value: 2 },
      { rank: 3, player: "Camilo Moya", team: "U. La Calera", value: 2 },
      { rank: 3, player: "Clemente Montes", team: "U. Católica", value: 2 },
      { rank: 3, player: "Diego Carrasco Muñoz", team: "Concepción", value: 2 },
      { rank: 3, player: "Fausto Grillo", team: "Concepción", value: 2 },
      { rank: 3, player: "Favian Loyola", team: "Audax Italiano", value: 2 },
      { rank: 3, player: "Fernando Zuqui", team: "U. Católica", value: 2 },
      { rank: 3, player: "Joaquín Larrivey", team: "Concepción", value: 2 },
      { rank: 3, player: "Manuel Fernández", team: "Coquimbo Unido", value: 2 },
      { rank: 3, player: "Marco Collao", team: "Audax Italiano", value: 2 },
      { rank: 3, player: "Sebastián Díaz Aracena", team: "La Serena", value: 2 },
      { rank: 3, player: "Sebastián Gallegos", team: "Palestino", value: 2 },
      { rank: 3, player: "Yerko González", team: "Deportes Limache", value: 2 }
    ]
  },

  // 4. GOLEADORES HISTÓRICOS POR CLUB Y EXPULSADOS HISTÓRICOS (PARA DUELOS Y CENTRAL)
  clubAllTimeScorers: [
    { player: "Carlos Caszely", club: "Colo-Colo", goals: 208 },
    { player: "Francisco 'Chamaco' Valdés", club: "Colo-Colo", goals: 206 },
    { player: "Carlos 'Tanque' Campos", club: "Universidad de Chile", goals: 199 },
    { player: "Esteban Paredes", club: "Colo-Colo", goals: 198 },
    { player: "Leonel Sánchez", club: "Universidad de Chile", goals: 167 },
    { player: "Juan Covarrubias", club: "Cobreloa", goals: 151 },
    { player: "Fernando Zampedri", club: "Universidad Católica", goals: 145 },
    { player: "Pedro 'Heidi' González", club: "Universidad de Chile", goals: 121 },
    { player: "Rodrigo 'Chamuca' Barrera", club: "Universidad Católica", goals: 118 }
  ],

  historicRedCards: [
    { player: "Moisés Villarroel", role: "Volante (1995-2014)", reds: 24 },
    { player: "Juan Luis 'Limache' González", role: "Defensa / Volante", reds: 22 },
    { player: "Luis 'Chiqui' Chavarría", role: "Defensa", reds: 19 },
    { player: "Luis Fuentes", role: "Defensa", reds: 19 },
    { player: "Nicolás 'Loco' Peric", role: "Arquero récord en Primera", reds: 14 }
  ],

  // 5. CLUB DE LOS 100: LOS 65 GOLEADORES HISTÓRICOS DE PRIMERA DIVISIÓN
  historicScorers: [
    { rank: 1, name: "Esteban Paredes", years: "2000-2022", goals: 221 },
    { rank: 2, name: "Francisco 'Chamaco' Valdés", years: "1961-1982", goals: 215 },
    { rank: 3, name: "Pedro 'Heidi' González", years: "1985-2006", goals: 214 },
    { rank: 4, name: "Honorino Landa", years: "1959-1973", goals: 193 },
    { rank: 5, name: "Óscar Fabbiani", years: "1972-1992", goals: 188 },
    { rank: 6, name: "Marcelo Corrales", years: "1990-2007", goals: 188 },
    { rank: 7, name: "Carlos Campos", years: "1956-1969", goals: 184 },
    { rank: 8, name: "Jaime 'Liebre' Riveros", years: "1990-2011", goals: 175 },
    { rank: 9, name: "Atilio Cremaschi", years: "1941-1960", goals: 174 },
    { rank: 10, name: "Carlos Caszely", years: "1967-1986", goals: 171 },
    { rank: 11, name: "José Fernández", years: "1947-1961", goals: 171 },
    { rank: 12, name: "Luis Hernán Álvarez", years: "1958-1969", goals: 168 },
    { rank: 13, name: "Juan Soto", years: "1957-1969", goals: 166 },
    { rank: 14, name: "Leonel Sánchez", years: "1953-1970", goals: 161 },
    { rank: 15, name: "Aníbal 'Tunga' González", years: "1985-2002", goals: 156 },
    { rank: 16, name: "Julio Crisosto", years: "1969-1983", goals: 154 },
    { rank: 17, name: "Enrique 'Cua Cua' Hormazábal", years: "1948-1965", goals: 149 },
    { rank: 18, name: "Gabriel 'Arcángel' Vargas", years: "2000-2019", goals: 147 },
    { rank: 19, name: "Miguel Ángel Neira", years: "1971-1990", goals: 146 },
    { rank: 20, name: "Rubén Martínez", years: "1981-2000", goals: 146 },
    { rank: 21, name: "René Meléndez", years: "1948-1962", goals: 144 },
    { rank: 22, name: "Fernando Zampedri", years: "2020-Act", goals: 143 },
    { rank: 23, name: "José Luis Díaz", years: "1994-2012", goals: 140 },
    { rank: 24, name: "Guillermo Yávar", years: "1961-1981", goals: 139 },
    { rank: 25, name: "Felipe Bracamonte", years: "1963-1970", goals: 136 },
    { rank: 26, name: "Manuel Neira", years: "1994-2012", goals: 136 },
    { rank: 27, name: "Alfonso Domínguez", years: "1937-1947", goals: 135 },
    { rank: 28, name: "Osvaldo 'Pata Bendita' Castro", years: "1965-1984", goals: 135 },
    { rank: 29, name: "Roberto 'Pájaro' Gutiérrez", years: "2004-2021", goals: 134 },
    { rank: 30, name: "Jorge Spedaletti", years: "1969-1982", goals: 134 },
    { rank: 31, name: "Roberto Coll", years: "1953-1968", goals: 133 },
    { rank: 32, name: "Diego Rivarola", years: "1997-2011", goals: 132 },
    { rank: 33, name: "Armando Tobar", years: "1956-1970", goals: 132 },
    { rank: 34, name: "Eladio Zárate", years: "1962-1973", goals: 132 },
    { rank: 35, name: "Manuel Villalobos", years: "1997-2019", goals: 131 },
    { rank: 36, name: "Carlos Gustavo de Luca", years: "1980-1996", goals: 128 },
    { rank: 37, name: "Daniel Escudero", years: "1959-1973", goals: 123 },
    { rank: 38, name: "Juvenal Vargas", years: "1973-1992", goals: 123 },
    { rank: 39, name: "César Díaz", years: "1994-2011", goals: 123 },
    { rank: 40, name: "Patricio Rubio", years: "2006-Act", goals: 123 },
    { rank: 41, name: "José Luis 'Coto' Sierra", years: "1988-2009", goals: 122 },
    { rank: 42, name: "Gustavo Canales", years: "2000-2018", goals: 121 },
    { rank: 43, name: "Manuel 'Colo-Colo' Muñoz", years: "1949-1958", goals: 120 },
    { rank: 44, name: "Rodrigo 'Chamuca' Barrera", years: "1988-2006", goals: 120 },
    { rank: 45, name: "Elson Beyruth", years: "1959-1975", goals: 119 },
    { rank: 46, name: "Héctor 'Tito' Tapia", years: "1994-2009", goals: 119 },
    { rank: 47, name: "Juan Quiroga", years: "1992-2008", goals: 119 },
    { rank: 48, name: "Sergio Gioino", years: "1997-2019", goals: 119 },
    { rank: 49, name: "Cristián Canío", years: "2002-2019", goals: 118 },
    { rank: 50, name: "Víctor Estay", years: "1970-1985", goals: 116 },
    { rank: 51, name: "Sergio Messen", years: "1967-1981", goals: 116 },
    { rank: 52, name: "Leonardo 'Pulga' Monje", years: "2002-2017", goals: 114 },
    { rank: 53, name: "Juan Carlos Letelier", years: "1977-1995", goals: 112 },
    { rank: 54, name: "Patricio Galaz", years: "1996-2010", goals: 112 },
    { rank: 55, name: "Humberto 'Chupete' Suazo", years: "2004-2022", goals: 108 },
    { rank: 56, name: "Raimundo Infante", years: "1948-1958", goals: 105 },
    { rank: 57, name: "Juan Zárate", years: "1940-1950", goals: 104 },
    { rank: 58, name: "Juan Carlos Orellana", years: "1973-1985", goals: 104 },
    { rank: 59, name: "Renato 'Tiburón' Ramos", years: "2001-2016", goals: 104 },
    { rank: 60, name: "Rubén Marcos", years: "1961-1974", goals: 102 },
    { rank: 61, name: "Jorge 'George' Robledo", years: "1946-1960", goals: 101 },
    { rank: 62, name: "Víctor Zelada", years: "1963-1977", goals: 101 },
    { rank: 63, name: "Sergio Salgado", years: "1976-1997", goals: 101 },
    { rank: 64, name: "Alberto 'Tito' Fouillioux", years: "1957-1975", goals: 100 },
    { rank: 65, name: "Arturo Jáuregui", years: "1975-1992", goals: 100 }
  ],

  // 6. BANCO GIGANTE DE PREGUNTAS DEL QUIZ (125+ PREGUNTAS VERIFICADAS)
  questions: [
    // ==================== ACTUALIDAD Y TEMPORADA 2026 ====================
    {
      id: "26_1",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Qué equipo se coronó campeón de la Liga de Primera 2026 con 65 puntos y +31 de diferencia de gol?",
      options: ["Colo-Colo", "Universidad de Chile", "Universidad Católica", "Coquimbo Unido"],
      correct: 0,
      fact: "Colo-Colo levantó el Huemul de Plata 2026 con 65 puntos (20G, 5E, 5P y 64 goles a favor), escoltado por U. de Chile (57 pts) y U. Católica (55 pts)."
    },
    {
      id: "26_2",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Quién fue el máximo goleador exclusivo de la Liga Chilena 2026 con una marca extraordinaria de 30 goles?",
      options: ["Marcelo Correa", "Eduardo Vargas", "Fernando Zampedri", "Daniel Castro"],
      correct: 2,
      fact: "Fernando 'Toro' Zampedri (Universidad Católica) arrasó en la tabla de artilleros 2026 con 30 goles, superando por 12 tantos a Marcelo Correa (18 en Colo-Colo)."
    },
    {
      id: "26_3",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Qué futbolista lideró la tabla de asistencias de la Primera División 2026 jugando por Deportes Limache?",
      options: ["Jean Meneses", "Kevin Méndez", "Maximiliano Guerrero", "Cristián Cuevas"],
      correct: 0,
      fact: "Jean Meneses brilló en Deportes Limache siendo el máximo asistidor de la Liga de Primera 2026 (10 asistencias en ESPN), escoltado por Maximiliano Guerrero (9 en U. de Chile)."
    },
    {
      id: "26_4",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Qué equipo tuvo la defensa menos batida de toda la Liga Chilena 2026, recibiendo apenas 24 goles en 30 fechas?",
      options: ["Colo-Colo", "Universidad de Chile", "Deportes Concepción", "Everton CD"],
      correct: 1,
      fact: "Universidad de Chile terminó 2° con 57 puntos y la mejor defensa del campeonato: solo 24 goles recibidos en 30 jornadas."
    },
    {
      id: "26_5",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "En septiembre de 2026, ¿qué arquero se convirtió en el jugador más longevo en la historia del fútbol chileno superando los 46 años y 2 meses?",
      options: ["Claudio Bravo", "Cristián Campestrini", "Johnny Herrera", "Nicolás Peric"],
      correct: 1,
      fact: "Jugando por Rangers de Talca ante Deportes Temuco, Cristián Campestrini superó en septiembre de 2026 la histórica marca que Raúl Coloma ostentaba desde 1974."
    },
    {
      id: "26_6",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Cuál es el nombre comercial del remodelado estadio que Universidad Católica estrenó en San Carlos de Apoquindo?",
      options: ["Claro Arena", "Movistar Stadium", "Cruzados Park", "Arena Las Condes"],
      correct: 0,
      fact: "Universidad Católica inauguró oficialmente su moderno recinto remodelado en San Carlos de Apoquindo bajo el nombre comercial de Claro Arena."
    },
    {
      id: "26_7",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Quiénes lideran el sueldo más alto en la liga chilena y entre los futbolistas chilenos en el extranjero respectivamente?",
      options: [
        "Fernando Zampedri (local) y Alexis Sánchez (exterior)",
        "Arturo Vidal (local) y Erick Pulgar (exterior)",
        "Eduardo Vargas (local) y Ben Brereton (exterior)",
        "Charles Aránguiz (local) y Darío Osorio (exterior)"
      ],
      correct: 1,
      fact: "En el torneo local lidera Arturo Vidal en Colo-Colo (~$114 millones CLP/mes), mientras que a nivel global encabeza Erick Pulgar en Flamengo (~US$3,6 millones anuales)."
    },
    {
      id: "26_8",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Qué delantero es habitualmente el jugador de mayor estatura asociado a la Primera División chilena (entre 1,97 m y 1,99 m)?",
      options: ["Steffan Pino", "Joaquín Larrivey", "Fernando Zampedri", "Arnaldo Castillo"],
      correct: 0,
      fact: "Steffan Pino lidera los registros de altura entre futbolistas de campo (1,97–1,99 m), junto a arqueros/defensas espigados como Martín Ballesteros (1,96 m) y César Dutra (1,94 m)."
    },
    {
      id: "26_9",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Qué jugador de Universidad Católica lideró las tarjetas amarillas de toda la Liga Chilena 2026?",
      options: ["Arturo Vidal", "Marcelo Morales", "Cristián Cuevas", "Francis Mac Allister"],
      correct: 2,
      fact: "Cristián 'Cimbi' Cuevas (U. Católica) encabezó el ranking de amonestaciones del campeonato 2026 (12-13 amarillas), seguido de cerca por Marcelo Morales (11) y Jhojan Valencia."
    },
    {
      id: "26_10",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Qué dupla de jugadores compartió el liderato de tarjetas rojas en la temporada 2026 con 3 expulsiones cada uno?",
      options: [
        "Joaquín Larrivey y Camilo Moya",
        "Hugo Magallanes y Pablo Calderón",
        "Fernando Zuqui y Clemente Montes",
        "Arturo Vidal y Fausto Grillo"
      ],
      correct: 1,
      fact: "Hugo Magallanes (Everton) y Pablo Calderón (Ñublense) fueron los jugadores más expulsados del campeonato 2026 con 3 tarjetas rojas cada uno."
    },
    {
      id: "26_11",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Qué club conquistó en 2026 tanto la Supercopa como la edición inaugural de la nueva Copa de la Liga (fabricada en Lo Espejo)?",
      options: ["Colo-Colo", "Universidad de Chile", "Coquimbo Unido", "Universidad Católica"],
      correct: 2,
      fact: "Tras su histórico título de liga en 2025, Coquimbo Unido ganó en 2026 la Supercopa y la primera edición de la Copa de la Liga (trofeo de bronce bañado en plata)."
    },
    {
      id: "26_12",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Cómo se definió la gran final única de la Copa Chile 2026 disputada el 13 de diciembre en Rancagua entre Colo-Colo y Universidad de Chile?",
      options: [
        "Triunfo 2-0 de Colo-Colo en los 90 minutos",
        "Empate 1-1 (Arce y Vidal) y título 3-2 por penales para Universidad de Chile",
        "Gol agónico de Universidad de Chile al minuto 94",
        "Triunfo de Colo-Colo por penales tras igualar 0-0"
      ],
      correct: 1,
      fact: "Agustín Arce abrió la cuenta (23') y Arturo Vidal empató de penal (90+11'); en la tanda en El Teniente, Gabriel Castellón fue héroe para el 3-2 y el 7° título azul."
    },
    {
      id: "26_13",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "En la infartante Primera B 2026, ¿qué dos clubes empataron líderes con 57 puntos y lograron los dos ascensos a Primera División?",
      options: [
        "Deportes Temuco y Santiago Wanderers",
        "Cobreloa y San Luis de Quillota",
        "Magallanes y Deportes Antofagasta",
        "Deportes Iquique y Rangers de Talca"
      ],
      correct: 1,
      fact: "Cobreloa venció a San Luis por penales en la final de desempate en Santa Laura para subir como campeón, y San Luis logró el segundo ascenso ganando la Liguilla."
    },
    {
      id: "26_14",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Qué histórico club regresó a la Primera B en 2026 tras 35 años de ausencia al coronarse campeón de Segunda División con el plantel más joven?",
      options: ["Arturo Fernández Vial", "Trasandino de Los Andes", "Provincial Osorno", "General Velásquez"],
      correct: 1,
      fact: "Trasandino de Los Andes ganó el Cóndor de Plata 2026 con la planilla más baja y el plantel más joven, volviendo a Primera B después de 35 años."
    },
    {
      id: "26_15",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Qué tradicional club de regiones descendió en la última fecha de la Primera B 2026 a la Segunda División Profesional tras quedar con 22 puntos?",
      options: ["Unión San Felipe", "Rangers de Talca", "Curicó Unido", "San Marcos de Arica"],
      correct: 1,
      fact: "Rangers de Talca cayó a la tercera categoría en la última jornada de 2026 con 22 puntos, apenas una unidad por debajo de Unión San Felipe."
    },
    {
      id: "26_16",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿En qué posición sorpresa finalizó Deportes Limache en la Liga de Primera 2026, sumando 43 puntos y 51 goles a favor?",
      options: ["4° lugar", "6° lugar", "9° lugar", "12° lugar"],
      correct: 1,
      fact: "Deportes Limache cerró un notable 6° puesto en 2026 con 43 puntos (clasificando a Copa Sudamericana), impulsado por los 15 goles de Daniel Castro y las 10 asistencias de Jean Meneses."
    },
    {
      id: "26_17",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "¿Qué dos equipos ocuparon los puestos 15° y 16° de descenso en la tabla final de la Liga de Primera 2026?",
      options: [
        "Cobresal y Audax Italiano",
        "Unión La Calera y Universidad de Concepción",
        "O'Higgins y Unión La Calera",
        "Huachipato y Universidad de Concepción"
      ],
      correct: 1,
      fact: "Universidad de Concepción fue 16° con 26 puntos y Unión La Calera 15° con 33 puntos (-16 DIF), salvándose Cobresal con 33 puntos pero mejor diferencia (-11)."
    },
    {
      id: "26_18",
      category: "Actualidad 2026",
      difficulty: "2026",
      question: "En la Primera División 2026, ¿qué experimentados futbolistas destacaron entre los más veteranos alineados en la máxima categoría con 42 años?",
      options: [
        "Joaquín Larrivey y Osvaldo González",
        "Humberto Suazo y Esteban Paredes",
        "Matías Fernández y Gonzalo Jara",
        "Jean Beausejour y Jorge Valdivia"
      ],
      correct: 0,
      fact: "Joaquín Larrivey (Deportes Concepción) y Osvaldo 'Rocky' González lideraron la vigencia en Primera División 2026 con 42 años."
    },

    // ==================== LA ROJA, COPAS E INTERNACIONAL ====================
    {
      id: "roja_1",
      category: "La Roja & Mundiales",
      difficulty: "laroja",
      question: "¿Quién es el único futbolista chileno en toda la historia que ha anotado goles en DOS Copas del Mundo adultas diferentes (Sudáfrica 2010 y Brasil 2014)?",
      options: ["Alexis Sánchez", "Marcelo Salas", "Arturo Vidal", "Jean Beausejour"],
      correct: 3,
      fact: "Jean 'Palmatoria' Beausejour es el único chileno en marcar en dos Mundiales distintos: convirtió el 1-0 ante Honduras en Sudáfrica 2010 y cerró el 3-1 ante Australia en Brasil 2014."
    },
    {
      id: "roja_2",
      category: "La Roja & Copa América",
      difficulty: "laroja",
      question: "¿Quién es el máximo goleador histórico de Chile en la Copa América con 14 tantos (además de goleador en 2015 y 2016)?",
      options: ["Alexis Sánchez", "Eduardo Vargas", "Enrique Hormazábal", "Iván Zamorano"],
      correct: 1,
      fact: "Eduardo 'Turboman' Vargas suma 14 goles en Copa América con La Roja, siendo el máximo artillero de las ediciones campeonas de 2015 (4) y Centenario 2016 (6)."
    },
    {
      id: "roja_3",
      category: "La Roja & Copa América",
      difficulty: "laroja",
      question: "¿Qué legendario arquero chileno mantuvo por más de 70 años el récord absoluto de más partidos disputados en la historia de la Copa América con 34 encuentros?",
      options: [
        "Claudio Bravo",
        "Sergio 'Sapito' Livingstone",
        "Roberto 'Cóndor' Rojas",
        "Nelson Tapia"
      ],
      correct: 1,
      fact: "Sergio 'El Sapito' Livingstone disputó 34 partidos de Copa América entre 1941 y 1953, marca histórica continental que recién fue superada por Lionel Messi en 2024."
    },
    {
      id: "roja_4",
      category: "La Roja Récords",
      difficulty: "laroja",
      question: "En marzo de 2025 ante Paraguay, ¿quién rompió un récord de 1910 al convertirse en el debutante más veterano en la historia de La Roja (37 años, 1 mes y 6 días)?",
      options: ["Gabriel Arias", "Fernando Zampedri", "Matías Catalán", "Cristián Zavala"],
      correct: 1,
      fact: "Tras nacionalizarse chileno, Fernando Zampedri debutó por La Roja en Clasificatorias con 37 años, 1 mes y 6 días, superando la marca centenaria de John Hamilton (1910)."
    },
    {
      id: "roja_5",
      category: "La Roja Récords",
      difficulty: "laroja",
      question: "Considerando también amistosos Clase A, ¿quién es el debutante MÁS JOVEN en la historia de la Selección Chilena adulta (17 años, 2 meses y 17 días ante Paraguay en dic. 2011)?",
      options: ["Alexis Sánchez", "Matías Gutiérrez", "Damián Pizarro", "Darío Osorio"],
      correct: 1,
      fact: "Matías Gutiérrez debutó en el amistoso ante Paraguay el 21 de diciembre de 2011 con 17a 2m 17d (superando a Alexis: 17a 4m 8d). En Eliminatorias por los puntos lidera Damián Pizarro (18 años y 233 días)."
    },
    {
      id: "roja_6",
      category: "La Roja Récords",
      difficulty: "laroja",
      question: "Además de liderar en partidos (168) y goles (51), ¿cuántas asistencias registra Alexis Sánchez como máximo asistidor histórico de La Roja?",
      options: ["28 asistencias", "34 asistencias", "41 asistencias", "49 asistencias"],
      correct: 2,
      fact: "Alexis Sánchez domina la triple corona estadística de la Selección Chilena con 168 presencias, 51 goles y 41 pases de gol."
    },
    {
      id: "roja_7",
      category: "Juegos Olímpicos",
      difficulty: "laroja",
      question: "¿Contra qué selección ganó Chile Sub-23 el partido por la medalla de bronce en Sídney 2000 (2-0 con doblete de Iván Zamorano)?",
      options: ["Camerún", "Italia", "Estados Unidos", "Japón"],
      correct: 2,
      fact: "Chile venció 2-0 a Estados Unidos con dos goles de Iván Zamorano, quien además fue el máximo goleador de los Juegos Olímpicos de Sídney 2000 con 6 tantos."
    },
    {
      id: "roja_8",
      category: "Noches Históricas",
      difficulty: "laroja",
      question: "El 11 de febrero de 1998, Chile derrotó 2-0 a Inglaterra en el mítico Estadio de Wembley. ¿Quién anotó ambos goles chilenos?",
      options: ["Iván Zamorano", "Marcelo Salas", "José Luis Sierra", "Fabián Estay"],
      correct: 1,
      fact: "Marcelo 'El Matador' Salas silenció Wembley con un doblete inolvidable, incluyendo un control aéreo y volea de zurda tras pase largo de José Luis Sierra."
    },
    {
      id: "roja_9",
      category: "Mundial Brasil 2014",
      difficulty: "laroja",
      question: "¿Quiénes anotaron los goles en el histórico triunfo 2-0 de Chile que eliminó a la campeona del mundo España en el Maracaná (Brasil 2014)?",
      options: [
        "Alexis Sánchez y Jorge Valdivia",
        "Eduardo Vargas y Charles Aránguiz",
        "Arturo Vidal y Mauricio Isla",
        "Jean Beausejour y Alexis Sánchez"
      ],
      correct: 1,
      fact: "Eduardo Vargas y Charles 'El Príncipe' Aránguiz marcaron en el primer tiempo en el Estadio Maracaná para sellar el 2-0 sobre España."
    },
    {
      id: "roja_10",
      category: "Fútbol Femenino",
      difficulty: "laroja",
      question: "En el Mundial Femenino de Francia 2019 (debut absoluto de La Roja femenina), ¿a qué selección derrotó Chile por 2-0 en fase de grupos?",
      options: ["Suecia", "Tailandia", "Escocia", "Nigeria"],
      correct: 1,
      fact: "Las 'Chicas de Rojo' vencieron 2-0 a Tailandia en Rennes con un autogol de la arquera rival y un cabezazo de María José Urrutia."
    },
    {
      id: "roja_11",
      category: "Premios FIFA",
      difficulty: "laroja",
      question: "¿En qué año ganó Christiane Endler el premio The Best FIFA a la Mejor Arquera del Mundo, primera futbolista sudamericana en lograrlo?",
      options: ["2019", "2021", "2023", "2024"],
      correct: 1,
      fact: "Tiane Endler fue coronada con el premio The Best FIFA en la edición 2021, y al año siguiente ganó la UEFA Champions League con el Olympique de Lyon."
    },
    {
      id: "roja_12",
      category: "Mundiales Juveniles",
      difficulty: "laroja",
      question: "¿En qué dos Mundiales masculinos juveniles logró Chile un histórico Tercer Lugar mundial?",
      options: [
        "Sub-17 Japón 1993 y Sub-20 Canadá 2007",
        "Sub-20 Qatar 1995 y Sub-20 Turquía 2013",
        "Sub-17 Egipto 1997 y Sub-20 Holanda 2005",
        "Sub-20 Chile 1987 y Sub-17 Chile 2015"
      ],
      correct: 0,
      fact: "La Sub-17 de Rozental, Tapia y Neira fue 3ª en Japón 1993, y la Sub-20 de Alexis, Vidal, Medel e Isla logró el bronce en Canadá 2007."
    },
    {
      id: "roja_13",
      category: "La Roja Récords",
      difficulty: "laroja",
      question: "En octubre de 2024 ante Brasil en el Estadio Nacional, ¿quién anotó el gol más rápido de la Selección Chilena en la historia de las Eliminatorias Sudamericanas (a los 69 segundos)?",
      options: ["Alexis Sánchez", "Eduardo Vargas", "Arturo Vidal", "Darío Osorio"],
      correct: 1,
      fact: "Eduardo 'Turboman' Vargas marcó de cabeza a los 69 segundos frente a Brasil, batiendo el récord previo de Waldo Ponce ante Perú en 2011 (76 segundos)."
    },
    {
      id: "roja_14",
      category: "Copa Libertadores",
      difficulty: "laroja",
      question: "¿Quién es el máximo goleador chileno exclusivo en la historia de la Copa Libertadores con 23 tantos (superando en 2020 el histórico registro de 20 goles de Francisco 'Chamaco' Valdés)?",
      options: [
        "Carlos Caszely",
        "Marcelo Salas",
        "Esteban Paredes",
        "Eduardo Vargas"
      ],
      correct: 2,
      fact: "Esteban Paredes lidera en solitario entre los futbolistas chilenos en la Copa Libertadores con 23 goles (21 con Colo-Colo y 2 con UdeC), escoltado por Francisco 'Chamaco' Valdés con 20."
    },
    {
      id: "roja_15",
      category: "Hitos Internacionales",
      difficulty: "laroja",
      question: "¿Cuál es el único club de región en Chile que ha disputado la Copa Libertadores en sus tres ramas oficiales (masculina, femenina y Sub-20)?",
      options: ["Cobreloa", "Santiago Wanderers", "Everton de Viña del Mar", "Huachipato"],
      correct: 2,
      fact: "Everton de Viña del Mar ostenta el hito único entre clubes regionales de haber clasificado a la Copa Libertadores masculina adulta, femenina y Sub-20."
    },
    {
      id: "roja_16",
      category: "Copas Internacionales",
      difficulty: "laroja",
      question: "¿Qué dos clubes chilenos son los únicos que conquistaron la desaparecida Copa Interamericana oficial (en 1992 y 1994)?",
      options: [
        "Colo-Colo y Universidad de Chile",
        "Colo-Colo y Universidad Católica",
        "Cobreloa y Colo-Colo",
        "Unión Española y Universidad Católica"
      ],
      correct: 1,
      fact: "Colo-Colo ganó la Copa Interamericana en 1992 ante Puebla de México y Universidad Católica la conquistó en 1994 superando al Deportivo Saprissa."
    },

    // ==================== NIVEL FÁCIL (CLÁSICOS Y CULTURA GENERAL) ====================
    {
      id: "ez_1",
      category: "Historia Clásica",
      difficulty: "easy",
      question: "¿Qué club ganó el primer torneo profesional de Primera División en 1933 y logró además el primer tricampeonato (1933-1935)?",
      options: ["Colo-Colo", "Magallanes", "Audax Italiano", "Unión Española"],
      correct: 1,
      fact: "Magallanes ('La Academia') ganó el torneo inaugural de 1933 tras vencer en la final de desempate a Colo-Colo, fue campeón invicto en 1934 y selló el primer tricampeonato en 1935."
    },
    {
      id: "ez_2",
      category: "Copas Internacionales",
      difficulty: "easy",
      question: "¿Cuál es el único club chileno que ha conquistado la Copa Libertadores de América masculina (1991)?",
      options: ["Universidad de Chile", "Cobreloa", "Colo-Colo", "Universidad Católica"],
      correct: 2,
      fact: "Colo-Colo, dirigido por Mirko Jozić, ganó la Copa Libertadores el 5 de junio de 1991 tras derrotar 3-0 a Olimpia en el Estadio Monumental."
    },
    {
      id: "ez_3",
      category: "La Roja",
      difficulty: "easy",
      question: "¿A qué selección derrotó Chile por penales en ambas finales para ganar la Copa América 2015 y la Copa América Centenario 2016?",
      options: ["Brasil", "Uruguay", "Colombia", "Argentina"],
      correct: 3,
      fact: "La Generación Dorada venció a Argentina por penales en el Estadio Nacional (2015) y en Nueva Jersey (2016), bajo la dirección de Sampaoli y Pizzi."
    },
    {
      id: "ez_4",
      category: "La Roja",
      difficulty: "easy",
      question: "¿Quién es el máximo goleador histórico de la Selección Chilena ('La Roja')?",
      options: ["Marcelo Salas", "Iván Zamorano", "Alexis Sánchez", "Eduardo Vargas"],
      correct: 2,
      fact: "Alexis 'El Niño Maravilla' Sánchez lidera la tabla histórica de goleadores de La Roja con 51 tantos, escoltado por Eduardo Vargas y Marcelo Salas."
    },
    {
      id: "ez_5",
      category: "Copas Internacionales",
      difficulty: "easy",
      question: "¿Qué equipo chileno ganó la Copa Sudamericana 2011 de manera invicta y recibiendo apenas 2 goles en 12 partidos?",
      options: ["Colo-Colo", "Universidad Católica", "Universidad de Chile", "Palestino"],
      correct: 2,
      fact: "La U de Jorge Sampaoli ganó la Copa Sudamericana 2011 invicta con 10 triunfos y 2 empates, siendo el único campeón internacional invicto de Chile."
    },
    {
      id: "ez_6",
      category: "Copa Chile",
      difficulty: "easy",
      question: "¿Qué club es el máximo ganador histórico de la Copa Chile con 14 títulos?",
      options: ["Universidad de Chile", "Colo-Colo", "Universidad Católica", "Unión Española"],
      correct: 1,
      fact: "Colo-Colo lidera ampliamente el palmarés de la Copa Chile con 14 trofeos, seguido por Universidad de Chile y Universidad Católica."
    },
    {
      id: "ez_7",
      category: "Chilenos en Europa",
      difficulty: "easy",
      question: "¿Quién es la única figura chilena que ha ganado la UEFA Champions League jugando en cancha (en 2022 con Olympique de Lyon)?",
      options: ["Arturo Vidal", "Claudio Bravo", "Christiane Endler", "Alexis Sánchez"],
      correct: 2,
      fact: "Ningún futbolista chileno masculino la ganó en cancha (Vidal fue subcampeón en 2015), pero Christiane Endler conquistó la Champions femenina 2022 con el Lyon."
    },
    {
      id: "ez_8",
      category: "Clásicos",
      difficulty: "easy",
      question: "¿Cuál es considerado el clásico más antiguo del fútbol chileno, con primer duelo oficial en 1916?",
      options: ["Colo-Colo vs U. de Chile", "U. de Chile vs U. Católica", "Clásico Porteño (Wanderers vs Everton)", "Clásico de Colonias"],
      correct: 2,
      fact: "El Clásico Porteño entre Santiago Wanderers y Everton se jugó oficialmente en 1916 (y en amistosos desde 1910), décadas antes del Superclásico."
    },
    {
      id: "ez_9",
      category: "Camisetas Icónicas",
      difficulty: "easy",
      question: "¿Qué delantero chileno inmortalizó la famosa camiseta con el dorsal '1+8' en el Inter de Milán cuando Ronaldo tomó la número 9?",
      options: ["Marcelo Salas", "Iván Zamorano", "Alexis Sánchez", "Mauricio Pinilla"],
      correct: 1,
      fact: "En 1998 Iván 'Bam Bam' Zamorano usó el 18 con un signo '+' entre ambos dígitos (1+8), además de haber sido el único chileno en jugar en el primer equipo del Real Madrid."
    },
    {
      id: "ez_10",
      category: "Trofeos de Chile",
      difficulty: "easy",
      question: "¿Cómo se llama oficialmente el tradicional trofeo que recibe el campeón de la Primera División de Chile?",
      options: ["Cóndor de Plata", "Araucaria de Plata", "Huemul de Plata", "Copihue de Oro"],
      correct: 2,
      fact: "Primera División entrega el Huemul de Plata; la Primera B otorga la Araucaria de Plata y la Segunda División Profesional el Cóndor de Plata."
    },
    {
      id: "ez_11",
      category: "Decano de Chile",
      difficulty: "easy",
      question: "¿Cuál es el club de fútbol vigente más antiguo de Chile ('El Decano'), fundado el 15 de agosto de 1892?",
      options: ["Magallanes", "Unión Española", "Santiago Wanderers", "Colo-Colo"],
      correct: 2,
      fact: "Santiago Wanderers de Valparaíso (1892) es el decano del fútbol chileno. En Santiago los más antiguos son Unión Española y Magallanes (ambos de 1897)."
    },
    {
      id: "ez_12",
      category: "Permanencia Histórica",
      difficulty: "easy",
      question: "¿Cuál es el único club chileno que ha disputado TODAS las temporadas de Primera División desde 1933 sin haber descendido jamás?",
      options: ["Universidad de Chile", "Universidad Católica", "Colo-Colo", "Unión Española"],
      correct: 2,
      fact: "Colo-Colo es el único equipo presente en todas las ediciones de Primera División desde 1933, superando los 2.800 partidos en la máxima categoría."
    },
    {
      id: "ez_13",
      category: "Clásicos Regionales",
      difficulty: "easy",
      question: "¿Qué dos equipos protagonizan el histórico 'Clásico del Cobre' nacido en los campamentos mineros del norte?",
      options: [
        "Deportes Iquique vs San Marcos de Arica",
        "Cobreloa vs Cobresal",
        "Coquimbo Unido vs Deportes La Serena",
        "Deportes Antofagasta vs Deportes Copiapó"
      ],
      correct: 1,
      fact: "Cobreloa (Calama) y Cobresal (El Salvador) animan el Clásico del Cobre desde los años 80."
    },
    {
      id: "ez_14",
      category: "Chilenos en España",
      difficulty: "easy",
      question: "¿Quién es el único futbolista chileno que jugó en el primer equipo del Real Madrid, ganando La Liga y el trofeo Pichichi (28 goles) en 1994-95?",
      options: ["Arturo Vidal", "Alexis Sánchez", "Iván Zamorano", "Claudio Bravo"],
      correct: 2,
      fact: "Iván Zamorano brilló en el Real Madrid entre 1992 y 1996, siendo campeón y máximo goleador de la liga española en 1994-95."
    },

    // ==================== NIVEL INTERMEDIO (RÉCORDS, CLUBES Y ESTADIOS) ====================
    {
      id: "md_1",
      category: "Récords Goleadores",
      difficulty: "medium",
      question: "¿Quién es el máximo goleador histórico de la Primera División de Chile con 221 goles?",
      options: ["Francisco 'Chamaco' Valdés", "Pedro 'Heidi' González", "Carlos Caszely", "Esteban Paredes"],
      correct: 3,
      fact: "Esteban Paredes marcó 221 goles en Primera División (2000-2022), superando los 215 de Francisco 'Chamaco' Valdés y los 214 de Pedro González."
    },
    {
      id: "md_2",
      category: "Récords de Torneo",
      difficulty: "medium",
      question: "¿Cuál fue la mayor goleada por diferencia de goles en la historia de la Primera División chilena (1934)?",
      options: [
        "Colo-Colo 10-0 Regional Atacama",
        "Unión Española 14-1 Morning Star",
        "Magallanes 11-0 Deportivo Alemán",
        "U. Católica 10-1 Palestino"
      ],
      correct: 1,
      fact: "En 1934 Unión Española venció 14-1 a Morning Star (+13). Ese mismo año Magallanes derrotó 14-2 a Santiago National (récord de 16 goles totales en un partido)."
    },
    {
      id: "md_3",
      category: "Arqueros Goleadores",
      difficulty: "medium",
      question: "Contando toda su carrera profesional, ¿quién es el arquero chileno con MÁS goles oficiales anotados en la historia (24 tantos)?",
      options: ["Johnny Herrera", "Marco Cornez", "Nicolás Peric", "Claudio Bravo"],
      correct: 1,
      fact: "Marco Cornez convirtió 24 goles oficiales en su carrera (la mayoría de penal y tiro libre), superando los 5 goles oficiales de Johnny Herrera."
    },
    {
      id: "md_4",
      category: "Imbatibilidad",
      difficulty: "medium",
      question: "¿Cuántos minutos estuvo sin recibir goles José María 'Tati' Buljubasich en 2005 con Universidad Católica?",
      options: ["1.012 minutos", "1.180 minutos", "1.352 minutos", "1.500 minutos"],
      correct: 2,
      fact: "El 'Tati' Buljubasich alcanzó 1.352 minutos con su arco invicto en el Clausura 2005, superando los 1.012 minutos de Eduardo Fournier (1985)."
    },
    {
      id: "md_5",
      category: "Tetracampeones",
      difficulty: "medium",
      question: "¿Qué dos clubes son los únicos que han logrado un tetracampeonato en Primera División (en torneos cortos y largos respectivamente)?",
      options: [
        "Colo-Colo y Universidad de Chile",
        "Colo-Colo y Universidad Católica",
        "Magallanes y Colo-Colo",
        "Universidad de Chile y Cobreloa"
      ],
      correct: 1,
      fact: "Colo-Colo ganó 4 torneos cortos seguidos (2006-2007 con Claudio Borghi, de 41 años) y Universidad Católica ganó 4 torneos largos seguidos (2018-2021)."
    },
    {
      id: "md_6",
      category: "Premios Individuales",
      difficulty: "medium",
      question: "¿Qué leyenda chilena ganó tres veces seguidas el premio 'Mejor Futbolista de América' (1974, 1975 y 1976) y estuvo en el XI Ideal del Mundial 1974?",
      options: ["Carlos Caszely", "Leonel Sánchez", "Elías Figueroa", "Alberto Fouillioux"],
      correct: 2,
      fact: "Don Elías Figueroa fue tricampeón de América en la encuesta de El País (74-76). Los otros chilenos que lo ganaron son Salas (97), Matías Fernández (06) y Alexis (15)."
    },
    {
      id: "md_7",
      category: "Estadios y Geografía",
      difficulty: "medium",
      question: "¿Cuál es el estadio profesional ubicado a MAYOR altitud en el fútbol chileno (~2.600 metros sobre el nivel del mar, en la Región de Atacama)?",
      options: ["Estadio El Cobre (El Salvador)", "Estadio Zorros del Desierto (Calama)", "Estadio Carlos Dittborn (Arica)", "Estadio Tierra de Campeones (Iquique)"],
      correct: 0,
      fact: "El Estadio El Cobre de El Salvador (casa de Cobresal) se ubica a cerca de 2.600 msnm, superando en altitud al Estadio Zorros del Desierto de Calama (~2.274 msnm)."
    },
    {
      id: "md_8",
      category: "Estadios Curiosos",
      difficulty: "medium",
      question: "¿Qué estadio chileno es famoso por tener una capacidad (12.000 a 15.000 personas) equivalente a casi el doble de la población de su ciudad?",
      options: ["Estadio El Cobre de El Salvador", "Estadio CAP de Talcahuano", "Estadio La Portada", "Estadio Municipal de La Cisterna"],
      correct: 0,
      fact: "El Estadio El Cobre de Cobresal alberga entre 12.000 y 15.000 espectadores en un campamento minero de apenas 7.000 a 8.000 habitantes."
    },
    {
      id: "md_9",
      category: "Chilenos Más Ganadores",
      difficulty: "medium",
      question: "¿Quién es el futbolista chileno con más títulos oficiales en toda la historia (superando los 25 trofeos entre clubes y La Roja)?",
      options: ["Claudio Bravo", "Alexis Sánchez", "Arturo Vidal", "Eduardo Vargas"],
      correct: 2,
      fact: "Arturo 'King' Vidal lidera el palmarés histórico chileno con más de 25 títulos en Colo-Colo, Juventus, Bayern, Barcelona, Inter, Flamengo y La Roja."
    },
    {
      id: "md_10",
      category: "La Roja en Mundiales",
      difficulty: "medium",
      question: "En el Mundial de Sudáfrica 2010, ¿contra qué selección cortó Chile una sequía de 48 años sin ganar un partido en Copas del Mundo (1-0 con gol de Jean Beausejour)?",
      options: ["Suiza", "Honduras", "España", "Australia"],
      correct: 1,
      fact: "El 1-0 ante Honduras en Nelspruit (gol de Jean Beausejour el 16 de junio de 2010) fue el primer triunfo mundialista de La Roja desde el tercer lugar en Chile 1962."
    },
    {
      id: "md_11",
      category: "Curiosidades de Clubes",
      difficulty: "medium",
      question: "¿Qué club de Primera División nació originalmente en 1910 como un club de ciclismo antes de abrir su rama de fútbol?",
      options: ["Palestino", "Unión Española", "Audax Italiano", "Everton"],
      correct: 2,
      fact: "Audax Italiano fue fundado en 1910 como 'Audax Club Ciclista Italiano' antes de incorporar el fútbol."
    },
    {
      id: "md_12",
      category: "Goles Memorables",
      difficulty: "medium",
      question: "¿En qué puerto chileno ejecutó Ramón Unzaga por primera vez en 1914 la acrobática jugada bautizada mundialmente como 'La Chilena'?",
      options: ["Valparaíso", "Coquimbo", "Talcahuano", "Iquique"],
      correct: 2,
      fact: "Ramón Unzaga realizó la jugada en 1914 en el Estadio El Morro de Talcahuano, y la prensa argentina la bautizó 'chilena' en el Sudamericano de 1916."
    },
    {
      id: "md_13",
      category: "Goleadores por Club",
      difficulty: "medium",
      question: "¿Quiénes son los máximos goleadores históricos oficiales de Colo-Colo y Universidad de Chile respectivamente?",
      options: [
        "Esteban Paredes (CC) y Marcelo Salas (U)",
        "Carlos Caszely (CC, 208) y Carlos 'Tanque' Campos (U, 199)",
        "Francisco Valdés (CC) y Leonel Sánchez (U)",
        "Carlos Caszely (CC) y Pedro 'Heidi' González (U)"
      ],
      correct: 1,
      fact: "Carlos Caszely lidera en Colo-Colo con 208 goles (seguido por Chamaco Valdés con 206 y Paredes con 198), y Carlos Campos lidera en la U con 199 (seguido por Leonel con 167)."
    },
    {
      id: "md_14",
      category: "Goleadores por Club",
      difficulty: "medium",
      question: "¿A qué histórico delantero superó Fernando Zampedri en 2024 (118 goles) para convertirse en el máximo artillero histórico de Universidad Católica?",
      options: ["Alberto Fouillioux", "Raimundo Infante", "Rodrigo 'Chamuca' Barrera", "Milovan Mirosevic"],
      correct: 2,
      fact: "Fernando Zampedri dejó atrás la marca de 118 tantos que Rodrigo Barrera ostentaba en Universidad Católica."
    },
    {
      id: "md_15",
      category: "Goleador Mundial",
      difficulty: "medium",
      question: "¿Qué delantero chileno fue premiado por la IFFHS como el 'Máximo Goleador Mundial de Primera División' en 2006 tras anotar 34 goles en liga (47 en el año)?",
      options: ["Alexis Sánchez", "Esteban Paredes", "Humberto 'Chupete' Suazo", "Eduardo Vargas"],
      correct: 2,
      fact: "En un 2006 inolvidable con Colo-Colo, 'Chupete' Suazo marcó 34 goles en el torneo nacional y 47 oficiales en el año calendario."
    },
    {
      id: "md_16",
      category: "Trébol Nacional",
      difficulty: "medium",
      question: "Además de Colo-Colo, U. de Chile, U. Católica y Unión Española, ¿qué quinto club ha ganado el 'Trébol Nacional' (Primera, Copa Chile y Supercopa)?",
      options: ["Cobreloa", "Magallanes", "Everton", "Huachipato"],
      correct: 1,
      fact: "Magallanes completó el Trébol Nacional y además logró el triplete más rápido del fútbol chileno en enero de 2023 (Primera B, Copa Chile y Supercopa en solo 75 días)."
    },
    {
      id: "md_17",
      category: "Récords de Ataque",
      difficulty: "medium",
      question: "¿Qué equipo ostenta el récord histórico de más goles anotados en un solo campeonato nacional con 105 conquistas en 1962?",
      options: ["Colo-Colo 1991", "El 'Ballet Azul' de U. de Chile 1962", "Magallanes 1934", "Universidad Católica 1994"],
      correct: 1,
      fact: "El mítico 'Ballet Azul' de Universidad de Chile convirtió 105 goles en el campeonato de 1962, cifra jamás igualada en un torneo chileno."
    },
    {
      id: "md_18",
      category: "Finales Históricas",
      difficulty: "medium",
      question: "¿Cuál fue la PRIMERA final en toda la historia de la Primera División de Chile que se definió mediante tanda de penales?",
      options: [
        "Apertura 2004 (Universidad de Chile vs Cobreloa en Calama)",
        "Clausura 2005 (Universidad Católica vs Universidad de Chile)",
        "Apertura 2006 (Colo-Colo vs Universidad de Chile)",
        "Apertura 2009 (Universidad de Chile vs Unión Española)"
      ],
      correct: 0,
      fact: "En el Apertura 2004 (tras empatar 0-0 y 1-1), Universidad de Chile venció 4-2 por penales a Cobreloa en Calama con remate definitivo de Johnny Herrera, siendo la primera final de Primera decidida desde los 12 pasos (Clausura 2005 fue la segunda y Apertura 2006 la tercera)."
    },
    {
      id: "md_19",
      category: "Trofeo Copa Chile",
      difficulty: "medium",
      question: "¿Con qué minerales y piedras chilenas está adornado el imponente trofeo de la Copa Chile (de 1,35 metros y 14 kilos, entregado desde 1974)?",
      options: [
        "Cobre puro y cuarzo blanco",
        "Lapislázuli, ágatas y ónix",
        "Esmeraldas y oro del norte",
        "Plata pura y obsidiana volcánica"
      ],
      correct: 1,
      fact: "La Copa Chile mide 1,35 m sin su base, pesa 14 kilos y lleva incrustaciones de lapislázuli, ágatas y ónix extraídos de distintas zonas de Chile."
    },
    {
      id: "md_20",
      category: "Partido Más Remoto",
      difficulty: "medium",
      question: "En la Copa Chile 2009 se disputó el partido oficial más remoto de la historia del fútbol chileno en Hanga Roa. ¿Quiénes se enfrentaron?",
      options: [
        "Selección de Juan Fernández vs Santiago Wanderers",
        "Selección de Rapa Nui vs Colo-Colo",
        "Punta Arenas vs Universidad Católica",
        "Selección de Chiloé vs Universidad de Chile"
      ],
      correct: 1,
      fact: "Colo-Colo viajó a Isla de Pascua para enfrentar a la selección de Rapa Nui en Hanga Roa en el denominado 'Partido del Siglo' de la Copa Chile 2009."
    },
    {
      id: "md_21",
      category: "Primera B Histórica",
      difficulty: "medium",
      question: "Sumando sus etapas históricas (Green Cross y actual), ¿qué institución sureña acumula 5 títulos anuales de Primera B (1960, 1963, 1991, 2001 y 2015-16)?",
      options: ["Rangers de Talca", "Deportes Temuco", "Curicó Unido", "Santiago Morning"],
      correct: 1,
      fact: "Deportes Temuco suma 5 coronas anuales en la categoría de plata (dos como Green Cross y tres como Deportes Temuco)."
    },
    {
      id: "md_22",
      category: "Campeones Inéditos",
      difficulty: "medium",
      question: "¿Qué club ostenta el hito único en Chile de ganar Primera B en un año (1970) y salir campeón de Primera División al año siguiente (1971)?",
      options: ["Cobreloa", "Unión San Felipe", "Huachipato", "Cobresal"],
      correct: 1,
      fact: "El inolvidable Unión San Felipe de Luis 'Locutín' Santibáñez ganó el ascenso en 1970 y conquistó el título de Primera División de inmediato en 1971."
    },

    // ==================== NIVEL DIFÍCIL (SOLO PARA FUTBOLEROS) ====================
    {
      id: "hd_1",
      category: "Rachas Históricas",
      difficulty: "hard",
      question: "¿Qué club ostenta el invicto general más largo entre torneos nacionales del fútbol chileno con 44 partidos sin perder (1977-1978)?",
      options: ["Universidad de Chile", "Colo-Colo", "Palestino", "Unión Española"],
      correct: 2,
      fact: "Palestino encadenó 44 partidos invicto (399 días entre agosto de 1977 y septiembre de 1978) coronándose campeón nacional de 1978."
    },
    {
      id: "hd_2",
      category: "Localía Imbatible",
      difficulty: "hard",
      question: "¿Cuántos partidos consecutivos estuvo invicto como local Cobreloa en Calama entre 1979 y 1985?",
      options: ["54 partidos", "72 partidos", "91 partidos", "105 partidos"],
      correct: 2,
      fact: "Cobreloa mantuvo 91 partidos sin perder en el antiguo Municipal de Calama entre 1979 y 1985, uno de los récords de localía más largos del fútbol mundial."
    },
    {
      id: "hd_3",
      category: "Récords Individuales",
      difficulty: "hard",
      question: "¿Quién tiene el récord de más goles anotados en UN SOLO partido de Primera División chilena (7 goles en 1993)?",
      options: ["Luka Tudor", "Luis Hernán Álvarez", "Carlos Caszely", "Alberto Acosta"],
      correct: 0,
      fact: "Luka Tudor convirtió 7 goles en la victoria 8-3 de Universidad Católica sobre Deportes Antofagasta en San Carlos de Apoquindo en 1993."
    },
    {
      id: "hd_4",
      category: "Récords de Velocidad",
      difficulty: "hard",
      question: "¿Quién marcó el gol más rápido en la historia de la Primera División de Chile, a solo 7,3 segundos del pitazo inicial en 2010?",
      options: ["Héctor Mancilla (Colo-Colo)", "Carlos Aguiar (Huachipato vs U. de Chile)", "Rubén Martínez (Cobresal)", "Jaime Riveros (Wanderers)"],
      correct: 1,
      fact: "El volante uruguayo Carlos Aguiar anotó a los 7,3 segundos para Huachipato ante Universidad de Chile en Talcahuano el 21 de agosto de 2010 (seguido por Gabriel Graciani con 8,3s en 2024)."
    },
    {
      id: "hd_5",
      category: "Expulsiones Récord",
      difficulty: "hard",
      question: "¿Qué jugador protagonizó la expulsión más rápida de un suplente en el fútbol chileno, viendo la roja directa apenas 9 segundos después de entrar a la cancha en 1996?",
      options: ["Kalule Meléndez", "Gary Medel", "Wilmer Velásquez", "Candonga Carreño"],
      correct: 2,
      fact: "El delantero hondureño Wilmer 'Matador' Velásquez ingresó al 62' por Deportes Concepción ante U. Católica en abril de 1996 y fue expulsado 9 segundos después por falta sobre Jorge Vargas."
    },
    {
      id: "hd_6",
      category: "Presencias y Títulos",
      difficulty: "hard",
      question: "¿Quién es el futbolista con MÁS partidos jugados en la historia de la Primera División de Chile (624 encuentros entre 1965 y 1987)?",
      options: ["Luis Fuentes", "Adolfo Nef", "Vladimir Bigorra", "Moisés Villarroel"],
      correct: 1,
      fact: "El legendario arquero Adolfo 'Gringo' Nef disputó 624 partidos en Primera División vistiendo a la U, Colo-Colo, la UC, Magallanes y San Luis."
    },
    {
      id: "hd_7",
      category: "Más Campeones",
      difficulty: "hard",
      question: "¿Qué dos futbolistas comparten el récord absoluto de más títulos de Primera División ganados en Chile con 11 coronas cada uno?",
      options: [
        "Marcelo Ramírez y Johnny Herrera",
        "Luis Mena y José Pedro Fuenzalida",
        "Arturo Vidal y Jaime Pizarro",
        "David Henríquez y Mario Lepe"
      ],
      correct: 1,
      fact: "Luis 'Multicampeón' Mena (todos con Colo-Colo) y José Pedro 'Chapa' Fuenzalida (con Colo-Colo y Universidad Católica) suman 11 títulos de liga cada uno."
    },
    {
      id: "hd_8",
      category: "Goleador en un Torneo",
      difficulty: "hard",
      question: "¿Quién ostenta el récord de más goles en UN SOLO torneo nacional de Primera División chilena con 37 tantos en el campeonato de 1963?",
      options: ["Luis Hernán Álvarez", "Carlos Campos", "Esteban Paredes", "Óscar Fabbiani"],
      correct: 0,
      fact: "Luis Hernán Álvarez marcó unos inalcanzables 37 goles para Colo-Colo en el torneo único de 1963 (mientras que en año calendario con dos torneos cortos Patricio Galaz sumó 42 en 2004)."
    },
    {
      id: "hd_9",
      category: "Rachas Históricas",
      difficulty: "hard",
      question: "En la Liga de Primera 2025, ¿qué club batió el récord de más triunfos consecutivos dentro de un mismo campeonato chileno, superando las 13 victorias seguidas de la U de 1999?",
      options: ["Colo-Colo", "Universidad Católica", "Coquimbo Unido", "Huachipato"],
      correct: 2,
      fact: "Coquimbo Unido hizo historia en su campaña campeona de 2025 encadenando entre 14 y 16 victorias consecutivas en un mismo torneo nacional, dejando atrás las 13 de Universidad de Chile en 1999."
    },
    {
      id: "hd_10",
      category: "Definiciones Infartantes",
      difficulty: "hard",
      question: "¿Cuántos lanzamientos penales se ejecutaron en la tanda más larga en la historia de la Primera División chilena (Unión Española 10-9 U. Católica en semifinales del Apertura 2005)?",
      options: ["22 penales", "16 penales", "28 penales", "34 penales"],
      correct: 0,
      fact: "El 26 de junio de 2005 se patearon 22 penales (11 por equipo) en San Carlos de Apoquindo, clasificando Unión Española por 10-9 rumbo al título del Apertura 2005."
    },
    {
      id: "hd_11",
      category: "Mundial de Chile 1962",
      difficulty: "hard",
      question: "¿Cómo se llamaba el balón oficial fabricado artesanalmente en Chile con 18 paneles amarillos para el Mundial de 1962?",
      options: ["Cóndor", "Crack", "Andes", "Estrella"],
      correct: 1,
      fact: "El balón 'Crack' fue confeccionado en Chile por Manufacturas de Caucho Blasmar y revolucionó el diseño esférico antes de la era Adidas."
    },
    {
      id: "hd_12",
      category: "Mundial de Chile 1962",
      difficulty: "hard",
      question: "Tras el terremoto de Valdivia de 1960, ¿cuáles fueron las únicas 4 ciudades sede del Mundial de Chile 1962?",
      options: [
        "Santiago, Valparaíso, Concepción y Antofagasta",
        "Santiago, Viña del Mar, Rancagua y Arica",
        "Santiago, Viña del Mar, Talca y Coquimbo",
        "Santiago, Rancagua, Concepción y Temuco"
      ],
      correct: 1,
      fact: "De 8 sedes originales quedaron Santiago, Viña del Mar, Rancagua y Arica (donde el colombiano Marcos Coll anotó el único gol olímpico en la historia de los Mundiales)."
    },
    {
      id: "hd_13",
      category: "Ataja Penales",
      difficulty: "hard",
      question: "¿Quién es el arquero con más penales atajados en la historia de la Primera División chilena (29 penales detenidos)?",
      options: ["Daniel Chirinos", "Sergio Livingstone", "Roberto Rojas", "Nelson Tapia"],
      correct: 0,
      fact: "Daniel Chirinos atajó 29 penales en Primera División (principalmente en Audax Italiano). Y en un solo partido, Salvador Gálvez (San Felipe, 1963) atajó 3 ante San Luis."
    },
    {
      id: "hd_14",
      category: "Récords de Edad",
      difficulty: "hard",
      question: "¿Quién es el debutante más joven en la historia de la Primera División chilena con apenas 14 años, 9 meses y 24 días?",
      options: ["Alexis Sánchez", "Nicolás Millán", "Darío Osorio", "Iván Román"],
      correct: 1,
      fact: "Nicolás Millán debutó con 14 años, 9 meses y 24 días en Colo-Colo de Claudio Borghi ante Santiago Wanderers en 2006."
    },
    {
      id: "hd_15",
      category: "Goleador Chileno Total",
      difficulty: "hard",
      question: "Sumando clubes en Chile, el extranjero y la Selección, ¿quién es el futbolista chileno con MÁS goles oficiales en toda la historia (376 tantos)?",
      options: ["Iván Zamorano", "Esteban Paredes", "Osvaldo 'Pata Bendita' Castro", "Jorge Robledo"],
      correct: 2,
      fact: "Osvaldo 'Pata Bendita' Castro convirtió 376 goles oficiales brillando en Unión La Calera, Deportes Concepción y el fútbol mexicano."
    },
    {
      id: "hd_16",
      category: "Récord de Asistencia",
      difficulty: "hard",
      question: "¿Qué partido ostenta el récord histórico de público pagado en la liga chilena con 85.268 espectadores en el Estadio Nacional (29 de diciembre de 1962)?",
      options: [
        "Colo-Colo vs Universidad de Chile",
        "Clásico Universitario (U. de Chile vs U. Católica)",
        "Colo-Colo vs Cobreloa",
        "Universidad de Chile vs Unión Española"
      ],
      correct: 1,
      fact: "El Clásico Universitario del 29 de diciembre de 1962 congregó a 85.268 espectadores pagados en Ñuñoa, con victoria de la U por 4-1 sobre la UC."
    },
    {
      id: "hd_17",
      category: "Historia Mundialista",
      difficulty: "hard",
      question: "¿Quién anotó el primer gol de Chile en la historia de las Copas del Mundo (ante México en Uruguay 1930)?",
      options: ["Guillermo Subiabre", "Carlos Vidal", "Eberardo Villalobos", "Guillermo Saavedra"],
      correct: 1,
      fact: "Carlos 'Zorro' Vidal convirtió el primer tanto mundialista de La Roja en la victoria 3-0 frente a México en Montevideo 1930."
    },
    {
      id: "hd_18",
      category: "Estadios Desaparecidos",
      difficulty: "hard",
      question: "¿Cómo se llamaba el fallido proyecto de estadio de Universidad de Chile en 1980 en El Sauzal cuyas estructuras metálicas terminaron en Iquique?",
      options: ["El Romántico Azul", "La Caldera Azul", "Estadio El Chuncho", "Coliseo de Ñuñoa"],
      correct: 1,
      fact: "En 1980 la U proyectó 'La Caldera Azul' en Américo Vespucio con Las Torres, pero la crisis frenó la obra y sus estructuras quedaron oxidadas en Iquique."
    },
    {
      id: "hd_19",
      category: "Árbitros Chilenos",
      difficulty: "hard",
      question: "¿Quién es el único árbitro chileno que ha dirigido partidos en DOS Copas del Mundo distintas (México 1986 e Italia 1990)?",
      options: ["Carlos Chandía", "Alberto Warnken", "Hernán Silva", "Enrique Osses"],
      correct: 2,
      fact: "Hernán Silva dirigió en México 86 e Italia 90. Alberto Warnken fue el pionero arbitral chileno en el primer Mundial de 1930."
    },
    {
      id: "hd_20",
      category: "Rachas Goleadoras",
      difficulty: "hard",
      question: "¿Qué futbolista anotó goles durante 15 fechas consecutivas en el Apertura 2004 jugando por Santiago Wanderers?",
      options: ["Patricio Galaz", "Jaime 'Liebre' Riveros", "Humberto Suazo", "Salvador Cabañas"],
      correct: 1,
      fact: "Jaime 'La Liebre' Riveros marcó en 15 jornadas seguidas en el Apertura 2004 (21 goles en esa racha), récord absoluto del balompié nacional."
    },
    {
      id: "hd_21",
      category: "Hechos Históricos",
      difficulty: "hard",
      question: "En el famoso 'Partido Fantasma' de 1973 rumbo al Mundial de 1974 (sin la URSS en cancha), ¿quién anotó el simbólico 1-0 con arco vacío?",
      options: ["Carlos Caszely", "Francisco 'Chamaco' Valdés", "Alberto Fouillioux", "Leonardo Véliz"],
      correct: 1,
      fact: "La URSS no viajó al Estadio Nacional y la FIFA ordenó sacar desde el centro: el capitán Francisco 'Chamaco' Valdés empujó el balón al arco vacío."
    },
    {
      id: "hd_22",
      category: "Goles Legendarios",
      difficulty: "hard",
      question: "¿Quién marcó el mítico 'Gol Imposible' de tiro libre casi sin ángulo ante Uruguay en el Estadio Nacional por las Eliminatorias de 1985?",
      options: ["Jorge 'Mortero' Aravena", "José Luis Sierra", "Hugo Rubio", "Juan Carlos Letelier"],
      correct: 0,
      fact: "Jorge 'El Mortero' Aravena clavó un zurdazo con efecto imposible desde el vértice de la línea de fondo izquierda frente a Rodolfo Rodríguez en 1985."
    },
    {
      id: "hd_23",
      category: "Ascensos y Copas",
      difficulty: "hard",
      question: "¿Qué dos clubes comparten el récord histórico de más ascensos a la Primera División de Chile con 9 subidas cada uno?",
      options: [
        "Deportes Temuco y Santiago Morning",
        "Rangers de Talca y Deportes La Serena",
        "San Luis de Quillota y Curicó Unido",
        "Santiago Wanderers y Everton"
      ],
      correct: 1,
      fact: "Rangers de Talca y Deportes La Serena (que logró su noveno ascenso en 2024) lideran el historial del fútbol chileno con 9 ascensos a Primera División cada uno."
    },
    {
      id: "hd_24",
      category: "Campeones del Mundo en Chile",
      difficulty: "hard",
      question: "¿Qué campeón del mundo con Italia en Alemania 2006 jugó en Santiago Wanderers durante la temporada 1997?",
      options: ["Mauro Camoranesi", "Cristian Zaccardo", "Simone Perrotta", "Marco Materazzi"],
      correct: 0,
      fact: "El argentino nacionalizado italiano Mauro Camoranesi defendió la camiseta verde de Santiago Wanderers en 1997 antes de ir a la Juventus y ganar el Mundial 2006."
    },
    {
      id: "hd_25",
      category: "Récords Disciplinarios",
      difficulty: "hard",
      question: "¿Qué chileno recibió la PRIMERA tarjeta roja oficial en toda la historia de las Copas del Mundo (Alemania 1974), quedando en el Récord Guinness?",
      options: ["Elías Figueroa", "Carlos Caszely", "Alberto Quintano", "Guillermo Páez"],
      correct: 1,
      fact: "En el debut ante Alemania Federal en Berlín 1974, el árbitro turco Doğan Babacan mostró a Carlos Caszely la primera tarjeta roja en la historia de los Mundiales."
    },
    {
      id: "hd_26",
      category: "Récords Disciplinarios",
      difficulty: "hard",
      question: "¿Quién es el futbolista con MÁS tarjetas rojas en la historia del campeonato nacional chileno (24 expulsiones) y quién es el arquero más expulsado (14)?",
      options: [
        "Arturo Sanhueza (24) y Johnny Herrera (14)",
        "Moisés Villarroel (24) y Nicolás Peric (14)",
        "Kalule Meléndez (24) y Roberto Rojas (14)",
        "Luis Chavarría (24) y Marco Cornez (14)"
      ],
      correct: 1,
      fact: "Moisés Villarroel lidera el ranking histórico con 24 tarjetas rojas (1995-2014), mientras que Nicolás 'Loco' Peric es el portero más expulsado en Primera con 14."
    },
    {
      id: "hd_27",
      category: "Goleadores por Club",
      difficulty: "hard",
      question: "¿Quién es el máximo goleador histórico de Cobreloa con 151 tantos oficiales defendiendo la camiseta naranja?",
      options: ["Marco Antonio 'Fantasma' Figueroa", "Juan Covarrubias", "Patricio Galaz", "Washington Olivera"],
      correct: 1,
      fact: "El zurdo Juan Covarrubias encabeza la tabla histórica de Cobreloa con 151 goles, escoltado por Washington 'Trapo' Olivera y Marco Antonio Figueroa."
    },
    {
      id: "hd_28",
      category: "Torneos Experimentales",
      difficulty: "hard",
      question: "¿Cuántos equipos llegaron a disputar la Primera División de Chile en el maratónico campeonato de 1984 tras anularse los descensos por la Copa de la República?",
      options: ["20 clubes", "22 clubes", "26 clubes", "30 clubes"],
      correct: 2,
      fact: "Como Santiago Wanderers se salvó por decreto al ser semifinalista de la Copa de la República y Unión Española reclamó, se anularon los descensos y jugaron 26 clubes en dos zonas."
    },
    {
      id: "hd_29",
      category: "Partido con Más Goles",
      difficulty: "hard",
      question: "¿Cuál fue el partido con MÁS goles totales en la historia de la Primera División chilena (16 tantos en un solo encuentro en 1934)?",
      options: [
        "Unión Española 14-1 Morning Star",
        "Magallanes 14-2 Santiago National",
        "Colo-Colo 11-5 Bádminton",
        "Audax Italiano 12-4 Green Cross"
      ],
      correct: 1,
      fact: "El triunfo 14-2 de Magallanes sobre Santiago National en 1934 sumó 16 goles en 90 minutos, récord absoluto de anotaciones en un partido de Primera División."
    },
    {
      id: "hd_30",
      category: "Campeones Invictos",
      difficulty: "hard",
      question: "¿Cuáles son los únicos DOS clubes en toda la historia de la Primera División de Chile que lograron coronarse campeones sin perder un solo partido?",
      options: [
        "Universidad de Chile y Colo-Colo",
        "Magallanes y Colo-Colo",
        "Palestino y Universidad de Chile",
        "Cobreloa y Universidad Católica"
      ],
      correct: 1,
      fact: "Solo Magallanes (en 1934) y Colo-Colo (en 1937 y 1941) lograron levantar el título de Primera División de Chile de manera invicta de punta a punta."
    },
    {
      id: "hd_31",
      category: "Anécdotas de Clásicos",
      difficulty: "hard",
      question: "En un Clásico Universitario, el defensa Cristián Álvarez se puso al arco por lesión de Johnny Walker y atajó un penal. ¿Qué árbitro supuestamente le avisó el lado?",
      options: ["Rubén Selman", "Carlos Chandía", "Pablo Pozo", "Enrique Osses"],
      correct: 1,
      fact: "Con la UC sin cambios, el 'Huaso' Cristián Álvarez se puso los guantes de Johnny Walker y detuvo el penal de la U en una de las anécdotas más famosas asociadas a Carlos Chandía."
    },
    {
      id: "hd_32",
      category: "Goles Fantasma",
      difficulty: "hard",
      question: "El 15 de agosto de 1998 (Deportes Concepción vs Deportes Temuco), ¿qué jugador celebró un insólito 'gol' validado tras entrar por un agujero exterior de la malla lateral?",
      options: ["Luis 'Chiqui' Chavarría", "José Luis 'Pelé' Álvarez", "Francisco Huaiquipán", "Rodolfo Moya"],
      correct: 0,
      fact: "Luis 'Chiqui' Chavarría anotó el 1-0 definitivo para Deportes Concepción con un remate que ingresó por un forado externo de la red rota y que el árbitro convalidó."
    },
    {
      id: "hd_33",
      category: "Copa Libertadores",
      difficulty: "hard",
      question: "¿Cuál fue el primer club chileno en ganar un partido oficial en Brasil por Copa Libertadores (2-1 a Botafogo en el Estadio Maracaná el 6 de abril de 1973)?",
      options: ["Colo-Colo", "Cobreloa", "Palestino", "Unión Española"],
      correct: 0,
      fact: "El inolvidable Colo-Colo 1973 del 'Zorro' Álamos venció 2-1 a Botafogo en el Maracaná con goles de Carlos Caszely y Francisco 'Chamaco' Valdés, logrando el primer triunfo chileno en Brasil."
    },
    {
      id: "hd_34",
      category: "Copa Libertadores",
      difficulty: "hard",
      question: "¿Cuál es la mayor goleada conseguida por un equipo chileno en la historia de la Copa Libertadores (8-0 en 1970)?",
      options: [
        "Colo-Colo 8-0 Universitario de La Paz",
        "U. Católica 8-0 Mineros de Guayana",
        "U. de Chile 8-0 Rangers",
        "Cobreloa 8-0 Oriente Petrolero"
      ],
      correct: 0,
      fact: "Colo-Colo derrotó 8-0 a Universitario de La Paz en 1970, seguido en el ranking por el 7-0 de Universidad Católica sobre Mineros de Guayana en 1997."
    },
    {
      id: "hd_35",
      category: "Orígenes e Historia",
      difficulty: "hard",
      question: "¿Cómo se llamaba el club surgido en Chile a inicios del siglo XX considerado uno de los primeros equipos de fútbol femenino documentados de Sudamérica?",
      options: ["Las Cóndores de Santiago", "La Flor de Chile", "Estrella Femenina de Valparaíso", "Unión Femenina Nacional"],
      correct: 1,
      fact: "'La Flor de Chile' es reconocido por los historiadores como pionero del fútbol femenino documentado en Sudamérica a comienzos del siglo XX."
    },
    {
      id: "hd_36",
      category: "Cultura e Himnos",
      difficulty: "hard",
      question: "¿Qué Premio Nacional de Artes Musicales compuso en 1941 la música del himno oficial de Universidad Católica?",
      options: ["Vicente Bianchi", "Valentín Trujillo", "Roberto Inglez", "Lucho Gatica"],
      correct: 0,
      fact: "El maestro Vicente Bianchi compuso el himno cruzado en 1941 (con letra de Charles Garnham), mientras que el himno de Colo-Colo fue grabado en 1953 por Carlos Ulloa."
    },
    {
      id: "hd_37",
      category: "Ligas y Jugadores Exóticos",
      difficulty: "hard",
      question: "¿Qué futbolista chileno se transformó en figura, campeón de Sudáfrica y mundialista de clubes con el Mamelodi Sundowns?",
      options: ["Ronnie Fernández", "Marcelo Allende", "Gerson Acevedo", "Ángelo Henríquez"],
      correct: 1,
      fact: "Marcelo Allende brilló en el Mamelodi Sundowns sudafricano, mientras que Ronnie Fernández fue campeón y goleador con el Selangor FC en Malasia."
    },
    {
      id: "hd_38",
      category: "Extranjeros Inolvidables",
      difficulty: "hard",
      question: "¿Qué defensor haitiano jugó en Santiago Morning y Magallanes en Chile antes de consagrarse figura y campeón de la Copa Sudamericana con Liga de Quito?",
      options: ["Ricardo Adé", "Duckens Nazon", "Occupé Bayenga", "Frantz Pierrot"],
      correct: 0,
      fact: "Ricardo Adé dio sus primeros pasos importantes en Sudamérica en Santiago Morning y Magallanes antes de brillar como capitán y campeón continental en Ecuador."
    },
    {
      id: "hd_39",
      category: "Dinastías Chilenas",
      difficulty: "hard",
      question: "¿Qué históricos hermanos chilenos nacidos en Iquique hicieron historia en Inglaterra ganando la FA Cup con el Newcastle United en los años 50?",
      options: [
        "Andrés e Ignacio Prieto",
        "Jorge y Eduardo Robledo",
        "Víctor Hugo y Cristián Castañeda",
        "Humberto y Guillermo Subiabre"
      ],
      correct: 1,
      fact: "Jorge 'George' Robledo (goleador de la liga inglesa) y su hermano Eduardo 'Ted' Robledo conquistaron la FA Cup con Newcastle United antes de jugar juntos en Colo-Colo."
    },
    {
      id: "hd_40",
      category: "Liguilla de Ascenso",
      difficulty: "hard",
      question: "En noviembre de 2022, ¿qué equipo logró su primer ascenso a Primera División goleando 5-0 como visitante a Cobreloa en Calama?",
      options: ["Deportes Limache", "Deportes Copiapó", "Magallanes", "AC Barnechea"],
      correct: 1,
      fact: "Deportes Copiapó protagonizó la final de liguilla más abultada al imponerse por un histórico 5-0 sobre Cobreloa en el Estadio Zorros del Desierto."
    },
    {
      id: "hd_41",
      category: "Clubes en Primera",
      difficulty: "hard",
      question: "¿Cuántos clubes diferentes han participado en la Primera División de Chile desde 1933 (incluyendo equipos como Deportes Aviación, Carlos Walker o Metropolitano)?",
      options: ["38 clubes", "45 clubes", "55 clubes", "68 clubes"],
      correct: 2,
      fact: "Un total de 55 instituciones distintas han pisado la máxima categoría desde los 8 fundadores de 1933 (Audax, Bádminton, Colo-Colo, Green Cross, Magallanes, Morning Star, Santiago National y Unión Española)."
    },
    {
      id: "hd_42",
      category: "Récords de Puntos",
      difficulty: "hard",
      question: "En el torneo largo bicentenario de 34 fechas de 2010, ¿cuántos puntos alcanzó Universidad Católica para coronarse campeona tras remontar a Colo-Colo?",
      options: ["68 puntos", "71 puntos", "74 puntos", "79 puntos"],
      correct: 2,
      fact: "La UC de Juan Antonio Pizzi sumó 74 puntos en 34 jornadas en 2010, una de las mayores cosechas en la era de 3 puntos por triunfo."
    },
    {
      id: "ez_15",
      category: "Clásicos Regionales",
      difficulty: "easy",
      question: "¿Qué clubes animan el tradicional 'Clásico del Norte Grande' y el 'Clásico de la Región de Coquimbo' respectivamente?",
      options: [
        "Antofagasta vs Cobreloa y Copiapó vs La Serena",
        "Deportes Iquique vs San Marcos de Arica y La Serena vs Coquimbo Unido",
        "Cobreloa vs Iquique y Ovalle vs Coquimbo Unido",
        "San Marcos vs Antofagasta y Cobresal vs La Serena"
      ],
      correct: 1,
      fact: "Iquique vs San Marcos de Arica paraliza el Norte Grande, mientras que Deportes La Serena vs Coquimbo Unido divide a dos ciudades vecinas."
    },
    {
      id: "ez_16",
      category: "Historia de Clubes",
      difficulty: "easy",
      question: "¿Qué club fundado en 1955 (tras la fusión de O'Higgins Braden y América) lleva el apellido de un prócer de la Independencia de Chile?",
      options: ["Rangers de Talca", "O'Higgins de Rancagua", "Curicó Unido", "Magallanes"],
      correct: 1,
      fact: "O'Higgins de Rancagua nació en 1955 honrando a Bernardo O'Higgins, protagonista de la histórica Batalla de Rancagua de 1814."
    },
    {
      id: "md_23",
      category: "Finales Internacionales",
      difficulty: "medium",
      question: "¿Ante qué club mexicano cayó Colo-Colo en la final de la Copa Sudamericana 2006 (única final Conmebol ganada por un equipo de la Concacaf)?",
      options: ["Club América", "Chivas de Guadalajara", "Pachuca", "Cruz Azul"],
      correct: 2,
      fact: "El Colo-Colo de Borghi, Suazo, Matías Fernández y Alexis cayó 1-2 en el Estadio Nacional ante Pachuca en diciembre de 2006."
    },
    {
      id: "md_24",
      category: "Campeones Inéditos",
      difficulty: "medium",
      question: "¿Cuáles fueron los tres clubes que ganaron el PRIMER título de Primera División de toda su historia durante el siglo XXI?",
      options: [
        "Huachipato, Audax Italiano y Everton",
        "O'Higgins (2013), Cobresal (2015) y Coquimbo Unido (2025)",
        "Unión La Calera, Ñublense y Coquimbo Unido",
        "Universidad de Concepción, O'Higgins y Cobresal"
      ],
      correct: 1,
      fact: "O'Higgins (Apertura 2013 con Berizzo), Cobresal (Clausura 2015 con Giovagnoli) y Coquimbo Unido (2025 con Esteban González) estrenaron su palmarés de liga en el siglo XXI."
    },
    {
      id: "md_25",
      category: "Dorsales con Historia",
      difficulty: "medium",
      question: "¿En honor a qué recordado futbolista retiró temporalmente Universidad Católica la camiseta número 11 tras su fallecimiento en 1995?",
      options: ["Alberto Fouillioux", "Raimundo 'Mumo' Tupper", "Ignacio Prieto", "Sergio Livingstone"],
      correct: 1,
      fact: "El dorsal 11 cruzado quedó inmortalizado en homenaje a Raimundo 'Mumo' Tupper, símbolo eterno de Universidad Católica."
    },
    {
      id: "md_26",
      category: "La Roja Récords",
      difficulty: "medium",
      question: "¿Quién es el arquero con más vallas invictas en la historia de la Selección Chilena adulta, superando los 55 partidos sin recibir goles?",
      options: ["Sergio Livingstone", "Roberto Rojas", "Nelson Tapia", "Claudio Bravo"],
      correct: 3,
      fact: "El capitán bicampeón Claudio Bravo dejó su arco en cero en más de 55 de sus 150 partidos internacionales con La Roja."
    },
    {
      id: "roja_17",
      category: "Eliminatorias",
      difficulty: "laroja",
      question: "En las Eliminatorias a Rusia 2018, ¿por la alineación indebida de qué jugador le otorgó la FIFA a Chile los puntos del empate 0-0 ante Bolivia?",
      options: ["Marcelo Martins", "Nelson Cabrera", "Alejandro Chumacero", "Carlos Lampe"],
      correct: 1,
      fact: "Bolivia alineó a Nelson Cabrera sin cumplir los años de residencia exigidos por FIFA, otorgándose la victoria 3-0 por secretaría a Chile (y también a Perú)."
    },
    {
      id: "roja_18",
      category: "Juegos Olímpicos",
      difficulty: "laroja",
      question: "¿En qué Juegos Olímpicos debutó la Selección Chilena en 1928, logrando además su primer triunfo oficial en Europa (3-1 sobre México)?",
      options: ["París 1924", "Ámsterdam 1928", "Berlín 1936", "Londres 1948"],
      correct: 1,
      fact: "Chile debutó en el fútbol olímpico en Ámsterdam 1928, venciendo 3-1 a México en la ronda de consuelo con triplete de Guillermo Subiabre."
    },
    {
      id: "hd_43",
      category: "Historia Fundacional",
      difficulty: "hard",
      question: "Durante la histórica gira europea de Colo-Colo en 1927, ¿en qué ciudad española falleció trágicamente su fundador y capitán David Arellano?",
      options: ["Madrid", "Sevilla", "Valladolid", "La Coruña"],
      correct: 2,
      fact: "David Arellano sufrió una peritonitis tras un golpe fortuito en un amistoso ante la Real Unión Deportiva en Valladolid en mayo de 1927; desde entonces Colo-Colo lleva el luto negro en su insignia."
    },
    {
      id: "hd_44",
      category: "Memoria del Fútbol",
      difficulty: "hard",
      question: "¿Qué club campeón chileno sufrió en 1961 una dolorosa tragedia aérea en la cordillera del Maule tras disputar un duelo de Copa Chile en Osorno?",
      options: ["Ferrobadminton", "Green Cross", "Magallanes", "Santiago Morning"],
      correct: 1,
      fact: "El avión que trasladaba a parte del plantel de Green Cross (incluido el astro argentino Eliseo Mouriño) cayó en el cordón del Nevado de Longaví en abril de 1961."
    },
    {
      id: "hd_45",
      category: "Historias de Película",
      difficulty: "hard",
      question: "¿En qué club profesional chileno jugó el futbolista ruso Maksim Molokoedov tras ser descubierto jugando en un taller deportivo penitenciario?",
      options: ["Magallanes", "Santiago Morning", "Palestino", "AC Barnechea"],
      correct: 1,
      fact: "Dirigido por 'Clavito' Godoy y descubierto por Frank Lobos, el ruso Maksim Molokoedov fichó y anotó goles en Santiago Morning en 2012."
    },
    {
      id: "hd_46",
      category: "Récords Curiosos",
      difficulty: "hard",
      question: "En la 4ª fecha de la Primera B 2023 se registró la jornada menos goleadora en la historia de la categoría. ¿Cuántos goles hubo en total en los 8 partidos?",
      options: ["3 goles", "5 goles", "7 goles", "9 goles"],
      correct: 2,
      fact: "Se convirtieron apenas 7 goles en 8 encuentros (0,88 por partido), quedando 10 de los 16 clubes sin festejar en toda la fecha."
    },
    {
      id: "hd_47",
      category: "Clásico Porteño",
      difficulty: "hard",
      question: "¿Cuál fue el insólito marcador de la mayor goleada registrada en un Clásico Porteño (Copa Carlos Varela de 1950, marcado por una protesta rival)?",
      options: ["Everton 10-0 Wanderers", "Everton 17-0 Wanderers", "Wanderers 12-1 Everton", "Everton 14-2 Wanderers"],
      correct: 1,
      fact: "En la Copa Carlos Varela de 1950, Everton venció por 17-0 a un equipo juvenil/protesta de Santiago Wanderers, el resultado más abultado en la historia del puerto."
    }
  ]
};

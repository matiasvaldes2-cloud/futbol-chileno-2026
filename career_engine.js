// ============================================================================
// MODO CARRERA JUGADOR v3.0 (20 AÑOS · PARTIDO A PARTIDO · ECONOMÍA REALISTA)
// - Plantillas oficiales actualizadas ESPN 2026 conectadas en vivo (compañeros
//   reales y nombres reales de defensas/arqueros rivales).
// - Economía realista en Pesos Chilenos ($ CLP): comienzas a los 17 años con
//   apenas $150.000 CLP y sueldos mensuales acorde al tamaño real de cada club
//   (topes estrictos en clubes chicos vs sueldos estrella solo en los Grandes).
// - Negociación Salarial Interactiva mediante serie de 3 preguntas del Quiz
//   para conseguir hasta +35% de sueldo frente al directorio del club.
// - Tienda y Vida Fuera de Cancha SIN marcas reales (parodias con emblemas
//   propios): Casas, Autos, Zapatillas, Ropa, Tecnología, Comida, Discos,
//   Inversiones anuales, Stud de Caballos de Carrera, Apuestas y Sobornos.
// - Copa Libertadores de altísima exigencia (potencias de 85 a 93 de Media).
// - Partidos Importantes con Quiz + Arco Interactivo tipo Tanda de Penales:
//   elige a qué rincón patear con probabilidad 70/30 ante equipos pequeños y
//   50/50 ante equipos grandes o potencias internacionales.
// ============================================================================

(() => {
  const SAVE_KEY = 'fq_player_career_20y_v4';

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

  // Formatea miles de CLP (kCLP) a pesos chilenos reales: 150 -> "$150.000", 1350 -> "$1.350.000"
  function fmtCLP(kClp) {
    const pesos = Math.round((kClp || 0) * 1000);
    const sign = pesos < 0 ? '-' : '';
    const absStr = Math.abs(pesos)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${sign}$${absStr}`;
  }

  const POSITIONS = [
    { id: 'DEL', label: '⚔️ Centrodelantero (9)', goalBase: 0.44, astBase: 0.14 },
    { id: 'EXT', label: '⚡ Extremo / 10 Creativo', goalBase: 0.27, astBase: 0.31 },
    { id: 'MED', label: '🎯 Volante Mixto', goalBase: 0.14, astBase: 0.24 },
    { id: 'DEF', label: '🛡️ Defensa Central / Lateral', goalBase: 0.06, astBase: 0.10 },
    { id: 'ARQ', label: '🧤 Arquero', goalBase: 0.005, astBase: 0.02 }
  ];

  const TACTICAL_ROLES_BY_POS = {
    DEL: [
      { id: 'ref9', name: '🎯 9 de Referencia (Zampedri)', desc: 'Fija centrales y define en el área.', goalMult: 1.16, astMult: 0.92, stamExtra: 0, teamBonus: 1.2, fitForms: ['4-2-3-1', '4-1-4-1', '3-4-2-1', '4-3-3', '4-2-3-1-flick'] },
      { id: 'falso9', name: '🧠 Falso 9 Asociativo', desc: 'Baja a pasillos interiores y asiste en diagonal.', goalMult: 0.92, astMult: 1.42, stamExtra: 1, teamBonus: 1.6, fitForms: ['4-3-3-falso9', '3-4-3-rombo', '3-2-4-1', '3-4-2-1', '4-1-4-1'] },
      { id: 'split9', name: '⚡ Ruptura & Split Striker', desc: 'Pica al espacio exterior; exige más piernas.', goalMult: 1.10, astMult: 1.16, stamExtra: 2, teamBonus: 1.4, fitForms: ['4-4-2', '4-4-2-rombo', '3-5-2', '3-1-4-2', '3-4-1-2', '5-3-2'] }
    ],
    EXT: [
      { id: 'inv_wing', name: '🔥 Extremo a Pierna Cambiada', desc: 'Recorta hacia dentro para buscar el arco.', goalMult: 1.22, astMult: 1.0, stamExtra: 1, teamBonus: 1.4, fitForms: ['4-2-3-1', '4-2-3-1-flick', '4-3-3-falso9', '3-4-3'] },
      { id: 'zona14_10', name: '🎩 Enganche #10 en Zona 14', desc: 'Filtra pases entre líneas detrás del 9.', goalMult: 0.95, astMult: 1.34, stamExtra: 0, teamBonus: 1.8, fitForms: ['4-2-3-1', '4-4-2-rombo', '3-4-2-1', '3-4-1-2', '3-2-4-1', '3-4-3-rombo'] },
      { id: 'touchline', name: '📐 Extremo Abierto en Banda', desc: 'Desborde y centros; alto recorrido.', goalMult: 1.04, astMult: 1.22, stamExtra: 2, teamBonus: 1.5, fitForms: ['4-3-3', '3-2-4-1', '3-4-3', '4-4-2', '4-1-4-1'] }
    ],
    MED: [
      { id: 'piv6', name: '🛡️ Pivote Único / Ancla #6', desc: 'Equilibrio táctico y vigilancia defensiva.', goalMult: 0.76, astMult: 1.02, stamExtra: 1, teamBonus: 2.1, fitForms: ['4-1-4-1', '4-3-3', '4-3-3-falso9', '3-1-4-2', '4-2-3-1', '3-4-2-1'] },
      { id: 'mezzala8', name: '🚀 Mezzala / Box-to-Box #8', desc: 'Llega al área rival; mayor desgaste físico.', goalMult: 1.32, astMult: 1.12, stamExtra: 2, teamBonus: 1.5, fitForms: ['4-3-3', '3-5-2', '4-4-2', '4-4-2-rombo', '4-1-4-1', '4-2-3-1-flick'] },
      { id: 'regista', name: '🧭 Organizador de Salida', desc: 'Pases filtrados y control del ritmo.', goalMult: 0.86, astMult: 1.35, stamExtra: 0, teamBonus: 1.9, fitForms: ['4-2-3-1', '3-2-4-1', '3-4-3-rombo', '3-1-4-2', '3-4-2-1'] }
    ],
    DEF: [
      { id: 'carrilero', name: '⚡ Carrilero de Banda Completa', desc: 'Sube como extremo y baja a línea de 5 (gran desgaste).', goalMult: 1.42, astMult: 1.50, stamExtra: 3, teamBonus: 1.5, fitForms: ['3-5-2', '3-1-4-2', '3-4-1-2', '3-4-3', '3-4-2-1', '4-4-2-rombo'] },
      { id: 'invertido', name: '🧠 Lateral/Central Invertido', desc: 'Se cierra al cuadrado central en posesión.', goalMult: 1.04, astMult: 1.28, stamExtra: 1, teamBonus: 2.0, fitForms: ['3-2-4-1', '4-3-3', '4-2-3-1', '3-4-3-rombo'] },
      { id: 'offside_cb', name: '🧱 Caudillo Zonal & Offside', desc: 'Ordena la última línea y gana de arriba.', goalMult: 0.95, astMult: 0.85, stamExtra: 0, teamBonus: 2.0, fitForms: ['4-4-2', '4-2-3-1-flick', '5-3-2', '4-1-4-1', '4-2-3-1'] }
    ],
    ARQ: [
      { id: 'sweeper_gk', name: '👟 Arquero-Líbero de Salida', desc: 'Cubre la espalda de defensas adelantadas.', goalMult: 1.0, astMult: 1.6, stamExtra: 0, teamBonus: 2.0, fitForms: ['4-2-3-1-flick', '4-3-3', '4-3-3-falso9', '3-4-3-rombo', '3-2-4-1'] },
      { id: 'shot_stopper', name: '🧤 Muralla Bajo Palos (Castellón/Peranic)', desc: 'Seguridad bajo los tres tubos y penales.', goalMult: 1.0, astMult: 1.0, stamExtra: 0, teamBonus: 1.9, fitForms: ['4-4-2', '5-3-2', '4-1-4-1', '3-5-2', '4-2-3-1'] }
    ]
  };

  // Catálogo de Tienda, Lujos, Comida, Discos, Inversiones y Caballos (100% marcas parodia con diseño propio)
  const SHOP_CATALOG = [
    // CASAS
    { id: 'casa_depto', cat: 'casas', repeatable: false, cost: 42000, upkeep: 120, restBonus: 1, fame: 4, xp: 0, fis: 0, brand: 'INMO-ANDES', bg: 'linear-gradient(135deg,#0ea5e9,#1e3a8a)', emblem: '🏢', name: 'Depto Estudio "Vista Estadio"', desc: 'Tu primer departamento propio cerca del centro de entrenamiento (+1% descanso por fecha).' },
    { id: 'casa_condo', cat: 'casas', repeatable: false, cost: 125000, upkeep: 320, restBonus: 2, fame: 9, xp: 0, fis: 0, brand: 'CORDILLERA', bg: 'linear-gradient(135deg,#10b981,#065f46)', emblem: '🏡', name: 'Casa Condominio "Quincho Dorado"', desc: 'Patio amplio, quincho de piedra y gimnasio básico en casa (+2% descanso por fecha).' },
    { id: 'casa_pent', cat: 'casas', repeatable: false, cost: 265000, upkeep: 650, restBonus: 3, fame: 15, xp: 0, fis: 0, brand: 'CUMBRES VIP', bg: 'linear-gradient(135deg,#8b5cf6,#4c1d95)', emblem: '🌆', name: 'Penthouse "Torre Oriente"', desc: 'Jacuzzi panorámico sobre Santiago y sala de crioterapia (+3% descanso, +15 Fama).' },
    { id: 'casa_mansion', cat: 'casas', repeatable: false, cost: 540000, upkeep: 1400, restBonus: 4, fame: 25, xp: 3, fis: 0, brand: 'EL REY ESTATE', bg: 'linear-gradient(135deg,#f59e0b,#78350f)', emblem: '🏰', name: 'Mansión "El Crá" con Cancha & Spa', desc: 'Cancha de futbolito iluminada, piscina temperada y cine privado (+4% descanso, +25 Fama).' },

    // AUTOS (Marcas Parodia)
    { id: 'auto_swift', cat: 'autos', repeatable: false, cost: 6500, upkeep: 40, fame: 3, xp: 0, fis: 0, brand: 'SUZUKO', bg: 'linear-gradient(135deg,#475569,#1e293b)', emblem: 'S⚡', name: 'Hatchback "Suzuko Swiftillo 1.4"', desc: 'Económico, fiel y aperrador para llegar temprano a la práctica.' },
    { id: 'auto_bmd', cat: 'autos', repeatable: false, cost: 38000, upkeep: 180, fame: 8, xp: 0, fis: 0, brand: 'BeEmeDoble', bg: 'linear-gradient(135deg,#2563eb,#0f172a)', emblem: '⊕BM', name: 'SUV "BeEmeDoble X-Turbo"', desc: 'Vidrios polarizados y llantas negras de 21 pulgadas (+8 Fama).' },
    { id: 'auto_porche', cat: 'autos', repeatable: false, cost: 105000, upkeep: 420, fame: 15, xp: 0, fis: 0, brand: 'PORCHETA', bg: 'linear-gradient(135deg,#eab308,#713f12)', emblem: '🛡️911', name: 'Deportivo "Porcheta 911 Andino"', desc: 'Tracción trasera y rugido alemán al entrar al estacionamiento del estadio.' },
    { id: 'auto_ferraro', cat: 'autos', repeatable: false, cost: 235000, upkeep: 950, fame: 24, xp: 0, fis: 0, brand: 'FERRARO', bg: 'linear-gradient(135deg,#dc2626,#7f1d1d)', emblem: '🐎FR', name: 'Superdeportivo "Ferraro Potro Rojo"', desc: 'Color rojo fuego, motor V8 central y portada segura en todos los diarios (+24 Fama).' },
    { id: 'auto_lambor', cat: 'autos', repeatable: false, cost: 310000, upkeep: 1200, fame: 30, xp: 0, fis: 0, brand: 'LAMBORGOL', bg: 'linear-gradient(135deg,#facc15,#18181b)', emblem: '🐂LG', name: 'Hiperauto "Lamborgol Torito Oro"', desc: 'Puertas tijera doradas. El auto más llamativo del fútbol chileno (+30 Fama).' },

    // ZAPATILLAS & ROPA (Marcas Parodia con Emblemas Propios)
    { id: 'zap_naiki', cat: 'moda', repeatable: false, cost: 185, upkeep: 0, fame: 2, xp: 3, fis: 0, brand: 'NAIKI', bg: 'linear-gradient(135deg,#ec4899,#7e22ce)', emblem: '⚡✓', name: 'Chuteadores "Naiki Mercurio Flúor"', desc: 'Ultralivianos con tilde-relámpago; mejoran tu agarre y pique corto (+3% XP Media).' },
    { id: 'zap_adidos', cat: 'moda', repeatable: false, cost: 195, upkeep: 0, fame: 2, xp: 3, fis: 0, dt: 2, brand: 'ADIDÓS', bg: 'linear-gradient(135deg,#111827,#2563eb)', emblem: '////', name: 'Botines "Adidós Cuatro-Bandas Pro"', desc: 'Clásico cuero negro con cuatro franjas blancas para pegarle con rosca (+3% XP, +2 DT).' },
    { id: 'zap_jordan', cat: 'moda', repeatable: false, cost: 340, upkeep: 0, fame: 4, xp: 0, fis: 0, brand: 'JORDÁN', bg: 'linear-gradient(135deg,#e11d48,#111827)', emblem: '🏀23', name: 'Zapatillas "Jordán Vuelo-23 Retro"', desc: 'Caña alta rojo/negro para bajar del bus del equipo con todo el corte (+4 Fama).' },
    { id: 'ropa_balen', cat: 'moda', repeatable: false, cost: 680, upkeep: 0, fame: 5, xp: 0, fis: 0, brand: 'BALENCIAGOL', bg: 'linear-gradient(135deg,#27272a,#09090b)', emblem: 'BG', name: 'Conjunto Oversize "Balenciagol"', desc: 'Polerón gigante tres tallas más grande de alta costura urbana (+5 Fama).' },
    { id: 'ropa_buitron', cat: 'moda', repeatable: false, cost: 2200, upkeep: 0, fame: 8, xp: 0, fis: 0, brand: 'LUIS BUITRÓN', bg: 'linear-gradient(135deg,#78350f,#451a03)', emblem: '❖LB', name: 'Neceser & Chaqueta "Luis Buitrón"', desc: 'Cuero café con monogramas dorados indispensable en concentraciones (+8 Fama).' },
    { id: 'ropa_guccini', cat: 'moda', repeatable: false, cost: 3600, upkeep: 0, fame: 10, xp: 0, fis: 0, brand: 'GUCCINI', bg: 'linear-gradient(135deg,#15803d,#b91c1c)', emblem: 'GG', name: 'Traje Italiano "Guccini Franja"', desc: 'Franja verde-roja para llegar a las galas del fútbol chileno (+10 Fama).' },
    { id: 'ropa_rolexo', cat: 'moda', repeatable: false, cost: 14800, upkeep: 0, fame: 15, xp: 0, fis: 0, brand: 'RÓLEXO', bg: 'linear-gradient(135deg,#ca8a04,#064e3b)', emblem: '👑RX', name: 'Reloj Coronado "Rólexo Oro Macizo"', desc: 'Bisel esmeralda y diamantes incrustados (+15 Fama).' },

    // TECNOLOGÍA
    { id: 'tech_pera', cat: 'tech', repeatable: false, cost: 1290, upkeep: 0, fame: 3, xp: 0, fis: 0, brand: 'PERATECH', bg: 'linear-gradient(135deg,#64748b,#0f172a)', emblem: '🍐17', name: 'Smartphone "PeraPhone 17 Titanium"', desc: 'Triple cámara con logo de pera mordida para tus historias de concentración (+3 Fama).' },
    { id: 'tech_play', cat: 'tech', repeatable: false, cost: 2100, upkeep: 0, fame: 3, xp: 0, fis: -3, fans: 4, brand: 'ESTACIÓNPLAY', bg: 'linear-gradient(135deg,#1d4ed8,#1e1b4b)', emblem: '△○✕', name: 'Consola "EstaciónPlay 6 + OLED 85"', desc: 'Partidas online hasta tarde con compañeros (+4 Fans, -3% energía).' },
    { id: 'tech_stream', cat: 'tech', repeatable: false, cost: 4200, upkeep: 0, fame: 8, xp: 0, fis: -2, fans: 9, brand: 'DIRECTOGOL', bg: 'linear-gradient(135deg,#7c3aed,#2e1065)', emblem: '🎥RGB', name: 'Setup Streamer "DirectoGol RGB"', desc: 'Silla gamer, micrófono estudio y luces neón para hacer directos (+9 Hinchada, +8 Fama).' },

    // COMIDA & DISCOS (Repetibles en cualquier momento)
    { id: 'food_mcronalds', cat: 'vida', repeatable: true, cost: 14, upkeep: 0, fame: 0, xp: -4, fis: -11, hangover: 1, dt: -2, brand: 'McRONALDS', bg: 'linear-gradient(135deg,#ef4444,#eab308)', emblem: '〽️🍔', name: 'Combo "McRonalds Doble Cuarto XL"', desc: 'Doble queso, papas gigantes y helado a medianoche (-11% Energía, -4 XP Media).' },
    { id: 'food_kentaqui', cat: 'vida', repeatable: true, cost: 18, upkeep: 0, fame: 0, xp: -3, fis: -9, hangover: 1, dt: -1, brand: 'KENTAQUI', bg: 'linear-gradient(135deg,#b91c1c,#f8fafc)', emblem: '🍗KF', name: 'Balde "Kentaqui Pollo Crispy"', desc: 'Fritura nocturna viendo series antes de entrenar (-9% Energía, -3 XP Media).' },
    { id: 'food_wagyu', cat: 'vida', repeatable: true, cost: 420, upkeep: 0, fame: 2, xp: 0, fis: -3, fans: 6, dt: 3, brand: 'DON WAGYU', bg: 'linear-gradient(135deg,#7c2d12,#431407)', emblem: '🥩🔥', name: 'Asado "Don Wagyu" para el Plantel', desc: 'Pagas el asado del jueves para unir al camarín (+6 Hinchada/Grupo, +3 DT).' },
    { id: 'food_chef', cat: 'vida', repeatable: true, cost: 850, upkeep: 0, fame: 1, xp: 5, fis: 20, cleanHangover: true, dt: 3, brand: 'NUTRICRÁ', bg: 'linear-gradient(135deg,#059669,#064e3b)', emblem: '🥗👨‍🍳', name: 'Plan Semanal "Chef & Nutricionista"', desc: 'Pauta profesional de alto rendimiento (+20% Energía, +5 XP Media y limpia excesos).' },
    { id: 'disco_bella', cat: 'vida', repeatable: true, cost: 160, upkeep: 0, fame: 5, xp: -5, fis: -16, hangover: 1, dt: -6, isDisco: true, brand: 'BELLA FLOW', bg: 'linear-gradient(135deg,#db2777,#4c1d95)', emblem: '🪩🍹', name: 'Noche en "Disco Bellavista Flow"', desc: 'Reggaetón y fotos con hinchas hasta las 3:30 AM (-16% Energía, -6 DT, +5 Fama).' },
    { id: 'disco_vipazo', cat: 'vida', repeatable: true, cost: 1150, upkeep: 0, fame: 13, xp: -9, fis: -24, hangover: 2, dt: -12, isDisco: true, brand: 'CLUB VIPAZO', bg: 'linear-gradient(135deg,#f43f5e,#31102f)', emblem: '🍾✨', name: 'Mesa VIP "Club Vipazo Chispitas"', desc: 'Botellas con bengalas hasta el amanecer (-24% Energía, -12 DT, alto riesgo de jugar mal).' },

    // INVERSIONES (Generan retorno anual pasivo al cierre de cada temporada)
    { id: 'inv_barber', cat: 'inversiones', repeatable: false, cost: 11000, annualMin: 1800, annualMax: 2700, brand: 'BARBER CRÁ', bg: 'linear-gradient(135deg,#0284c7,#0f172a)', emblem: '💈✂️', name: 'Barbería Urbana "El Corte del 10"', desc: 'Negocio seguro donde se cortan el pelo los futbolistas. Rinde ~$2.2M CLP al año.' },
    { id: 'inv_canchas', cat: 'inversiones', repeatable: false, cost: 42000, annualMin: 7500, annualMax: 10500, brand: 'FUTBOLITO 7', bg: 'linear-gradient(135deg,#16a34a,#052e16)', emblem: '⚽🏟️', name: 'Complejo "Futbolito 7 Pasto Pro"', desc: 'Arriendo de canchas sintéticas toda la semana. Rinde ~$9.0M CLP al año.' },
    { id: 'inv_restobar', cat: 'inversiones', repeatable: false, cost: 80000, annualMin: 13000, annualMax: 20500, brand: 'LA CHILENA', bg: 'linear-gradient(135deg,#d97706,#451a03)', emblem: '🍻📺', name: 'Restobar Deportivo "La Chilena"', desc: 'Pantallas gigantes y terraza llena los fines de semana. Rinde ~$16.5M CLP al año.' },
    { id: 'inv_cripto', cat: 'inversiones', repeatable: true, cost: 8000, annualMin: -5500, annualMax: 14500, brand: 'CHILITOCOIN', bg: 'linear-gradient(135deg,#f59e0b,#1e1b4b)', emblem: '🪙📈', name: 'Lote Cripto "ChilitoCoin Volátil"', desc: 'Alto riesgo: a fin de año puede darte hasta +$14.5M o hacerte perder -$5.5M.' },

    // CABALLOS DE CARRERA (Stud Hípico)
    { id: 'horse_maipo', cat: 'caballos', repeatable: false, cost: 14000, upkeep: 110, winProb: 0.34, prize: 5200, fame: 4, brand: 'STUD MAIPO', bg: 'linear-gradient(135deg,#92400e,#451a03)', emblem: '🐎🥉', name: 'Potrillo "Flecha del Maipo"', desc: 'Tu primer purasangre en el hipódromo (34% podio · premio $5.200.000).' },
    { id: 'horse_pista', cat: 'caballos', repeatable: false, cost: 45000, upkeep: 260, winProb: 0.47, prize: 14500, fame: 9, brand: 'STUD REAL', bg: 'linear-gradient(135deg,#b45309,#1c1917)', emblem: '🏇🥈', name: 'Purasangre "Rey de la Pista"', desc: 'Sangre ganadora para clásicos de velocidad (47% podio · premio $14.500.000).' },
    { id: 'horse_furia', cat: 'caballos', repeatable: false, cost: 105000, upkeep: 520, winProb: 0.58, prize: 30000, fame: 16, brand: 'STUD ORO', bg: 'linear-gradient(135deg,#eab308,#422006)', emblem: '🏆🐎', name: 'Campeón "Furia Chilena"', desc: 'Estrella de El Ensayo en el Club Hípico (58% podio · premio $30.000.000).' }
  ];

  // Acciones que aparecen dinámicamente ENTRE SEMANA durante el torneo (sin marcas reales)
  const MIDWEEK_ACTIONS = [
    { id: 'train', icon: '🏋️', title: 'Metódico del Entrenamiento', desc: 'Doble turno, definición y gimnasio extra entre semana.', tag: '+XP Media · +DT · -8% Energía' },
    { id: 'recovery', icon: '🧘', title: 'Kinesiología y Sueño Estricto', desc: 'Crioterapia, masajes y 9 horas de sueño antes del domingo.', tag: '+26% Energía · Previene Lesiones' },
    { id: 'disco', icon: '🪩', title: 'Salir al Club Vipazo el Jueves', desc: 'Mesa reservada hasta las 4:30 AM antes de concentrar (-$180.000).', tag: '-22% Energía · +Fama · Riesgo Mal Partido' },
    { id: 'mcdonalds', icon: '🍔', title: 'Bajón de McRonalds a Medianoche', desc: 'Dos combos doble cuarto con papas XL y batido (-$14.000).', tag: '-14% Energía · -XP Media · Riesgo Muscular' },
    { id: 'girlfriend', icon: '❤️', title: 'Vida Amorosa / Salir en Pareja', desc: 'Tarde tranquila en pareja o cita mediática con figura de TV.', tag: '+Ánimo o Drama de Farándula' },
    { id: 'conflict', icon: '🤬', title: 'Ser Conflictivo en la Práctica', desc: 'Cruzar fuerte a un compañero o encarar al DT frente al grupo.', tag: '+Polémica · -16% Confianza DT' },
    { id: 'thief', icon: '🧤', title: 'Hurtar en el Camarín', desc: 'Sustraer relojes o sobres de premios cuando todos van a las duchas.', tag: '+$1.5M a $3.5M · Riesgo Policía/Multa' },
    { id: 'betting', icon: '🎰', title: 'Arreglar Córners/Amarilla en BetGolazo', desc: 'Pactar una amarilla con apostadores clandestinos para la fecha.', tag: '+$4M a $8M · Jugarás Mal · Riesgo ANFP' },
    { id: 'betray_hint', icon: '🐍', title: 'Filtrar Camarín & Guiño al Rival', desc: 'Pasarle formación a un periodista y coquetear con el archirrival.', tag: '+$1.200.000 · -Hinchada · -Confianza DT' }
  ];

  const DILEMMAS = [
    {
      title: '🎰 Llamada Clandestina el Viernes por la Noche',
      text: 'Un corredor clandestino te ofrece $6.500.000 CLP en efectivo si mañana juegas a media máquina y haces una falta cerca del área.',
      choices: [
        { label: '💰 Aceptar el sobre ($6.500.000) y jugar condicionado', fx: { money: 6500, risk: 34, dt: -12, forceBadNext: true }, msg: 'Aceptaste el sobre clandestino. Llegas condicionado a jugar pésimo en la fecha.' },
        { label: '🚓 Rechazarlo de plano y avisar al capitán', fx: { risk: -12, dt: 10, xp: 8 }, msg: 'Denunciaste el intento de arreglo. El cuerpo técnico valoró tu profesionalismo.' },
        { label: '😈 Cobrar adelanto ($2.200.000) pero salir a ganar igual', fx: { money: 2200, risk: 18, fis: -8, xp: 5 }, msg: 'Te quedaste con el adelanto, aunque dormiste tenso pensando en represalias.' }
      ]
    },
    {
      title: '🪩 Video Filtrado Saliendo de Club Vipazo',
      text: 'Te grabaron a 48 horas del partido con una bolsa de combos McRonalds a las 3:40 de la madrugada.',
      choices: [
        { label: '🙏 Pedir disculpas al plantel y pagar multa interna ($600.000)', fx: { money: -600, dt: 4, fis: -8 }, msg: 'Asumiste tu error frente al grupo, aunque el trasnoche igual dejó pesadas tus piernas.' },
        { label: '🤬 Declarar: "En mi tiempo libre hago lo que quiero"', fx: { fame: 16, dt: -16, fans: -12, fis: -12, conflict: 1 }, msg: 'Incendiaste los paneles deportivos. El DT está furioso y llegas cansado.' }
      ]
    },
    {
      title: '🩺 Pinchazo en el Isquiotibial el Jueves',
      text: 'Sentiste un tirón atrás del muslo en el fútbol reducido. El kinesiólogo te pregunta si paras o te infiltras.',
      choices: [
        { label: '🧘 Cuidarte, bajar cargas y hacer fisioterapia', fx: { fis: 16, dt: -2 }, msg: 'Bajaste la carga a tiempo y evitaste que la sobrecarga pasara a desgarro.' },
        { label: '💉 Callarte la molestia e infiltrarte para entrenar a tope', fx: { fis: -15, xp: 10, dt: 6 }, msg: 'Entrenaste infiltrado impresionando al DT, pero tu músculo quedó al límite.' }
      ]
    },
    {
      title: '🐍 Café Secreto con Emisario del Archirrival',
      text: 'Un representante cercano al clásico rival te ofrece $3.000.000 por declarar que tu club actual "no tiene ambición".',
      choices: [
        { label: '🐍 Cobrar los $3.000.000 y lanzar la bomba en radio', fx: { money: 3000, fans: -32, fame: 18, betrayals: 1 }, msg: '¡Terremoto en el club! La barra te pifia desde el calentamiento.' },
        { label: '❤️ Rechazarlo y reafirmar tu compromiso con la camiseta', fx: { fans: 18, dt: 8, xp: 5 }, msg: 'La hinchada aplaudió tu lealtad absoluta.' }
      ]
    },
    {
      title: '⌚ Auspicio Local de Botines "Naiki / Adidós"',
      text: 'Una marca deportiva parodia te ofrece un bono si grabas un comercial toda la tarde previa a concentrar.',
      choices: [
        { label: '🎥 Grabar el comercial de 6 horas (+$1.400.000, -10% energía)', fx: { money: 1400, fame: 8, fis: -10 }, msg: 'Facturaste $1.400.000 en el rodaje, pero terminaste con las piernas cargadas.' },
        { label: '🛌 Rechazar el rodaje para descansar y estudiar al rival', fx: { fis: 10, xp: 8, dt: 5 }, msg: 'Priorizaste el descanso y llegas afilado al fin de semana.' }
      ]
    }
  ];

  const INJURIES_POOL = [
    { name: 'Contractura de gemelo', weeks: 1, xpLoss: 2 },
    { name: 'Microdesgarro isquiotibial', weeks: 2, xpLoss: 4 },
    { name: 'Esguince de tobillo grado II', weeks: 3, xpLoss: 6 },
    { name: 'Desgarro miofascial de cuádriceps', weeks: 4, xpLoss: 8 },
    { name: 'Esguince de rodilla (ligamento medial)', weeks: 6, xpLoss: 11 }
  ];

  function generateLeagueSchedule(clubIds) {
    const teams = [...clubIds];
    const n = teams.length;
    const firstHalf = [];
    const rot = [...teams];

    for (let r = 0; r < n - 1; r++) {
      const matches = [];
      for (let i = 0; i < n / 2; i++) {
        const t1 = rot[i];
        const t2 = rot[n - 1 - i];
        if (r % 2 === 0) matches.push({ home: t1, away: t2 });
        else matches.push({ home: t2, away: t1 });
      }
      firstHalf.push(matches);
      const last = rot.pop();
      rot.splice(1, 0, last);
    }

    const secondHalf = firstHalf.map((mList) => mList.map((m) => ({ home: m.away, away: m.home })));
    return [...firstHalf, ...secondHalf];
  }

  function getAll32Clubs() {
    const db = window.FM_CHILE_DATA;
    const calcBase = (c, fallback) => {
      if (!c.players || !c.players.length) return fallback;
      const top11 = c.players.map((p) => p[2] || 73).sort((a, b) => b - a).slice(0, 11);
      const sum = top11.reduce((s, v) => s + v, 0);
      return Math.round(sum / top11.length);
    };

    const mapRoster = (c) =>
      (c.players || []).map(([name, pos, ovr, meta]) => ({ name, pos, ovr, meta: meta || null }));

    const p1 = (db?.primera || []).map((c, idx) => ({
      id: c.id,
      name: c.name,
      rivalId: c.rivalId,
      stadium: c.stadium,
      aiFormation: c.aiFormation || '4-3-3',
      aiStyle: c.aiStyle || 'possession',
      division: 'primera',
      teamOvr: calcBase(c, 80 - Math.floor(idx * 0.4)),
      prestige: 86 - idx,
      roster: mapRoster(c)
    }));

    const p2 = (db?.primerab || []).map((c, idx) => ({
      id: c.id,
      name: c.name,
      rivalId: c.rivalId,
      stadium: c.stadium,
      aiFormation: c.aiFormation || '4-4-2',
      aiStyle: c.aiStyle || 'counter',
      division: 'primerab',
      teamOvr: calcBase(c, 74 - Math.floor(idx * 0.3)),
      prestige: 72 - Math.floor(idx * 0.8),
      roster: mapRoster(c)
    }));

    return [...p1, ...p2];
  }

  // Perfil financiero realista de cada club chileno (sueldos mensuales en miles de CLP = kCLP)
  function getClubFinancialProfile(club, activeDivision) {
    const id = club.id;
    if (['cc', 'uch', 'uc'].includes(id)) {
      return { tier: 1, label: '💎 Gigante Nacional', youthBase: 1350, maxCap: 58000, isBigClub: true };
    }
    if (['eve', 'coq', 'pal', 'ohi', 'hua', 'aud', 'nub', 'ser'].includes(id) && activeDivision === 'primera') {
      return { tier: 2, label: '🏟️ Primera Consolidado', youthBase: 880, maxCap: 15500, isBigClub: false };
    }
    if (activeDivision === 'primera' || ['cob', 'sw', 'ant', 'ue', 'iqq', 'tem'].includes(id)) {
      return { tier: 3, label: '⚽ Presupuesto Modesto', youthBase: 650, maxCap: 7600, isBigClub: false };
    }
    return { tier: 4, label: '🧱 Presupuesto Austero', youthBase: 520, maxCap: 3600, isBigClub: false };
  }

  // Calcula la oferta salarial MENSUAL inicial realista de un club según tu Media, Edad y el Tope del Club
  function computeBaseMonthlyOffer(club, division, ovr, age) {
    const fin = getClubFinancialProfile(club, division);
    if (age <= 18 && ovr <= 67) {
      return fin.youthBase;
    }
    // Curva exponencial: solo medias altas (80+) disparan sueldos grandes, y siempre frenados por el tope real del club
    const norm = clamp((ovr - 62) / 24, 0, 1.15); // 0 en OVR 62, 1.0 en OVR 86
    const curve = Math.pow(norm, 2.15);
    const raw = fin.youthBase + curve * (fin.maxCap * 0.78 - fin.youthBase);
    // Tope de oferta base antes de negociar (deja margen para subir negociando sin romper el techo del club)
    return clamp(Math.round(raw / 50) * 50, 500, Math.round(fin.maxCap * 0.82));
  }

  function pickQuizQuestionsForCareer(count = 3) {
    const pool = (window.CHILE_DATA && Array.isArray(window.CHILE_DATA.questions))
      ? window.CHILE_DATA.questions
      : [];
    if (!pool.length) {
      return [
        {
          question: '¿Qué club chileno conquistó la Copa Libertadores masculina de 1991?',
          options: ['Colo-Colo', 'Universidad de Chile', 'Cobreloa', 'Universidad Católica'],
          correctIndex: 0
        }
      ];
    }
    const copy = [...pool];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, count).map((q) => {
      const cIdx = q.correct != null ? q.correct : (q.answer != null ? q.answer : 0);
      const correctAns = q.options[cIdx];
      const opts = [...q.options];
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }
      return {
        category: q.category || 'Fútbol Chileno',
        question: q.question,
        options: opts,
        correctIndex: opts.indexOf(correctAns)
      };
    });
  }

  class PlayerCareerChile {
    constructor() {
      this.clubsCatalog = getAll32Clubs();
      this.state = this.load();
      this.transferFilterDiv = 'all';
      this.rightTab = 'table'; // 'table' | 'matches' | 'squad' | 'career'
      this.leftSubTab = 'play'; // 'play' | 'shop'
      this.shopCat = 'casas'; // 'casas' | 'autos' | 'moda' | 'tech' | 'vida' | 'inversiones' | 'caballos' | 'bajo_mundo'
    }

    load() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.leagueTable || !Array.isArray(parsed.schedule)) return null;
        if (!parsed.clubDivisions) {
          parsed.clubDivisions = {};
          this.clubsCatalog.forEach((c) => {
            parsed.clubDivisions[c.id] = c.division;
          });
        }
        return parsed;
      } catch (_) {
        return null;
      }
    }

    save() {
      if (this.state) localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
      else localStorage.removeItem(SAVE_KEY);
    }

    getClub(id) {
      return this.clubsCatalog.find((c) => c.id === id) || this.clubsCatalog[0];
    }

    getClubDivision(clubId, customMap = null) {
      const map = customMap || (this.state && this.state.clubDivisions) || null;
      if (map && map[clubId]) return map[clubId];
      return this.getClub(clubId).division;
    }

    buildInitialClubDivisions() {
      const map = {};
      this.clubsCatalog.forEach((c) => {
        map[c.id] = c.division;
      });
      return map;
    }

    getRoleSpec(posId, roleId) {
      const list = TACTICAL_ROLES_BY_POS[posId] || TACTICAL_ROLES_BY_POS.DEL;
      return list.find((r) => r.id === roleId) || list[0];
    }

    getFormationInfo(formKey) {
      const dict = window.FM_FORMATIONS || {};
      return dict[formKey] || dict['4-3-3'] || {
        label: formKey || '4-3-3',
        morphAttackLabel: '2-3-5',
        morphDefendLabel: '4-1-4-1',
        pros: 'Equilibrio entre control central y amplitud.',
        cons: 'Espacios a la espalda de laterales en transición.',
        counterTip: 'Ataca los espacios libres en transición tras recuperar.'
      };
    }

    initialContinentalForClub(clubId, div) {
      if (div !== 'primera') return null;
      if (['cc', 'uch', 'uc'].includes(clubId)) return 'libertadores';
      if (['eve', 'coq', 'lim', 'ser'].includes(clubId)) return 'sudamericana';
      return null;
    }

    initSeasonCompetitionState(division, continentalCup, activeClubId, clubDivisionsMap = null) {
      const divMap = clubDivisionsMap || (this.state && this.state.clubDivisions) || null;
      let divClubs = this.clubsCatalog.filter((c) => (divMap ? divMap[c.id] : c.division) === division);
      if (activeClubId && !divClubs.some((c) => c.id === activeClubId)) {
        const myClubObj = this.getClub(activeClubId);
        const swapOut = division === 'primera'
          ? divClubs.slice().sort((a, b) => a.prestige - b.prestige)[0]
          : divClubs.slice().sort((a, b) => b.prestige - a.prestige)[0];
        divClubs = divClubs.map((c) => (c.id === swapOut.id ? myClubObj : c));
      }
      const schedule = generateLeagueSchedule(divClubs.map((c) => c.id));
      const leagueTable = {};
      divClubs.forEach((c) => {
        leagueTable[c.id] = {
          id: c.id,
          team: c.name,
          pj: 0,
          g: 0,
          e: 0,
          p: 0,
          gf: 0,
          gc: 0,
          dif: 0,
          pts: 0
        };
      });

      return {
        schedule,
        leagueTable,
        round: 0,
        copaChileStage: 0,
        continentalStage: continentalCup ? 0 : -1,
        pendingCupQueue: [],
        seasonPlayoffState: null,
        nextEventCountdown: 2 + Math.floor(Math.random() * 3),
        seasonMatchesLog: [],
        seasonStats: { pj: 0, goals: 0, assists: 0, cleanSheets: 0, ratingSum: 0 },
        lastMatchSummary: null,
        racedHorseThisRound: false,
        rivalBribedNext: false,
        bribedPlayerName: ''
      };
    }

    startNewPlayer(name, posId, clubId) {
      const club = this.getClub(clubId);
      const clubDivisions = this.buildInitialClubDivisions();
      const startDiv = clubDivisions[club.id] || club.division;
      const baseOvr = startDiv === 'primera' ? 67 : 65;
      const baseOffer = computeBaseMonthlyOffer(club, startDiv, baseOvr, 17);
      const fin = getClubFinancialProfile(club, startDiv);
      const roles = TACTICAL_ROLES_BY_POS[posId] || TACTICAL_ROLES_BY_POS.DEL;
      const autoRole = roles.find((r) => r.fitForms.includes(club.aiFormation)) || roles[0];
      const contCup = this.initialContinentalForClub(club.id, startDiv);
      const comp = this.initSeasonCompetitionState(startDiv, contCup, club.id, clubDivisions);

      this.state = {
        name: (name || 'Matías "El Crá" Valdés').trim(),
        pos: posId,
        tacticalRole: autoRole.id,
        age: 17,
        year: 2026,
        seasonNum: 1,
        maxSeasons: 20,
        retired: false,

        clubId: club.id,
        division: startDiv,
        clubDivisions,
        lastSeasonMovements: null,
        continentalCup: contCup,

        // Economía realista en miles de CLP: arrancas con apenas $150.000 CLP
        monthlySalary: baseOffer,
        money: 150,
        ownedItems: [], // ids de objetos únicos comprados
        investmentsCounts: {}, // id -> cantidad

        ovr: baseOvr,
        ovrXp: 35,
        peakOvr: baseOvr,
        fitness: 94,
        coachTrust: 70,
        fanLove: 72,
        fame: 6,
        risk: 0,

        injuryWeeks: 0,
        injuryName: '',
        suspendedMatches: 0,
        hangoverPenalty: 0,
        forceBadNext: false,
        partner: 'Soltero',

        // Arranca negociando su primer contrato juvenil con la directiva
        phase: 'negotiate', // 'negotiate' | 'matchday' | 'midweek' | 'dilemma' | 'keymatch' | 'transfer' | 'retired'
        negotiation: {
          isInitial: true,
          targetClubId: club.id,
          isBetrayal: false,
          clubName: club.name,
          tierLabel: fin.label,
          baseOffer,
          maxCap: fin.maxCap,
          startedQuiz: false,
          qIdx: 0,
          correctCount: 0,
          questions: pickQuizQuestionsForCareer(3),
          lastFeedback: ''
        },
        currentDilemma: null,
        pendingKeyMatch: null,

        ...comp,

        seasonFeed: [
          `👟 A tus 17 años subes al plantel de ${club.name} con solo ${fmtCLP(150)} en tus ahorros. ¡Negocia tu primer sueldo mensual!`
        ],

        stats: {
          matches: 0,
          goals: 0,
          assists: 0,
          cleanSheets: 0,
          rojaCaps: 0,
          rojaGoals: 0,
          injuriesCount: 0,
          badMatches: 0,
          betrayals: 0,
          thefts: 0,
          bettingFixes: 0,
          bribesSent: 0,
          discoNights: 0,
          mcBurgers: 0,
          gymSessions: 0,
          conflicts: 0
        },
        trophies: {
          primera: 0,
          primerab: 0,
          copachile: 0,
          libertadores: 0,
          sudamericana: 0,
          mundialClubes: 0,
          copaAmerica: 0,
          mundialFifa: 0
        },
        clubsHistory: [club.name],
        yearlyLog: []
      };

      this.rightTab = 'table';
      this.leftSubTab = 'play';
      this.save();
      this.render();
    }

    // ========================================================================
    // NEGOCIACIÓN SALARIAL MEDIANTE SERIE DE 3 PREGUNTAS
    // ========================================================================
    beginContractNegotiation(targetClubId, isBetrayal = false) {
      const S = this.state;
      if (!S || S.phase !== 'transfer') return;
      if (window.stadiumAudio) window.stadiumAudio.click();

      const oldClub = this.getClub(S.clubId);
      const nextClub = this.getClub(targetClubId);
      const changedClub = oldClub.id !== nextClub.id;
      const targetDiv = this.getClubDivision(nextClub.id);
      const fin = getClubFinancialProfile(nextClub, targetDiv);
      const baseOffer = computeBaseMonthlyOffer(nextClub, targetDiv, S.ovr, S.age + 1);

      S.negotiation = {
        isInitial: false,
        targetClubId: nextClub.id,
        targetDiv,
        isBetrayal: Boolean(isBetrayal || (changedClub && oldClub.rivalId === nextClub.id)),
        clubName: nextClub.name,
        tierLabel: fin.label,
        baseOffer,
        maxCap: fin.maxCap,
        startedQuiz: false,
        qIdx: 0,
        correctCount: 0,
        questions: pickQuizQuestionsForCareer(3),
        lastFeedback: ''
      };
      S.phase = 'negotiate';
      this.save();
      this.render();
    }

    startSalaryQuizNegotiation() {
      const S = this.state;
      if (!S || S.phase !== 'negotiate' || !S.negotiation) return;
      if (window.stadiumAudio) window.stadiumAudio.click();
      S.negotiation.startedQuiz = true;
      S.negotiation.qIdx = 0;
      S.negotiation.correctCount = 0;
      S.negotiation.lastFeedback = '';
      this.save();
      this.render();
    }

    answerNegotiationQuestion(optIdx) {
      const S = this.state;
      if (!S || S.phase !== 'negotiate' || !S.negotiation || !S.negotiation.startedQuiz) return;
      const neg = S.negotiation;
      const curQ = neg.questions[neg.qIdx];
      if (!curQ) return;

      const ok = optIdx === curQ.correctIndex;
      if (ok) {
        neg.correctCount++;
        neg.lastFeedback = `✅ ¡Respuesta con jerarquía! El presidente asiente y sube los números (${neg.correctCount} aciertos).`;
        if (window.stadiumAudio) window.stadiumAudio.goal();
      } else {
        neg.lastFeedback = `❌ Dudaste en la mesa (Correcta: "${curQ.options[curQ.correctIndex]}"). El directorio se pone firme.`;
        if (window.stadiumAudio) window.stadiumAudio.miss();
      }

      neg.qIdx++;
      if (neg.qIdx >= neg.questions.length) {
        this.finalizeNegotiatedContract(true);
        return;
      }
      this.save();
      this.render();
    }

    finalizeNegotiatedContract(usedQuiz) {
      const S = this.state;
      if (!S || !S.negotiation) return;
      const neg = S.negotiation;

      let mult = 1.0;
      if (usedQuiz) {
        if (neg.correctCount === 3) mult = 1.35;
        else if (neg.correctCount === 2) mult = 1.20;
        else if (neg.correctCount === 1) mult = 1.08;
        else mult = 0.94;
      }

      const finalMonthly = clamp(Math.round((neg.baseOffer * mult) / 25) * 25, 480, neg.maxCap);
      const signBonus = usedQuiz && neg.correctCount === 3 ? Math.round(finalMonthly * 0.6) : 0;

      if (neg.isInitial) {
        S.monthlySalary = finalMonthly;
        if (signBonus > 0) S.money += signBonus;
        S.seasonFeed.unshift(
          usedQuiz
            ? `💼 Negociación cerrada (${neg.correctCount}/3 aciertos): firmaste en ${neg.clubName} por ${fmtCLP(finalMonthly)}/mes${signBonus ? ` + bono de firma de ${fmtCLP(signBonus)}` : ''}.`
            : `✍️ Firmaste tu primer contrato en ${neg.clubName} por ${fmtCLP(finalMonthly)}/mes.`
        );
        S.negotiation = null;
        S.phase = 'matchday';
        this.save();
        this.render();
        return;
      }

      // Era renovación o traspaso entre temporadas
      const oldClub = this.getClub(S.clubId);
      const nextClub = this.getClub(neg.targetClubId);
      const changedClub = oldClub.id !== nextClub.id;
      const targetDiv = neg.targetDiv || this.getClubDivision(nextClub.id);
      const targetCont = changedClub
        ? (S.nextContinentalByClub && S.nextContinentalByClub[nextClub.id]) || this.initialContinentalForClub(nextClub.id, targetDiv)
        : S.nextContinentalIfStay;

      S.monthlySalary = finalMonthly;
      if (signBonus > 0) S.money += signBonus;

      if (changedClub) {
        S.clubId = nextClub.id;
        S.division = targetDiv;
        S.continentalCup = targetCont;
        if (!S.clubsHistory.includes(nextClub.name)) S.clubsHistory.push(nextClub.name);

        if (neg.isBetrayal) {
          S.stats.betrayals++;
          const betrayBonus = Math.round(finalMonthly * 1.4);
          S.money += betrayBonus;
          S.fame = clamp(S.fame + 22, 0, 100);
          S.fanLove = 54;
          S.coachTrust = 74;
          S.seasonFeed = [
            `🐍 ¡TRAICIÓN NACIONAL! Cruzaste directo de ${oldClub.name} a ${nextClub.name} por ${fmtCLP(finalMonthly)}/mes (+prima ${fmtCLP(betrayBonus)}).`
          ];
        } else {
          S.fanLove = 72;
          S.coachTrust = 72;
          S.seasonFeed = [
            `✍️ Fichaste por ${nextClub.name} (${targetDiv === 'primera' ? 'Liga de Primera' : 'Primera B'}) con sueldo negociado de ${fmtCLP(finalMonthly)}/mes${signBonus ? ` (+${fmtCLP(signBonus)} prima)` : ''}.`
          ];
        }
      } else {
        S.division = targetDiv;
        S.continentalCup = targetCont;
        S.fanLove = clamp(S.fanLove + 7, 0, 100);
        S.seasonFeed = [
          `🤝 Renovaste en ${oldClub.name} para ${S.year + 1} por ${fmtCLP(finalMonthly)}/mes${signBonus ? ` (+${fmtCLP(signBonus)} prima)` : ''}.`
        ];
      }

      S.seasonNum++;
      S.year++;
      S.age++;
      S.fitness = clamp(S.fitness + 22, 68, 96);
      S.hangoverPenalty = 0;
      S.forceBadNext = false;

      const comp = this.initSeasonCompetitionState(S.division, S.continentalCup, S.clubId, S.clubDivisions);
      Object.assign(S, comp);
      S.negotiation = null;
      S.phase = 'matchday';

      if (window.stadiumAudio) window.stadiumAudio.whistle();
      this.save();
      this.render();
    }

    // Atajo compatible para llamadas directas o tests
    signForNextSeason(targetClubId, isBetrayal = false) {
      this.beginContractNegotiation(targetClubId, isBetrayal);
    }

    // ========================================================================
    // TIENDA SIN MARCAS REALES, INVERSIONES, CABALLOS, APUESTAS Y SOBORNOS
    // ========================================================================
    getHomeRestBonus() {
      const S = this.state;
      let bonus = 0;
      SHOP_CATALOG.filter((it) => it.cat === 'casas' && S.ownedItems.includes(it.id)).forEach((h) => {
        bonus = Math.max(bonus, h.restBonus || 0);
      });
      return bonus;
    }

    getMonthlyLuxuryUpkeep() {
      const S = this.state;
      let up = 0;
      SHOP_CATALOG.forEach((it) => {
        if (it.upkeep && S.ownedItems.includes(it.id)) up += it.upkeep;
      });
      return up;
    }

    buyShopItem(itemId) {
      const S = this.state;
      if (!S) return false;
      const item = SHOP_CATALOG.find((x) => x.id === itemId);
      if (!item) return false;
      if (!item.repeatable && S.ownedItems.includes(item.id)) return false;
      if (S.money < item.cost) {
        S.seasonFeed.unshift(`💸 Saldo insuficiente para "${item.name}": cuesta ${fmtCLP(item.cost)} y tienes ${fmtCLP(S.money)}.`);
        this.render();
        return false;
      }

      if (window.stadiumAudio) window.stadiumAudio.click();
      S.money -= item.cost;

      if (item.cat === 'inversiones') {
        S.investmentsCounts[item.id] = (S.investmentsCounts[item.id] || 0) + 1;
        if (!S.ownedItems.includes(item.id)) S.ownedItems.push(item.id);
        S.seasonFeed.unshift(`📈 Invertiste ${fmtCLP(item.cost)} en ${item.name} (${item.brand}). Recibirás dividendos a fin de año.`);
      } else {
        if (!item.repeatable) S.ownedItems.push(item.id);
        if (item.fame) S.fame = clamp(S.fame + item.fame, 0, 100);
        if (item.fans) S.fanLove = clamp(S.fanLove + item.fans, 0, 100);
        if (item.dt) S.coachTrust = clamp(S.coachTrust + item.dt, 0, 100);
        if (item.fis) S.fitness = clamp(S.fitness + item.fis, 15, 100);
        if (item.xp) this.adjustOvrXp(item.xp);
        if (item.hangover) S.hangoverPenalty = Math.min(3, S.hangoverPenalty + item.hangover);
        if (item.cleanHangover) S.hangoverPenalty = 0;
        if (item.isDisco) S.stats.discoNights++;
        if (item.id === 'food_mcronalds' || item.id === 'food_kentaqui') S.stats.mcBurgers++;

        S.seasonFeed.unshift(`🛍️ Compraste ${item.name} [${item.brand}] por ${fmtCLP(item.cost)}.`);
      }

      this.save();
      this.render();
      return true;
    }

    runHorseRace() {
      const S = this.state;
      if (!S) return;
      const myHorses = SHOP_CATALOG.filter((it) => it.cat === 'caballos' && S.ownedItems.includes(it.id));
      if (!myHorses.length) return;
      if (S.racedHorseThisRound) {
        S.seasonFeed.unshift('🏇 Tu Stud ya corrió en el programa de esta semana. Espera a la siguiente fecha.');
        this.render();
        return;
      }
      const entryFee = 350;
      if (S.money < entryFee) {
        S.seasonFeed.unshift(`💸 Necesitas ${fmtCLP(entryFee)} para pagar la inscripción y el jockey en el Club Hípico.`);
        this.render();
        return;
      }

      S.money -= entryFee;
      S.racedHorseThisRound = true;
      const bestHorse = myHorses[myHorses.length - 1];
      const roll = Math.random();

      if (roll < bestHorse.winProb * 0.55) {
        S.money += bestHorse.prize;
        S.fame = clamp(S.fame + 3, 0, 100);
        if (window.stadiumAudio) window.stadiumAudio.goal();
        S.seasonFeed.unshift(`🏇🏆 ¡GANÓ TU CABALLO "${bestHorse.name}" en el Club Hípico! Cobraste premio de ${fmtCLP(bestHorse.prize)}.`);
      } else if (roll < bestHorse.winProb) {
        const secondPrize = Math.round(bestHorse.prize * 0.35);
        S.money += secondPrize;
        if (window.stadiumAudio) window.stadiumAudio.click();
        S.seasonFeed.unshift(`🏇🥈 "${bestHorse.name}" entró 2° a media cabeza: cobraste ${fmtCLP(secondPrize)} de placé.`);
      } else {
        if (window.stadiumAudio) window.stadiumAudio.miss();
        S.seasonFeed.unshift(`🏇💨 "${bestHorse.name}" quedó encajonado en tierra derecha y llegó fuera del podio (-${fmtCLP(entryFee)} inscripción).`);
      }

      this.save();
      this.render();
    }

    placeBetGolazo(amountK) {
      const S = this.state;
      if (!S || S.money < amountK) {
        if (S) {
          S.seasonFeed.unshift(`💸 No tienes ${fmtCLP(amountK)} disponibles para apostar en BetGolazo.`);
          this.render();
        }
        return;
      }

      S.money -= amountK;
      S.risk = clamp(S.risk + (amountK >= 5000 ? 9 : 4), 0, 100);
      const roll = Math.random();

      if (roll < 0.10) {
        const win = amountK * 4;
        S.money += win;
        if (window.stadiumAudio) window.stadiumAudio.goal();
        S.seasonFeed.unshift(`🎰🔥 ¡COMBINADA PERFECTA x4 en BetGolazo! Apostaste ${fmtCLP(amountK)} y cobraste ${fmtCLP(win)}.`);
      } else if (roll < 0.46) {
        const win = amountK * 2;
        S.money += win;
        if (window.stadiumAudio) window.stadiumAudio.click();
        S.seasonFeed.unshift(`🎰✅ Acertaste en la ruleta de BetGolazo (x2): cobraste ${fmtCLP(win)}.`);
      } else {
        if (window.stadiumAudio) window.stadiumAudio.miss();
        S.seasonFeed.unshift(`🎰❌ Perdiste ${fmtCLP(amountK)} apostando de madrugada en BetGolazo.`);
      }

      this.checkTribunalAnfpSanction();
      this.save();
      this.render();
    }

    getNextRivalBribeTarget() {
      const nextFx = this.peekNextFixture();
      if (!nextFx) return null;
      let targetName = 'Defensa Central Rival';
      let isBig = true;
      let cost = 12000;

      if (nextFx.oppId) {
        const oppClub = this.getClub(nextFx.oppId);
        const fin = getClubFinancialProfile(oppClub, this.state.division);
        isBig = fin.isBigClub || oppClub.teamOvr >= 79;
        cost = isBig ? 11500 : fin.tier === 2 ? 4800 : 2600;
        const defsAndGks = (oppClub.roster || []).filter((p) => p.pos === 'DEF' || p.pos === 'ARQ').slice(0, 5);
        if (defsAndGks.length) {
          const pickIdx = (this.state.round + this.state.year) % defsAndGks.length;
          targetName = `${defsAndGks[pickIdx].name} (${oppClub.name})`;
        }
      } else {
        isBig = true;
        cost = 18000;
        targetName = `Zaguero de ${nextFx.oppName}`;
      }

      return { targetName, cost, acceptProb: isBig ? 0.28 : 0.58, oppName: nextFx.oppName };
    }

    bribeRivalPlayer() {
      const S = this.state;
      if (!S || S.rivalBribedNext) return;
      const info = this.getNextRivalBribeTarget();
      if (!info) return;

      if (S.money < info.cost) {
        S.seasonFeed.unshift(`💸 Necesitas ${fmtCLP(info.cost)} en efectivo para intentar sobornar a ${info.targetName}.`);
        this.render();
        return;
      }

      S.money -= info.cost;
      S.stats.bribesSent++;

      if (Math.random() < info.acceptProb) {
        S.rivalBribedNext = true;
        S.bribedPlayerName = info.targetName;
        S.risk = clamp(S.risk + 22, 0, 100);
        if (window.stadiumAudio) window.stadiumAudio.click();
        S.seasonFeed.unshift(`🤝🕶️ Maletín aceptado (-${fmtCLP(info.cost)}): ${info.targetName} prometió "dejar espacios" en el próximo partido (+Riesgo ANFP).`);
      } else {
        S.risk = clamp(S.risk + 38, 0, 100);
        if (window.stadiumAudio) window.stadiumAudio.miss();
        S.seasonFeed.unshift(`🚓 ¡ESCÁNDALO! ${info.targetName} rechazó tus ${fmtCLP(info.cost)} y denunció el intento de soborno a la ANFP.`);
      }

      this.checkTribunalAnfpSanction();
      this.save();
      this.render();
    }

    // ========================================================================
    // PROGRESIÓN DE MEDIA (OVR) Y SIMULACIÓN PARTIDO A PARTIDO
    // ========================================================================
    adjustOvrXp(delta) {
      const S = this.state;
      let d = delta;
      if (d > 0) {
        // Subida rápida y entretenida entre 65 y 78 OVR para jugador casual, con freno realista desde 79+ para no exagerar
        const ageMult = S.age <= 23 ? 1.24 : S.age <= 27 ? 0.96 : S.age <= 30 ? 0.60 : 0.24;
        const highOvrBrake = S.ovr >= 87 ? 0.16 : S.ovr >= 83 ? 0.32 : S.ovr >= 79 ? 0.54 : S.ovr >= 75 ? 0.80 : 1.0;
        d = d * ageMult * highOvrBrake;
      }
      S.ovrXp = Math.round(S.ovrXp + d);

      while (S.ovrXp >= 100 && S.ovr < 92) {
        S.ovrXp -= 100;
        S.ovr++;
        S.peakOvr = Math.max(S.peakOvr, S.ovr);
        S.seasonFeed.unshift(`📈 ¡SUBISTE DE MEDIA! Tu nivel en cancha te lleva a Media ${S.ovr}.`);
      }
      while (S.ovrXp < 0 && S.ovr > 58) {
        S.ovrXp += 82;
        S.ovr--;
        S.seasonFeed.unshift(`📉 Bajón futbolístico: tu Media cayó a ${S.ovr} por bajo rendimiento, lesiones o excesos.`);
      }
      S.ovrXp = clamp(S.ovrXp, 0, 99);
    }

    getSortedTable() {
      const S = this.state;
      return Object.values(S.leagueTable).sort(
        (a, b) => b.pts - a.pts || b.dif - a.dif || b.gf - a.gf
      );
    }

    peekNextFixture() {
      const S = this.state;
      if (S.pendingCupQueue && S.pendingCupQueue.length > 0) {
        return S.pendingCupQueue[0];
      }
      if (S.round < S.schedule.length) {
        const roundMatches = S.schedule[S.round];
        const myFx = roundMatches.find((m) => m.home === S.clubId || m.away === S.clubId);
        if (!myFx) return null;
        const isHome = myFx.home === S.clubId;
        const oppId = isHome ? myFx.away : myFx.home;
        const opp = this.getClub(oppId);
        const club = this.getClub(S.clubId);
        const standings = this.getSortedTable();
        const oppPos = standings.findIndex((r) => r.id === oppId) + 1;
        const myPos = standings.findIndex((r) => r.id === S.clubId) + 1;
        const isClasico = oppId === club.rivalId;
        const isTitleClash = S.round >= 21 && myPos <= 3 && oppPos <= 3;

        return {
          kind: 'league',
          roundIndex: S.round,
          compBadge: `${S.division === 'primera' ? '🏆 LIGA DE PRIMERA' : '⬆️ PRIMERA B'} · FECHA ${S.round + 1} DE 30`,
          isHome,
          oppId,
          oppName: opp.name,
          oppForm: opp.aiFormation,
          oppStyle: opp.aiStyle,
          oppOvr: opp.teamOvr,
          oppPos,
          myPos,
          stadium: isHome ? club.stadium : opp.stadium,
          isRelevant: isClasico || isTitleClash,
          relevantReason: isClasico
            ? `🔥 ¡CLÁSICO ANTE ${opp.name.toUpperCase()}!`
            : isTitleClash
            ? `🏆 ¡DUELO DIRECTO POR LA CIMA (${myPos}° vs ${oppPos}°)!`
            : ''
        };
      }
      return null;
    }

    playNextMatchStep(autoContinue = false) {
      const S = this.state;
      if (!S || S.phase !== 'matchday') return false;

      const fx = this.peekNextFixture();
      if (!fx) {
        this.finishRegularSeasonAndMoveToMarket();
        return false;
      }

      const availableToPlay = S.injuryWeeks === 0 && S.suspendedMatches === 0;

      // En partidos importantes, activar Quiz + Arco Interactivo 70/30 (equipo chico) o 50/50 (equipo grande)
      if (fx.isRelevant && availableToPlay) {
        S.pendingKeyMatch = this.createInteractiveKeyMatch(fx);
        S.phase = 'keymatch';
        this.leftSubTab = 'play';
        this.save();
        this.render();
        if (window.stadiumAudio) window.stadiumAudio.whistle();
        return false;
      }

      this.executeFixtureSimulation(fx, null);

      if (S.phase !== 'matchday') {
        this.save();
        this.render();
        return false;
      }

      if (!autoContinue && window.stadiumAudio) window.stadiumAudio.click();
      this.save();
      this.render();
      return true;
    }

    playUntilNextEvent(maxSteps = 5) {
      for (let i = 0; i < maxSteps; i++) {
        if (!this.state || this.state.phase !== 'matchday') break;
        const prevInj = this.state.injuryWeeks;
        const keepGoing = this.playNextMatchStep(true);
        if (!keepGoing) break;
        if (prevInj === 0 && this.state.injuryWeeks > 0) break;
      }
      if (window.stadiumAudio) window.stadiumAudio.whistle();
    }

    // ========================================================================
    // PARTIDO IMPORTANTE: QUIZ + DEFINICIÓN AL ARCO (70/30 vs CHICO, 50/50 vs GRANDE)
    // ========================================================================
    isBigOpponentForShot(fx) {
      if (['libertadores', 'sudamericana', 'mundialClubes', 'laroja'].includes(fx.kind)) return true;
      if (fx.oppId) {
        const opp = this.getClub(fx.oppId);
        if (['cc', 'uch', 'uc'].includes(opp.id)) return true;
        if (this.getClubDivision(opp.id) === 'primera' && opp.teamOvr >= 79) return true;
        return false;
      }
      return (fx.oppOvr || 76) >= 79;
    }

    createInteractiveKeyMatch(fx) {
      const S = this.state;
      const club = this.getClub(S.clubId);
      const myTeamName = fx.kind === 'laroja' ? 'La Roja de Chile' : club.name;
      const min = 76 + Math.floor(Math.random() * 13);
      const partialTie = Math.random() < 0.65 ? '1 - 1' : '0 - 0';
      const isBig = this.isBigOpponentForShot(fx);
      const goalProb = isBig ? 0.50 : 0.70;
      const [quizQ] = pickQuizQuestionsForCareer(1);

      // Nombre real del arquero rival si existe en la base ESPN
      let rivalGkName = 'Arquero Rival';
      if (fx.oppId) {
        const oppClub = this.getClub(fx.oppId);
        const gk = (oppClub.roster || []).find((p) => p.pos === 'ARQ');
        if (gk) rivalGkName = gk.name;
      }

      return {
        fixture: fx,
        badge: `${fx.compBadge} · MINUTO ${min}' (${partialTie})`,
        title: fx.relevantReason || fx.title || `Partido Importante vs ${fx.oppName}`,
        myTeamName,
        oppTeamName: fx.oppName,
        rivalGkName,
        isBigRival: isBig,
        goalProb, // 0.50 si es equipo grande, 0.70 si es equipo pequeño/medio
        probLabel: isBig
          ? '⚖️ 50% - 50% de Gol (Rival Grande / Élite)'
          : '🎯 70% - 30% de Gol (Rival Pequeño / Medio)',
        subPhase: 'quiz', // 'quiz' -> 'aim' -> 'result'
        quizQ,
        bannerMsg: S.pos === 'ARQ'
          ? `Minuto ${min}' (${partialTie}): ¡Pides cruzar toda la cancha para patear el tiro libre/penal decisivo ante ${rivalGkName}! Responde bien para habilitar tu remate.`
          : `Minuto ${min}' (${partialTie}): ¡Responde bien la pregunta para quedar frente al arco ante ${rivalGkName}!`
      };
    }

    answerKeyMatchQuiz(optIdx) {
      const S = this.state;
      if (!S || S.phase !== 'keymatch' || !S.pendingKeyMatch) return;
      const km = S.pendingKeyMatch;
      if (km.subPhase !== 'quiz') return;

      const isCorrect = optIdx === km.quizQ.correctIndex;
      if (isCorrect) {
        if (window.stadiumAudio) window.stadiumAudio.whistle();
        km.subPhase = 'aim';
        km.bannerMsg = `🎯 ¡HABILITADO EN EL ÁREA! Elige a cuál de los 5 sectores del arco enviar tu disparo (${km.probLabel})`;
        this.save();
        this.render();
      } else {
        if (window.stadiumAudio) window.stadiumAudio.miss();
        const customNote = 'Fallaste la lectura en la jugada clave y la defensa rival te quitó el remate.';
        const fx = km.fixture;
        S.pendingKeyMatch = null;
        S.phase = 'matchday';
        this.executeFixtureSimulation(fx, { decisionMod: -0.10, scoredKeyShot: false, customNote });
        this.save();
        this.render();
      }
    }

    shootKeyMatchTarget(chosenZone, instant = false) {
      const S = this.state;
      if (!S || S.phase !== 'keymatch' || !S.pendingKeyMatch) return;
      const km = S.pendingKeyMatch;
      if (km.subPhase !== 'aim') return;

      km.subPhase = 'shooting';
      const zones = ['tl', 'tr', 'bl', 'br', 'c'];
      // Probabilidad exacta solicitada: 70% vs equipo pequeño, 50% vs equipo grande
      const scored = Math.random() < km.goalProb;
      let keeperDive = chosenZone;
      if (scored) {
        const others = zones.filter((z) => z !== chosenZone);
        keeperDive = others[Math.floor(Math.random() * others.length)];
      }

      const ballEl = document.getElementById('pcKeyBall');
      const gkEl = document.getElementById('pcKeyKeeper');
      const msgEl = document.getElementById('pcKeyShotMsg');
      document.querySelectorAll('[data-pc-shot-zone]').forEach((b) => b.classList.add('hidden'));

      if (ballEl) ballEl.classList.add(`shoot-${chosenZone}`);
      if (gkEl) gkEl.classList.add(`dive-${keeperDive}`);

      if (scored) {
        if (window.stadiumAudio) window.stadiumAudio.goal();
        if (msgEl) msgEl.textContent = `⚽ ¡GOOOOLAZO AL ÁNGULO! Engañaste a ${km.rivalGkName} (${Math.round(km.goalProb * 100)}% chance convertida).`;
      } else {
        if (window.stadiumAudio) window.stadiumAudio.miss();
        if (msgEl) msgEl.textContent = `🧤 ¡ATAJADÓN DE ${km.rivalGkName.toUpperCase()}! Adivinó tu disparo en el minuto clave.`;
      }

      const finishShot = () => {
        if (!this.state || !this.state.pendingKeyMatch) return;
        const fx = km.fixture;
        this.state.pendingKeyMatch = null;
        this.state.phase = 'matchday';
        const customNote = scored
          ? `¡Clavaste el tiro decisivo ante ${km.rivalGkName}!`
          : `${km.rivalGkName} te tapó el remate decisivo del partido.`;
        this.executeFixtureSimulation(fx, {
          decisionMod: scored ? 0.30 : -0.05,
          scoredKeyShot: scored,
          customNote
        });
        this.save();
        this.render();
      };

      if (instant) {
        finishShot();
      } else {
        setTimeout(finishShot, 1250);
      }
    }

    // Compatibilidad con llamadas antiguas de test: resuelve quiz correcto + disparo instantáneo
    resolveKeyMatchChoice(choiceIdx) {
      const S = this.state;
      if (!S || S.phase !== 'keymatch' || !S.pendingKeyMatch) return;
      const km = S.pendingKeyMatch;
      if (km.subPhase === 'quiz') {
        this.answerKeyMatchQuiz(km.quizQ.correctIndex);
      }
      if (this.state.pendingKeyMatch && this.state.pendingKeyMatch.subPhase === 'aim') {
        const zones = ['tl', 'tr', 'bl', 'br', 'c'];
        this.shootKeyMatchTarget(zones[choiceIdx % zones.length], true);
      }
    }

    simulateOtherLeagueMatches(roundIdx, excludeClubId) {
      const S = this.state;
      const fixtures = S.schedule[roundIdx] || [];
      const otherScores = [];

      fixtures.forEach((m) => {
        if (m.home === excludeClubId || m.away === excludeClubId) return;
        const hClub = this.getClub(m.home);
        const aClub = this.getClub(m.away);
        const diff = (hClub.teamOvr - aClub.teamOvr + 1.8) * 0.11;
        const hg = Math.max(0, Math.round((1.28 + diff) * (0.35 + Math.random() * 1.25) - 0.15));
        const ag = Math.max(0, Math.round((1.08 - diff * 0.7) * (0.35 + Math.random() * 1.25) - 0.15));
        this.recordTableResult(m.home, m.away, hg, ag);
        otherScores.push(`${hClub.name} ${hg}-${ag} ${aClub.name}`);
      });

      return otherScores;
    }

    recordTableResult(homeId, awayId, hg, ag) {
      const T = this.state.leagueTable;
      const H = T[homeId];
      const A = T[awayId];
      if (!H || !A) return;

      H.pj++;
      A.pj++;
      H.gf += hg;
      H.gc += ag;
      H.dif = H.gf - H.gc;
      A.gf += ag;
      A.gc += hg;
      A.dif = A.gf - A.gc;

      if (hg > ag) {
        H.g++;
        H.pts += 3;
        A.p++;
      } else if (ag > hg) {
        A.g++;
        A.pts += 3;
        H.p++;
      } else {
        H.e++;
        A.e++;
        H.pts++;
        A.pts++;
      }
    }

    executeFixtureSimulation(fx, keyDecision) {
      const S = this.state;
      const club = this.getClub(S.clubId);
      const posSpec = POSITIONS.find((p) => p.id === S.pos) || POSITIONS[0];
      const roleSpec = this.getRoleSpec(S.pos, S.tacticalRole);
      const hasSynergy = roleSpec.fitForms.includes(club.aiFormation);

      S.racedHorseThisRound = false;

      let otherResults = [];
      if (fx.kind === 'league') {
        otherResults = this.simulateOtherLeagueMatches(fx.roundIndex, S.clubId);
      }

      if (fx.kind !== 'league' && S.pendingCupQueue.length > 0 && S.pendingCupQueue[0] === fx) {
        S.pendingCupQueue.shift();
      }

      const isInjured = S.injuryWeeks > 0;
      const isSuspended = !isInjured && S.suspendedMatches > 0;
      const isBenchedByCoach = !isInjured && !isSuspended && S.coachTrust < 32 && Math.random() < 0.65;

      let playedMins = 0;
      let playerRating = null;
      let myGoals = 0;
      let myAssists = 0;
      let perfNarrative = '';
      let newInjuryMsg = '';
      const usedBribe = S.rivalBribedNext;
      const bribedWho = S.bribedPlayerName;
      S.rivalBribedNext = false;
      S.bribedPlayerName = '';

      if (isInjured) {
        S.injuryWeeks = Math.max(0, S.injuryWeeks - 1);
        S.fitness = clamp(S.fitness + 14 + this.getHomeRestBonus(), 30, 96);
        perfNarrative = S.injuryWeeks === 0
          ? '🩺 Viste el partido en la tribuna, pero ¡ya recibiste el alta médica para la próxima fecha!'
          : `🩺 Baja por ${S.injuryName} (te quedan ${S.injuryWeeks} ${S.injuryWeeks === 1 ? 'fecha' : 'fechas'} de recuperación).`;
      } else if (isSuspended) {
        S.suspendedMatches = Math.max(0, S.suspendedMatches - 1);
        S.fitness = clamp(S.fitness + 10 + this.getHomeRestBonus(), 30, 98);
        perfNarrative = `⚖️ Cumpliste fecha de suspensión del Tribunal ANFP (restan ${S.suspendedMatches}).`;
      } else if (isBenchedByCoach) {
        playedMins = Math.random() < 0.5 ? 18 : 0;
        S.fitness = clamp(S.fitness + 9 + this.getHomeRestBonus(), 30, 98);
        playerRating = playedMins > 0 ? 6.1 : null;
        perfNarrative = playedMins > 0
          ? `🪑 Castigado en la banca por baja confianza del DT: entraste apenas los últimos ${playedMins} minutos.`
          : '🪑 El DT ni te hizo ingresar del banco de suplentes. Recupera su confianza entrenando.';
      } else {
        const starter = S.coachTrust >= 42 && S.fitness >= 46;
        playedMins = starter ? (S.fitness < 58 ? 58 + Math.floor(Math.random() * 14) : 90) : 28 + Math.floor(Math.random() * 15);

        const fatigueDrag = S.fitness < 55 ? 1.45 : S.fitness < 68 ? 0.85 : S.fitness < 78 ? 0.30 : 0;
        const offPitchDrag = S.hangoverPenalty * 0.55 + (S.forceBadNext ? 2.2 : 0);
        const synergyLift = hasSynergy ? 0.25 : 0;
        const keyLift = keyDecision ? keyDecision.decisionMod * 4.0 : 0;
        const bribeLift = usedBribe ? 0.65 : 0;

        const randForm = (Math.random() + Math.random() + Math.random() - 1.5) * 1.45;
        const rawRating =
          6.55 +
          (S.ovr - (fx.oppOvr || 75)) * 0.065 +
          synergyLift +
          keyLift +
          bribeLift +
          randForm -
          fatigueDrag -
          offPitchDrag;

        playerRating = Math.round(clamp(rawRating, 3.9, 9.9) * 10) / 10;
        S.hangoverPenalty = Math.max(0, S.hangoverPenalty - 1);
        S.forceBadNext = false;

        if (keyDecision && keyDecision.scoredKeyShot) {
          myGoals++;
        }

        const minFactor = playedMins / 90;
        if (playerRating >= 5.8 && S.pos !== 'ARQ') {
          const bribeGoalBoost = usedBribe ? 1.45 : 1.0;
          const gProb = posSpec.goalBase * (roleSpec.goalMult || 1) * minFactor * bribeGoalBoost * (playerRating >= 7.6 ? 1.95 : playerRating >= 6.5 ? 1.15 : 0.55);
          if (Math.random() < gProb && !(keyDecision && keyDecision.scoredKeyShot && Math.random() < 0.55)) myGoals++;
          if (playerRating >= 8.0 && Math.random() < gProb * 0.42) myGoals++;

          const aProb = posSpec.astBase * (roleSpec.astMult || 1) * minFactor * (playerRating >= 7.4 ? 1.70 : playerRating >= 6.5 ? 1.0 : 0.60);
          if (Math.random() < aProb) myAssists++;
        } else if (S.pos === 'ARQ' && playerRating >= 7.8 && Math.random() < 0.03) {
          myAssists = 1;
        }

        if (myGoals > 0) playerRating = Math.min(9.9, Math.round((playerRating + myGoals * 0.52) * 10) / 10);
        if (myAssists > 0) playerRating = Math.min(9.8, Math.round((playerRating + myAssists * 0.35) * 10) / 10);

        const actionBonusXp = Math.min(6.5, myGoals * 2.5 + myAssists * 1.8);

        if (playerRating < 5.6) {
          S.stats.badMatches++;
          S.coachTrust = clamp(S.coachTrust - 5, 5, 100);
          S.fanLove = clamp(S.fanLove - 4, 5, 100);
          this.adjustOvrXp(-3.5);
          if (playedMins > 65 && starter) playedMins = 54 + Math.floor(Math.random() * 12);
          perfNarrative = S.fitness < 62
            ? `📉 Jugaste muy mal (Nota ${playerRating}): se notó el cansancio físico y saliste al ${playedMins}' bajo murmullos.`
            : `📉 Tarde negra (Nota ${playerRating}): impreciso con la pelota y superado en los duelos.`;
        } else if (playerRating >= 7.3) {
          S.coachTrust = clamp(S.coachTrust + 5, 5, 100);
          S.fanLove = clamp(S.fanLove + 5, 5, 100);
          S.fame = clamp(S.fame + 2, 0, 100);
          this.adjustOvrXp((playerRating >= 8.3 ? 11.5 : 8.2) + actionBonusXp);
          perfNarrative = `⭐ ¡Partidazo! Figura con Nota ${playerRating}${keyDecision?.customNote ? ' · ' + keyDecision.customNote : ''}${usedBribe ? ` (con ayuda sospechosa de ${bribedWho})` : ''}.`;
        } else {
          S.coachTrust = clamp(S.coachTrust + 1, 5, 100);
          this.adjustOvrXp((playerRating >= 6.3 ? 4.2 : 2.0) + actionBonusXp);
          perfNarrative = `⚖️ Partido correcto (${playedMins}' · Nota ${playerRating})${keyDecision?.customNote ? ' · ' + keyDecision.customNote : ''}.`;
        }

        const ageDrain = S.age >= 32 ? 3 : S.age >= 29 ? 1 : 0;
        const matchDrain = Math.round((9 + (roleSpec.stamExtra || 0) + ageDrain) * (playedMins / 90));
        const naturalRest = (S.age <= 26 ? 7 : 5) + this.getHomeRestBonus();
        S.fitness = clamp(S.fitness - matchDrain + naturalRest, 18, 99);

        const injChance =
          S.fitness < 46 ? 0.25 : S.fitness < 58 ? 0.14 : S.fitness < 70 ? 0.065 : 0.028;
        if (Math.random() < injChance) {
          const roll = Math.random();
          const pickedInj =
            roll < 0.32 ? INJURIES_POOL[0]
            : roll < 0.62 ? INJURIES_POOL[1]
            : roll < 0.82 ? INJURIES_POOL[2]
            : roll < 0.94 ? INJURIES_POOL[3]
            : INJURIES_POOL[4];
          S.injuryWeeks = pickedInj.weeks;
          S.injuryName = pickedInj.name;
          S.stats.injuriesCount++;
          this.adjustOvrXp(-pickedInj.xpLoss);
          newInjuryMsg = `🚑 ¡LESIÓN! Sufriste "${pickedInj.name}" (${pickedInj.weeks} ${pickedInj.weeks === 1 ? 'fecha' : 'fechas'} fuera).`;
          S.seasonFeed.unshift(newInjuryMsg);
        }
      }

      // Marcador del partido (Copa Libertadores / Gigantes internacionales castigan mucho más la diferencia de plantel)
      const myClubOvr = fx.kind === 'laroja' ? 81 : club.teamOvr;
      const isEliteContinental = fx.kind === 'libertadores' || fx.kind === 'mundialClubes';
      const gapWeight = isEliteContinental ? 0.16 : 0.09;
      const playerImpact =
        playedMins > 0 && playerRating !== null
          ? (playerRating - 6.5) * (isEliteContinental ? 0.28 : 0.38) + (roleSpec.teamBonus || 1) * 0.10
          : -0.25;
      const homeAdv = fx.isHome ? (isEliteContinental ? 0.12 : 0.24) : -0.15;
      const bribeTeamBoost = usedBribe ? 0.95 : 0;
      const teamDiff = (myClubOvr - (fx.oppOvr || 75)) * gapWeight + playerImpact + homeAdv + bribeTeamBoost;

      let myTeamGoals = Math.max(myGoals, Math.round(clamp(1.20 + teamDiff, 0.20, 3.2) * (0.36 + Math.random() * 1.16) - 0.16));
      let oppTeamGoals = Math.max(0, Math.round(clamp(1.15 - teamDiff * 0.85, 0.25, 3.6) * (0.38 + Math.random() * 1.22) - 0.14));

      if (myGoals > myTeamGoals) myTeamGoals = myGoals;

      const cleanSheetEarned = playedMins >= 45 && oppTeamGoals === 0 && (S.pos === 'ARQ' || S.pos === 'DEF');

      if (playedMins > 0) {
        S.stats.matches++;
        S.stats.goals += myGoals;
        S.stats.assists += myAssists;
        if (cleanSheetEarned) {
          S.stats.cleanSheets++;
          this.adjustOvrXp(2.2);
        }

        S.seasonStats.pj++;
        S.seasonStats.goals += myGoals;
        S.seasonStats.assists += myAssists;
        if (cleanSheetEarned) S.seasonStats.cleanSheets++;
        if (playerRating !== null) S.seasonStats.ratingSum += playerRating;

        if (fx.kind === 'laroja') {
          S.stats.rojaCaps++;
          S.stats.rojaGoals += myGoals;
        }
      }

      const hGoals = fx.isHome ? myTeamGoals : oppTeamGoals;
      const aGoals = fx.isHome ? oppTeamGoals : myTeamGoals;
      const hName = fx.isHome ? (fx.kind === 'laroja' ? 'Chile' : club.name) : fx.oppName;
      const aName = fx.isHome ? fx.oppName : (fx.kind === 'laroja' ? 'Chile' : club.name);

      let cupOutcomeNote = '';

      if (fx.kind === 'league') {
        if (fx.isHome) this.recordTableResult(S.clubId, fx.oppId, hGoals, aGoals);
        else this.recordTableResult(fx.oppId, S.clubId, hGoals, aGoals);
        S.round++;

        // Pago mensual realista cada 3 fechas de liga (10 meses de competencia por temporada)
        if (S.round % 3 === 0) {
          const upkeep = this.getMonthlyLuxuryUpkeep();
          const netPay = S.monthlySalary - upkeep;
          S.money = Math.max(0, S.money + netPay);
          S.seasonFeed.unshift(
            upkeep > 0
              ? `💵 Fin de mes: cobraste tu sueldo de ${fmtCLP(S.monthlySalary)} (-${fmtCLP(upkeep)} mantención de lujos = neto ${fmtCLP(netPay)}).`
              : `💵 Fin de mes en ${club.name}: depositado tu sueldo de ${fmtCLP(S.monthlySalary)}.`
          );
        }

        this.enqueueScheduledCupMatchesAfterRound(S.round);
      } else {
        let wonTie = myTeamGoals > oppTeamGoals;
        let penTxt = '';
        if (myTeamGoals === oppTeamGoals) {
          const penBase = fx.kind === 'libertadores' ? 0.34 : 0.48;
          wonTie = Math.random() < (penBase + (playerRating ? (playerRating - 6.8) * 0.06 : 0));
          penTxt = wonTie ? ' (Ganaste por penales)' : ' (Caíste en penales)';
        }
        cupOutcomeNote = this.processCupProgression(fx, wonTie, penTxt, { hGoals, aGoals, myTeamGoals, oppTeamGoals });
      }

      const outcomeWord =
        myTeamGoals > oppTeamGoals ? '✅ Victoria' : myTeamGoals === oppTeamGoals ? '⚖️ Empate' : '❌ Derrota';

      const summaryEntry = {
        badge: fx.compBadge,
        scoreText: `${hName} ${hGoals} - ${aGoals} ${aName}`,
        outcomeWord,
        playedMins,
        rating: playerRating,
        goals: myGoals,
        assists: myAssists,
        cleanSheet: cleanSheetEarned,
        narrative: perfNarrative,
        cupNote: cupOutcomeNote,
        injuryAlert: newInjuryMsg,
        otherResults: otherResults.slice(0, 7)
      };

      S.lastMatchSummary = summaryEntry;
      S.seasonMatchesLog.unshift(summaryEntry);

      if (S.round >= S.schedule.length && S.pendingCupQueue.length === 0) {
        this.finishRegularSeasonAndMoveToMarket();
        return;
      }

      S.nextEventCountdown--;
      if (S.nextEventCountdown <= 0 && S.injuryWeeks === 0) {
        S.nextEventCountdown = 3 + Math.floor(Math.random() * 3);
        if (Math.random() < 0.28) {
          S.currentDilemma = DILEMMAS[Math.floor(Math.random() * DILEMMAS.length)];
          S.phase = 'dilemma';
        } else {
          S.phase = 'midweek';
        }
      }
    }

    simAiKnockoutTie(homeId, awayId) {
      const hClub = this.getClub(homeId);
      const aClub = this.getClub(awayId);
      const diff = (hClub.teamOvr - aClub.teamOvr + 1.6) * 0.105;
      const hg = Math.max(0, Math.round((1.26 + diff) * (0.34 + Math.random() * 1.28) - 0.15));
      const ag = Math.max(0, Math.round((1.06 - diff * 0.7) * (0.34 + Math.random() * 1.28) - 0.15));
      let winnerId = hg > ag ? homeId : ag > hg ? awayId : null;
      let penText = '';
      if (!winnerId) {
        const homeWonPens = Math.random() < clamp(0.51 + (hClub.teamOvr - aClub.teamOvr) * 0.015, 0.34, 0.66);
        winnerId = homeWonPens ? homeId : awayId;
        const pairs = [[4, 3], [5, 4], [4, 2], [5, 3]];
        const [pw, pl] = pairs[Math.floor(Math.random() * pairs.length)];
        penText = `(${homeWonPens ? pw : pl}-${homeWonPens ? pl : pw} pen.)`;
      }
      return {
        homeId,
        awayId,
        homeName: hClub.name,
        awayName: aClub.name,
        hGoals: hg,
        aGoals: ag,
        penText,
        winnerId,
        winnerName: this.getClub(winnerId).name
      };
    }

    initCareerPostSeasonPlayoffs() {
      const S = this.state;
      const standings = this.getSortedTable();
      if (standings.length < 8) return;
      const seedMap = {};
      standings.forEach((r, idx) => {
        seedMap[r.id] = idx + 1;
      });

      if (S.division === 'primerab') {
        S.seasonPlayoffState = {
          division: 'primerab',
          title: 'Play-Offs · Liguilla de Ascenso Primera B',
          prizeLabel: '2° Ascenso a Primera División',
          directChampId: standings[0].id,
          directChampName: standings[0].team,
          seedMap,
          byeSeed2Id: standings[1].id,
          stageIdx: 0,
          stageNames: ['Cuartos de Final Liguilla', 'Semifinal Liguilla de Ascenso', 'Gran Final Liguilla de Ascenso'],
          currentTies: [
            { home: standings[2].id, away: standings[7].id, label: '3° vs 8°' },
            { home: standings[3].id, away: standings[6].id, label: '4° vs 7°' },
            { home: standings[4].id, away: standings[5].id, label: '5° vs 6°' }
          ],
          roundsHistory: [],
          winnerId: null,
          winnerName: ''
        };
      } else {
        S.seasonPlayoffState = {
          division: 'primera',
          title: 'Play-Offs · Liguilla Pre-Libertadores',
          prizeLabel: 'Cupo Chile 3 a CONMEBOL Libertadores',
          directChampId: standings[0].id,
          directChampName: standings[0].team,
          seedMap,
          byeSeed2Id: null,
          stageIdx: 0,
          stageNames: ['Semifinal Liguilla Pre-Libertadores', 'Gran Final Pre-Libertadores'],
          currentTies: [
            { home: standings[2].id, away: standings[5].id, label: '3° vs 6°' },
            { home: standings[3].id, away: standings[4].id, label: '4° vs 5°' }
          ],
          roundsHistory: [],
          winnerId: null,
          winnerName: ''
        };
      }

      this.progressCareerPlayoffState();
    }

    advanceCareerPlayoffStage(stageResults) {
      const S = this.state;
      const P = S.seasonPlayoffState;
      if (!P) return;

      const stageName = P.stageNames[P.stageIdx] || 'Play-Offs';
      P.roundsHistory.push({ stageName, matches: stageResults });
      const winners = stageResults.map((r) => r.winnerId);

      if (P.division === 'primerab') {
        if (P.stageIdx === 0) {
          const semiPool = [P.byeSeed2Id, ...winners].sort((a, b) => (P.seedMap[a] || 99) - (P.seedMap[b] || 99));
          P.stageIdx = 1;
          P.currentTies = [
            { home: semiPool[0], away: semiPool[3], label: `${P.seedMap[semiPool[0]]}° vs ${P.seedMap[semiPool[3]]}°` },
            { home: semiPool[1], away: semiPool[2], label: `${P.seedMap[semiPool[1]]}° vs ${P.seedMap[semiPool[2]]}°` }
          ];
          return;
        }
        if (P.stageIdx === 1) {
          const finPool = [...winners].sort((a, b) => (P.seedMap[a] || 99) - (P.seedMap[b] || 99));
          P.stageIdx = 2;
          P.currentTies = [
            { home: finPool[0], away: finPool[1], label: `Final (${P.seedMap[finPool[0]]}° vs ${P.seedMap[finPool[1]]}°)` }
          ];
          return;
        }
        P.winnerId = winners[0];
        P.winnerName = this.getClub(P.winnerId).name;
        P.currentTies = [];
      } else {
        if (P.stageIdx === 0) {
          const finPool = [...winners].sort((a, b) => (P.seedMap[a] || 99) - (P.seedMap[b] || 99));
          P.stageIdx = 1;
          P.currentTies = [
            { home: finPool[0], away: finPool[1], label: `Final (${P.seedMap[finPool[0]]}° vs ${P.seedMap[finPool[1]]}°)` }
          ];
          return;
        }
        P.winnerId = winners[0];
        P.winnerName = this.getClub(P.winnerId).name;
        P.currentTies = [];
      }
    }

    progressCareerPlayoffState() {
      const S = this.state;
      const P = S.seasonPlayoffState;
      if (!P) return;

      while (!P.winnerId && P.currentTies && P.currentTies.length > 0) {
        const myTie = P.currentTies.find((t) => t.home === S.clubId || t.away === S.clubId);
        if (myTie) {
          const alreadyQueued = S.pendingCupQueue.some((q) => q.kind === 'playoff' && q.stageIdx === P.stageIdx);
          if (!alreadyQueued) {
            const isHome = myTie.home === S.clubId;
            const oppId = isHome ? myTie.away : myTie.home;
            const opp = this.getClub(oppId);
            const myClub = this.getClub(S.clubId);
            const stName = P.stageNames[P.stageIdx] || 'Play-Offs';
            S.pendingCupQueue.unshift({
              kind: 'playoff',
              stageIdx: P.stageIdx,
              tieLabel: myTie.label,
              compBadge: `🔥 ${stName.toUpperCase()} (${myTie.label})`,
              title: `${stName} vs ${opp.name}`,
              isHome,
              oppId: opp.id,
              oppName: opp.name,
              oppForm: opp.aiFormation,
              oppStyle: opp.aiStyle,
              oppOvr: opp.teamOvr,
              stadium: isHome ? myClub.stadium : opp.stadium,
              isRelevant: true,
              relevantReason: `🔥 ¡${stName.toUpperCase()} (${myTie.label}) ANTE ${opp.name.toUpperCase()}!`
            });
          }
          break;
        }

        const stageResults = P.currentTies.map((t) => this.simAiKnockoutTie(t.home, t.away));
        this.advanceCareerPlayoffStage(stageResults);
      }
    }

    simulateSiblingDivisionSeason(targetDiv) {
      const divClubs = this.clubsCatalog.filter((c) => this.getClubDivision(c.id) === targetDiv);
      const sched = generateLeagueSchedule(divClubs.map((c) => c.id));
      const tbl = {};
      divClubs.forEach((c) => {
        tbl[c.id] = { id: c.id, team: c.name, pts: 0, gf: 0, gc: 0, dif: 0 };
      });

      // Factor sorpresa anual por club para que cada temporada tenga revelaciones y caídas dinámicas
      const seasonForm = {};
      divClubs.forEach((c) => {
        seasonForm[c.id] = (Math.random() - 0.5) * 4.4;
      });

      sched.forEach((roundList) => {
        roundList.forEach((m) => {
          const hClub = this.getClub(m.home);
          const aClub = this.getClub(m.away);
          const hStr = hClub.teamOvr + seasonForm[m.home];
          const aStr = aClub.teamOvr + seasonForm[m.away];
          const diff = (hStr - aStr + 1.7) * 0.105;
          const hg = Math.max(0, Math.round((1.28 + diff) * (0.34 + Math.random() * 1.30) - 0.15));
          const ag = Math.max(0, Math.round((1.08 - diff * 0.7) * (0.34 + Math.random() * 1.30) - 0.15));
          tbl[m.home].gf += hg;
          tbl[m.home].gc += ag;
          tbl[m.home].dif = tbl[m.home].gf - tbl[m.home].gc;
          tbl[m.away].gf += ag;
          tbl[m.away].gc += hg;
          tbl[m.away].dif = tbl[m.away].gf - tbl[m.away].gc;
          if (hg > ag) tbl[m.home].pts += 3;
          else if (ag > hg) tbl[m.away].pts += 3;
          else {
            tbl[m.home].pts += 1;
            tbl[m.away].pts += 1;
          }
        });
      });

      const standings = Object.values(tbl).sort((a, b) => b.pts - a.pts || b.dif - a.dif || b.gf - a.gf);
      const seedMap = {};
      standings.forEach((r, idx) => {
        seedMap[r.id] = idx + 1;
      });

      let playoffWinnerId = null;
      if (targetDiv === 'primerab') {
        const qfWinners = [
          this.simAiKnockoutTie(standings[2].id, standings[7].id).winnerId,
          this.simAiKnockoutTie(standings[3].id, standings[6].id).winnerId,
          this.simAiKnockoutTie(standings[4].id, standings[5].id).winnerId
        ];
        const semiPool = [standings[1].id, ...qfWinners].sort((a, b) => seedMap[a] - seedMap[b]);
        const sfWinners = [
          this.simAiKnockoutTie(semiPool[0], semiPool[3]).winnerId,
          this.simAiKnockoutTie(semiPool[1], semiPool[2]).winnerId
        ].sort((a, b) => seedMap[a] - seedMap[b]);
        playoffWinnerId = this.simAiKnockoutTie(sfWinners[0], sfWinners[1]).winnerId;
      } else {
        const sfWinners = [
          this.simAiKnockoutTie(standings[2].id, standings[5].id).winnerId,
          this.simAiKnockoutTie(standings[3].id, standings[4].id).winnerId
        ].sort((a, b) => seedMap[a] - seedMap[b]);
        playoffWinnerId = this.simAiKnockoutTie(sfWinners[0], sfWinners[1]).winnerId;
      }

      return {
        standings,
        champId: standings[0].id,
        runnerUpId: standings[1].id,
        playoffWinnerId,
        promotedIds: targetDiv === 'primerab' ? [standings[0].id, playoffWinnerId] : [],
        relegatedIds: targetDiv === 'primera' ? [standings[14].id, standings[15].id] : []
      };
    }

    enqueueScheduledCupMatchesAfterRound(completedRound) {
      const S = this.state;
      const club = this.getClub(S.clubId);

      // 1) Copa Chile (Fechas 6, 13, 21, 28)
      const copaChileWeeks = { 6: 'Octavos de Final', 13: 'Cuartos de Final', 21: 'Semifinal', 28: 'GRAN FINAL' };
      if (S.copaChileStage >= 0 && S.copaChileStage <= 3 && copaChileWeeks[completedRound]) {
        const stageName = copaChileWeeks[completedRound];
        const pool = this.clubsCatalog.filter((c) => c.id !== S.clubId);
        const primeraPool = pool.filter((c) => this.getClubDivision(c.id) === 'primera');
        const opp = S.copaChileStage >= 2
          ? primeraPool[Math.floor(Math.random() * Math.min(6, primeraPool.length))] || pool[0]
          : pool[Math.floor(Math.random() * pool.length)];
        S.pendingCupQueue.push({
          kind: 'copachile',
          stageIdx: S.copaChileStage,
          compBadge: `🇨🇱 COPA CHILE ${S.year} · ${stageName.toUpperCase()}`,
          title: `Copa Chile (${stageName}) vs ${opp.name}`,
          isHome: S.copaChileStage < 3 ? Math.random() < 0.5 : true,
          oppId: opp.id,
          oppName: opp.name,
          oppForm: opp.aiFormation,
          oppOvr: opp.teamOvr,
          stadium: S.copaChileStage === 3 ? 'Estadio Nacional' : club.stadium,
          isRelevant: S.copaChileStage >= 2,
          relevantReason: `🇨🇱 ¡${stageName.toUpperCase()} DE COPA CHILE ANTE ${opp.name.toUpperCase()}!`
        });
      }

      // 2) Copa Libertadores MUY EXIGENTE (85 a 93 OVR) o Sudamericana (81 a 88 OVR)
      const contWeeks = { 5: 'Fase de Grupos (Duelo Clave)', 11: 'Octavos de Final', 18: 'Cuartos de Final', 24: 'Semifinal', 29: 'FINAL CONTINENTAL' };
      if (S.continentalCup && S.continentalStage >= 0 && S.continentalStage <= 4 && contWeeks[completedRound]) {
        const stName = contWeeks[completedRound];
        const isLib = S.continentalCup === 'libertadores';
        const foreignRivals = isLib
          ? ['Flamengo (BRA)', 'Palmeiras (BRA)', 'River Plate (ARG)', 'Botafogo (BRA)', 'Atlético Mineiro (BRA)', 'São Paulo (BRA)', 'Boca Juniors (ARG)']
          : ['Racing Club (ARG)', 'Cruzeiro (BRA)', 'Corinthians (BRA)', 'Independiente del Valle (ECU)', 'LDU Quito (ECU)', 'Lanús (ARG)'];
        const oppName = foreignRivals[(S.year + completedRound) % foreignRivals.length];
        const oppForms = ['4-2-3-1', '4-3-3', '3-4-2-1', '3-5-2', '4-2-3-1-flick'];
        const eliteOvr = isLib ? 85 + S.continentalStage * 2 : 81 + Math.round(S.continentalStage * 1.6);
        S.pendingCupQueue.push({
          kind: S.continentalCup,
          stageIdx: S.continentalStage,
          compBadge: `🌎 CONMEBOL ${isLib ? 'LIBERTADORES' : 'SUDAMERICANA'} · ${stName.toUpperCase()}`,
          title: `${isLib ? 'Copa Libertadores' : 'Copa Sudamericana'} (${stName}) vs ${oppName}`,
          isHome: S.continentalStage < 4 && S.continentalStage % 2 === 0,
          oppName,
          oppForm: oppForms[completedRound % oppForms.length],
          oppOvr: eliteOvr,
          stadium: S.continentalStage === 4 ? 'Sede Única Final CONMEBOL' : club.stadium,
          isRelevant: S.continentalStage >= 2,
          relevantReason: `🌎 ¡${stName.toUpperCase()} DE ${isLib ? 'LIBERTADORES' : 'SUDAMERICANA'} vs ${oppName.toUpperCase()}!`
        });
      }

      // 3) Al cerrar las 30 fechas regulares: activar Play-Offs (Liguilla) de la división
      if (completedRound === 30) {
        this.initCareerPostSeasonPlayoffs();
      }

      // 4) Selección Chilena (La Roja) si tienes Media >= 76
      if (completedRound === 30 && S.ovr >= 76 && S.injuryWeeks === 0 && S.suspendedMatches === 0) {
        const isWorldCup = [2030, 2034, 2038, 2042].includes(S.year);
        const isCopaAm = [2028, 2032, 2036, 2040, 2044].includes(S.year);
        if (isWorldCup || isCopaAm) {
          S.pendingCupQueue.push({
            kind: 'laroja',
            tourType: isWorldCup ? 'mundialFifa' : 'copaAmerica',
            compBadge: isWorldCup ? `🌍 COPA MUNDIAL FIFA ${S.year} · LA ROJA` : `🏆 COPA AMÉRICA ${S.year} · LA ROJA`,
            title: isWorldCup ? `Fase Eliminatoria Mundial ${S.year} con Chile` : `Fase Final Copa América ${S.year} con Chile`,
            isHome: false,
            oppName: isWorldCup ? 'Potencia Europea Élite' : 'Argentina / Brasil',
            oppForm: isWorldCup ? '3-2-4-1' : '4-4-2-rombo',
            oppOvr: isWorldCup ? 89 : 87,
            stadium: isWorldCup ? 'Estadio Mundialista FIFA' : 'Estadio Sede Copa América',
            isRelevant: true,
            relevantReason: isWorldCup ? `🌍 ¡CRUCE MUNDIALISTA ${S.year} CON LA ROJA!` : `🏆 ¡DEFINICIÓN DE COPA AMÉRICA ${S.year} CON LA ROJA!`
          });
        }
      }
    }

    processCupProgression(fx, wonTie, penTxt, scoreInfo = null) {
      const S = this.state;
      const club = this.getClub(S.clubId);

      if (fx.kind === 'playoff' && S.seasonPlayoffState) {
        const P = S.seasonPlayoffState;
        const stageResults = (P.currentTies || []).map((t) => {
          if (t.home === S.clubId || t.away === S.clubId) {
            const hg = scoreInfo ? scoreInfo.hGoals : (fx.isHome ? 2 : 1);
            const ag = scoreInfo ? scoreInfo.aGoals : (fx.isHome ? 1 : 2);
            const winId = wonTie ? S.clubId : fx.oppId;
            return {
              homeId: t.home,
              awayId: t.away,
              homeName: this.getClub(t.home).name,
              awayName: this.getClub(t.away).name,
              hGoals: hg,
              aGoals: ag,
              penText: penTxt ? penTxt.trim() : '',
              winnerId: winId,
              winnerName: this.getClub(winId).name
            };
          }
          return this.simAiKnockoutTie(t.home, t.away);
        });

        const curStageTitle = P.stageNames[P.stageIdx] || 'Play-Offs';
        this.advanceCareerPlayoffStage(stageResults);
        this.progressCareerPlayoffState();

        if (wonTie) {
          if (P.winnerId === S.clubId) {
            const prize = P.division === 'primerab' ? 2800 : 4500;
            S.money += prize;
            this.adjustOvrXp(11);
            const msg =
              P.division === 'primerab'
                ? `⬆️🔥 ¡GANASTE LA LIGUILLA DE ASCENSO CON ${club.name.toUpperCase()}! Subes a Primera División${penTxt} (+${fmtCLP(prize)}).`
                : `🌎🔥 ¡GANASTE LA LIGUILLA PRE-LIBERTADORES CON ${club.name.toUpperCase()}! Cupo Chile 3 a Copa Libertadores${penTxt} (+${fmtCLP(prize)}).`;
            S.seasonFeed.unshift(msg);
            return msg;
          }
          return `✅ ¡Avanzaste en ${P.title} (${curStageTitle})${penTxt}!`;
        }
        return `❌ Eliminado en ${curStageTitle} frente a ${fx.oppName}${penTxt}.`;
      }

      if (fx.kind === 'copachile') {
        if (wonTie) {
          if (fx.stageIdx === 3) {
            S.copaChileStage = 4;
            S.trophies.copachile++;
            S.money += 5500;
            this.adjustOvrXp(7);
            const msg = `🏆 ¡CAMPEÓN DE LA COPA CHILE ${S.year} con ${club.name}!${penTxt} (+${fmtCLP(5500)} premio individual)`;
            S.seasonFeed.unshift(msg);
            return msg;
          }
          S.copaChileStage++;
          return `✅ Avanzaste a la siguiente ronda de Copa Chile${penTxt}.`;
        }
        S.copaChileStage = -1;
        return `❌ Eliminado de la Copa Chile ante ${fx.oppName}${penTxt}.`;
      }

      if (fx.kind === 'libertadores' || fx.kind === 'sudamericana') {
        const isLib = fx.kind === 'libertadores';
        const cupTitle = isLib ? 'CONMEBOL Libertadores' : 'CONMEBOL Sudamericana';
        if (wonTie) {
          if (fx.stageIdx === 4) {
            S.continentalStage = 5;
            S.trophies[fx.kind]++;
            const prize = isLib ? 38000 : 18000;
            S.money += prize;
            this.adjustOvrXp(12);
            const msg = `🌎 ¡HAZAÑA HISTÓRICA PARA CHILE! ¡Campeón de ${cupTitle} ${S.year} con ${club.name}!${penTxt} (+${fmtCLP(prize)})`;
            S.seasonFeed.unshift(msg);
            if (isLib) {
              S.pendingCupQueue.push({
                kind: 'mundialClubes',
                compBadge: `🌍 FINAL MUNDIAL DE CLUBES FIFA ${S.year}`,
                title: `Final Mundial de Clubes FIFA con ${club.name}`,
                isHome: false,
                oppName: 'Campeón UEFA Champions League',
                oppForm: '4-2-3-1-flick',
                oppOvr: 93,
                stadium: 'Estadio Final FIFA',
                isRelevant: true,
                relevantReason: `🌍 ¡FINAL DEL MUNDIAL DE CLUBES FIFA CON ${club.name.toUpperCase()}!`
              });
            }
            return msg;
          }
          S.continentalStage++;
          S.money += isLib ? 1800 : 900;
          return `✅ ¡Clasificado a la siguiente fase de ${cupTitle}!${penTxt}`;
        }
        S.continentalStage = -1;
        return `❌ Eliminado de ${cupTitle} frente a la potencia ${fx.oppName}${penTxt}.`;
      }

      if (fx.kind === 'mundialClubes') {
        if (wonTie) {
          S.trophies.mundialClubes++;
          S.money += 45000;
          this.adjustOvrXp(14);
          const msg = `🌍 ¡LEYENDA MUNDIAL! ¡Campeón del Mundial de Clubes FIFA con ${club.name}!${penTxt}`;
          S.seasonFeed.unshift(msg);
          return msg;
        }
        return `🥈 Subcampeón del Mundial de Clubes FIFA tras caer ante el gigante europeo${penTxt}.`;
      }

      if (fx.kind === 'laroja') {
        if (wonTie && Math.random() < 0.45) {
          S.trophies[fx.tourType]++;
          S.money += 25000;
          S.fanLove = 100;
          this.adjustOvrXp(14);
          const tName = fx.tourType === 'mundialFifa' ? 'LA COPA DEL MUNDO FIFA' : 'LA COPA AMÉRICA';
          const msg = `🇨🇱🏆 ¡INMORTAL! ¡Ganaste ${tName} ${S.year} defendiendo a La Roja!`;
          S.seasonFeed.unshift(msg);
          return msg;
        }
        return `🇨🇱 Competiste a gran nivel con La Roja en ${S.year} (+experiencia internacional).`;
      }

      return '';
    }

    applyMidweekAction(actionId) {
      const S = this.state;
      if (!S || S.phase !== 'midweek') return;
      if (window.stadiumAudio) window.stadiumAudio.click();

      const club = this.getClub(S.clubId);
      const rival = this.getClub(club.rivalId);
      let logMsg = '';

      switch (actionId) {
        case 'train': {
          S.stats.gymSessions++;
          S.fitness = clamp(S.fitness - 8, 18, 100);
          S.coachTrust = clamp(S.coachTrust + 8, 0, 100);
          S.risk = clamp(S.risk - 4, 0, 100);
          this.adjustOvrXp(28);
          logMsg = '🏋️ Semana metódica de doble turno y videoanálisis: sumaste gran progreso de Media y confianza del DT (-8% energía).';
          break;
        }
        case 'recovery': {
          S.fitness = clamp(S.fitness + 26, 20, 100);
          S.hangoverPenalty = 0;
          S.risk = clamp(S.risk - 3, 0, 100);
          this.adjustOvrXp(6);
          logMsg = '🧘 Crioterapia, kinesiología y sueño estricto: tus piernas recuperaron +26% de energía (+progreso físico).';
          break;
        }
        case 'disco': {
          S.stats.discoNights++;
          S.money = Math.max(0, S.money - 180);
          S.fitness = clamp(S.fitness - 22, 15, 100);
          S.hangoverPenalty = Math.min(3, S.hangoverPenalty + 2);
          S.fame = clamp(S.fame + 12, 0, 100);
          S.coachTrust = clamp(S.coachTrust - 10, 0, 100);
          this.adjustOvrXp(-5);
          logMsg = `🪩 Cerraste el Club Vipazo a las 4:30 AM (-${fmtCLP(180)}). Quedaste con ${S.fitness}% de energía.`;
          break;
        }
        case 'mcdonalds': {
          S.stats.mcBurgers++;
          S.money = Math.max(0, S.money - 14);
          S.fitness = clamp(S.fitness - 14, 15, 100);
          S.hangoverPenalty = Math.min(3, S.hangoverPenalty + 1);
          S.coachTrust = clamp(S.coachTrust - 5, 0, 100);
          this.adjustOvrXp(-4);
          logMsg = `🍔 Bajón nocturno en McRonalds (-${fmtCLP(14)}): +2 kg en el control de pliegues y -14% de energía.`;
          break;
        }
        case 'girlfriend': {
          if (S.partner === 'Soltero') {
            if (S.fame >= 42 && Math.random() < 0.5) {
              S.partner = 'Figura de TV / Farándula';
              S.fame = clamp(S.fame + 16, 0, 100);
              S.fitness = clamp(S.fitness - 10, 18, 100);
              S.money = Math.max(0, S.money - 350);
              logMsg = '❤️ Romance mediático con estrella de TV: cenas caras y menos horas de sueño (-10% energía).';
            } else {
              S.partner = 'Pareja Estable';
              S.fitness = clamp(S.fitness + 12, 20, 100);
              S.coachTrust = clamp(S.coachTrust + 5, 0, 100);
              this.adjustOvrXp(6);
              logMsg = '❤️ Iniciaste una relación estable que ordenó tus comidas y descanso (+12% energía).';
            }
          } else if (S.stats.discoNights >= 2 && Math.random() < 0.35) {
            S.partner = 'Soltero (Escándalo Infidelidad)';
            S.fame = clamp(S.fame + 15, 0, 100);
            S.fitness = clamp(S.fitness - 12, 18, 100);
            S.coachTrust = clamp(S.coachTrust - 7, 0, 100);
            logMsg = '💔 Escándalo de infidelidad en plena semana de torneo: mal dormir y portadas de farándula.';
          } else {
            S.fitness = clamp(S.fitness + 13, 20, 100);
            S.fanLove = clamp(S.fanLove + 4, 0, 100);
            logMsg = `❤️ Días tranquilos en casa junto a tu pareja (${S.partner}): recuperaste +13% de energía.`;
          }
          break;
        }
        case 'conflict': {
          S.stats.conflicts++;
          S.coachTrust = clamp(S.coachTrust - 16, 0, 100);
          S.fame = clamp(S.fame + 10, 0, 100);
          logMsg = '🤬 Te agarraste a gritos en la práctica de miércoles. Tu confianza con el DT cayó fuerte.';
          break;
        }
        case 'thief': {
          S.stats.thefts++;
          const loot = 1400 + Math.floor(Math.random() * 2100);
          S.money += loot;
          S.risk = clamp(S.risk + 26, 0, 100);
          if (Math.random() * 100 < S.risk * 0.58) {
            S.coachTrust = clamp(S.coachTrust - 30, 0, 100);
            S.fanLove = clamp(S.fanLove - 25, 0, 100);
            S.money = Math.max(0, S.money - Math.round(loot * 1.3));
            logMsg = '🚓 ¡Te pillaron revisando bolsos en el camarín! Multa interna severa y vestuario quebrado.';
          } else {
            logMsg = `🧤 Hurtaste joyas/sobres en el vestuario (+${fmtCLP(loot)}). Nadie te vio, pero sube el riesgo policial.`;
          }
          break;
        }
        case 'betting': {
          S.stats.bettingFixes++;
          const payout = 3800 + Math.floor(Math.random() * 4200);
          S.money += payout;
          S.risk = clamp(S.risk + 34, 0, 100);
          S.forceBadNext = true;
          logMsg = `🎰 Pactaste amarillas/córners con apostadores (+${fmtCLP(payout)}). En el próximo partido jugarás mal y la ANFP investiga.`;
          break;
        }
        case 'betray_hint': {
          S.fanLove = clamp(S.fanLove - 26, 0, 100);
          S.coachTrust = clamp(S.coachTrust - 18, 0, 100);
          S.fame = clamp(S.fame + 15, 0, 100);
          S.money += 1200;
          logMsg = `🐍 Filtraste formación a la prensa y elogiaste a ${rival.name} (+${fmtCLP(1200)}). La hinchada te pifia.`;
          break;
        }
      }

      S.seasonFeed.unshift(`🗓️ [Entre Semana · F${S.round + 1}] ${logMsg}`);
      this.checkTribunalAnfpSanction();
      S.phase = 'matchday';
      this.save();
      this.render();
    }

    resolveDilemma(choiceIdx) {
      const S = this.state;
      if (!S || S.phase !== 'dilemma' || !S.currentDilemma) return;
      if (window.stadiumAudio) window.stadiumAudio.click();

      const ch = S.currentDilemma.choices[choiceIdx];
      const fx = ch.fx || {};
      if (fx.money) S.money = Math.max(0, S.money + fx.money);
      if (fx.risk) S.risk = clamp(S.risk + fx.risk, 0, 100);
      if (fx.dt) S.coachTrust = clamp(S.coachTrust + fx.dt, 0, 100);
      if (fx.fans) S.fanLove = clamp(S.fanLove + fx.fans, 0, 100);
      if (fx.fame) S.fame = clamp(S.fame + fx.fame, 0, 100);
      if (fx.fis) S.fitness = clamp(S.fitness + fx.fis, 15, 100);
      if (fx.xp) this.adjustOvrXp(fx.xp);
      if (fx.betrayals) S.stats.betrayals += fx.betrayals;
      if (fx.thefts) S.stats.thefts += fx.thefts;
      if (fx.conflict) S.stats.conflicts += fx.conflict;
      if (fx.forceBadNext) S.forceBadNext = true;

      S.seasonFeed.unshift(`📰 ${ch.msg}`);
      S.currentDilemma = null;
      this.checkTribunalAnfpSanction();
      S.phase = 'matchday';
      this.save();
      this.render();
    }

    checkTribunalAnfpSanction() {
      const S = this.state;
      if (S.risk >= 74 && Math.random() < 0.62) {
        S.suspendedMatches = 5;
        const fine = Math.min(S.money, Math.max(2500, Math.round(S.monthlySalary * 2.5)));
        S.money -= fine;
        S.risk = 26;
        this.adjustOvrXp(-15);
        S.seasonFeed.unshift(`⚖️ ¡FALLO DEL TRIBUNAL ANFP! 5 fechas de suspensión y multa de ${fmtCLP(fine)} por arreglo/soborno/indisciplina.`);
      }
    }

    finishRegularSeasonAndMoveToMarket() {
      const S = this.state;
      if (!S.clubDivisions) S.clubDivisions = this.buildInitialClubDivisions();
      // Si faltaba cerrar alguna llave de Play-Offs de la división activa, resolverla ahora
      if (!S.seasonPlayoffState) {
        this.initCareerPostSeasonPlayoffs();
      }
      while (S.seasonPlayoffState && !S.seasonPlayoffState.winnerId && S.seasonPlayoffState.currentTies?.length) {
        const res = S.seasonPlayoffState.currentTies.map((t) => this.simAiKnockoutTie(t.home, t.away));
        this.advanceCareerPlayoffStage(res);
      }

      const club = this.getClub(S.clubId);
      const standings = this.getSortedTable();
      const myPos = standings.findIndex((r) => r.id === S.clubId) + 1;
      const myRow = S.leagueTable[S.clubId];
      const avgRating = S.seasonStats.pj > 0
        ? (S.seasonStats.ratingSum / S.seasonStats.pj).toFixed(2)
        : '—';

      // Simular la división hermana (30 fechas + Play-Offs) para procesar Ascensos y Descensos reales entre los 32 clubes
      const siblingDiv = S.division === 'primera' ? 'primerab' : 'primera';
      const sib = this.simulateSiblingDivisionSeason(siblingDiv);

      let primeraStandings = null;
      let primeraLiguillaWinnerId = null;
      let relegatedIds = [];
      let promotedIds = [];
      let pbChampId = null;
      let pbLiguillaWinnerId = null;

      if (S.division === 'primera') {
        primeraStandings = standings;
        primeraLiguillaWinnerId = S.seasonPlayoffState?.winnerId || standings[2]?.id;
        relegatedIds = [standings[14]?.id, standings[15]?.id].filter(Boolean);
        pbChampId = sib.champId;
        pbLiguillaWinnerId = sib.playoffWinnerId;
        promotedIds = sib.promotedIds;
      } else {
        primeraStandings = sib.standings;
        primeraLiguillaWinnerId = sib.playoffWinnerId;
        relegatedIds = sib.relegatedIds;
        pbChampId = standings[0]?.id;
        pbLiguillaWinnerId = S.seasonPlayoffState?.winnerId || standings[1]?.id;
        promotedIds = [pbChampId, pbLiguillaWinnerId].filter(Boolean);
      }

      // Mapa de copas internacionales del próximo año para todos los clubes según la simulación real
      const nextContinentalByClub = {};
      if (primeraStandings && primeraStandings.length >= 7) {
        nextContinentalByClub[primeraStandings[0].id] = 'libertadores';
        nextContinentalByClub[primeraStandings[1].id] = 'libertadores';
        if (primeraLiguillaWinnerId) nextContinentalByClub[primeraLiguillaWinnerId] = 'libertadores';
        primeraStandings.slice(2, 7).forEach((row) => {
          if (!nextContinentalByClub[row.id]) nextContinentalByClub[row.id] = 'sudamericana';
        });
      }
      if (S.copaChileStage === 4 && !nextContinentalByClub[S.clubId]) {
        nextContinentalByClub[S.clubId] = 'libertadores';
      }
      S.nextContinentalByClub = nextContinentalByClub;

      const notes = [];

      if (S.division === 'primera') {
        const wonPreLib = primeraLiguillaWinnerId === S.clubId;
        if (myPos === 1) {
          S.trophies.primera++;
          const bonus = getClubFinancialProfile(club, 'primera').isBigClub ? 14000 : 8000;
          S.money += bonus;
          this.adjustOvrXp(12);
          notes.push(`🏆 ¡CAMPEÓN DE LA LIGA DE PRIMERA ${S.year} con ${club.name} (${myRow.pts} pts)! Premio: ${fmtCLP(bonus)}.`);
        } else if (myPos === 2) {
          notes.push(`🥈 Subcampeón de Primera (${myRow.pts} pts): clasificaste directo a Copa Libertadores.`);
        } else if (wonPreLib) {
          notes.push(`🌎🔥 Terminaste ${myPos}° y ganaste los Play-Offs Pre-Libertadores: ¡clasificado a Copa Libertadores!`);
        } else if (myPos <= 7) {
          notes.push(`🌎 Terminaste ${myPos}° (${myRow.pts} pts) clasificando a Copa Sudamericana.`);
        } else if (relegatedIds.includes(S.clubId)) {
          notes.push(`⬇️ Duro golpe: ${club.name} terminó ${myPos}° (${myRow.pts} pts) y descendió a Primera B.`);
        } else {
          notes.push(`📋 ${club.name} cerró ${myPos}° en Liga de Primera (${myRow.pts} pts).`);
        }
      } else {
        const wonAscensoLiguilla = pbLiguillaWinnerId === S.clubId;
        if (myPos === 1) {
          S.trophies.primerab++;
          S.money += 3800;
          this.adjustOvrXp(10);
          notes.push(`⬆️🏆 ¡CAMPEÓN DE PRIMERA B ${S.year} con ${club.name} (${myRow.pts} pts) y Ascenso Directo a Primera! (+${fmtCLP(3800)})`);
        } else if (wonAscensoLiguilla) {
          notes.push(`⬆️🔥 ¡Hazaña en Play-Offs! Terminaste ${myPos}° y ganaste la Liguilla de Ascenso con ${club.name} para subir a Primera División.`);
        } else if (myPos <= 8) {
          notes.push(`📋 ${club.name} terminó ${myPos}° (${myRow.pts} pts) y disputó la Liguilla de Ascenso (ganada por ${this.getClub(pbLiguillaWinnerId).name}).`);
        } else {
          notes.push(`📋 ${club.name} terminó ${myPos}° en Primera B (${myRow.pts} pts).`);
        }
      }

      // Aplicar intercambio real de Ascensos y Descensos en el mapa persistente de 32 clubes
      if (relegatedIds.length === 2 && promotedIds.length === 2 && promotedIds[0] !== promotedIds[1]) {
        relegatedIds.forEach((id) => {
          S.clubDivisions[id] = 'primerab';
        });
        promotedIds.forEach((id) => {
          S.clubDivisions[id] = 'primera';
        });
      }

      const promotedNames = promotedIds.map((id, i) => `${this.getClub(id).name} (${i === 0 ? 'Campeón B' : 'Ganador Play-Offs B'})`);
      const relegatedNames = relegatedIds.map((id, i) => `${this.getClub(id).name} (${i === 0 ? '15°' : '16°'})`);

      S.lastSeasonMovements = {
        year: S.year,
        promotedIds,
        promotedNames,
        relegatedIds,
        relegatedNames,
        primeraChampName: primeraStandings?.[0]?.team || '',
        primeraLiguillaWinnerName: primeraLiguillaWinnerId ? this.getClub(primeraLiguillaWinnerId).name : '',
        primerabChampName: pbChampId ? this.getClub(pbChampId).name : '',
        primerabLiguillaWinnerName: pbLiguillaWinnerId ? this.getClub(pbLiguillaWinnerId).name : ''
      };

      notes.push(`🔄 Movimientos ${S.year}→${S.year + 1}: ⬆️ Ascienden ${promotedNames.join(' y ')} · ⬇️ Descienden ${relegatedNames.join(' y ')}.`);

      // Retorno anual de tus inversiones
      let invNet = 0;
      SHOP_CATALOG.filter((it) => it.cat === 'inversiones').forEach((inv) => {
        const cnt = S.investmentsCounts[inv.id] || 0;
        for (let c = 0; c < cnt; c++) {
          const ret = Math.round(inv.annualMin + Math.random() * (inv.annualMax - inv.annualMin));
          invNet += ret;
        }
      });
      if (invNet !== 0) {
        S.money = Math.max(0, S.money + invNet);
        notes.push(
          invNet > 0
            ? `📈 Tus negocios e inversiones rindieron ganancias por +${fmtCLP(invNet)} este año.`
            : `📉 Volatilidad en ChilitoCoin: tus inversiones cerraron con ${fmtCLP(invNet)} este año.`
        );
      }

      const nextDiv = this.getClubDivision(S.clubId);
      const nextContinental = nextDiv === 'primera' ? (nextContinentalByClub[S.clubId] || null) : null;
      S.nextClubDivisionIfStay = nextDiv;
      S.nextContinentalIfStay = nextContinental;

      if (S.age >= 33) {
        this.adjustOvrXp(-(S.age - 32) * 8);
      }

      const yearSummary = `${S.year} (${S.age} años · ${club.name}): ${myPos}° (${myRow.pts} pts) · ${S.seasonStats.pj} PJ, ${S.seasonStats.goals}G, ${S.seasonStats.assists}A · Nota ${avgRating} · Media ${S.ovr} · Sueldo ${fmtCLP(S.monthlySalary)}/mes`;
      S.yearlyLog.unshift(yearSummary);
      notes.forEach((n) => S.seasonFeed.unshift(n));

      if (S.seasonNum >= S.maxSeasons) {
        S.retired = true;
        S.phase = 'retired';
      } else {
        S.phase = 'transfer';
      }

      if (window.stadiumAudio) window.stadiumAudio.champion();
      this.save();
      this.render();
    }

    getCareerArchetype() {
      const S = this.state;
      const totalTitles = Object.values(S.trophies).reduce((a, b) => a + b, 0);
      if (S.stats.bettingFixes + S.stats.bribesSent >= 3 || S.stats.thefts >= 3) {
        return { badge: '🕶️ EL PADRINO DEL CAMARÍN', desc: 'Moviste maletines, apuestas y secretos de vestuario bajo la lupa de la ANFP.' };
      }
      if (S.stats.betrayals >= 2 && totalTitles >= 3) {
        return { badge: '🐍 EL MERCENARIO MÁS GANADOR', desc: 'Cambiaste de vereda entre clásicos rivales sin temblar y llenaste tu vitrina.' };
      }
      if (S.ownedItems.length >= 8 && S.money >= 150000) {
        return { badge: '💎 MAGNATE & LEYENDA DEL LUJO', desc: 'Autos deportivos, caballos en el Club Hípico, propiedades e inversiones millonarias.' };
      }
      if (S.stats.discoNights + S.stats.mcBurgers >= 8) {
        return { badge: '🪩 LEYENDA BOHEMIA Y NOCTURNA', desc: 'Entre Club Vipazo, combos McRonalds y lesiones, igual dejaste huella.' };
      }
      if (S.stats.gymSessions >= 12 && S.peakOvr >= 80) {
        return { badge: '🏋️ EJEMPLO DE ÉLITE CHILENA', desc: 'Disciplina total partido a partido: alcanzaste la cima a puro entrenamiento.' };
      }
      return { badge: '🇨🇱 HISTÓRICO DE NUESTRAS CANCHAS', desc: '20 temporadas recorriendo el fútbol chileno fecha a fecha.' };
    }

    // ========================================================================
    // RENDERIZADO DE VISTAS
    // ========================================================================
    render() {
      const root = document.getElementById('playerCareerRoot');
      if (!root) return;

      if (!this.state) {
        this.renderCreationScreen(root);
      } else if (this.state.retired || this.state.phase === 'retired') {
        this.renderRetirementScreen(root);
      } else {
        this.renderActiveCareer(root);
      }
    }

    renderCreationScreen(root) {
      const primeraClubs = this.clubsCatalog.filter((c) => c.division === 'primera');
      const primerabClubs = this.clubsCatalog.filter((c) => c.division === 'primerab');

      root.innerHTML = `
        <div class="sofa-header-card">
          <span class="live-chip">👟 CARRERA JUGADOR v3.0 · PARTIDO A PARTIDO, NEGOCIACIÓN &amp; VIDA DE FUTBOLISTA</span>
          <h2>Crea tu Futbolista Profesional en Chile (17 a 36 Años)</h2>
          <p class="sofa-summary">Arrancas a los 17 años con apenas <strong>$150.000 CLP</strong> en el bolsillo: <strong>negocia tu sueldo con preguntas</strong>, juega fecha a fecha con las <strong>plantillas oficiales 2026</strong>, invierte en negocios, caballos, autos o lujos, y define los partidos grandes pateando al arco.</p>

          <div class="career-create-form">
            <label>
              <span>Nombre o Apodo de tu Jugador</span>
              <input type="text" id="pcNameInput" class="search-input" style="max-width:100%;" value="Matías 'El Crá' Valdés" maxlength="34">
            </label>
            <label>
              <span>Posición en la Cancha</span>
              <select id="pcPosSelect" class="fm-select">
                ${POSITIONS.map((p) => `<option value="${p.id}">${p.label}</option>`).join('')}
              </select>
            </label>
            <label>
              <span>Club de Debut (Sueldo según presupuesto real del club)</span>
              <select id="pcClubSelect" class="fm-select">
                <optgroup label="🏆 Liga de Primera (16 Clubes)">
                  ${primeraClubs
                    .map((c) => {
                      const offer = computeBaseMonthlyOffer(c, 'primera', 65, 17);
                      return `<option value="${c.id}">${escapeHtml(c.name)} (Oferta juvenil base: ${fmtCLP(offer)}/mes)</option>`;
                    })
                    .join('')}
                </optgroup>
                <optgroup label="⬆️ Primera B Ascenso (16 Clubes)">
                  ${primerabClubs
                    .map((c) => {
                      const offer = computeBaseMonthlyOffer(c, 'primerab', 63, 17);
                      return `<option value="${c.id}">${escapeHtml(c.name)} (Oferta juvenil base: ${fmtCLP(offer)}/mes)</option>`;
                    })
                    .join('')}
                </optgroup>
              </select>
            </label>
          </div>
          <button id="pcStartCareerBtn" class="cta-primary" style="margin-top:14px;">⚽ Ir a Negociar Primer Contrato Juvenil (2026)</button>
        </div>
      `;

      document.getElementById('pcStartCareerBtn').addEventListener('click', () => {
        if (window.stadiumAudio) window.stadiumAudio.whistle();
        const name = document.getElementById('pcNameInput').value;
        const pos = document.getElementById('pcPosSelect').value;
        const clubId = document.getElementById('pcClubSelect').value;
        this.startNewPlayer(name, pos, clubId);
      });
    }

    renderNegotiationPanel() {
      const S = this.state;
      const neg = S.negotiation;
      if (!neg) return '';

      if (!neg.startedQuiz) {
        return `
          <div class="pc-neg-card">
            <span class="live-chip">💼 MESA DE NEGOCIACIÓN CONTRACTUAL · ${escapeHtml(neg.clubName.toUpperCase())}</span>
            <h3 style="margin:8px 0 4px;">Oferta del Directorio de ${escapeHtml(neg.clubName)} (${escapeHtml(neg.tierLabel)})</h3>
            <p class="muted" style="font-size:13px;">Los clubes pequeños tienen topes salariales estrictos; solo los clubes grandes de Chile pueden pagar contratos multimillonarios a figuras consolidadas.</p>

            <div class="pc-neg-salary-box">
              <div>
                <div class="muted" style="font-size:11px;">OFERTA MENSUAL PROPUESTA</div>
                <strong style="font-size:20px; color:#fde047;">${fmtCLP(neg.baseOffer)} / mes</strong>
              </div>
              <div style="text-align:right;">
                <div class="muted" style="font-size:11px;">TECHO SALARIAL DEL CLUB</div>
                <strong style="font-size:14px; color:#93c5fd;">Máx. ${fmtCLP(neg.maxCap)} / mes</strong>
              </div>
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button id="pcStartQuizNegBtn" class="cta-primary">🧠 Negociar Aumento (Responder 3 Preguntas · hasta +35%)</button>
              <button id="pcAcceptBaseOfferBtn" class="cta-secondary">✍️ Firmar Oferta Base (${fmtCLP(neg.baseOffer)}/mes)</button>
            </div>
          </div>
        `;
      }

      const curQ = neg.questions[neg.qIdx];
      const previewMult = neg.correctCount === 2 ? 1.20 : neg.correctCount === 1 ? 1.08 : 1.0;
      const currentOffer = clamp(Math.round((neg.baseOffer * previewMult) / 25) * 25, 480, neg.maxCap);

      return `
        <div class="pc-neg-card">
          <div class="fm-tg-head">
            <span class="live-chip">💼 NEGOCIANDO CON EL PRESIDENTE · PREGUNTA ${neg.qIdx + 1} DE ${neg.questions.length}</span>
            <span class="cat-badge">Aciertos: ${neg.correctCount} · Oferta actual: ${fmtCLP(currentOffer)}/mes</span>
          </div>
          ${neg.lastFeedback ? `<div class="fm-tactic-banner" style="margin:10px 0;">${escapeHtml(neg.lastFeedback)}</div>` : ''}
          <h4 style="font-size:16px; margin:10px 0 12px; line-height:1.4;">${escapeHtml(curQ.question)}</h4>
          <div class="dilemma-choices">
            ${curQ.options
              .map(
                (opt, idx) =>
                  `<button class="cta-secondary full-width" data-pc-neg-ans="${idx}" style="text-align:left; justify-content:flex-start;"><strong>${['A', 'B', 'C', 'D'][idx]}.</strong>&nbsp; ${escapeHtml(opt)}</button>`
              )
              .join('')}
          </div>
        </div>
      `;
    }

    renderKeyMatchInteractivePanel() {
      const S = this.state;
      const km = S.pendingKeyMatch;
      if (!km) return '';

      if (km.subPhase === 'quiz') {
        return `
          <div class="fm-panel-card dilemma-card">
            <div class="fm-tg-head">
              <span class="live-chip">${escapeHtml(km.badge)}</span>
              <span class="pc-prob-pill">${escapeHtml(km.probLabel)}</span>
            </div>
            <h3 style="margin:8px 0 6px;">${escapeHtml(km.title)}</h3>
            <p class="dilemma-text">${escapeHtml(km.bannerMsg)}</p>

            <div class="pc-keyshot-arena">
              <span class="cat-badge">${escapeHtml(km.quizQ.category)} · PASO 1: HABILITAR REMATE</span>
              <h4 style="margin:8px 0 12px; font-size:15.5px; line-height:1.4;">${escapeHtml(km.quizQ.question)}</h4>
              <div class="dilemma-choices">
                ${km.quizQ.options
                  .map(
                    (opt, idx) =>
                      `<button class="cta-secondary full-width" data-pc-km-quiz="${idx}" style="text-align:left; justify-content:flex-start;"><strong>${['A', 'B', 'C', 'D'][idx]}.</strong>&nbsp; ${escapeHtml(opt)}</button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>
        `;
      }

      return `
        <div class="fm-panel-card dilemma-card">
          <div class="fm-tg-head">
            <span class="live-chip">${escapeHtml(km.badge)}</span>
            <span class="pc-prob-pill">${escapeHtml(km.probLabel)}</span>
          </div>
          <h3 style="margin:8px 0 6px;">🥅 ¡Mano a Mano Decisivo ante ${escapeHtml(km.rivalGkName)} (${escapeHtml(km.oppTeamName)})!</h3>

          <div class="pc-keyshot-arena">
            <div class="goal-frame-wrap" style="margin:0 auto;">
              <div class="stadium-crowd-banner">${escapeHtml(km.myTeamName.toUpperCase())} vs ${escapeHtml(km.oppTeamName.toUpperCase())}</div>
              <div class="goal-posts">
                <div class="goal-net"></div>
                <button class="target-zone zone-tl" data-pc-shot-zone="tl" title="Ángulo Superior Izquierdo">🎯</button>
                <button class="target-zone zone-tr" data-pc-shot-zone="tr" title="Ángulo Superior Derecho">🎯</button>
                <button class="target-zone zone-bl" data-pc-shot-zone="bl" title="Abajo a la Izquierda">🎯</button>
                <button class="target-zone zone-c" data-pc-shot-zone="c" title="Fuerte al Medio / Panenka">🎯</button>
                <button class="target-zone zone-br" data-pc-shot-zone="br" title="Abajo a la Derecha">🎯</button>

                <div id="pcKeyKeeper" class="goalkeeper">
                  <div class="gk-head">🧤</div>
                  <div class="gk-body">1</div>
                </div>
              </div>
              <div class="penalty-spot">
                <div id="pcKeyBall" class="penalty-ball">⚽</div>
              </div>
              <div id="pcKeyShotMsg" class="penalty-status-msg">${escapeHtml(km.bannerMsg)}</div>
            </div>
          </div>
        </div>
      `;
    }

    renderShopAndUnderworldPanel() {
      const S = this.state;
      const cats = [
        { id: 'casas', label: '🏠 Casas' },
        { id: 'autos', label: '🚗 Autos' },
        { id: 'moda', label: '👟 Zapatillas & Ropa' },
        { id: 'tech', label: '📱 Tecnología' },
        { id: 'vida', label: '🍔 Comida & Discos' },
        { id: 'inversiones', label: '📈 Inversiones' },
        { id: 'caballos', label: '🐎 Caballos (Stud)' },
        { id: 'bajo_mundo', label: '🎰 Apuestas & Sobornos' }
      ];

      let contentHtml = '';

      if (this.shopCat === 'bajo_mundo') {
        const bribeInfo = this.getNextRivalBribeTarget();
        contentHtml = `
          <div class="pc-shop-grid">
            <div class="pc-shop-card">
              <div>
                <div class="pc-shop-top">
                  <span class="pc-brand-emblem" style="background:linear-gradient(135deg,#059669,#0f172a);">🎰BG</span>
                  <div>
                    <strong>Casa "BetGolazo" Nocturna</strong>
                    <div class="muted" style="font-size:11px;">Ruleta &amp; Combinadas (x2 o x4, riesgo ANFP)</div>
                  </div>
                </div>
                <p style="font-size:12px; color:#cbd5e1; margin:8px 0;">Apuesta de tu propio bolsillo. Puedes multiplicar por x2 o x4, o perder lo apostado.</p>
              </div>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="len-pill" data-pc-bet="100">Apostar $100.000</button>
                <button class="len-pill" data-pc-bet="1000">Apostar $1.000.000</button>
                <button class="len-pill" data-pc-bet="5000">Apostar $5.000.000</button>
              </div>
            </div>

            ${
              bribeInfo
                ? `<div class="pc-shop-card">
                    <div>
                      <div class="pc-shop-top">
                        <span class="pc-brand-emblem" style="background:linear-gradient(135deg,#b91c1c,#111827);">🕶️💼</span>
                        <div>
                          <strong>Sobornar Jugador Rival</strong>
                          <div class="pc-shop-price">Costo: ${fmtCLP(bribeInfo.cost)}</div>
                        </div>
                      </div>
                      <p style="font-size:12px; color:#cbd5e1; margin:8px 0;">
                        Enviar maletín a <strong>${escapeHtml(bribeInfo.targetName)}</strong> antes del duelo contra ${escapeHtml(bribeInfo.oppName)} (${Math.round(bribeInfo.acceptProb * 100)}% prob. de aceptar; si te delata sube fuerte el Riesgo ANFP).
                      </p>
                    </div>
                    <button id="pcBribeRivalBtn" class="cta-secondary full-width" ${S.rivalBribedNext ? 'disabled' : ''}>
                      ${S.rivalBribedNext ? '✅ Jugador Rival ya Sobornado' : `🤝 Enviar Maletín (${fmtCLP(bribeInfo.cost)})`}
                    </button>
                  </div>`
                : ''
            }
          </div>
        `;
      } else {
        const items = SHOP_CATALOG.filter((it) => it.cat === this.shopCat);
        const myHorses = SHOP_CATALOG.filter((it) => it.cat === 'caballos' && S.ownedItems.includes(it.id));

        const horseRaceBox =
          this.shopCat === 'caballos' && myHorses.length > 0
            ? `<div class="pc-neg-salary-box" style="margin-bottom:12px;">
                <div>
                  <strong>🏇 Tu Stud Hípico (${myHorses.length} ${myHorses.length === 1 ? 'ejemplar' : 'ejemplares'})</strong>
                  <div class="muted" style="font-size:12px;">Inscribe a "${escapeHtml(myHorses[myHorses.length - 1].name)}" en el clásico de esta semana ($350.000 inscripción).</div>
                </div>
                <button id="pcRunHorseBtn" class="cta-primary" ${S.racedHorseThisRound ? 'disabled' : ''}>
                  ${S.racedHorseThisRound ? '✅ Ya corrió esta fecha' : '🏇 Correr en el Hipódromo ($350.000)'}
                </button>
              </div>`
            : '';

        contentHtml = `
          ${horseRaceBox}
          <div class="pc-shop-grid">
            ${items
              .map((it) => {
                const owned = !it.repeatable && S.ownedItems.includes(it.id);
                const invCount = S.investmentsCounts[it.id] || 0;
                return `
                  <div class="pc-shop-card ${owned ? 'owned' : ''}">
                    <div>
                      <div class="pc-shop-top">
                        <span class="pc-brand-emblem" style="background:${it.bg};">${escapeHtml(it.emblem)}</span>
                        <div>
                          <div style="font-size:10px; font-weight:900; color:#93c5fd; letter-spacing:0.6px;">${escapeHtml(it.brand)}</div>
                          <strong style="font-size:13px;">${escapeHtml(it.name)}</strong>
                        </div>
                      </div>
                      <p style="font-size:11.8px; color:#cbd5e1; margin:7px 0; line-height:1.4;">${escapeHtml(it.desc)}</p>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                      <span class="pc-shop-price">${fmtCLP(it.cost)}${invCount > 0 ? ` (x${invCount})` : ''}</span>
                      <button class="len-pill ${owned ? '' : 'active'}" data-pc-buy="${it.id}" ${owned ? 'disabled' : ''}>
                        ${owned ? '✅ En tu poder' : it.repeatable ? '🛒 Comprar' : '💳 Adquirir'}
                      </button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        `;
      }

      return `
        <div class="fm-panel-card">
          <div class="fm-tg-head">
            <div>
              <h3 style="margin:0;">🛍️ Vida de Futbolista, Patrimonio, Inversiones &amp; Bajo Mundo</h3>
              <p class="muted" style="font-size:12px; margin:3px 0 0;">Saldo disponible: <strong style="color:#fde047;">${fmtCLP(S.money)}</strong> · Sueldo actual: <strong>${fmtCLP(S.monthlySalary)}/mes</strong> · Mantención mensual lujos: <strong>-${fmtCLP(this.getMonthlyLuxuryUpkeep())}</strong></p>
            </div>
          </div>

          <div class="pc-shop-tabs" style="margin-top:10px;">
            ${cats
              .map(
                (c) =>
                  `<button class="len-pill ${this.shopCat === c.id ? 'active' : ''}" data-pc-shop-cat="${c.id}">${escapeHtml(c.label)}</button>`
              )
              .join('')}
          </div>

          ${contentHtml}
        </div>
      `;
    }

    renderActiveCareer(root) {
      const S = this.state;
      const club = this.getClub(S.clubId);
      const posObj = POSITIONS.find((p) => p.id === S.pos) || POSITIONS[0];
      const rolesForPos = TACTICAL_ROLES_BY_POS[S.pos] || TACTICAL_ROLES_BY_POS.DEL;
      const activeRole = this.getRoleSpec(S.pos, S.tacticalRole);
      const clubFormInfo = this.getFormationInfo(club.aiFormation);
      const hasSynergy = activeRole.fitForms.includes(club.aiFormation);
      const standings = this.getSortedTable();
      const myClubPos = standings.findIndex((r) => r.id === S.clubId) + 1;
      const myClubRow = S.leagueTable[S.clubId] || { pts: 0, pj: 0 };
      const avgSeasonRating = S.seasonStats.pj > 0 ? (S.seasonStats.ratingSum / S.seasonStats.pj).toFixed(2) : '—';
      const nextFx = this.peekNextFixture();

      let statusAlertHtml = '';
      if (S.injuryWeeks > 0) {
        statusAlertHtml = `<span class="pc-status-pill injured">🚑 Lesionado: ${escapeHtml(S.injuryName)} (${S.injuryWeeks} ${S.injuryWeeks === 1 ? 'fecha' : 'fechas'})</span>`;
      } else if (S.suspendedMatches > 0) {
        statusAlertHtml = `<span class="pc-status-pill injured">⚖️ Suspendido ANFP (${S.suspendedMatches} fechas)</span>`;
      } else if (S.fitness < 60) {
        statusAlertHtml = `<span class="pc-status-pill warn">🥵 Piernas Cargadas (${S.fitness}% energía · alto riesgo de lesión)</span>`;
      } else {
        statusAlertHtml = `<span class="pc-status-pill fit">🟢 Disponible (${S.fitness}% energía · ${S.ownedItems.length} bienes)</span>`;
      }

      let leftInteractiveHtml = '';

      if (this.leftSubTab === 'shop' && S.phase === 'matchday') {
        leftInteractiveHtml = this.renderShopAndUnderworldPanel();
      } else if (S.phase === 'negotiate') {
        leftInteractiveHtml = this.renderNegotiationPanel();
      } else if (S.phase === 'keymatch' && S.pendingKeyMatch) {
        leftInteractiveHtml = this.renderKeyMatchInteractivePanel();
      } else if (S.phase === 'dilemma' && S.currentDilemma) {
        const D = S.currentDilemma;
        leftInteractiveHtml = `
          <div class="fm-panel-card dilemma-card">
            <span class="live-chip">🚨 DECISIÓN ENTRE SEMANA · TEMPORADA ${S.year}</span>
            <h3 style="margin:8px 0 6px;">${escapeHtml(D.title)}</h3>
            <p class="dilemma-text">${escapeHtml(D.text)}</p>
            <div class="dilemma-choices">
              ${D.choices
                .map((c, idx) => `<button class="cta-secondary full-width" data-dilemma-idx="${idx}">${escapeHtml(c.label)}</button>`)
                .join('')}
            </div>
          </div>
        `;
      } else if (S.phase === 'midweek') {
        leftInteractiveHtml = `
          <div class="fm-panel-card" style="border-color:rgba(250,204,21,0.45);">
            <div class="fm-tg-head">
              <span class="live-chip">🗓️ SEMANA LIBRE ANTES DE LA FECHA ${Math.min(30, S.round + 1)}</span>
              <span class="muted">Energía actual: <strong>${S.fitness}%</strong> · Saldo: <strong>${fmtCLP(S.money)}</strong></span>
            </div>
            <h3 style="margin:8px 0 4px;">¿Qué harás entre semana fuera de la cancha?</h3>
            <p class="muted" style="font-size:12.5px; margin-bottom:12px;">Tus decisiones afectan tu cansancio, riesgo de lesión, bolsillo y progreso de Media.</p>
            <div class="career-actions-grid">
              ${MIDWEEK_ACTIONS.map(
                (a) => `
                <button class="career-action-card" data-midweek-act="${a.id}">
                  <div class="ca-icon">${a.icon}</div>
                  <div class="ca-body">
                    <strong>${escapeHtml(a.title)}</strong>
                    <p>${escapeHtml(a.desc)}</p>
                    <span class="ca-tag">${escapeHtml(a.tag)}</span>
                  </div>
                </button>`
              ).join('')}
            </div>
          </div>
        `;
      } else if (S.phase === 'transfer') {
        const currentRival = this.getClub(club.rivalId);
        const filteredClubs = this.clubsCatalog.filter((c) => {
          if (c.id === S.clubId) return false;
          const cDiv = this.getClubDivision(c.id);
          if (this.transferFilterDiv !== 'all' && cDiv !== this.transferFilterDiv) return false;
          return true;
        });

        const stayDiv = this.getClubDivision(club.id);
        const rivalDiv = this.getClubDivision(currentRival.id);
        const stayBaseOffer = computeBaseMonthlyOffer(club, stayDiv, S.ovr, S.age + 1);
        const rivalBaseOffer = computeBaseMonthlyOffer(currentRival, rivalDiv, S.ovr, S.age + 1);
        const mov = S.lastSeasonMovements;

        leftInteractiveHtml = `
          <div class="fm-panel-card">
            <span class="live-chip">🔄 FIN DE TEMPORADA ${S.year} · ASCENSOS, DESCENSOS &amp; MERCADO CHILENO</span>
            <h3 style="margin:8px 0 6px;">Elige Club para ${S.year + 1} (${S.age + 1} años) y Negocia tu Sueldo</h3>
            ${
              mov
                ? `<div class="fm-scout-box" style="margin-bottom:12px;">
                    <strong>📊 Resumen Oficial ${mov.year} → ${mov.year + 1}</strong>
                    <div style="font-size:12.5px; margin-top:4px; line-height:1.5;">
                      🏆 Campeón Primera: <strong>${escapeHtml(mov.primeraChampName)}</strong> · Ganador Play-Offs Pre-Libertadores: <strong>${escapeHtml(mov.primeraLiguillaWinnerName)}</strong><br>
                      ⬆️ <strong style="color:#6ee7b7;">Ascendidos a Primera:</strong> ${escapeHtml(mov.promotedNames.join(' · '))}<br>
                      ⬇️ <strong style="color:#fda4af;">Descendidos a Primera B:</strong> ${escapeHtml(mov.relegatedNames.join(' · '))}
                    </div>
                  </div>`
                : ''
            }
            <p class="muted" style="font-size:13px; margin-bottom:12px;">Los ascensos y descensos modifican dinámicamente qué clubes juegan en Primera y en Primera B cada año. Luego podrás negociar tu sueldo respondiendo 3 preguntas.</p>

            <div class="transfer-featured-row">
              <button class="cta-primary" id="pcStayClubBtn">
                🤝 Renovar en ${escapeHtml(club.name)} (${stayDiv === 'primera' ? 'Primera' : 'Primera B'} · Base ${fmtCLP(stayBaseOffer)}/mes)
              </button>
              <button class="cta-secondary betray-btn" id="pcBetrayRivalBtn">
                🐍 Traicionar e ir a ${escapeHtml(currentRival.name)} (Base ${fmtCLP(rivalBaseOffer)}/mes + Prima)
              </button>
            </div>

            <div class="sofa-subtabs" style="margin: 12px 0;">
              <button class="len-pill ${this.transferFilterDiv === 'all' ? 'active' : ''}" data-tf-div="all">Todos (31)</button>
              <button class="len-pill ${this.transferFilterDiv === 'primera' ? 'active' : ''}" data-tf-div="primera">Liga de Primera ${S.year + 1} (16)</button>
              <button class="len-pill ${this.transferFilterDiv === 'primerab' ? 'active' : ''}" data-tf-div="primerab">Primera B ${S.year + 1} (16)</button>
            </div>

            <div class="transfer-clubs-grid">
              ${filteredClubs
                .map((c) => {
                  const isRiv = c.id === club.rivalId;
                  const cDiv = this.getClubDivision(c.id);
                  const wasProm = mov && mov.promotedIds && mov.promotedIds.includes(c.id);
                  const wasRel = mov && mov.relegatedIds && mov.relegatedIds.includes(c.id);
                  const divTag = wasProm ? '⬆️ Recién Ascendido' : wasRel ? '⬇️ Recién Descendido' : (cDiv === 'primera' ? '🏆 Primera' : '⬆️ Primera B');
                  const offer = computeBaseMonthlyOffer(c, cDiv, S.ovr, S.age + 1);
                  const fin = getClubFinancialProfile(c, cDiv);
                  return `
                  <button class="transfer-club-card ${isRiv ? 'is-rival' : ''}" data-sign-club="${c.id}">
                    ${window.renderClubCrestHTML(c.name, '', 'club-crest-img')}
                    <div>
                      <strong>${escapeHtml(c.name)} ${isRiv ? '🐍' : ''}</strong>
                      <span class="club-note">${divTag} · ${escapeHtml(fin.label)} · Base ${fmtCLP(offer)}/mes</span>
                    </div>
                  </button>`;
                })
                .join('')}
            </div>
          </div>
        `;
      } else {
        // Fase normal 'matchday'
        const lastM = S.lastMatchSummary;
        leftInteractiveHtml = `
          <div class="fm-panel-card">
            ${
              nextFx
                ? `
              <div class="fm-next-card" style="margin-bottom:12px;">
                <div class="fm-next-header">
                  <span class="cat-badge">${escapeHtml(nextFx.compBadge)}</span>
                  <span class="muted">🏟️ ${escapeHtml(nextFx.stadium)}</span>
                </div>
                <div class="fm-versus-row" style="margin:10px 0;">
                  <div class="fm-vs-team">
                    ${window.renderClubCrestHTML(nextFx.isHome ? (nextFx.kind === 'laroja' ? 'Chile' : club.name) : nextFx.oppName, '', 'fm-big-crest')}
                    <strong>${escapeHtml(nextFx.isHome ? (nextFx.kind === 'laroja' ? 'La Roja' : club.name) : nextFx.oppName)}</strong>
                    <span class="club-note">${nextFx.isHome ? 'Local' : `Rival (Media ${nextFx.oppOvr || 75})`}</span>
                  </div>
                  <div class="fm-vs-badge">VS</div>
                  <div class="fm-vs-team">
                    ${window.renderClubCrestHTML(!nextFx.isHome ? (nextFx.kind === 'laroja' ? 'Chile' : club.name) : nextFx.oppName, '', 'fm-big-crest')}
                    <strong>${escapeHtml(!nextFx.isHome ? (nextFx.kind === 'laroja' ? 'La Roja' : club.name) : nextFx.oppName)}</strong>
                    <span class="club-note">${!nextFx.isHome ? 'Visita' : `Rival (Media ${nextFx.oppOvr || 75})`}</span>
                  </div>
                </div>
                ${nextFx.isRelevant ? `<div class="fm-tactic-banner" style="margin-bottom:10px;">${escapeHtml(nextFx.relevantReason)} · Incluye Quiz + Tiro Interactivo al Arco (${this.isBigOpponentForShot(nextFx) ? '50/50 vs Grande' : '70/30 vs Chico'})</div>` : ''}
                ${S.rivalBribedNext ? `<div class="fm-tactic-banner" style="margin-bottom:10px; border-color:#f59e0b;">🕶️ Soborno activo sobre ${escapeHtml(S.bribedPlayerName)} para este partido.</div>` : ''}
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  <button id="pcPlayOneMatchBtn" class="cta-primary" style="flex:1.2; min-width:190px;">
                    ⚽ ${S.injuryWeeks > 0 ? 'Avanzar Fecha (Recuperación)' : S.suspendedMatches > 0 ? 'Cumplir Fecha Suspensión' : 'Jugar Siguiente Partido'}
                  </button>
                  <button id="pcSimToEventBtn" class="cta-secondary" style="flex:1; min-width:170px;">
                    ⏩ Avanzar hasta Próximo Evento
                  </button>
                </div>
              </div>`
                : ''
            }

            ${
              lastM
                ? `
              <div class="fm-scout-box" style="margin-bottom:12px;">
                <div class="fm-tg-head">
                  <strong>📋 Último Partido · ${escapeHtml(lastM.badge)}</strong>
                  <span>${escapeHtml(lastM.outcomeWord)}</span>
                </div>
                <div class="pc-last-score-row">
                  <strong class="pc-score-big">${escapeHtml(lastM.scoreText)}</strong>
                  <span class="sofa-rating ${lastM.rating >= 7.2 ? 'rating-high' : lastM.rating && lastM.rating < 5.7 ? 'rating-low' : 'rating-mid'}">
                    ${lastM.rating !== null ? `Nota ${lastM.rating}` : 'Sin Minutos'}
                  </span>
                </div>
                <p style="margin:6px 0 4px;">${escapeHtml(lastM.narrative)}</p>
                ${
                  lastM.playedMins > 0
                    ? `<div class="muted" style="font-size:11.5px;">⏱️ ${lastM.playedMins}' jugados · ⚽ ${lastM.goals} goles · 🎯 ${lastM.assists} asist.${lastM.cleanSheet ? ' · 🧤 Arco en 0' : ''}</div>`
                    : ''
                }
                ${lastM.cupNote ? `<div class="fm-tactic-banner" style="margin-top:6px;">${escapeHtml(lastM.cupNote)}</div>` : ''}
                ${lastM.injuryAlert ? `<div class="pc-injury-banner">${escapeHtml(lastM.injuryAlert)}</div>` : ''}
              </div>`
                : ''
            }

            <div class="fm-tactical-guide" style="margin-bottom:0;">
              <div class="fm-tg-head">
                <strong>📋 Rol Táctico en el ${escapeHtml(club.aiFormation)} de ${escapeHtml(club.name)}</strong>
                <span class="fm-morph-chip ${hasSynergy ? 'atk' : 'def'}">${hasSynergy ? '✅ Sinergia Ideal' : '⚖️ Adaptado'}</span>
              </div>
              <label style="display:block; margin:6px 0;">
                <select id="pcTacticalRoleSelect" class="fm-select">
                  ${rolesForPos
                    .map((r) => `<option value="${r.id}" ${r.id === S.tacticalRole ? 'selected' : ''}>${escapeHtml(r.name)}</option>`)
                    .join('')}
                </select>
              </label>
              <div class="muted" style="font-size:11.5px;">⚽ ${escapeHtml(clubFormInfo.morphAttackLabel)} · 🛡️ ${escapeHtml(clubFormInfo.morphDefendLabel)} — ${escapeHtml(activeRole.desc)}</div>
            </div>
          </div>
        `;
      }

      // Columna Derecha: Tabla en vivo | Partidos | Plantel Oficial ESPN | Historial
      let rightContentHtml = '';
      if (this.rightTab === 'table') {
        const isPrimera = S.division === 'primera';
        rightContentHtml = `
          <div class="table-scroll">
            <table class="standings-table">
              <thead>
                <tr><th>#</th><th>Club</th><th>J</th><th>G</th><th>E</th><th>P</th><th>GF</th><th>GC</th><th>DIF</th><th>PTS</th></tr>
              </thead>
              <tbody>
                ${standings
                  .map((r, idx) => {
                    const pos = idx + 1;
                    const zoneClass = isPrimera
                      ? pos <= 2 ? 'zone-libertadores' : pos <= 6 ? 'zone-prelibertadores' : pos === 7 ? 'zone-sudamericana' : pos >= 15 ? 'zone-relegation' : ''
                      : pos === 1 ? 'zone-libertadores' : pos <= 8 ? 'zone-sudamericana' : pos >= 15 ? 'zone-relegation' : '';
                    const isMe = r.id === S.clubId;
                    return `
                    <tr class="${zoneClass} ${isMe ? 'fm-user-row' : ''}">
                      <td><strong>${pos}</strong></td>
                      <td>
                        <div class="club-cell">
                          ${window.renderClubCrestHTML(r.team, '', 'mini-crest')}
                          <strong>${escapeHtml(r.team)}</strong>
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
          </div>
        `;
      } else if (this.rightTab === 'playoffs') {
        const isPB = S.division === 'primerab';
        const P = S.seasonPlayoffState;
        const mov = S.lastSeasonMovements;
        if (!P) {
          const preview = isPB ? standings.slice(1, 8) : standings.slice(2, 6);
          rightContentHtml = `
            <div class="fm-scout-box">
              <strong>🏆 ${isPB ? 'Play-Offs · Liguilla de Ascenso Primera B (2° al 8°)' : 'Play-Offs · Liguilla Pre-Libertadores (3° al 6°)'}</strong>
              <p class="muted" style="margin:6px 0 10px;">
                ${
                  isPB
                    ? 'Al cerrar las 30 fechas, el 1° sube directo como Campeón y del 2° al 8° juegan la Liguilla por el 2° Ascenso a Primera División (mientras el 15° y 16° de Primera descienden).'
                    : 'Al cerrar las 30 fechas, 1° y 2° van directo a Libertadores, del 3° al 6° disputan los Play-Offs por el cupo Chile 3 a Libertadores, y el 15° y 16° descienden a Primera B.'
                }
              </p>
              <div style="font-size:12px;">
                <strong>En zona de Play-Offs hoy (Fecha ${S.round}/30):</strong>
                <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
                  ${preview.map((t, i) => `<span class="cat-badge">${(isPB ? 2 : 3) + i}° ${escapeHtml(t.team)} (${t.pts} pts)</span>`).join('')}
                </div>
              </div>
            </div>
            ${
              mov
                ? `<div class="fm-scout-box" style="margin-top:10px;">
                    <strong>🔄 Últimos Ascensos y Descensos (${mov.year})</strong>
                    <div class="muted" style="font-size:12px; margin-top:4px;">
                      ⬆️ Subieron a Primera: <strong>${escapeHtml(mov.promotedNames.join(' · '))}</strong><br>
                      ⬇️ Bajaron a Primera B: <strong>${escapeHtml(mov.relegatedNames.join(' · '))}</strong>
                    </div>
                  </div>`
                : ''
            }
          `;
        } else {
          rightContentHtml = `
            <div class="fm-scout-box" style="margin-bottom:10px;">
              <strong>🏆 ${escapeHtml(P.title)}</strong>
              <div class="muted" style="font-size:12px; margin-top:4px;">
                🥇 Campeón Regular: <strong>${escapeHtml(P.directChampName)}</strong> · En juego: <strong>${escapeHtml(P.prizeLabel)}</strong>
                ${P.winnerName ? `<br>🎉 <strong style="color:#6ee7b7;">Ganador Liguilla: ${escapeHtml(P.winnerName)}</strong>` : ''}
              </div>
            </div>
            ${(P.roundsHistory || [])
              .map(
                (rd) => `
                <div style="margin-bottom:10px;">
                  <h4 class="fm-subhead">⚡ ${escapeHtml(rd.stageName)}</h4>
                  <div class="fm-results-list">
                    ${rd.matches
                      .map((m) => {
                        const isMine = m.homeId === S.clubId || m.awayId === S.clubId;
                        return `
                          <div class="fm-res-item ${isMine ? 'mine' : ''}">
                            <div class="fm-res-side">${window.renderClubCrestHTML(m.homeName, '', 'mini-crest')} <span>${escapeHtml(m.homeName)} ${m.winnerId === m.homeId ? '✅' : ''}</span></div>
                            <strong class="fm-res-score">${m.hGoals} - ${m.aGoals} ${m.penText ? `<small style="color:#fde047;">${escapeHtml(m.penText)}</small>` : ''}</strong>
                            <div class="fm-res-side right"><span>${m.winnerId === m.awayId ? '✅ ' : ''}${escapeHtml(m.awayName)}</span> ${window.renderClubCrestHTML(m.awayName, '', 'mini-crest')}</div>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>
                </div>`
              )
              .join('')}
            ${
              mov
                ? `<div class="fm-scout-box" style="margin-top:10px;">
                    <strong>🔄 Ascensos y Descensos ${mov.year} → ${mov.year + 1}</strong>
                    <div class="muted" style="font-size:12px; margin-top:4px;">
                      ⬆️ Ascendieron: <strong>${escapeHtml(mov.promotedNames.join(' · '))}</strong><br>
                      ⬇️ Descendieron: <strong>${escapeHtml(mov.relegatedNames.join(' · '))}</strong>
                    </div>
                  </div>`
                : ''
            }
          `;
        }
      } else if (this.rightTab === 'matches') {
        rightContentHtml = `
          <div class="career-feed-list" style="max-height:520px; overflow-y:auto;">
            ${
              S.seasonMatchesLog.length
                ? S.seasonMatchesLog
                    .map(
                      (m) => `
                    <div class="pc-match-history-row">
                      <div>
                        <span class="muted" style="font-size:10.5px;">${escapeHtml(m.badge)}</span>
                        <div><strong>${escapeHtml(m.scoreText)}</strong> · <small>${escapeHtml(m.outcomeWord)}</small></div>
                        <div class="muted" style="font-size:11.5px;">${escapeHtml(m.narrative)}</div>
                      </div>
                      <span class="sofa-rating ${m.rating >= 7.2 ? 'rating-high' : m.rating && m.rating < 5.7 ? 'rating-low' : 'rating-mid'}">
                        ${m.rating !== null ? m.rating : '—'}
                      </span>
                    </div>`
                    )
                    .join('')
                : '<p class="muted">Aún no has disputado partidos en la presente campaña.</p>'
            }
          </div>
        `;
      } else if (this.rightTab === 'squad') {
        const mates = club.roster || [];
        rightContentHtml = `
          <div style="margin-bottom:8px; font-size:12px;" class="muted">
            Plantel oficial actualizado de <strong>${escapeHtml(club.name)}</strong> (${mates.length} compañeros registrados):
          </div>
          <div class="fm-player-list fm-bench-scroll">
            ${mates
              .map(
                (p) => `
              <div class="fm-roster-row" style="cursor:default;">
                <span class="pos-chip pos-${escapeHtml(p.pos)}">${escapeHtml(p.pos)}</span>
                <span class="fm-r-name">${p.meta?.num ? `#${p.meta.num} ` : ''}${escapeHtml(p.name)} <small class="muted">${escapeHtml(p.meta?.trait || '')}</small></span>
                <strong class="fm-r-ovr">${p.ovr}</strong>
              </div>`
              )
              .join('')}
          </div>
        `;
      } else {
        rightContentHtml = `
          <div class="trophy-mini-strip" style="margin-bottom:10px;">
            <span>🏆 Primera: <strong>${S.trophies.primera}</strong></span>
            <span>⬆️ Primera B: <strong>${S.trophies.primerab}</strong></span>
            <span>🇨🇱 Copa Chile: <strong>${S.trophies.copachile}</strong></span>
            <span>🌎 Libertadores: <strong>${S.trophies.libertadores}</strong></span>
            <span>🌎 Sudamericana: <strong>${S.trophies.sudamericana}</strong></span>
            <span>🌍 M. Clubes: <strong>${S.trophies.mundialClubes}</strong></span>
            <span>🇨🇱 C. América: <strong>${S.trophies.copaAmerica}</strong></span>
            <span>🌍 Mundial: <strong>${S.trophies.mundialFifa}</strong></span>
          </div>
          <div class="career-feed-list" style="max-height:220px; overflow-y:auto; margin-bottom:10px;">
            ${S.seasonFeed.slice(0, 14).map((line) => `<div class="fm-log-line">${escapeHtml(line)}</div>`).join('')}
          </div>
          <h4 class="fm-subhead">📜 Resumen Año por Año</h4>
          <div class="career-history-box" style="max-height:210px; overflow-y:auto;">
            ${
              S.yearlyLog.length
                ? S.yearlyLog.map((l) => `<div class="fm-log-line muted">${escapeHtml(l)}</div>`).join('')
                : '<p class="muted" style="font-size:12px;">Completa las 30 fechas para registrar tu primera temporada.</p>'
            }
          </div>
        `;
      }

      root.innerHTML = `
        <div class="fm-career-bar">
          <div class="fm-career-club">
            ${window.renderClubCrestHTML(club.name, '', 'fm-big-crest')}
            <div>
              <span class="live-chip" style="margin-bottom:4px;">TEMPORADA ${S.seasonNum} DE 20 · AÑO ${S.year} · FECHA ${S.round}/30</span>
              <h2>${escapeHtml(S.name)} <span style="color:#38bdf8; font-size:16px;">(Media ${S.ovr} · ${S.ovrXp}% XP)</span></h2>
              <span class="muted">${posObj.label} · <strong>${escapeHtml(club.name)}</strong> (${myClubPos}° con ${myClubRow.pts} pts) · ${S.age} años · Sueldo: <strong>${fmtCLP(S.monthlySalary)}/mes</strong></span>
              <div style="margin-top:6px;">${statusAlertHtml}</div>
            </div>
          </div>
          <div class="sofa-actions">
            <div class="pill-stat gold">💰 Ahorros: <strong>${fmtCLP(S.money)}</strong></div>
            <button id="pcResetBtn" class="back-pill">🆕 Nuevo Jugador</button>
          </div>
        </div>

        <div class="career-meters-grid">
          <div class="c-meter">
            <div class="c-meter-top"><span>📈 Progreso Media ${S.ovr} → ${Math.min(92, S.ovr + 1)}</span><strong>${S.ovrXp}%</strong></div>
            <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${S.ovrXp}%; background:#38bdf8"></div></div>
          </div>
          <div class="c-meter">
            <div class="c-meter-top"><span>⚡ Energía Física</span><strong>${S.fitness}%</strong></div>
            <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${S.fitness}%; background:${S.fitness < 60 ? '#ef4444' : '#10b981'}"></div></div>
          </div>
          <div class="c-meter">
            <div class="c-meter-top"><span>👔 Confianza DT</span><strong>${S.coachTrust}%</strong></div>
            <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${S.coachTrust}%"></div></div>
          </div>
          <div class="c-meter">
            <div class="c-meter-top"><span>❤️ Hinchada &amp; Fama</span><strong>${S.fanLove}% · 🌟${S.fame}</strong></div>
            <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${S.fanLove}%; background:#f59e0b"></div></div>
          </div>
          <div class="c-meter">
            <div class="c-meter-top"><span>🚨 Riesgo ANFP</span><strong>${S.risk}%</strong></div>
            <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${S.risk}%; background:#ef4444"></div></div>
          </div>
        </div>

        <div class="pm-stats-kpi" style="margin-bottom:14px;">
          <div class="pm-kpi"><strong>${S.seasonStats.pj} PJ (${S.seasonStats.goals}G/${S.seasonStats.assists}A)</strong><span>Temporada ${S.year} (Nota ${avgSeasonRating})</span></div>
          <div class="pm-kpi"><strong>${S.stats.matches} PJ · ${S.stats.goals} G</strong><span>Total Carrera (${S.stats.assists} Asist.)</span></div>
          <div class="pm-kpi"><strong>${S.stats.injuriesCount} 🚑 / ${S.stats.badMatches} 📉</strong><span>Lesiones / Malos PJ</span></div>
          <div class="pm-kpi"><strong>${S.ownedItems.length} 🛍️ / ${S.stats.rojaCaps} 🇨🇱</strong><span>Bienes / La Roja</span></div>
        </div>

        ${
          S.phase === 'matchday'
            ? `<div class="sofa-mode-tabs" style="margin-bottom:12px;">
                <button class="sub-pill ${this.leftSubTab === 'play' ? 'active' : ''}" data-pc-left-tab="play">⚽ Calendario &amp; Próximo Partido</button>
                <button class="sub-pill ${this.leftSubTab === 'shop' ? 'active' : ''}" data-pc-left-tab="shop">🛍️ Tienda, Lujos, Inversiones, Caballos &amp; Sobornos (${fmtCLP(S.money)})</button>
              </div>`
            : ''
        }

        <div class="fm-dashboard-grid">
          <div class="fm-left-col">
            ${leftInteractiveHtml}
          </div>

          <div class="fm-right-col">
            <div class="fm-panel-card">
              <div class="sofa-subtabs" style="margin-bottom:10px;">
                <button class="len-pill ${this.rightTab === 'table' ? 'active' : ''}" data-pc-rtab="table">
                  📊 Tabla ${S.division === 'primera' ? 'Primera' : 'Primera B'}
                </button>
                <button class="len-pill ${this.rightTab === 'playoffs' ? 'active' : ''}" data-pc-rtab="playoffs">
                  🏆 Play-Offs${S.seasonPlayoffState ? ' 🔥' : ''}
                </button>
                <button class="len-pill ${this.rightTab === 'matches' ? 'active' : ''}" data-pc-rtab="matches">
                  📋 Partidos (${S.seasonMatchesLog.length})
                </button>
                <button class="len-pill ${this.rightTab === 'squad' ? 'active' : ''}" data-pc-rtab="squad">
                  👕 Plantel (${(club.roster || []).length})
                </button>
                <button class="len-pill ${this.rightTab === 'career' ? 'active' : ''}" data-pc-rtab="career">
                  🏆 Bitácora &amp; Copas
                </button>
              </div>

              ${rightContentHtml}
            </div>
          </div>
        </div>
      `;

      // Bindings generales
      document.getElementById('pcResetBtn').addEventListener('click', () => {
        if (confirm('¿Quieres retirar esta carrera e iniciar un futbolista nuevo desde los 17 años?')) {
          this.state = null;
          this.save();
          this.render();
        }
      });

      root.querySelectorAll('[data-pc-rtab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          this.rightTab = btn.dataset.pcRtab;
          this.render();
        });
      });

      root.querySelectorAll('[data-pc-left-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          this.leftSubTab = btn.dataset.pcLeftTab;
          this.render();
        });
      });

      // Negociación Salarial
      const startNegBtn = document.getElementById('pcStartQuizNegBtn');
      if (startNegBtn) startNegBtn.addEventListener('click', () => this.startSalaryQuizNegotiation());

      const acceptBaseBtn = document.getElementById('pcAcceptBaseOfferBtn');
      if (acceptBaseBtn) acceptBaseBtn.addEventListener('click', () => this.finalizeNegotiatedContract(false));

      root.querySelectorAll('[data-pc-neg-ans]').forEach((btn) => {
        btn.addEventListener('click', () => this.answerNegotiationQuestion(Number(btn.dataset.pcNegAns)));
      });

      // Partido Importante: Quiz + Tiro 5 zonas al arco
      root.querySelectorAll('[data-pc-km-quiz]').forEach((btn) => {
        btn.addEventListener('click', () => this.answerKeyMatchQuiz(Number(btn.dataset.pcKmQuiz)));
      });

      root.querySelectorAll('[data-pc-shot-zone]').forEach((btn) => {
        btn.addEventListener('click', () => this.shootKeyMatchTarget(btn.dataset.pcShotZone, false));
      });

      // Tienda, Caballos, Apuestas y Sobornos
      root.querySelectorAll('[data-pc-shop-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          this.shopCat = btn.dataset.pcShopCat;
          this.render();
        });
      });

      root.querySelectorAll('[data-pc-buy]').forEach((btn) => {
        btn.addEventListener('click', () => this.buyShopItem(btn.dataset.pcBuy));
      });

      const horseBtn = document.getElementById('pcRunHorseBtn');
      if (horseBtn) horseBtn.addEventListener('click', () => this.runHorseRace());

      root.querySelectorAll('[data-pc-bet]').forEach((btn) => {
        btn.addEventListener('click', () => this.placeBetGolazo(Number(btn.dataset.pcBet)));
      });

      const bribeBtn = document.getElementById('pcBribeRivalBtn');
      if (bribeBtn) bribeBtn.addEventListener('click', () => this.bribeRivalPlayer());

      // Calendario y Partidos
      const playOneBtn = document.getElementById('pcPlayOneMatchBtn');
      if (playOneBtn) playOneBtn.addEventListener('click', () => this.playNextMatchStep(false));

      const simEvBtn = document.getElementById('pcSimToEventBtn');
      if (simEvBtn) simEvBtn.addEventListener('click', () => this.playUntilNextEvent(5));

      const roleSel = document.getElementById('pcTacticalRoleSelect');
      if (roleSel) {
        roleSel.addEventListener('change', (e) => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          this.state.tacticalRole = e.target.value;
          this.save();
          this.render();
        });
      }

      root.querySelectorAll('[data-midweek-act]').forEach((btn) => {
        btn.addEventListener('click', () => this.applyMidweekAction(btn.dataset.midweekAct));
      });

      root.querySelectorAll('[data-dilemma-idx]').forEach((btn) => {
        btn.addEventListener('click', () => this.resolveDilemma(Number(btn.dataset.dilemmaIdx)));
      });

      // Mercado de pases -> Negociación salarial
      const stayBtn = document.getElementById('pcStayClubBtn');
      if (stayBtn) stayBtn.addEventListener('click', () => this.beginContractNegotiation(S.clubId, false));

      const betrayBtn = document.getElementById('pcBetrayRivalBtn');
      if (betrayBtn) betrayBtn.addEventListener('click', () => this.beginContractNegotiation(club.rivalId, true));

      root.querySelectorAll('[data-tf-div]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.transferFilterDiv = btn.dataset.tfDiv;
          this.render();
        });
      });

      root.querySelectorAll('[data-sign-club]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.dataset.signClub;
          this.beginContractNegotiation(targetId, targetId === club.rivalId);
        });
      });
    }

    renderRetirementScreen(root) {
      const S = this.state;
      const arch = this.getCareerArchetype();
      const totalTitles = Object.values(S.trophies).reduce((a, b) => a + b, 0);

      root.innerHTML = `
        <div class="fm-season-over">
          <div class="results-trophy">👟🏆</div>
          <span class="live-chip">${escapeHtml(arch.badge)}</span>
          <h2 style="margin-top:8px;">Retiro Oficial de ${escapeHtml(S.name)} (2026 - ${S.year})</h2>
          <p class="muted" style="max-width:650px; margin:6px auto 16px;">${escapeHtml(arch.desc)}</p>

          <div class="results-stats-grid" style="max-width:760px; margin:0 auto 18px;">
            <div class="res-box"><span class="res-label">Partidos / Goles</span><strong>${S.stats.matches} PJ / ${S.stats.goals} G</strong></div>
            <div class="res-box"><span class="res-label">Asist. / Media Máx</span><strong>${S.stats.assists} A / ${S.peakOvr} OVR</strong></div>
            <div class="res-box"><span class="res-label">Títulos Ganados</span><strong>${totalTitles} 🏆 (Lib: ${S.trophies.libertadores})</strong></div>
            <div class="res-box"><span class="res-label">Patrimonio Final</span><strong>${fmtCLP(S.money)} (${S.ownedItems.length} bienes)</strong></div>
          </div>

          <div class="fm-panel-card" style="max-width:760px; margin:0 auto 18px; text-align:left;">
            <h4>🏟️ Clubes Defendidos en Chile (${S.clubsHistory.length})</h4>
            <p class="muted" style="margin:6px 0 12px;">${escapeHtml(S.clubsHistory.join(' → '))}</p>
            <h4>📊 Vida Fuera de la Cancha</h4>
            <p class="muted" style="font-size:13px; margin-top:4px;">
              🏋️ Dobles turnos: ${S.stats.gymSessions} · 🪩 Noches Club Vipazo: ${S.stats.discoNights} · 🍔 Combos McRonalds: ${S.stats.mcBurgers} · 🚑 Lesiones: ${S.stats.injuriesCount} · 📉 Malos partidos: ${S.stats.badMatches} · 🐍 Traiciones: ${S.stats.betrayals} · 🤝 Sobornos: ${S.stats.bribesSent} · 🎰 Arreglos: ${S.stats.bettingFixes}
            </p>
          </div>

          <button id="pcNewCareerAfterRetireBtn" class="cta-primary">🔄 Iniciar Nueva Carrera de 20 Años</button>
        </div>
      `;

      document.getElementById('pcNewCareerAfterRetireBtn').addEventListener('click', () => {
        this.state = null;
        this.save();
        this.render();
      });
    }
  }

  window.playerCareerChile = new PlayerCareerChile();
})();

// ============================================================================
// MODO CARRERA JUGADOR (20 AÑOS EN EL FÚTBOL CHILENO · 2026 - 2045)
// - Solo clubes del fútbol nacional (los 32 clubes de Primera y Primera B)
// - Estilo de vida y decisiones: Metódico del entrenamiento, McDonald's, Disco,
//   Tener novia / infidelidades, Conflictivo, Ladrón de camarín, Apuestas
//   deportivas y Traiciones fichando por el archirrival.
// - Torneos: Liga de Primera, Primera B, Copa Chile, CONMEBOL Libertadores,
//   CONMEBOL Sudamericana, Mundial de Clubes FIFA, Copa América y Mundial FIFA.
// ============================================================================

(() => {
  const SAVE_KEY = 'fq_player_career_20y_v1';

  const POSITIONS = [
    { id: 'DEL', label: '⚔️ Centrodelantero (9)', goalRate: 0.58, assistRate: 0.18 },
    { id: 'EXT', label: '⚡ Extremo / 10 Creativo', goalRate: 0.36, assistRate: 0.44 },
    { id: 'MED', label: '🎯 Volante Mixto', goalRate: 0.20, assistRate: 0.34 },
    { id: 'DEF', label: '🛡️ Defensa Central / Lateral', goalRate: 0.09, assistRate: 0.14 },
    { id: 'ARQ', label: '🧤 Arquero', goalRate: 0.01, assistRate: 0.03 }
  ];

  // Acciones semanales / de temporada
  const LIFESTYLE_ACTIONS = [
    {
      id: 'train',
      icon: '🏋️',
      title: 'Metódico del Entrenamiento',
      desc: 'Doble turno, gimnasio, videoanálisis y nutricionista estricto.',
      tag: '+Media · +DT · Profesional'
    },
    {
      id: 'mcdonalds',
      icon: '🍔',
      title: 'Comer McDonald\'s a Medianoche',
      desc: 'Combo cuarto de libra doble con papas grandes y helado.',
      tag: '+Ánimo · -Físico · Sobrepeso'
    },
    {
      id: 'disco',
      icon: '🪩',
      title: 'Ir a la Disco VIP en la Semana',
      desc: 'Mesa reservada un jueves por la noche antes de concentrar.',
      tag: '+Fama · -Físico · Riesgo Farándula'
    },
    {
      id: 'girlfriend',
      icon: '❤️',
      title: 'Vida Amorosa / Tener Novia',
      desc: 'Iniciar noviazgo estable, salir con famosa de TV o jugártela en el amor.',
      tag: '+Moral o Drama Mediático'
    },
    {
      id: 'conflict',
      icon: '🤬',
      title: 'Ser Conflictivo en Camarín/Prensa',
      desc: 'Pelear en la práctica, encarar al DT o declarar picante contra todos.',
      tag: '+Polémica · -Confianza DT'
    },
    {
      id: 'thief',
      icon: '🧤',
      title: 'Ser Ladrón (Hurtar en Camarín)',
      desc: 'Robar relojes de lujo o premios del vestuario sin que te vean.',
      tag: '+$$$ Rápido · Peligro Despido'
    },
    {
      id: 'betting',
      icon: '🎰',
      title: 'Ayudar en Apuestas Deportivas',
      desc: 'Hacerte sacar amarilla o regalar un córner/penal para apostadores.',
      tag: '+$$$$ Millones · Riesgo Sanción ANFP'
    },
    {
      id: 'betray_hint',
      icon: '🐍',
      title: 'Generar Traición y Filtrar Camarín',
      desc: 'Hacerle la cama al DT con la prensa y coquetear con el archirrival.',
      tag: '+Polémica · Odio Hinchada'
    },
    {
      id: 'recovery',
      icon: '🧘',
      title: 'Kinesiología y Descanso Total',
      desc: 'Crioterapia, sueño perfecto y recuperación muscular al 100%.',
      tag: '++Físico · Cero Lesiones'
    }
  ];

  // Dilemas dramáticos aleatorios durante la temporada
  const DILEMMAS = [
    {
      title: '🎰 Llamada Clandestina antes del Partido Televisado',
      text: 'Un corredor de apuestas ilegales te ofrece $80 millones CLP en efectivo si te haces expulsar o cometes un penal tonto en el primer tiempo.',
      choices: [
        { label: '💰 Aceptar el arreglo y cobrar los $80M', fx: { money: 80, risk: 36, rep: -12, dt: -14, trait: 'Mafioso' }, msg: 'Cometiste un penal insólito al 28\'. Cobraste el maletín, pero en redes todos sospechan de ti.' },
        { label: '🚓 Rechazarlo y denunciarlo al capitán', fx: { money: 0, risk: -15, rep: 12, dt: 14, ovr: 1 }, msg: 'Denunciaste el intento de soborno. El cuerpo técnico te aplaudió por tu integridad.' },
        { label: '😈 Cobrar el adelanto de $35M y jugar a ganar igual', fx: { money: 35, risk: 18, fis: -8, ovr: 1 }, msg: '¡Estafaste a los apostadores y encima hiciste un partidazo! Pero te juraron venganza.' }
      ]
    },
    {
      title: '🪩 Grabado en la Disco a las 4:30 AM',
      text: 'Un hincha te grabó bailando arriba de un parlante con una hamburguesa en la mano a 36 horas de un duelo clave.',
      choices: [
        { label: '🙏 Pedir disculpas públicas y entrenar triple turno', fx: { fis: 6, dt: 5, fame: -4, ovr: 1 }, msg: 'Agachaste la cabeza, entrenaste a muerte y el DT te perdonó.' },
        { label: '🤬 Insultar a los periodistas: "En mi día libre hago lo que quiero"', fx: { fame: 18, dt: -15, fans: -12, conflict: 1 }, msg: 'Fuiste portada en todos los matinales. El DT te multó, pero eres tendencia nacional.' },
        { label: '💸 Pagar $18M para borrar el video antes de que salga', fx: { money: -18, risk: 5 }, msg: 'Compraste el silencio a tiempo y nadie en el club se enteró.' }
      ]
    },
    {
      title: '🐍 Coqueteo Secreto con el Archirrival',
      text: 'El presidente del clásico rival te invita a cenar en secreto y te promete el doble de sueldo si declaras que quieres irte con ellos.',
      choices: [
        { label: '🐍 Ir a la cena y filtrar una foto con su dirigente (+$40M prima)', fx: { money: 40, fans: -35, fame: 22, betrayals: 1 }, msg: '¡Escándalo total! Los hinchas quemaron tu camiseta afuera del estadio, pero aseguraste un bono millonario.' },
        { label: '❤️ Jurar amor eterno a tu club actual en conferencia', fx: { fans: 24, dt: 10, ovr: 1 }, msg: 'La hinchada te ovacionó de pie con un lienzo gigante el domingo.' },
        { label: '🤫 Escuchar la oferta en silencio sin dejar pruebas', fx: { money: 10, fame: 5 }, msg: 'Dejaste la puerta abierta para fin de año sin que nadie te pillara.' }
      ]
    },
    {
      title: '⌚ Tentación en el Camarín Vacío',
      text: 'Quedaste solo en el vestuario y ves el reloj suizo de oro de la estrella del plantel junto a los sobres de premios en efectivo.',
      choices: [
        { label: '🧤 Guardarte el reloj y los sobres ($45M) en el bolso', fx: { money: 45, risk: 28, thefts: 1, fans: -8 }, msg: 'Nadie te vio salir, pero el camarín quedó fracturado buscando al culpable.' },
        { label: '🏋️ Ignorarlo e irte directo al gimnasio a practicar tiros libres', fx: { ovr: 2, fis: 6, dt: 8 }, msg: 'Te quedaste pateando 100 tiros libres extra. Tu pegada subió de nivel.' }
      ]
    },
    {
      title: '❤️ Drama Amoroso de Portada',
      text: 'Una estrella de reality show te invita de viaje exprés a Viña en plena semana previa al clásico.',
      choices: [
        { label: '🥂 Escaparte con ella a Viña y comer comida chatarra', fx: { fame: 20, fis: -14, dt: -12, money: -10, hasPartner: 'Famosa de TV' }, msg: 'Saliste en todas las revistas del corazón, pero llegaste sin piernas al domingo.' },
        { label: '🏡 Quedarte concentrado con perfil bajo y dieta estricta', fx: { ovr: 1, fis: 10, dt: 10, hasPartner: 'Pareja Estable' }, msg: 'Descansaste 9 horas diarias y llegaste volando físicamente al clásico.' }
      ]
    }
  ];

  function escapeHtml(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function getAll32Clubs() {
    const db = window.FM_CHILE_DATA;
    const p1 = (db?.primera || []).map((c, idx) => ({
      id: c.id,
      name: c.name,
      rivalId: c.rivalId,
      stadium: c.stadium,
      division: 'primera',
      prestige: 86 - idx // 86 .. 71
    }));
    const p2 = (db?.primerab || []).map((c, idx) => ({
      id: c.id,
      name: c.name,
      rivalId: c.rivalId,
      stadium: c.stadium,
      division: 'primerab',
      prestige: 72 - Math.floor(idx * 0.8) // 72 .. 60
    }));
    return [...p1, ...p2];
  }

  class PlayerCareerChile {
    constructor() {
      this.clubsCatalog = getAll32Clubs();
      this.state = this.load();
      this.transferFilterDiv = 'all';
    }

    load() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        return raw ? JSON.parse(raw) : null;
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

    startNewPlayer(name, posId, clubId) {
      const club = this.getClub(clubId);
      const baseOvr = club.division === 'primera' ? 67 : 65;
      const salary = club.division === 'primera' ? 45 : 24; // millones CLP/año al debutar

      this.state = {
        name: (name || 'Matías "El Crá"').trim(),
        pos: posId,
        age: 17,
        year: 2026,
        seasonNum: 1, // 1 a 20
        maxSeasons: 20,
        retired: false,

        clubId: club.id,
        division: club.division,
        continentalCup: this.initialContinentalForClub(club.id, club.division), // 'libertadores' | 'sudamericana' | null
        salary, // millones CLP por temporada
        money: 12, // millones CLP acumulados

        ovr: baseOvr,
        peakOvr: baseOvr,
        fitness: 95,
        coachTrust: 72,
        fanLove: 75,
        fame: 15,
        risk: 0, // riesgo Tribunal ANFP / Policía
        suspendedMatches: 0,
        partner: 'Soltero',

        // Fase dentro del año actual: 'actions' -> 'dilemma' -> 'tournaments' -> 'transfer'
        phase: 'actions',
        actionsLeft: 2,
        currentDilemma: null,
        pendingKeyMatch: null,
        seasonFeed: [`👟 A tus 17 años firmas tu primer contrato profesional en ${club.name} ($${salary}M CLP/año).`],

        // Contadores de carrera
        stats: {
          matches: 0,
          goals: 0,
          assists: 0,
          cleanSheets: 0,
          rojaCaps: 0,
          rojaGoals: 0,
          betrayals: 0,
          thefts: 0,
          bettingFixes: 0,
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

      this.save();
      this.render();
    }

    initialContinentalForClub(clubId, div) {
      if (div !== 'primera') return null;
      if (['cc', 'uch', 'uc'].includes(clubId)) return 'libertadores';
      if (['eve', 'coq', 'lim', 'ser'].includes(clubId)) return 'sudamericana';
      return null;
    }

    applyAction(actionId) {
      const S = this.state;
      if (!S || S.phase !== 'actions' || S.actionsLeft <= 0) return;
      if (window.stadiumAudio) window.stadiumAudio.click();

      const ageFactor = S.age <= 24 ? 1.35 : S.age <= 30 ? 1.0 : 0.65;
      let logMsg = '';

      switch (actionId) {
        case 'train': {
          const gain = S.age <= 27 ? 2 : S.age <= 32 ? 1 : 0.5;
          S.ovr = clamp(Math.round((S.ovr + gain * ageFactor) * 10) / 10, 55, 94);
          S.fitness = clamp(S.fitness + 8, 20, 100);
          S.coachTrust = clamp(S.coachTrust + 11, 0, 100);
          S.fanLove = clamp(S.fanLove + 6, 0, 100);
          S.risk = clamp(S.risk - 6, 0, 100);
          S.stats.gymSessions++;
          logMsg = '🏋️ Entrenaste doble turno como un reloj suizo. El DT te pone de ejemplo y sube tu Media.';
          break;
        }
        case 'mcdonalds': {
          S.fitness = clamp(S.fitness - 11, 15, 100);
          S.coachTrust = clamp(S.coachTrust - 5, 0, 100);
          S.fame = clamp(S.fame + 4, 0, 100);
          S.stats.mcBurgers++;
          if (S.stats.mcBurgers % 4 === 0) S.ovr = clamp(S.ovr - 1, 55, 94);
          logMsg = '🍔 Te comiste dos combos grandes de McDonald\'s a escondidas. Quedaste feliz, pero pesaste +2,5 kg en el control médico.';
          break;
        }
        case 'disco': {
          S.money = Math.max(0, S.money - 4);
          S.fitness = clamp(S.fitness - 14, 15, 100);
          S.fame = clamp(S.fame + 14, 0, 100);
          S.coachTrust = clamp(S.coachTrust - 9, 0, 100);
          S.stats.discoNights++;
          logMsg = '🪩 Cerraste la disco VIP a las 5 AM ($4M en la mesa). Subió tu fama en la noche santiaguina, pero llegaste fundido a entrenar.';
          break;
        }
        case 'girlfriend': {
          if (S.partner === 'Soltero') {
            if (S.fame >= 45 && Math.random() < 0.55) {
              S.partner = 'Estrella de TV / Farándula';
              S.fame = clamp(S.fame + 20, 0, 100);
              S.money = Math.max(0, S.money - 6);
              logMsg = '❤️ Iniciaste un romance súper mediático con una figura de TV. Estás en todas las portadas.';
            } else {
              S.partner = 'Novia de Toda la Vida';
              S.fitness = clamp(S.fitness + 8, 20, 100);
              S.coachTrust = clamp(S.coachTrust + 7, 0, 100);
              S.ovr = clamp(S.ovr + 1, 55, 94);
              logMsg = '❤️ Te pusiste de novio con una pareja que te apoya y ordena tu vida. Sube tu enfoque y rendimiento.';
            }
          } else {
            if (Math.random() < 0.35 && S.stats.discoNights > 2) {
              S.partner = 'Soltero (Escándalo de Infidelidad)';
              S.fame = clamp(S.fame + 16, 0, 100);
              S.coachTrust = clamp(S.coachTrust - 8, 0, 100);
              logMsg = '💔 ¡Te pillaron siendo infiel! Terminaste tu relación en medio de un escándalo de farándula.';
            } else {
              S.fitness = clamp(S.fitness + 9, 20, 100);
              S.fanLove = clamp(S.fanLove + 5, 0, 100);
              logMsg = `❤️ Gran semana familiar junto a tu pareja (${S.partner}). Recargaste energías al máximo.`;
            }
          }
          break;
        }
        case 'conflict': {
          S.stats.conflicts++;
          S.coachTrust = clamp(S.coachTrust - 16, 0, 100);
          S.fame = clamp(S.fame + 12, 0, 100);
          if (Math.random() < 0.45) {
            S.fanLove = clamp(S.fanLove + 10, 0, 100);
            logMsg = '🤬 Te peleaste en la práctica y declaraste que "aquí faltan huevos". Al DT le cayó pésimo, pero la barra brava te aplaudió.';
          } else {
            S.fanLove = clamp(S.fanLove - 12, 0, 100);
            logMsg = '🤬 Discutiste a los gritos con el técnico y pateaste un bolso. Te dejaron fuera de la citación del domingo.';
          }
          break;
        }
        case 'thief': {
          S.stats.thefts++;
          const loot = 28 + Math.floor(Math.random() * 25);
          S.money += loot;
          S.risk = clamp(S.risk + 24, 0, 100);
          if (Math.random() * 100 < S.risk * 0.55) {
            S.fanLove = clamp(S.fanLove - 30, 0, 100);
            S.coachTrust = clamp(S.coachTrust - 35, 0, 100);
            S.money = Math.max(0, S.money - 20);
            logMsg = `🚓 ¡Las cámaras de seguridad te captaron robando en el club! Tuviste que devolver parte del botín y el camarín no te puede ni ver.`;
          } else {
            logMsg = `🧤 Hurtaste joyas y sobres del vestuario sin dejar huellas (+$${loot}M CLP al bolsillo). Sube la tensión y el riesgo policial.`;
          }
          break;
        }
        case 'betting': {
          S.stats.bettingFixes++;
          const payout = 55 + Math.floor(Math.random() * 40);
          S.money += payout;
          S.risk = clamp(S.risk + 32, 0, 100);
          S.coachTrust = clamp(S.coachTrust - 10, 0, 100);
          logMsg = `🎰 Te hiciste amonestar al minuto 19 y mandaste dos pelotas al lateral para una red de apuestas (+$${payout}M CLP). El Tribunal ANFP empieza a mirar tus partidos.`;
          break;
        }
        case 'betray_hint': {
          const club = this.getClub(S.clubId);
          const rival = this.getClub(club.rivalId);
          S.fanLove = clamp(S.fanLove - 28, 0, 100);
          S.coachTrust = clamp(S.coachTrust - 20, 0, 100);
          S.fame = clamp(S.fame + 18, 0, 100);
          S.money += 18;
          logMsg = `🐍 Filtraste audios internos del camarín y le guiñaste el ojo a ${rival.name} en una entrevista (+$18M). Tu hinchada te declaró persona non grata.`;
          break;
        }
        case 'recovery': {
          S.fitness = clamp(S.fitness + 24, 20, 100);
          S.risk = clamp(S.risk - 4, 0, 100);
          logMsg = '🧘 Semana completa de crioterapia, masajes y sueño reparador. Tu físico vuelve a estar impecable.';
          break;
        }
      }

      S.ovr = Math.round(S.ovr);
      S.peakOvr = Math.max(S.peakOvr, S.ovr);
      S.seasonFeed.unshift(logMsg);
      S.actionsLeft--;

      // Comprobar si explota investigación ANFP por apuestas / robos
      if (S.risk >= 78 && Math.random() < 0.55) {
        S.suspendedMatches = 8;
        const fine = Math.min(S.money, 50);
        S.money -= fine;
        S.risk = 30;
        S.ovr = clamp(S.ovr - 2, 55, 94);
        S.seasonFeed.unshift(`⚖️ ¡CASTIGO DEL TRIBUNAL ANFP! Te sancionaron con 8 fechas y multa de $${fine}M por escándalos de apuestas/camarín.`);
      }

      if (S.actionsLeft <= 0) {
        S.phase = 'dilemma';
        S.currentDilemma = DILEMMAS[Math.floor(Math.random() * DILEMMAS.length)];
      }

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
      if (fx.ovr) S.ovr = clamp(S.ovr + fx.ovr, 55, 94);
      if (fx.betrayals) S.stats.betrayals += fx.betrayals;
      if (fx.thefts) S.stats.thefts += fx.thefts;
      if (fx.conflict) S.stats.conflicts += fx.conflict;
      if (fx.hasPartner) S.partner = fx.hasPartner;

      S.peakOvr = Math.max(S.peakOvr, S.ovr);
      S.seasonFeed.unshift(`📰 ${ch.msg}`);
      S.currentDilemma = null;

      // Preparar jugada interactiva del torneo más importante del año
      S.pendingKeyMatch = this.buildKeyMatchForYear();
      S.phase = 'keymatch';
      this.save();
      this.render();
    }

    buildKeyMatchForYear() {
      const S = this.state;
      const club = this.getClub(S.clubId);
      const rival = this.getClub(club.rivalId);

      // Calendario Selección Chilena (Copa América o Mundial FIFA si OVR >= 73 y sin sanción grave)
      const isWorldCupYear = [2030, 2034, 2038, 2042].includes(S.year);
      const isCopaAmericaYear = [2027, 2031, 2035, 2039, 2043].includes(S.year);
      const calledUp = S.ovr >= 73 && S.suspendedMatches === 0;

      if (calledUp && isWorldCupYear) {
        return {
          type: 'mundialFifa',
          badge: `🌍 COPA MUNDIAL DE LA FIFA ${S.year} · LA ROJA`,
          title: `Minuto 88' en Octavos/Cuartos del Mundial ${S.year} defendiendo a Chile`,
          desc: 'Partido empatado 1-1 ante una potencia europea. Recibes el balón al borde del área con todo un país mirando.',
          options: [
            { label: '🚀 Rematar con violencia al ángulo superior', bonus: 0.12 },
            { label: '🧠 Filtrar pase milimétrico o asegurar el balón con clase', bonus: 0.16 },
            { label: '🎭 Tirarte en el área buscando engañar al VAR (riesgoso)', bonus: -0.02 }
          ]
        };
      }

      if (calledUp && isCopaAmericaYear) {
        return {
          type: 'copaAmerica',
          badge: `🏆 COPA AMÉRICA ${S.year} · SELECCIÓN CHILENA`,
          title: `Instancia decisiva de Copa América ${S.year} con La Roja`,
          desc: 'Duelo caliente frente a Argentina/Brasil. Tienes la jugada decisiva en los descuentos.',
          options: [
            { label: '⚽ Definir cruzado abajo con frialdad de bicampeón', bonus: 0.15 },
            { label: '🔥 Encarar en velocidad dejando pagando al central', bonus: 0.11 },
            { label: '🤬 Provocar al arquero rival y picarla a lo Panenka', bonus: 0.04 }
          ]
        };
      }

      if (S.continentalCup === 'libertadores') {
        return {
          type: 'libertadores',
          badge: `🌎 CONMEBOL LIBERTADORES ${S.year} · ${club.name.toUpperCase()}`,
          title: `Noche de Copa Libertadores con ${club.name}`,
          desc: 'Estadio repleto en llave eliminatoria ante un gigante brasileño. Última pelota parada a favor.',
          options: [
            { label: '🎯 Ejecutar la jugada preparada del entrenamiento', bonus: 0.14 },
            { label: '💥 Pegarle un bombazo desde 28 metros', bonus: 0.08 },
            { label: '🛡️ Asegurar el orden táctico y llevarlo a penales', bonus: 0.11 }
          ]
        };
      }

      if (S.continentalCup === 'sudamericana') {
        return {
          type: 'sudamericana',
          badge: `🌎 CONMEBOL SUDAMERICANA ${S.year} · ${club.name.toUpperCase()}`,
          title: `Eliminatoria de Copa Sudamericana con ${club.name}`,
          desc: 'Partido de vuelta bajo la lluvia. Una jugada define si tu club chileno hace historia continental.',
          options: [
            { label: '⚡ Contragolpe letal a un toque', bonus: 0.15 },
            { label: '⚽ Remate colocado al segundo palo', bonus: 0.12 },
            { label: '🟨 Cortar con falta táctica al borde de la roja', bonus: 0.05 }
          ]
        };
      }

      return {
        type: 'clasico',
        badge: `🇨🇱 CLÁSICO CHILENO ${S.year} · ${club.name.toUpperCase()} vs ${rival.name.toUpperCase()}`,
        title: `Clásico de alta tensión ante ${rival.name}`,
        desc: 'Minuto 85\', estadio hirviendo y el partido define el destino de tu equipo en la tabla anual.',
        options: [
          { label: '⚽ Jugar con cabeza fría y definir al rincón', bonus: 0.16 },
          { label: '🐍 Si anotas, ir a gritárselo en la cara a la barra rival', bonus: 0.09, extraFame: true },
          { label: '🎰 Jugar a media máquina cuidando las piernas', bonus: -0.12 }
        ]
      };
    }

    resolveSeasonSimulation(optionIdx) {
      const S = this.state;
      if (!S || S.phase !== 'keymatch') return;

      const km = S.pendingKeyMatch;
      const opt = km.options[optionIdx] || km.options[0];
      const club = this.getClub(S.clubId);
      const posSpec = POSITIONS.find((p) => p.id === S.pos) || POSITIONS[0];

      // Calcular rendimiento anual del jugador
      const availMatches = Math.max(8, (30 + (S.continentalCup ? 8 : 0) + 6) - S.suspendedMatches);
      const formFactor =
        (S.ovr / 80) *
        (0.6 + (S.fitness / 100) * 0.4) *
        (0.75 + (S.coachTrust / 100) * 0.3);

      const played = S.coachTrust < 25 ? Math.round(availMatches * 0.45) : availMatches;
      const goals = S.pos === 'ARQ'
        ? (Math.random() < 0.18 ? 1 : 0)
        : Math.max(0, Math.round(played * posSpec.goalRate * formFactor * (0.8 + Math.random() * 0.45)));
      const assists = Math.max(0, Math.round(played * posSpec.assistRate * formFactor * (0.75 + Math.random() * 0.5)));
      const cleanSheets = (S.pos === 'ARQ' || S.pos === 'DEF')
        ? Math.round(played * 0.36 * formFactor)
        : 0;

      S.stats.matches += played;
      S.stats.goals += goals;
      S.stats.assists += assists;
      S.stats.cleanSheets += cleanSheets;
      S.suspendedMatches = 0;

      const titlesWonThisYear = [];

      // 1) Resultado Torneo Nacional
      const teamPower = club.prestige * 0.55 + S.ovr * 0.45 + (opt.bonus * 22) + (Math.random() * 14 - 7);
      let nextContinental = null;

      if (S.division === 'primera') {
        if (teamPower >= 82.5) {
          S.trophies.primera++;
          titlesWonThisYear.push('🏆 Campeón Liga de Primera');
          nextContinental = 'libertadores';
          S.money += 40;
        } else if (teamPower >= 78.5) {
          titlesWonThisYear.push('🥈 Subcampeón Liga (Clasificado a Libertadores)');
          nextContinental = 'libertadores';
        } else if (teamPower >= 73.5) {
          nextContinental = 'sudamericana';
        } else if (teamPower < 66.5) {
          S.division = 'primerab';
          S.seasonFeed.unshift(`⬇️ Duro golpe: ${club.name} descendió a la Primera B.`);
        }
      } else {
        // Primera B
        if (teamPower >= 73.5) {
          S.trophies.primerab++;
          S.division = 'primera';
          titlesWonThisYear.push('⬆️ Campeón Primera B y Ascenso');
          S.money += 20;
        } else if (teamPower >= 70.5) {
          S.division = 'primera';
          titlesWonThisYear.push('⬆️ Ascenso por Liguilla a Primera');
        }
      }

      // 2) Copa Chile (todos participan)
      if (Math.random() < (0.09 + Math.max(0, (teamPower - 74) * 0.02))) {
        S.trophies.copachile++;
        titlesWonThisYear.push('🇨🇱 Campeón Copa Chile');
        if (!nextContinental && S.division === 'primera') nextContinental = 'libertadores';
        S.money += 22;
      }

      // 3) Copa Libertadores / Sudamericana + Mundial de Clubes FIFA
      if (S.continentalCup === 'libertadores') {
        const libChance = 0.08 + Math.max(0, (S.ovr - 76) * 0.028) + (km.type === 'libertadores' ? opt.bonus : 0);
        if (Math.random() < libChance) {
          S.trophies.libertadores++;
          titlesWonThisYear.push('🌎 ¡CAMPEÓN CONMEBOL LIBERTADORES!');
          S.money += 120;
          S.fame = clamp(S.fame + 25, 0, 100);
          S.fanLove = 100;
          if (window.stadiumAudio) window.stadiumAudio.champion();

          // Juega automáticamente el Mundial de Clubes FIFA ese fin de año
          const cwcChance = 0.22 + Math.max(0, (S.ovr - 80) * 0.03) + opt.bonus;
          if (Math.random() < cwcChance) {
            S.trophies.mundialClubes++;
            titlesWonThisYear.push('🌍 ¡CAMPEÓN MUNDIAL DE CLUBES FIFA!');
            S.money += 180;
            S.seasonFeed.unshift(`🌍 ¡HISTORIA PURA! Con ${club.name} derrotaste al campeón europeo y ganaste el Mundial de Clubes de la FIFA.`);
          } else {
            S.seasonFeed.unshift(`🌍 Disputaste el Mundial de Clubes FIFA con ${club.name}, cayendo con honor en la final ante el campeón europeo.`);
          }
        } else if (Math.random() < 0.35) {
          S.seasonFeed.unshift(`🌎 Gran campaña en Copa Libertadores con ${club.name} alcanzando Cuartos/Semifinales.`);
        }
      } else if (S.continentalCup === 'sudamericana') {
        const sudChance = 0.14 + Math.max(0, (S.ovr - 74) * 0.028) + (km.type === 'sudamericana' ? opt.bonus : 0);
        if (Math.random() < sudChance) {
          S.trophies.sudamericana++;
          titlesWonThisYear.push('🌎 ¡CAMPEÓN CONMEBOL SUDAMERICANA!');
          nextContinental = 'libertadores';
          S.money += 85;
          S.fanLove = 100;
          if (window.stadiumAudio) window.stadiumAudio.champion();
        }
      }

      // 4) Selección Chilena (La Roja: Eliminatorias, Copa América y Mundial FIFA)
      if (S.ovr >= 74) {
        const caps = 7 + Math.floor(Math.random() * 5);
        const rGoals = S.pos === 'ARQ' ? 0 : Math.max(0, Math.round(caps * posSpec.goalRate * 0.72));
        S.stats.rojaCaps += caps;
        S.stats.rojaGoals += rGoals;

        if (km.type === 'copaAmerica') {
          const caWin = Math.random() < (0.20 + Math.max(0, (S.ovr - 78) * 0.03) + opt.bonus);
          if (caWin) {
            S.trophies.copaAmerica++;
            titlesWonThisYear.push(`🏆 ¡CAMPEÓN COPA AMÉRICA ${S.year} CON LA ROJA!`);
            S.money += 90;
            if (window.stadiumAudio) window.stadiumAudio.champion();
          } else {
            S.seasonFeed.unshift(`🇨🇱 Disputaste la Copa América ${S.year} con La Roja (${caps} PJ, ${rGoals} goles), llegando a instancias finales.`);
          }
        } else if (km.type === 'mundialFifa') {
          const wcWin = Math.random() < (0.12 + Math.max(0, (S.ovr - 81) * 0.032) + opt.bonus);
          if (wcWin) {
            S.trophies.mundialFifa++;
            titlesWonThisYear.push(`🌍 ¡CAMPEÓN DEL MUNDO FIFA ${S.year} CON CHILE!`);
            S.money += 250;
            if (window.stadiumAudio) window.stadiumAudio.champion();
          } else {
            S.seasonFeed.unshift(`🌍 Jugaste la Copa Mundial de la FIFA ${S.year} con Chile (${rGoals} goles), dejando el nombre del país en lo más alto.`);
          }
        }
      }

      if (opt.extraFame) {
        S.fame = clamp(S.fame + 15, 0, 100);
      }

      // Cobrar sueldo anual + evolución natural por edad
      S.money += S.salary;
      if (S.age >= 32) {
        const decline = S.fitness >= 80 ? (Math.random() < 0.5 ? 1 : 0) : 2;
        S.ovr = clamp(S.ovr - decline, 56, 94);
      } else if (goals >= 14 || assists >= 10 || cleanSheets >= 12) {
        S.ovr = clamp(S.ovr + 1, 56, 94);
      }
      S.peakOvr = Math.max(S.peakOvr, S.ovr);

      S.continentalCup = nextContinental;

      const summaryLine = `${S.year} (${S.age} años · ${club.name}): ${played} PJ, ${
        S.pos === 'ARQ' ? cleanSheets + ' vallas invictas' : goals + ' goles, ' + assists + ' asist.'
      }${titlesWonThisYear.length ? ' · ' + titlesWonThisYear.join(' | ') : ''}`;

      S.yearlyLog.unshift(summaryLine);
      S.seasonFeed.unshift(`📊 Balance ${S.year}: ${summaryLine} · Cobraste $${S.salary}M de sueldo.`);

      if (window.stadiumAudio && titlesWonThisYear.length === 0) window.stadiumAudio.goal();

      // Si completó la temporada 20 -> Retiro oficial
      if (S.seasonNum >= S.maxSeasons) {
        S.retired = true;
        S.phase = 'retired';
      } else {
        S.phase = 'transfer';
      }

      this.save();
      this.render();
    }

    // Cambiar de club (o renovar) para el siguiente año — 100% dentro del fútbol chileno
    signForNextSeason(newClubId, isBetrayal = false) {
      const S = this.state;
      if (!S || S.phase !== 'transfer') return;
      if (window.stadiumAudio) window.stadiumAudio.whistle();

      const oldClub = this.getClub(S.clubId);
      const nextClub = this.getClub(newClubId);
      const changedClub = oldClub.id !== nextClub.id;

      // Nuevo sueldo basado en tu Media OVR y prestigio del club chileno
      const newSalary = Math.max(
        18,
        Math.round((S.ovr - 55) * (nextClub.division === 'primera' ? 4.2 : 2.5) + (nextClub.prestige - 65) * 1.4)
      );

      if (changedClub) {
        S.clubId = nextClub.id;
        S.division = nextClub.division;
        S.continentalCup = this.initialContinentalForClub(nextClub.id, nextClub.division);
        if (!S.clubsHistory.includes(nextClub.name)) {
          S.clubsHistory.push(nextClub.name);
        }

        if (isBetrayal || oldClub.rivalId === nextClub.id) {
          S.stats.betrayals++;
          const signBonus = Math.round(newSalary * 0.75);
          S.money += signBonus;
          S.fame = clamp(S.fame + 25, 0, 100);
          S.fanLove = 55;
          S.coachTrust = 76;
          S.seasonFeed = [
            `🐍 ¡TRAICIÓN DEL SIGLO! Pasaste directamente de ${oldClub.name} a su archirrival ${nextClub.name} con prima de +$${signBonus}M CLP. Te tiraron billetes falsos en la presentación.`
          ];
        } else {
          S.fanLove = 72;
          S.coachTrust = 74;
          S.seasonFeed = [
            `✍️ Nuevo desafío en el fútbol chileno: fichaste por ${nextClub.name} (${nextClub.division === 'primera' ? 'Liga de Primera' : 'Primera B'}) por $${newSalary}M CLP/año.`
          ];
        }
      } else {
        S.salary = Math.max(S.salary, newSalary);
        S.fanLove = clamp(S.fanLove + 8, 0, 100);
        S.seasonFeed = [
          `🤝 Renovaste contrato como referente en ${oldClub.name} por $${S.salary}M CLP/año.`
        ];
      }

      if (changedClub) S.salary = newSalary;

      S.seasonNum++;
      S.year++;
      S.age++;
      S.fitness = clamp(S.fitness + 12, 40, 100);
      S.actionsLeft = 2;
      S.phase = 'actions';

      this.save();
      this.render();
    }

    getCareerArchetype() {
      const S = this.state;
      const totalTitles = Object.values(S.trophies).reduce((a, b) => a + b, 0);
      if (S.stats.bettingFixes >= 3 || S.stats.thefts >= 3) {
        return { badge: '🕶️ EL PADRINO DEL CAMARÍN', desc: 'Hiciste una fortuna entre apuestas deportivas, movidas oscuras y talento polémico.' };
      }
      if (S.stats.betrayals >= 2 && totalTitles >= 4) {
        return { badge: '🐍 EL MERCENARIO MÁS GANADOR', desc: 'Traicionaste escudos clásicos sin remordimiento, pero llenaste tu vitrina de copas y millones.' };
      }
      if (S.stats.discoNights + S.stats.mcBurgers >= 10) {
        return { badge: '🪩 LEYENDA BOHEMIA Y NOCTURNA', desc: 'Entre discos VIP, combos de McDonald\'s y romances de TV, igual dejaste huella en las canchas chilenas.' };
      }
      if (totalTitles >= 6 || S.trophies.libertadores > 0 || S.trophies.copaAmerica > 0 || S.trophies.mundialFifa > 0) {
        return { badge: '👑 PATRIMONIO ETERNO DEL FÚTBOL CHILENO', desc: 'Disciplina de élite, goles inolvidables y gloria internacional para Chile.' };
      }
      return { badge: '🇨🇱 CAUDILLO DE MIL BATALLAS', desc: '20 temporadas recorriendo las canchas del fútbol chileno de norte a sur.' };
    }

    // ---------- RENDERIZADO UI ----------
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
      root.innerHTML = `
        <div class="pc-create-card">
          <span class="live-chip">👟 MODO CARRERA JUGADOR · 20 AÑOS EN EL FÚTBOL CHILENO (17 A 37 AÑOS)</span>
          <h2>Crea tu Futbolista y Elige dónde Debutar</h2>
          <p class="muted" style="margin-bottom:18px;">
            Vive 20 temporadas en los clubes de Chile: sé un <strong>metódico del entrenamiento</strong> o piérdete entre <strong>discos, McDonald's, romances, peleas, robos en el camarín, apuestas deportivas y traiciones al archirrival</strong>. Clasifica a <strong>Copa Libertadores, Sudamericana, Mundial de Clubes, Copa América y el Mundial FIFA con La Roja</strong>.
          </p>

          <div class="pc-form-grid">
            <label>
              <span>Nombre y Apodo de tu Jugador</span>
              <input type="text" id="pcInputName" class="search-input" value="Matías 'El Crá' Valdés" maxlength="36">
            </label>
            <label>
              <span>Posición en Cancha</span>
              <select id="pcInputPos" class="fm-select">
                ${POSITIONS.map((p) => `<option value="${p.id}">${escapeHtml(p.label)}</option>`).join('')}
              </select>
            </label>
            <label>
              <span>Club Chileno para Debutar (32 Clubes Oficiales)</span>
              <select id="pcInputClub" class="fm-select">
                <optgroup label="🏆 Liga de Primera (16 Clubes)">
                  ${this.clubsCatalog
                    .filter((c) => c.division === 'primera')
                    .map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`)
                    .join('')}
                </optgroup>
                <optgroup label="⬆️ Primera B Ascenso (16 Clubes)">
                  ${this.clubsCatalog
                    .filter((c) => c.division === 'primerab')
                    .map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`)
                    .join('')}
                </optgroup>
              </select>
            </label>
          </div>

          <button id="pcStartCareerBtn" class="cta-primary" style="margin-top:18px;">
            ⚽ Firmar Primer Contrato (Temporada 1 de 20)
          </button>
        </div>
      `;

      document.getElementById('pcStartCareerBtn').addEventListener('click', () => {
        if (window.stadiumAudio) window.stadiumAudio.whistle();
        const name = document.getElementById('pcInputName').value;
        const pos = document.getElementById('pcInputPos').value;
        const clubId = document.getElementById('pcInputClub').value;
        this.startNewPlayer(name, pos, clubId);
      });
    }

    renderActiveCareer(root) {
      const S = this.state;
      const club = this.getClub(S.clubId);
      const rival = this.getClub(club.rivalId);
      const posObj = POSITIONS.find((p) => p.id === S.pos) || POSITIONS[0];

      let centerStageHtml = '';

      if (S.phase === 'actions') {
        centerStageHtml = `
          <div class="fm-panel-card">
            <div class="fm-next-header">
              <h3>🗓️ Decisiones de la Semana (${S.actionsLeft} ${S.actionsLeft === 1 ? 'acción restante' : 'acciones restantes'} este año)</h3>
              <span class="cat-badge">Año ${S.seasonNum} / 20 · ${S.year}</span>
            </div>
            <p class="muted" style="margin-bottom:14px;">¿Cómo vas a llevar tu vida dentro y fuera de la cancha esta temporada?</p>
            <div class="pc-actions-grid">
              ${LIFESTYLE_ACTIONS.map(
                (a) => `
                <button class="pc-action-card" data-pc-action="${a.id}">
                  <span class="pc-act-icon">${a.icon}</span>
                  <div>
                    <strong>${escapeHtml(a.title)}</strong>
                    <p>${escapeHtml(a.desc)}</p>
                    <span class="pc-act-tag">${escapeHtml(a.tag)}</span>
                  </div>
                </button>`
              ).join('')}
            </div>
          </div>
        `;
      } else if (S.phase === 'dilemma' && S.currentDilemma) {
        const D = S.currentDilemma;
        centerStageHtml = `
          <div class="fm-panel-card pc-dilemma-box">
            <span class="live-chip">⚡ MOMENTO DECISIVO FUERA DE CANCHA · TEMPORADA ${S.year}</span>
            <h3 style="margin:8px 0;">${escapeHtml(D.title)}</h3>
            <p style="color:#e2e8f0; line-height:1.55; margin-bottom:18px;">${escapeHtml(D.text)}</p>
            <div class="pen-options">
              ${D.choices
                .map(
                  (c, idx) => `
                <button class="option-btn" data-pc-dilemma="${idx}">
                  <span class="option-key">${idx + 1}</span>
                  <span>${escapeHtml(c.label)}</span>
                </button>`
                )
                .join('')}
            </div>
          </div>
        `;
      } else if (S.phase === 'keymatch' && S.pendingKeyMatch) {
        const KM = S.pendingKeyMatch;
        centerStageHtml = `
          <div class="fm-panel-card pc-dilemma-box" style="border-color:#10b981;">
            <span class="live-chip sofa-chip">${escapeHtml(KM.badge)}</span>
            <h3 style="margin:8px 0;">${escapeHtml(KM.title)}</h3>
            <p style="color:#e2e8f0; line-height:1.55; margin-bottom:18px;">${escapeHtml(KM.desc)}</p>
            <div class="pen-options">
              ${KM.options
                .map(
                  (o, idx) => `
                <button class="option-btn" data-pc-keymatch="${idx}">
                  <span class="option-key">⚽</span>
                  <span>${escapeHtml(o.label)}</span>
                </button>`
                )
                .join('')}
            </div>
          </div>
        `;
      } else if (S.phase === 'transfer') {
        const clubsFiltered = this.clubsCatalog.filter((c) =>
          this.transferFilterDiv === 'all' ? true : c.division === this.transferFilterDiv
        );

        centerStageHtml = `
          <div class="fm-panel-card">
            <span class="live-chip">💼 MERCADO DE PASES NACIONAL · FIN DE TEMPORADA ${S.year}</span>
            <h3>Elige tu Club Chileno para ${S.year + 1} (Año ${S.seasonNum + 1} de 20)</h3>
            <p class="muted" style="margin-bottom:14px;">Puedes renovar con <strong>${escapeHtml(club.name)}</strong>, irte a cualquier club de Primera o Primera B, o protagonizar una traición fichando por el archirrival.</p>

            <div class="pc-transfer-top-actions">
              <button class="cta-primary" id="pcRenewBtn">
                🤝 Renovar en ${escapeHtml(club.name)} ($${S.salary}M/año)
              </button>
              <button class="cta-secondary pc-betray-btn" id="pcBetrayRivalBtn">
                🐍 TRAICIONAR: Fichar directo por ${escapeHtml(rival.name)} (+Prima Millonaria)
              </button>
            </div>

            <div class="sofa-mode-tabs" style="margin:14px 0;">
              <button class="len-pill ${this.transferFilterDiv === 'all' ? 'active' : ''}" data-tf-div="all">Todos (32 Clubes)</button>
              <button class="len-pill ${this.transferFilterDiv === 'primera' ? 'active' : ''}" data-tf-div="primera">🏆 Liga de Primera (16)</button>
              <button class="len-pill ${this.transferFilterDiv === 'primerab' ? 'active' : ''}" data-tf-div="primerab">⬆️ Primera B (16)</button>
            </div>

            <div class="pc-clubs-market-grid">
              ${clubsFiltered
                .filter((c) => c.id !== S.clubId)
                .map((c) => {
                  const cup = this.initialContinentalForClub(c.id, c.division);
                  const isRiv = c.id === club.rivalId;
                  return `
                  <button class="pc-market-club ${isRiv ? 'is-rival' : ''}" data-sign-club="${c.id}">
                    ${window.renderClubCrestHTML(c.name, '', 'mini-crest')}
                    <div style="flex:1; text-align:left;">
                      <strong>${escapeHtml(c.name)} ${isRiv ? '🐍' : ''}</strong>
                      <span class="club-note">${c.division === 'primera' ? 'Primera' : 'Primera B'}${cup === 'libertadores' ? ' · 🌎 Libertadores' : cup === 'sudamericana' ? ' · 🌎 Sudamericana' : ''}</span>
                    </div>
                    <span class="mini-pts">Fichar →</span>
                  </button>`;
                })
                .join('')}
            </div>
          </div>
        `;
      }

      root.innerHTML = `
        <!-- Cabecera Jugador -->
        <div class="fm-career-bar">
          <div class="fm-career-club">
            ${window.renderClubCrestHTML(club.name, '', 'fm-big-crest')}
            <div>
              <span class="live-chip" style="margin-bottom:4px;">
                TEMPORADA ${S.seasonNum}/20 (${S.year}) · ${S.age} AÑOS · ${escapeHtml(posObj.label)}
              </span>
              <h2>${escapeHtml(S.name)} · <span style="color:#facc15">Media ${S.ovr}</span></h2>
              <span class="muted">
                Club actual: <strong>${escapeHtml(club.name)}</strong> (${S.division === 'primera' ? 'Liga de Primera' : 'Primera B'})${
                  S.continentalCup === 'libertadores'
                    ? ' · 🌎 Jugando Copa Libertadores'
                    : S.continentalCup === 'sudamericana'
                    ? ' · 🌎 Jugando Copa Sudamericana'
                    : ''
                } · Pareja: <strong>${escapeHtml(S.partner)}</strong>
              </span>
            </div>
          </div>
          <div class="sofa-actions">
            <div class="pill-stat gold">💰 Fortuna: <strong>$${S.money.toLocaleString('es-CL')}M CLP</strong></div>
            <button id="pcRetireNowBtn" class="back-pill">🏁 Retirarse</button>
            <button id="pcResetBtn" class="back-pill">🗑️ Nuevo Jugador</button>
          </div>
        </div>

        <!-- Barras de Estado del Jugador -->
        <div class="pc-meters-grid">
          <div class="pc-meter">
            <div class="leader-meta"><span>⚡ Físico</span><strong>${S.fitness}%</strong></div>
            <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${S.fitness}%; background:#10b981;"></div></div>
          </div>
          <div class="pc-meter">
            <div class="leader-meta"><span>👔 Confianza DT</span><strong>${S.coachTrust}%</strong></div>
            <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${S.coachTrust}%; background:#38bdf8;"></div></div>
          </div>
          <div class="pc-meter">
            <div class="leader-meta"><span>❤️ Amor Hinchada</span><strong>${S.fanLove}%</strong></div>
            <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${S.fanLove}%; background:#facc15;"></div></div>
          </div>
          <div class="pc-meter">
            <div class="leader-meta"><span>🪩 Fama / Farándula</span><strong>${S.fame}%</strong></div>
            <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${S.fame}%; background:#a855f7;"></div></div>
          </div>
          <div class="pc-meter">
            <div class="leader-meta"><span>⚖️ Riesgo Sanción ANFP</span><strong>${S.risk}%</strong></div>
            <div class="leader-bar-bg"><div class="leader-bar-fill" style="width:${S.risk}%; background:#ef4444;"></div></div>
          </div>
        </div>

        <div class="fm-dashboard-grid">
          <div>
            ${centerStageHtml}
          </div>

          <!-- Panel Lateral: Estadísticas, Palmarés Internacional y Diario -->
          <div>
            <div class="fm-panel-card">
              <h3>🏆 Tu Palmarés &amp; Números de Carrera</h3>
              <div class="pm-stats-kpi" style="margin-bottom:14px;">
                <div class="pm-kpi"><strong>${S.stats.matches}</strong><span>Partidos</span></div>
                <div class="pm-kpi"><strong>${S.pos === 'ARQ' ? S.stats.cleanSheets : S.stats.goals}</strong><span>${S.pos === 'ARQ' ? 'V. Invictas' : 'Goles'}</span></div>
                <div class="pm-kpi"><strong>${S.stats.assists}</strong><span>Asistencias</span></div>
                <div class="pm-kpi"><strong>${S.stats.rojaCaps} (${S.stats.rojaGoals}G)</strong><span>🇨🇱 La Roja</span></div>
              </div>

              <div class="pc-trophies-mini">
                <span>🏆 Liga Primera: <strong>${S.trophies.primera}</strong></span>
                <span>⬆️ Primera B: <strong>${S.trophies.primerab}</strong></span>
                <span>🇨🇱 Copa Chile: <strong>${S.trophies.copachile}</strong></span>
                <span>🌎 Libertadores: <strong>${S.trophies.libertadores}</strong></span>
                <span>🌎 Sudamericana: <strong>${S.trophies.sudamericana}</strong></span>
                <span>🌍 Mundial Clubes: <strong>${S.trophies.mundialClubes}</strong></span>
                <span>🏆 Copa América: <strong>${S.trophies.copaAmerica}</strong></span>
                <span>🌍 Mundial FIFA: <strong>${S.trophies.mundialFifa}</strong></span>
              </div>

              <div class="muted" style="font-size:12px; margin-top:10px;">
                Clubes en Chile (${S.clubsHistory.length}): <strong>${escapeHtml(S.clubsHistory.join(' → '))}</strong><br>
                🐍 Traiciones: <strong>${S.stats.betrayals}</strong> · 🎰 Arreglos apuestas: <strong>${S.stats.bettingFixes}</strong> · 🧤 Robos: <strong>${S.stats.thefts}</strong> · 🪩 Discos: <strong>${S.stats.discoNights}</strong> · 🍔 McDonald's: <strong>${S.stats.mcBurgers}</strong>
              </div>
            </div>

            <div class="fm-panel-card">
              <h3>📰 Diario de tu Carrera</h3>
              <div class="fm-sim-log" style="max-height:230px;">
                ${S.seasonFeed.slice(0, 10).map((line) => `<div class="fm-log-line">${escapeHtml(line)}</div>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      root.querySelectorAll('[data-pc-action]').forEach((btn) => {
        btn.addEventListener('click', () => this.applyAction(btn.dataset.pcAction));
      });

      root.querySelectorAll('[data-pc-dilemma]').forEach((btn) => {
        btn.addEventListener('click', () => this.resolveDilemma(Number(btn.dataset.pcDilemma)));
      });

      root.querySelectorAll('[data-pc-keymatch]').forEach((btn) => {
        btn.addEventListener('click', () => this.resolveSeasonSimulation(Number(btn.dataset.pcKeymatch)));
      });

      const renewBtn = document.getElementById('pcRenewBtn');
      if (renewBtn) renewBtn.addEventListener('click', () => this.signForNextSeason(S.clubId, false));

      const betrayBtn = document.getElementById('pcBetrayRivalBtn');
      if (betrayBtn) betrayBtn.addEventListener('click', () => this.signForNextSeason(club.rivalId, true));

      root.querySelectorAll('[data-tf-div]').forEach((b) => {
        b.addEventListener('click', () => {
          this.transferFilterDiv = b.dataset.tfDiv;
          this.render();
        });
      });

      root.querySelectorAll('[data-sign-club]').forEach((b) => {
        b.addEventListener('click', () => {
          const targetId = b.dataset.signClub;
          this.signForNextSeason(targetId, targetId === club.rivalId);
        });
      });

      document.getElementById('pcRetireNowBtn').addEventListener('click', () => {
        if (confirm('¿Quieres anunciar tu retiro oficial del fútbol chileno y ver el resumen de tu leyenda?')) {
          S.retired = true;
          S.phase = 'retired';
          this.save();
          this.render();
        }
      });

      document.getElementById('pcResetBtn').addEventListener('click', () => {
        if (confirm('¿Crear un nuevo futbolista desde los 17 años?')) {
          this.state = null;
          this.save();
          this.render();
        }
      });
    }

    renderRetirementScreen(root) {
      const S = this.state;
      const arch = this.getCareerArchetype();
      const totalTitles = Object.values(S.trophies).reduce((a, b) => a + b, 0);

      root.innerHTML = `
        <div class="results-card" style="max-width:860px;">
          <div class="trophy-showcase">👟</div>
          <span class="live-chip">${escapeHtml(arch.badge)}</span>
          <h2>Retiro Oficial de ${escapeHtml(S.name)} (${S.age} años)</h2>
          <p class="muted" style="margin:6px 0 18px;">${escapeHtml(arch.desc)}</p>

          <div class="results-metrics">
            <div class="metric-box"><span class="metric-val">${S.stats.matches}</span><span class="metric-lbl">Partidos Jugados</span></div>
            <div class="metric-box"><span class="metric-val">${S.pos === 'ARQ' ? S.stats.cleanSheets : S.stats.goals}</span><span class="metric-lbl">${S.pos === 'ARQ' ? 'Vallas Invictas' : 'Goles Totales'}</span></div>
            <div class="metric-box"><span class="metric-val">${totalTitles}</span><span class="metric-lbl">Títulos Ganados</span></div>
            <div class="metric-box"><span class="metric-val">$${S.money.toLocaleString('es-CL')}M</span><span class="metric-lbl">Fortuna CLP</span></div>
          </div>

          <div class="pc-trophies-mini" style="margin-bottom:18px; text-align:left;">
            <span>🏆 Liga de Primera: <strong>${S.trophies.primera}</strong></span>
            <span>⬆️ Primera B: <strong>${S.trophies.primerab}</strong></span>
            <span>🇨🇱 Copa Chile: <strong>${S.trophies.copachile}</strong></span>
            <span>🌎 Copa Libertadores: <strong>${S.trophies.libertadores}</strong></span>
            <span>🌎 Copa Sudamericana: <strong>${S.trophies.sudamericana}</strong></span>
            <span>🌍 Mundial de Clubes: <strong>${S.trophies.mundialClubes}</strong></span>
            <span>🏆 Copa América: <strong>${S.trophies.copaAmerica}</strong></span>
            <span>🌍 Mundial FIFA: <strong>${S.trophies.mundialFifa}</strong></span>
          </div>

          <p class="muted" style="margin-bottom:14px;">
            <strong>Camino en el fútbol chileno (${S.clubsHistory.length} clubes):</strong> ${escapeHtml(S.clubsHistory.join(' → '))}<br>
            Mejor Media alcanzada: <strong>${S.peakOvr}</strong> · Selección Chilena: <strong>${S.stats.rojaCaps} PJ / ${S.stats.rojaGoals} goles</strong> · Traiciones: <strong>${S.stats.betrayals}</strong> · Apuestas: <strong>${S.stats.bettingFixes}</strong> · Robos: <strong>${S.stats.thefts}</strong>
          </p>

          <div class="fm-sim-log" style="max-height:210px; text-align:left; margin-bottom:20px;">
            ${S.yearlyLog.map((l) => `<div class="fm-log-line">${escapeHtml(l)}</div>`).join('')}
          </div>

          <button id="pcNewAfterRetireBtn" class="cta-primary">👟 Iniciar Nueva Carrera de 20 Años</button>
        </div>
      `;

      document.getElementById('pcNewAfterRetireBtn').addEventListener('click', () => {
        this.state = null;
        this.save();
        this.render();
      });
    }
  }

  window.playerCareerChile = new PlayerCareerChile();
})();

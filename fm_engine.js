// ============================================================================
// MOTOR MODO DT / FOOTBALL MANAGER CHILE 2026 v5.0
// Incluye Simulador Visual 2D en Canvas con 22 Fichitas en Movimiento + Balón,
// control de velocidad (1x / 2x / 4x / Saltar), planteles cerrados 2026
// (18 jugadores por club) y cambios automáticos al minuto 65'.
// ============================================================================

(() => {
  const FM_DB = window.FM_CHILE_DATA;
  const SAVE_KEY = 'fq_fm2026_career_v4';

  // Coordenadas normalizadas (x: 0..1 de arco propio a rival, y: 0..1 arriba a abajo) para las 11 fichitas
  // Incluye mutación dinámica en cancha 2D (coordsAttack con balón / coordsDefend sin balón),
  // roles tácticos individuales, desgaste específico (ej. carrileros) y cruces tácticos entre esquemas.
  const FORMATIONS = {
    "4-1-4-1": {
      label: "4-1-4-1 Pivote Único",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "MED", "DEL"],
      roles: ["ARQ", "LD", "DFC", "DFC", "LI", "PIV #6", "MD", "MC", "MC", "MI", "DC #9"],
      rows: [[10], [6, 7, 8, 9], [5], [1, 2, 3, 4], [0]],
      morphAttackLabel: "4-3-3 / 3-2-4-1",
      morphDefendLabel: "4-1-4-1 / 4-5-1",
      strongVs: ["4-2-3-1", "3-4-1-2", "4-3-3"],
      weakVs: ["3-5-2", "3-1-4-2"],
      coaches: "Pep Guardiola (Man City), José Mourinho (Spurs/Chelsea), Jürgen Klopp (Liverpool sin balón), Carlo Ancelotti (Real Madrid)",
      summary: "Línea de 4 defensas, un Pivote Único (#6) protegiendo el espacio entre líneas, segunda línea de 4 volantes (2 interiores + 2 de banda retrasados) y un único 9 (o falso 9).",
      pros: "Máxima compacidad central, pivote #6 tapa los pasillos interiores, doblaje lateral+volante de banda y mutación fluida a 4-3-3 o 3-2-4-1 al atacar.",
      cons: "El único delantero centro puede quedar aislado en transiciones largas y los volantes de banda recorren muchos metros tras defender profundo.",
      counterTip: "Sobrecarga a su pivote único con dos delanteros/interiores o presiona alto para aislar a su único 9.",
      coords: [
        [0.06, 0.50],
        [0.22, 0.15], [0.20, 0.38], [0.20, 0.62], [0.22, 0.85],
        [0.34, 0.50],
        [0.50, 0.14], [0.48, 0.38], [0.48, 0.62], [0.50, 0.86],
        [0.76, 0.50]
      ],
      coordsAttack: [
        [0.07, 0.50],
        [0.32, 0.14], [0.25, 0.38], [0.25, 0.62], [0.34, 0.86],
        [0.42, 0.48],
        [0.71, 0.15], [0.61, 0.36], [0.64, 0.63], [0.72, 0.85],
        [0.81, 0.50]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.19, 0.18], [0.18, 0.39], [0.18, 0.61], [0.19, 0.82],
        [0.28, 0.50],
        [0.40, 0.19], [0.39, 0.40], [0.39, 0.60], [0.40, 0.81],
        [0.58, 0.50]
      ]
    },
    "3-5-2": {
      label: "3-5-2 Carrileros",
      slots: ["ARQ", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "MED", "DEL", "DEL"],
      roles: ["ARQ", "DFC-D", "LIB", "DFC-I", "CAR-D", "INT", "PIV #6", "INT", "CAR-I", "DC", "SD"],
      rows: [[9, 10], [4, 5, 6, 7, 8], [1, 2, 3], [0]],
      wingbackSlots: [4, 8],
      morphAttackLabel: "3-2-5 / 3-4-3",
      morphDefendLabel: "5-3-2 Bloque",
      strongVs: ["4-4-2", "4-2-3-1", "4-1-4-1"],
      weakVs: ["4-3-3", "3-4-3"],
      coaches: "Carlos Bilardo (Argentina 86), Miroslav Blažević, Antonio Conte (Juve/Inter/Napoli), Simone Inzaghi (Inter)",
      summary: "Tres centrales para superioridad 3v2 en salida, dos carrileros de recorrido total por banda, trío de volantes centrales y dupla de delanteros complementarios.",
      pros: "Superioridad 3v2 en el mediocampo central, salida limpia con 3 zagueros, dupla de ataque siempre acompañada y repliegue sólido a línea de 5 (5-3-2).",
      cons: "Altísimo desgaste físico de los 2 carrileros (únicos por banda) y espacios a sus espaldas ante cambios de orientación rápidos de extremos rivales.",
      counterTip: "Ataca el espacio a la espalda de sus carrileros con extremos abiertos (4-3-3 o 3-4-3) y cambios de frente rápidos.",
      coords: [
        [0.06, 0.50],
        [0.22, 0.24], [0.20, 0.50], [0.22, 0.76],
        [0.49, 0.11], [0.45, 0.34], [0.41, 0.50], [0.45, 0.66], [0.49, 0.89],
        [0.75, 0.37], [0.75, 0.63]
      ],
      coordsAttack: [
        [0.07, 0.50],
        [0.28, 0.23], [0.25, 0.50], [0.28, 0.77],
        [0.70, 0.10], [0.58, 0.34], [0.45, 0.50], [0.58, 0.66], [0.70, 0.90],
        [0.80, 0.38], [0.78, 0.62]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.19, 0.29], [0.17, 0.50], [0.19, 0.71],
        [0.21, 0.12], [0.37, 0.34], [0.34, 0.50], [0.37, 0.66], [0.21, 0.88],
        [0.58, 0.39], [0.58, 0.61]
      ]
    },
    "3-1-4-2": {
      label: "3-1-4-2 Conte (Pivote + Interiores)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "MED", "DEL", "DEL"],
      roles: ["ARQ", "DFC-D", "DFC", "DFC-I", "CAR-D", "REG #6", "INT-D", "INT-I", "CAR-I", "DC #9", "SD"],
      rows: [[9, 10], [4, 6, 7, 8], [5], [1, 2, 3], [0]],
      wingbackSlots: [4, 8],
      morphAttackLabel: "3-1-4-2 / 3-2-5",
      morphDefendLabel: "5-3-2 Escalonado",
      strongVs: ["4-1-4-1", "4-4-2"],
      weakVs: ["4-3-3", "3-4-3"],
      coaches: "Antonio Conte (Juventus / Inter campeón), Massimiliano Allegri",
      summary: "Variante del 3-5-2 con triángulo invertido: un regista/pivote fijo delante de los 3 centrales y dos interiores llegadores en línea con los carrileros detrás de 2 puntas.",
      pros: "Salida limpia por el regista (#6), llegada constante de dos interiores al área junto a los dos delanteros y gran protección central.",
      cons: "Exige carrileros con pulmón inagotable; vulnerable en transiciones por fuera si ambos carrileros quedan altos.",
      counterTip: "Marca al regista central y explota las bandas con extremos veloces antes de que bajen sus carrileros.",
      coords: [
        [0.06, 0.50],
        [0.21, 0.24], [0.19, 0.50], [0.21, 0.76],
        [0.52, 0.11], [0.34, 0.50], [0.50, 0.36], [0.50, 0.64], [0.52, 0.89],
        [0.76, 0.37], [0.76, 0.63]
      ],
      coordsAttack: [
        [0.07, 0.50],
        [0.27, 0.23], [0.24, 0.50], [0.27, 0.77],
        [0.71, 0.10], [0.43, 0.50], [0.64, 0.35], [0.64, 0.65], [0.71, 0.90],
        [0.81, 0.38], [0.79, 0.62]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.18, 0.29], [0.17, 0.50], [0.18, 0.71],
        [0.21, 0.12], [0.29, 0.50], [0.39, 0.36], [0.39, 0.64], [0.21, 0.88],
        [0.57, 0.39], [0.57, 0.61]
      ]
    },
    "3-4-1-2": {
      label: "3-4-1-2 Enganche (#10 + Dupla)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "MED", "DEL", "DEL"],
      roles: ["ARQ", "DFC-D", "DFC", "DFC-I", "CAR-D", "PIV", "PIV", "CAR-I", "MP #10", "DC", "DC"],
      rows: [[9, 10], [8], [4, 5, 6, 7], [1, 2, 3], [0]],
      wingbackSlots: [4, 7],
      morphAttackLabel: "3-2-3-2 / 3-2-5",
      morphDefendLabel: "5-2-1-2 / 5-3-2",
      strongVs: ["4-4-2", "5-3-2"],
      weakVs: ["4-1-4-1", "3-4-3"],
      coaches: "Gian Piero Gasperini (Atalanta), Louis van Gaal (Países Bajos)",
      summary: "Variante ofensiva del 3-5-2 con doble pivote, dos carrileros profundos y un enganche (#10) libre entre líneas abasteciendo a dos delanteros.",
      pros: "Triangulación letal entre el #10 y la dupla ofensiva, con doble pivote sosteniendo la espalda del enganche.",
      cons: "Un rival con 4-1-4-1 puede anular al #10 con su pivote único, y las bandas sufren si los carrileros pierden energía.",
      counterTip: "Un 4-1-4-1 con pivote único encima de su #10 corta su circuito ofensivo principal.",
      coords: [
        [0.06, 0.50],
        [0.21, 0.24], [0.19, 0.50], [0.21, 0.76],
        [0.46, 0.11], [0.40, 0.38], [0.40, 0.62], [0.46, 0.89],
        [0.61, 0.50],
        [0.77, 0.36], [0.77, 0.64]
      ],
      coordsAttack: [
        [0.07, 0.50],
        [0.27, 0.24], [0.24, 0.50], [0.27, 0.76],
        [0.69, 0.10], [0.47, 0.38], [0.47, 0.62], [0.69, 0.90],
        [0.68, 0.50],
        [0.81, 0.36], [0.81, 0.64]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.18, 0.29], [0.17, 0.50], [0.18, 0.71],
        [0.21, 0.12], [0.34, 0.39], [0.34, 0.61], [0.21, 0.88],
        [0.46, 0.50],
        [0.59, 0.38], [0.59, 0.62]
      ]
    },
    "3-4-3": {
      label: "3-4-3 Plano Ofensivo (Conte · Tuchel · Amorim)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "DEL", "DEL", "DEL"],
      flexSlots: { 4: ["MED", "DEF"], 7: ["MED", "DEF"] },
      roles: ["ARQ", "DFC-D", "LIB", "DFC-I", "CAR-D", "MC", "MC", "CAR-I", "EXT-D", "DC #9", "EXT-I"],
      rows: [[8, 9, 10], [4, 5, 6, 7], [1, 2, 3], [0]],
      wingbackSlots: [4, 7],
      doublePivotSlots: [5, 6],
      morphAttackLabel: "3-2-5 (Amplitud 2 Niveles)",
      morphDefendLabel: "5-4-1 / 5-2-3",
      strongVs: ["3-5-2", "3-1-4-2", "3-4-1-2", "4-4-2"],
      weakVs: ["4-2-3-1", "4-1-4-1"],
      coaches: "Antonio Conte (Chelsea 16/17), Thomas Tuchel (Chelsea Champions 21), Rúben Amorim (Sporting/Man Utd), Gareth Southgate (Inglaterra), Luis Enrique (6-1 PSG)",
      summary: "Nacido de la histórica W-M y como evolución ofensiva del 3-5-2 italiano: 3 centrales, doble pivote todoterreno, 2 carrileros y tridente ofensivo.",
      pros: "5 jugadores atacando los 5 carriles, amplitud en dos niveles (carrileros + extremos), presión alta con 3 puntas y repliegue fluido a 5-4-1 o 5-2-3.",
      cons: "Solo 2 mediocentros puros (riesgo de inferioridad central), alta exigencia física en carrileros y espacios a sus espaldas en transiciones.",
      counterTip: "Contrarresta con un 4-2-3-1 o 4-1-4-1 para dominar su doble pivote y lanza balones rápidos al espacio detrás de sus carrileros.",
      coords: [
        [0.06, 0.50],
        [0.21, 0.24], [0.19, 0.50], [0.21, 0.76],
        [0.47, 0.12], [0.43, 0.38], [0.43, 0.62], [0.47, 0.88],
        [0.73, 0.22], [0.78, 0.50], [0.73, 0.78]
      ],
      coordsAttack: [
        [0.07, 0.50],
        [0.28, 0.23], [0.25, 0.50], [0.28, 0.77],
        [0.68, 0.09], [0.49, 0.39], [0.49, 0.61], [0.68, 0.91],
        [0.77, 0.25], [0.82, 0.50], [0.77, 0.75]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.18, 0.29], [0.17, 0.50], [0.18, 0.71],
        [0.20, 0.12], [0.36, 0.39], [0.36, 0.61], [0.20, 0.88],
        [0.41, 0.20], [0.58, 0.50], [0.41, 0.80]
      ]
    },
    "3-4-3-rombo": {
      label: "3-4-3 en Rombo / Diamante (Cruyff)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "DEL", "DEL", "DEL"],
      flexSlots: { 4: ["MED", "DEF"], 6: ["MED", "DEF"], 7: ["MED", "DEL"] },
      roles: ["ARQ", "DFC-D", "LIB", "DFC-I", "CAR-D", "ORG #4", "CAR-I", "MP #10", "EXT-D", "F9 / DC", "EXT-I"],
      rows: [[8, 9, 10], [7], [4, 5, 6], [1, 2, 3], [0]],
      wingbackSlots: [4, 6],
      morphAttackLabel: "3-1-3-3 Fútbol Total",
      morphDefendLabel: "5-3-1-1 / Gegenpress",
      strongVs: ["4-4-2", "5-3-2", "3-5-2"],
      weakVs: ["4-3-3", "4-2-3-1"],
      coaches: "Johan Cruyff ('Dream Team' FC Barcelona con Guardiola de #4), Thomas Tuchel (variante posesión)",
      summary: "Variante del Fútbol Total holandés: 3 centrales con gran salida, mediocampo en diamante (un organizador #4, dos carrileros/interiores y un #10) detrás de 3 atacantes con extremos abiertos y falso 9.",
      pros: "Superioridad central permanente, diagonales letales del #10 hacia los extremos y presión tras pérdida inmediata (gegenpressing).",
      cons: "Altísimo riesgo en las bandas a la espalda de los carrileros si falla la presión tras pérdida o ante pases largos cruzados de un 4-3-3.",
      counterTip: "Supera su primera presión con cambios de frente largos hacia extremos veloces (4-3-3 o 4-2-3-1) atacando los costados de sus 3 centrales.",
      coords: [
        [0.06, 0.50],
        [0.21, 0.24], [0.19, 0.50], [0.21, 0.76],
        [0.48, 0.14], [0.35, 0.50], [0.48, 0.86],
        [0.60, 0.50],
        [0.75, 0.16], [0.77, 0.50], [0.75, 0.84]
      ],
      coordsAttack: [
        [0.08, 0.50],
        [0.29, 0.24], [0.26, 0.50], [0.29, 0.76],
        [0.65, 0.12], [0.44, 0.50], [0.65, 0.88],
        [0.68, 0.50],
        [0.79, 0.14], [0.75, 0.50], [0.79, 0.86]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.18, 0.29], [0.17, 0.50], [0.18, 0.71],
        [0.22, 0.13], [0.31, 0.50], [0.22, 0.87],
        [0.45, 0.50],
        [0.43, 0.22], [0.58, 0.50], [0.43, 0.78]
      ]
    },
    "3-4-2-1": {
      label: "3-4-2-1 Doble #10 (Xabi Alonso · Leverkusen)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "DEL", "DEL", "DEL"],
      flexSlots: { 4: ["MED", "DEF"], 7: ["MED", "DEF"], 8: ["DEL", "MED"], 9: ["DEL", "MED"] },
      roles: ["ARQ", "DFC-D", "LIB", "DFC-I", "CAR-D", "MC-ANC", "MC-B2B", "CAR-I", "MP #10", "MP #10", "DC #9"],
      rows: [[10], [8, 9], [4, 5, 6, 7], [1, 2, 3], [0]],
      wingbackSlots: [4, 7],
      doublePivotSlots: [5, 6],
      morphAttackLabel: "3-2-5 (Pasillos Interiores)",
      morphDefendLabel: "5-4-1 / 3-4-2-1 Compacto",
      strongVs: ["4-3-3", "4-4-2", "3-4-3"],
      weakVs: ["3-5-2", "4-1-4-1"],
      coaches: "Xabi Alonso (Bayer Leverkusen invicto / Chelsea 2026), Antonio Conte (Chelsea), Brendan Rodgers (Liverpool 13/14), Arsène Wenger",
      summary: "Columna vertebral con 8 de 10 jugadores por dentro: 3 centrales, doble pivote ancla (estilo Xhaka-Palacios), 2 carrileros profundos (Grimaldo-Frimpong) y doble #10 en los pasillos interiores detrás del 9.",
      pros: "Muta a 3-2-5 en salida (5 constructores + 5 atacantes), domina los pasillos interiores con ángulos diagonales, 'posesión con sentido' y doble pivote que frena contragolpes.",
      cons: "Riesgo de congestión central, delantero aislado si anulan a los dos #10 y dependencia total de los carrileros para tener anchura.",
      counterTip: "Usa un organizador profundo/pivote (#6 en 4-1-4-1 o 3-5-2) entre sus dos #10 y su doble pivote, y sobrecarga las bandas a espalda de sus carrileros.",
      coords: [
        [0.06, 0.50],
        [0.21, 0.24], [0.19, 0.50], [0.21, 0.76],
        [0.47, 0.11], [0.41, 0.39], [0.41, 0.61], [0.47, 0.89],
        [0.64, 0.34], [0.64, 0.66],
        [0.79, 0.50]
      ],
      coordsAttack: [
        [0.07, 0.50],
        [0.27, 0.23], [0.24, 0.50], [0.27, 0.77],
        [0.73, 0.09], [0.44, 0.39], [0.44, 0.61], [0.73, 0.91],
        [0.70, 0.32], [0.70, 0.68],
        [0.82, 0.50]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.18, 0.29], [0.17, 0.50], [0.18, 0.71],
        [0.20, 0.12], [0.34, 0.39], [0.34, 0.61], [0.20, 0.88],
        [0.44, 0.32], [0.44, 0.68],
        [0.58, 0.50]
      ]
    },
    "3-2-4-1": {
      label: "3-2-4-1 Cuadrado Central (Guardiola · Arteta · Postecoglou)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "DEL", "DEL", "DEL"],
      flexSlots: { 4: ["DEF", "MED"], 6: ["MED", "DEL"], 7: ["MED", "DEL"], 8: ["DEL", "MED"], 9: ["DEL", "MED"] },
      roles: ["ARQ", "DFC-D", "DFC", "DFC-I", "INV/PIV", "PIV #6", "MP #10", "MP #10", "EXT-D", "EXT-I", "DC #9"],
      rows: [[10], [8, 6, 7, 9], [4, 5], [1, 2, 3], [0]],
      doublePivotSlots: [4, 5],
      morphAttackLabel: "3-2-4-1 / 3-2-5 Cuadrado",
      morphDefendLabel: "4-4-2 / 4-2-3-1 Línea de 4",
      strongVs: ["4-2-3-1", "5-3-2", "4-3-3"],
      weakVs: ["4-4-2", "3-5-2"],
      coaches: "Herbert Chapman (W-M Arsenal años 30), Pep Guardiola (Man City con Stones), Mikel Arteta (Arsenal), Unai Emery (Aston Villa), Enzo Maresca (Chelsea), Ange Postecoglou (Celtic/Spurs)",
      summary: "Versión moderna de la W-M: defiende con línea de 4, pero con balón un lateral o central (INV/PIV) pasa al doble pivote formando un cuadrado de 4 volantes centrales detrás de extremos abiertos y un 9.",
      pros: "4 jugadores permanentes en el cuadrado central para dominar posesión, ganar segundas jugadas y ahogar contragolpes con presión tras pérdida inmediata.",
      cons: "Gran distancia entre centrales exteriores y extremos (pueden quedar encerrados en banda); vulnerable ante un 4-4-2 / 4-2-4 que empareje hombre a hombre su salida.",
      counterTip: "Enfréntalo con un 4-4-2 ofensivo (4-2-4) cerrando el pase a su doble pivote y forzando envíos largos hacia sus extremos aislados.",
      coords: [
        [0.06, 0.50],
        [0.21, 0.23], [0.19, 0.50], [0.21, 0.77],
        [0.39, 0.38], [0.39, 0.62],
        [0.62, 0.36], [0.62, 0.64],
        [0.68, 0.12], [0.68, 0.88],
        [0.80, 0.50]
      ],
      coordsAttack: [
        [0.08, 0.50],
        [0.28, 0.23], [0.25, 0.50], [0.28, 0.77],
        [0.46, 0.39], [0.46, 0.61],
        [0.69, 0.34], [0.69, 0.66],
        [0.76, 0.10], [0.76, 0.90],
        [0.82, 0.50]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.19, 0.17], [0.18, 0.39], [0.18, 0.61],
        [0.19, 0.83], [0.33, 0.50],
        [0.40, 0.36], [0.40, 0.64],
        [0.41, 0.15], [0.41, 0.85],
        [0.58, 0.50]
      ]
    },
    "4-3-3": {
      label: "4-3-3 Juego de Posición & Triángulos (Cruyff · Guardiola · Sarri)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "DEL", "DEL", "DEL"],
      roles: ["ARQ", "LD", "DFC", "DFC", "LI", "MEZ #8", "PIV #6", "INT #8", "EXT-D", "DC #9", "EXT-I"],
      rows: [[8, 9, 10], [5, 6, 7], [1, 2, 3, 4], [0]],
      morphAttackLabel: "2-3-5 (5 Carriles + Vigilancia 2+3)",
      morphDefendLabel: "4-1-4-1 / 4-5-1 Compacto",
      strongVs: ["4-4-2", "3-5-2", "3-1-4-2", "5-3-2"],
      weakVs: ["4-1-4-1", "4-4-2-rombo"],
      coaches: "Brasil 1962 (Zagallo), Rinus Michels & Johan Cruyff (Ajax/Fútbol Total), Pep Guardiola (FC Barcelona con Alexis/Messi), Maurizio Sarri (Napoli asimétrico)",
      summary: "Línea de 4 defensas, sala de máquinas en triángulo (ancla #6 + motor box-to-box/mezzala #8 + creador en half-space) y extremos abiertos estirando los 5 carriles verticales junto al 9.",
      pros: "Triángulos naturales y tercer hombre en toda la cancha, ocupación simultánea de los 5 carriles, 3v2 central contra el 4-4-2 y presión alta con 3 delanteros.",
      cons: "El pivote único (#6) tiene mucho césped a sus costados, hueco entre lateral y extremo en transiciones y riesgo de 9 aislado si interiores y extremos no pisan el área.",
      counterTip: "Mete un #10 o extremos interiores a los costados de su pivote único (#6) y lanza contragolpes rápidos al espacio detrás de sus laterales proyectados.",
      buildUp: "Portero y 2 centrales atraen presión dentro del área para cambiar al lateral libre en banda débil o filtrar al #6 entre delanteros rivales.",
      coords: [
        [0.06, 0.50],
        [0.23, 0.16], [0.21, 0.38], [0.21, 0.62], [0.23, 0.84],
        [0.45, 0.25], [0.40, 0.50], [0.45, 0.75],
        [0.72, 0.14], [0.77, 0.50], [0.72, 0.86]
      ],
      coordsAttack: [
        [0.08, 0.50],
        [0.42, 0.14], [0.27, 0.38], [0.27, 0.62], [0.33, 0.83],
        [0.64, 0.29], [0.45, 0.50], [0.62, 0.71],
        [0.78, 0.10], [0.82, 0.50], [0.77, 0.87]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.19, 0.18], [0.18, 0.39], [0.18, 0.61], [0.19, 0.82],
        [0.39, 0.36], [0.29, 0.50], [0.39, 0.64],
        [0.41, 0.16], [0.58, 0.50], [0.41, 0.84]
      ]
    },
    "4-3-3-falso9": {
      label: "4-3-3 Falso 9 & Gegenpress (Guardiola Barça · Klopp Liverpool)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "DEL", "DEL", "DEL"],
      flexSlots: { 9: ["DEL", "MED"] },
      roles: ["ARQ", "LD-OF", "DFC", "DFC", "LI-OF", "MC-COB", "PIV #6", "MC-COB", "EXT-INT", "FALSO 9", "EXT-INT"],
      rows: [[8, 9, 10], [5, 6, 7], [1, 2, 3, 4], [0]],
      wingbackSlots: [1, 4],
      morphAttackLabel: "2-3-2-3 / Rombo Falso 9",
      morphDefendLabel: "4-3-3 Heavy Metal Press",
      strongVs: ["4-4-2", "4-2-3-1", "3-5-2"],
      weakVs: ["5-3-2", "4-1-4-1"],
      coaches: "Pep Guardiola (Messi Falso 9 en Barça), Jürgen Klopp (Firmino + Salah/Mané y Alexander-Arnold/Robertson en Liverpool campeón Champions 2019)",
      summary: "El Falso 9 se descuelga al mediocampo arrastrando centrales, los extremos a pierna cambiada atacan en diagonal al gol y los laterales profundos aportan toda la amplitud.",
      pros: "Superioridad 4v3 en el medio gracias al Falso 9, diagonales letales de los extremos interiores a espalda de los centrales y contrapresión explosiva tras pérdida.",
      cons: "Altísimo riesgo a espalda de los dos laterales ofensivos y falta de referencia aérea fija ante bloques bajos de 5 defensores.",
      counterTip: "No persigas al Falso 9 con tus centrales: protégelo con un pivote #6 (4-1-4-1 o 5-3-2) y lanza balones directos a la espalda de sus laterales altos.",
      buildUp: "Vigilancia 2+3 con centrales y pivote mientras laterales ganan banda alta y el Falso 9 crea hombre libre por dentro.",
      coords: [
        [0.06, 0.50],
        [0.25, 0.14], [0.21, 0.38], [0.21, 0.62], [0.25, 0.86],
        [0.44, 0.28], [0.39, 0.50], [0.44, 0.72],
        [0.73, 0.24], [0.64, 0.50], [0.73, 0.76]
      ],
      coordsAttack: [
        [0.08, 0.50],
        [0.64, 0.09], [0.28, 0.37], [0.28, 0.63], [0.64, 0.91],
        [0.50, 0.30], [0.43, 0.50], [0.50, 0.70],
        [0.81, 0.31], [0.66, 0.50], [0.81, 0.69]
      ],
      coordsDefend: [
        [0.06, 0.50],
        [0.22, 0.17], [0.20, 0.39], [0.20, 0.61], [0.22, 0.83],
        [0.43, 0.31], [0.35, 0.50], [0.43, 0.69],
        [0.60, 0.24], [0.56, 0.50], [0.60, 0.76]
      ]
    },
    "4-2-3-1": {
      label: "4-2-3-1 Doble Pivote & #10 (Lillo · Mourinho · España 10 · Alemania 14)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "MED", "DEL"],
      flexSlots: { 7: ["MED", "DEL"], 8: ["MED", "DEL"], 9: ["MED", "DEL"] },
      roles: ["ARQ", "LD", "DFC", "DFC", "LI", "PIV #6", "ORG #8", "EXT-D", "MP #10", "EXT-I", "DC #9"],
      rows: [[10], [7, 8, 9], [5, 6], [1, 2, 3, 4], [0]],
      doublePivotSlots: [5, 6],
      morphAttackLabel: "2-4-1-3 / Vigilancia 3+2",
      morphDefendLabel: "4-4-1-1 Compacto",
      strongVs: ["4-4-2", "3-4-3", "5-3-2"],
      weakVs: ["4-1-4-1", "3-5-2", "4-4-2-rombo"],
      coaches: "Juanma Lillo (pionero), Rafa Benítez (Valencia), José Mourinho (Inter 2010/Real Madrid), España 2010 (Busquets-Alonso), Alemania 2014 (Kroos-Schweinsteiger + Özil), Mauricio Pochettino",
      summary: "Cuatro líneas escalonadas: cuadrado de salida entre 2 centrales y doble pivote asimétrico (#6 destructor + #8 organizador; nunca se van los dos a la vez), extremos a pierna cambiada, #10 libre entre líneas y un 9.",
      pros: "Salida limpia por el cuadrado centrales+pivotes (o salida lavolpiana), #10 indetectable ante el 4-4-2, vigilancia 3+2 / 2+2 contra transiciones y repliegue rápido al fiable 4-4-1-1.",
      cons: "El 9 queda aislado si se estira la distancia con el #10, gran dependencia creativa del mediapunta y desgaste enorme de los extremos al bajar al 4-4-1-1.",
      counterTip: "Anula a su #10 con el pivote único de un 4-1-4-1 o supera a su doble pivote con un 3-5-2 o 4-4-2 en rombo, cambiando rápido de banda a espalda de sus laterales.",
      buildUp: "Cuadrado 2 centrales + 2 pivotes escalonados en diagonal (nunca en paralelo) conectando el triángulo interior con el #10.",
      coords: [
        [0.06, 0.50],
        [0.23, 0.16], [0.21, 0.38], [0.21, 0.62], [0.23, 0.84],
        [0.37, 0.37], [0.41, 0.63],
        [0.60, 0.17], [0.59, 0.50], [0.60, 0.83],
        [0.78, 0.50]
      ],
      coordsAttack: [
        [0.07, 0.50],
        [0.54, 0.11], [0.25, 0.38], [0.25, 0.62], [0.31, 0.83],
        [0.44, 0.39], [0.50, 0.62],
        [0.74, 0.25], [0.70, 0.50], [0.73, 0.82],
        [0.82, 0.48]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.19, 0.18], [0.18, 0.39], [0.18, 0.61], [0.19, 0.82],
        [0.34, 0.38], [0.34, 0.62],
        [0.35, 0.17], [0.50, 0.50], [0.35, 0.83],
        [0.59, 0.50]
      ]
    },
    "4-2-3-1-flick": {
      label: "4-2-3-1 Línea Alta & Trampa Offside (Hansi Flick · Klopp BVB · Slot)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "MED", "DEL"],
      flexSlots: { 7: ["DEL", "MED"], 8: ["MED", "DEL"], 9: ["DEL", "MED"] },
      roles: ["ARQ-LIB", "LD-ALT", "DFC-VEL", "DFC-VEL", "LI-ALT", "PIV #6", "B2B #8", "EXT-INV", "MP-LLG", "EXT-INV", "DC-PRS"],
      rows: [[10], [7, 8, 9], [5, 6], [1, 2, 3, 4], [0]],
      doublePivotSlots: [5, 6],
      morphAttackLabel: "2-2-6 Asedio Total",
      morphDefendLabel: "Bloque 30m + Trampa Offside",
      strongVs: ["4-3-3", "3-4-2-1", "4-4-2"],
      weakVs: ["5-3-2", "3-5-2"],
      coaches: "Hansi Flick (Bayern 8-2 / FC Barcelona trampa del offside), Jürgen Klopp (Borussia Dortmund 2-2-6), Arne Slot (Liverpool), Vincent Kompany (Bayern)",
      summary: "Adelanta la línea defensiva hasta la mitad de la cancha para comprimir el partido en 30 metros con trampa sistemática del fuera de juego, arquero-líbero y 6 atacantes asediando en transición.",
      pros: "Asfixia total en 30 metros, recuperaciones a pasos del arco rival, llegadas del #10 más allá del 9 (estilo Müller/Olmo/Fermín) y lluvia de ocasiones.",
      cons: "50 metros abiertos a espalda de la zaga: si falla la presión sobre el pasador o un central sale tarde en el offside, el rival queda mano a mano con el arquero.",
      counterTip: "Juega Contragolpe Directo con dos puntas rápidos (3-5-2 o 5-3-2) rompiendo desde segunda línea justo cuando el pasador tenga tiempo sin presión.",
      buildUp: "Línea defensiva en mediocampo con arquero-líbero barriendo a la espalda y doble pivote sosteniendo la compresión de 30m.",
      coords: [
        [0.09, 0.50],
        [0.32, 0.15], [0.30, 0.38], [0.30, 0.62], [0.32, 0.85],
        [0.45, 0.38], [0.47, 0.62],
        [0.66, 0.18], [0.67, 0.50], [0.66, 0.82],
        [0.80, 0.50]
      ],
      coordsAttack: [
        [0.14, 0.50],
        [0.65, 0.10], [0.38, 0.37], [0.38, 0.63], [0.65, 0.90],
        [0.52, 0.40], [0.58, 0.60],
        [0.78, 0.24], [0.80, 0.44], [0.78, 0.76],
        [0.83, 0.56]
      ],
      coordsDefend: [
        [0.12, 0.50],
        [0.35, 0.18], [0.35, 0.39], [0.35, 0.61], [0.35, 0.82],
        [0.46, 0.39], [0.46, 0.61],
        [0.56, 0.20], [0.60, 0.50], [0.56, 0.80],
        [0.66, 0.50]
      ]
    },
    "4-4-2": {
      label: "4-4-2 Clásico (Dos Líneas de 4 · Sacchi / Simeone / Ranieri)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "DEL", "DEL"],
      flexSlots: { 5: ["MED", "DEL"], 8: ["MED", "DEL"] },
      roles: ["ARQ", "LD", "DFC", "DFC", "LI", "MD", "MC-B2B", "MC-ANC", "MI", "DC #9", "SD / DC"],
      rows: [[9, 10], [5, 6, 7, 8], [1, 2, 3, 4], [0]],
      wingbackSlots: [5, 8],
      morphAttackLabel: "4-2-4 Contragolpe / Centros",
      morphDefendLabel: "4-4-2 Compacto (Bloque 20m)",
      strongVs: ["3-2-4-1"],
      weakVs: ["3-5-2", "3-4-3", "4-4-2-rombo", "4-2-3-1"],
      coaches: "Viktor Maslov (Dinamo Kiev), Sir Alf Ramsey (Inglaterra 66), Arrigo Sacchi (Milan), Sir Alex Ferguson (Man Utd 99), Arsène Wenger (Invencibles 04), Diego Simeone (Atlético), Claudio Ranieri (Leicester 16)",
      summary: "Dos bancos compactos de cuatro (defensa y mediocampo en parejas 'twos' por todo el campo) y una dupla complementaria de delanteros que fija a los centrales rivales.",
      pros: "Bloque defensivo de dos líneas de 4 muy difícil de penetrar, laterales siempre respaldados por volantes de banda, fuerza aérea y contragolpes 2v2 letales.",
      cons: "Inferioridad aritmética 2v3 o 2v4 en el medio ante trivotes o rombos, falta de escalonamiento (un pase filtrado rompe la línea de 4) y gran desgaste de los interiores de banda.",
      counterTip: "Supera sus 2 mediocentros con un 4-4-2 en rombo, 3-5-2 o 4-3-3, o construye con 3 centrales para tener 3v2 ante sus dos puntas.",
      coords: [
        [0.06, 0.50],
        [0.23, 0.16], [0.21, 0.38], [0.21, 0.62], [0.23, 0.84],
        [0.48, 0.15], [0.45, 0.38], [0.45, 0.62], [0.48, 0.85],
        [0.75, 0.36], [0.75, 0.64]
      ],
      coordsAttack: [
        [0.07, 0.50],
        [0.37, 0.14], [0.25, 0.38], [0.25, 0.62], [0.37, 0.86],
        [0.69, 0.16], [0.55, 0.38], [0.47, 0.62], [0.69, 0.84],
        [0.81, 0.38], [0.74, 0.60]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.19, 0.19], [0.18, 0.39], [0.18, 0.61], [0.19, 0.81],
        [0.34, 0.19], [0.34, 0.39], [0.34, 0.61], [0.34, 0.81],
        [0.52, 0.39], [0.52, 0.61]
      ]
    },
    "4-4-2-rombo": {
      label: "4-4-2 en Rombo / Diamante (Allegri · Klopp · Potter)",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "MED", "DEL", "DEL"],
      flexSlots: { 8: ["MED", "DEL"] },
      roles: ["ARQ", "LD-OF", "DFC", "DFC", "LI-OF", "PIV #6", "INT #8", "INT #8", "MP #10", "DC-AB", "DC-AB"],
      rows: [[9, 10], [8], [6, 7], [5], [1, 2, 3, 4], [0]],
      wingbackSlots: [1, 4],
      morphAttackLabel: "2-1-4-1-2 (Zona 14 + Split Strikers)",
      morphDefendLabel: "4-1-2-1-2 Trampa Central",
      strongVs: ["4-4-2", "4-3-3", "4-2-3-1"],
      weakVs: ["3-5-2", "3-4-3", "3-4-2-1"],
      coaches: "Mário Zagallo / Nobby Stiles (orígenes 62-66), Massimiliano Allegri (Juventus con Vidal de #10 y Pirlo de #6), Jürgen Klopp (Liverpool con Firmino), Graham Potter (Brighton)",
      summary: "Cuatro defensas con laterales profundos y un mediocampo en diamante: pivote #6 en la base, dos interiores #8 box-to-box y un enganche #10 amenazando la Zona 14 detrás de dos delanteros que se abren ('split strikers').",
      pros: "Superioridad 4v2 o 4v3 en el centro ante casi cualquier formación, trampa de presión de afuera hacia adentro y libertad total para el #10 en Zona 14.",
      cons: "Carece de amplitud natural en ataque (depende del pulmón de sus laterales ofensivos) y sufre 2v1 en contra contra carrileros y extremos rivales.",
      counterTip: "Explota las bandas con carrileros o extremos + laterales (3-5-2, 3-4-3 o 3-4-2-1) creando superioridad 2v1 contra sus laterales solitarios.",
      coords: [
        [0.06, 0.50],
        [0.24, 0.14], [0.20, 0.38], [0.20, 0.62], [0.24, 0.86],
        [0.34, 0.50],
        [0.48, 0.30], [0.48, 0.70],
        [0.62, 0.50],
        [0.76, 0.34], [0.76, 0.66]
      ],
      coordsAttack: [
        [0.07, 0.50],
        [0.58, 0.09], [0.25, 0.37], [0.25, 0.63], [0.58, 0.91],
        [0.37, 0.50],
        [0.57, 0.31], [0.57, 0.69],
        [0.70, 0.50],
        [0.79, 0.25], [0.79, 0.75]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.19, 0.17], [0.18, 0.39], [0.18, 0.61], [0.19, 0.83],
        [0.29, 0.50],
        [0.39, 0.33], [0.39, 0.67],
        [0.49, 0.50],
        [0.59, 0.35], [0.59, 0.65]
      ]
    },
    "5-3-2": {
      label: "5-3-2 Muralla Defensiva",
      slots: ["ARQ", "DEF", "DEF", "DEF", "DEF", "DEF", "MED", "MED", "MED", "DEL", "DEL"],
      roles: ["ARQ", "LTD", "DFC", "LIB", "DFC", "LTI", "MC", "PIV", "MC", "DC", "DC"],
      rows: [[9, 10], [6, 7, 8], [1, 2, 3, 4, 5], [0]],
      morphAttackLabel: "3-5-2 Contragolpe",
      morphDefendLabel: "5-3-2 Cerrojo",
      strongVs: [],
      weakVs: ["4-3-3", "4-2-3-1", "3-4-1-2"],
      coaches: "Bloques bajos clásicos de resistencia y contragolpe directo",
      summary: "Cinco defensores permanentes cerrando el área propia, tres volantes de contención/apoyo y dos puntas lanzados al espacio.",
      pros: "Máxima densidad frente al área propia contra centros y ataques frontales.",
      cons: "Cede la iniciativa en las bandas altas y sufre ante posesiones pacientes con extremos o enganches.",
      counterTip: "Ábrelo con un 4-3-3 o filtra pases entre líneas con el enganche de un 4-2-3-1 o 3-4-1-2.",
      coords: [
        [0.06, 0.50],
        [0.25, 0.12], [0.21, 0.31], [0.19, 0.50], [0.21, 0.69], [0.25, 0.88],
        [0.46, 0.26], [0.43, 0.50], [0.46, 0.74],
        [0.73, 0.36], [0.73, 0.64]
      ],
      coordsAttack: [
        [0.06, 0.50],
        [0.44, 0.12], [0.24, 0.31], [0.22, 0.50], [0.24, 0.69], [0.44, 0.88],
        [0.54, 0.28], [0.47, 0.50], [0.54, 0.72],
        [0.78, 0.37], [0.78, 0.63]
      ],
      coordsDefend: [
        [0.05, 0.50],
        [0.19, 0.13], [0.17, 0.32], [0.16, 0.50], [0.17, 0.68], [0.19, 0.87],
        [0.34, 0.28], [0.31, 0.50], [0.34, 0.72],
        [0.54, 0.38], [0.54, 0.62]
      ]
    }
  };

  const STYLES = {
    press:      { id: "press",      name: "🔥 Presión Alta",        beats: "possession", losesTo: "counter",    staminaCost: 13, linePush: +0.07, hint: "Ahoga a rivales de Posesión; vulnerable al Contragolpe." },
    possession: { id: "possession", name: "🧭 Posesión y Toque",    beats: "lowblock",   losesTo: "press",      staminaCost: 9,  linePush: +0.03, hint: "Abre rivales en Bloque Bajo; sufre ante Presión Alta." },
    lowblock:   { id: "lowblock",   name: "🛡️ Bloque Bajo y Orden", beats: "counter",    losesTo: "possession", staminaCost: 8,  linePush: -0.06, hint: "Anula el Contragolpe rival; cede terreno ante Posesión." },
    counter:    { id: "counter",    name: "⚡ Contragolpe Directo", beats: "press",      losesTo: "lowblock",   staminaCost: 10, linePush: -0.02, hint: "Letal contra Presión Alta; le cuesta ante Bloque Bajo." }
  };

  const MENTALITIES = {
    cautious:  { id: "cautious",  name: "🛡️ Cautelosa",   atkMod: -1.4, defMod: +2.6 },
    balanced:  { id: "balanced",  name: "⚖️ Equilibrada", atkMod: +0.6, defMod: +0.8 },
    attacking: { id: "attacking", name: "⚔️ Ofensiva",    atkMod: +2.8, defMod: -1.5 }
  };

  const PEP_TALKS = {
    calm:    { id: "calm",    name: "🧠 'Orden táctico y concentración los 90 minutos'" },
    passion: { id: "passion", name: "❤️ '¡Jueguen por esta camiseta y nuestra gente!'" },
    demand:  { id: "demand",  name: "🔥 '¡Salgan a presionar y ganar desde el minuto 1!'" }
  };

  function slotAcceptsPos(spec, slotIdx, playerPos) {
    if (spec.flexSlots && spec.flexSlots[slotIdx]) {
      return spec.flexSlots[slotIdx].includes(playerPos);
    }
    return spec.slots[slotIdx] === playerPos;
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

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

  // ==========================================================================
  // ANIMADOR 2D DE CANCHA CON 22 FICHITAS Y BALÓN EN TIEMPO REAL (~32s a 1x)
  // ==========================================================================
  class Match2DPitchSimulator {
    constructor(canvas, report, homeClub, awayClub, onFinish) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.rep = report;
      this.homeClub = homeClub;
      this.awayClub = awayClub;
      this.onFinish = onFinish;

      this.speed = 1; // 1x (~32 seg por partido), 2x (~16 seg), 4x (~8 seg)
      this.matchMin = 0; // 0 .. 90
      this.stopped = false;
      this.lastTs = performance.now();

      // Colores de fichitas evitando choque cromático
      this.homeKit = window.getClubKitColors ? window.getClubKitColors(homeClub.name) : { primary: '#e11d48', secondary: '#ffffff', text: '#ffffff' };
      this.awayKit = window.getClubKitColors ? window.getClubKitColors(awayClub.name) : { primary: '#2563eb', secondary: '#facc15', text: '#ffffff' };
      if (this.homeKit.primary.toLowerCase() === this.awayKit.primary.toLowerCase()) {
        this.awayKit = {
          primary: this.awayKit.secondary !== this.homeKit.primary ? this.awayKit.secondary : '#facc15',
          secondary: '#0f172a',
          text: '#0f172a'
        };
      }

      this.homeSpec = FORMATIONS[homeClub.formation] || FORMATIONS['4-3-3'];
      this.awaySpec = FORMATIONS[awayClub.formation] || FORMATIONS['4-3-3'];
      const hCoords = this.homeSpec.coords;
      const aCoords = this.awaySpec.coords;
      const hAtk = this.homeSpec.coordsAttack || hCoords;
      const hDef = this.homeSpec.coordsDefend || hCoords;
      const aAtk = this.awaySpec.coordsAttack || aCoords;
      const aDef = this.awaySpec.coordsDefend || aCoords;
      const hPush = STYLES[homeClub.style]?.linePush || 0;
      const aPush = STYLES[awayClub.style]?.linePush || 0;

      const clampX = (v) => Math.min(0.88, Math.max(0.14, v));

      this.homeTokens = homeClub.roster.slice(0, 11).map((p, i) => ({
        num: i + 1,
        name: p.name.split(' ').slice(-1)[0],
        pos: p.pos,
        role: (this.homeSpec.roles && this.homeSpec.roles[i]) || p.pos,
        baseX: i === 0 ? hCoords[i][0] : clampX(hCoords[i][0] + hPush),
        baseY: hCoords[i][1],
        atkX: i === 0 ? hAtk[i][0] : clampX(hAtk[i][0] + hPush * 0.8),
        atkY: hAtk[i][1],
        defX: i === 0 ? hDef[i][0] : clampX(hDef[i][0] + hPush * 0.5),
        defY: hDef[i][1],
        x: hCoords[i][0],
        y: hCoords[i][1],
        phase: Math.random() * Math.PI * 2
      }));

      this.awayTokens = awayClub.roster.slice(0, 11).map((p, i) => ({
        num: i + 1,
        name: p.name.split(' ').slice(-1)[0],
        pos: p.pos,
        role: (this.awaySpec.roles && this.awaySpec.roles[i]) || p.pos,
        baseX: i === 0 ? 1 - aCoords[i][0] : clampX(1 - (aCoords[i][0] + aPush)),
        baseY: 1 - aCoords[i][1],
        atkX: i === 0 ? 1 - aAtk[i][0] : clampX(1 - (aAtk[i][0] + aPush * 0.8)),
        atkY: 1 - aAtk[i][1],
        defX: i === 0 ? 1 - aDef[i][0] : clampX(1 - (aDef[i][0] + aPush * 0.5)),
        defY: 1 - aDef[i][1],
        x: 1 - aCoords[i][0],
        y: 1 - aCoords[i][1],
        phase: Math.random() * Math.PI * 2
      }));

      this.ball = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
      this.possTeam = 'home';
      this.carrierIdx = 6;
      this.passCooldown = 0;
      this.bannerText = '⚽ ¡PITAZO INICIAL!';
      this.bannerColor = '#38bdf8';
      this.bannerTimer = 1.8;
      this.triggeredEvents = new Set();

      this.setupHiDPI();
      this.frameLoop = this.frameLoop.bind(this);
      requestAnimationFrame(this.frameLoop);
    }

    setupHiDPI() {
      const dpr = window.devicePixelRatio || 1;
      const w = 620;
      const h = 360;
      this.w = w;
      this.h = h;
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.canvas.style.width = '100%';
      this.canvas.style.height = 'auto';
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    setSpeed(mult) {
      this.speed = mult;
    }

    skipToEnd() {
      this.stopped = true;
      this.onFinish();
    }

    updateSimulation(dt) {
      // A 1x: 90 minutos duran ~32 segundos => 2.8125 minutos de partido por segundo real
      const prevMin = this.matchMin;
      this.matchMin = Math.min(90, this.matchMin + dt * 2.82 * this.speed);

      if (this.bannerTimer > 0) {
        this.bannerTimer = Math.max(0, this.bannerTimer - dt);
      }

      // Verificar si hay un evento programado cerca o recién alcanzado
      const upcomingEvent = this.rep.timeline.find(
        (ev, idx) => !this.triggeredEvents.has(idx) && ev.min <= this.matchMin + 2.4 && ev.min >= this.matchMin - 0.5
      );

      // Disparar evento exacto al cruzar su minuto
      this.rep.timeline.forEach((ev, idx) => {
        if (!this.triggeredEvents.has(idx) && this.matchMin >= ev.min) {
          this.triggeredEvents.add(idx);
          if (ev.type === 'goal') {
            if (window.stadiumAudio) window.stadiumAudio.goal();
            this.bannerText = ev.text;
            this.bannerColor = '#10b981';
            this.bannerTimer = 2.6;
            // Balón dentro del arco rival
            this.ball.x = ev.side === 'home' ? 0.985 : 0.015;
            this.ball.y = 0.46 + Math.random() * 0.08;
            this.ball.tx = this.ball.x;
            this.ball.ty = this.ball.y;
          } else if (ev.type === 'save') {
            this.bannerText = ev.text;
            this.bannerColor = '#facc15';
            this.bannerTimer = 1.8;
          } else if (ev.type === 'sub') {
            this.bannerText = '🔄 65\' Triple Cambio Automático';
            this.bannerColor = '#38bdf8';
            this.bannerTimer = 2.0;
          } else if (ev.type === 'pens') {
            if (window.stadiumAudio) window.stadiumAudio.goal();
            this.bannerText = ev.text;
            this.bannerColor = '#f59e0b';
            this.bannerTimer = 2.8;
          }
          // Actualizar marcador y log lateral en DOM
          this.syncDomHud();
        }
      });

      if (Math.floor(prevMin) !== Math.floor(this.matchMin)) {
        this.syncDomHud();
      }

      // Movimiento táctico del balón
      this.passCooldown -= dt * this.speed;
      if (upcomingEvent && upcomingEvent.type === 'goal') {
        // Armar jugada de ataque hacia el arco correspondiente
        this.possTeam = upcomingEvent.side;
        const attackers = this.possTeam === 'home' ? this.homeTokens : this.awayTokens;
        this.carrierIdx = 8 + (upcomingEvent.min % 3); // uno de los atacantes
        const striker = attackers[Math.min(10, this.carrierIdx)];
        this.ball.tx = this.possTeam === 'home' ? 0.88 : 0.12;
        this.ball.ty = striker ? striker.y : 0.5;
      } else if (this.passCooldown <= 0 && this.bannerColor !== '#10b981') {
        this.passCooldown = 0.65 + Math.random() * 0.55;
        // Cambiar posesión según porcentaje real del partido
        if (Math.random() < 0.28) {
          this.possTeam = Math.random() * 100 < this.rep.possHome ? 'home' : 'away';
        }
        // Elegir nuevo receptor de pase (evitando arquero casi siempre)
        const pool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        this.carrierIdx = pool[Math.floor(Math.random() * pool.length)];
      }

      const activeTeam = this.possTeam === 'home' ? this.homeTokens : this.awayTokens;
      const carrier = activeTeam[this.carrierIdx] || activeTeam[6];

      if (!(this.bannerTimer > 1.4 && this.bannerColor === '#10b981')) {
        this.ball.tx = carrier.x + (this.possTeam === 'home' ? 0.018 : -0.018);
        this.ball.ty = carrier.y;
      }

      const ballLerp = Math.min(1, dt * 6.5 * this.speed);
      this.ball.x += (this.ball.tx - this.ball.x) * ballLerp;
      this.ball.y += (this.ball.ty - this.ball.y) * ballLerp;

      // Mover las 22 fichitas con desplazamiento colectivo hacia la zona del balón
      const shiftX = (this.ball.x - 0.5) * 0.24;
      const shiftY = (this.ball.y - 0.5) * 0.18;
      const tNow = performance.now() * 0.0025;

      const moveTokens = (tokens, isHome) => {
        tokens.forEach((tk, idx) => {
          if (idx === 0) {
            // Arquero sigue la coordenada Y del balón cerca de su línea
            const gkTargetX = isHome ? 0.045 : 0.955;
            const gkTargetY = Math.min(0.58, Math.max(0.42, 0.5 + (this.ball.y - 0.5) * 0.35));
            tk.x += (gkTargetX - tk.x) * Math.min(1, dt * 5 * this.speed);
            tk.y += (gkTargetY - tk.y) * Math.min(1, dt * 5 * this.speed);
            return;
          }

          const hasBallTeam = (isHome && this.possTeam === 'home') || (!isHome && this.possTeam === 'away');
          // Mutación táctica real con balón (ej. 4-1-4-1 -> 4-3-3, 3-5-2 -> 3-2-5, 3-4-3 -> 3-2-5)
          // y sin balón (ej. 4-1-4-1 -> 4-5-1, 3-5-2 -> 5-3-2, 3-4-3 -> 5-4-1)
          const shapeX = hasBallTeam ? tk.atkX : tk.defX;
          const shapeY = hasBallTeam ? tk.atkY : tk.defY;
          const wobbleX = Math.cos(tNow + tk.phase) * 0.015;
          const wobbleY = Math.sin(tNow * 1.2 + tk.phase) * 0.019;

          let tx = Math.min(0.93, Math.max(0.07, shapeX + shiftX * 0.85 + wobbleX));
          let ty = Math.min(0.92, Math.max(0.08, shapeY + shiftY * 0.82 + wobbleY));

          // Si es el portador o presionador cercano, acercarse más a la jugada
          if (hasBallTeam && idx === this.carrierIdx) {
            tx = Math.min(0.92, Math.max(0.08, tx + (isHome ? 0.035 : -0.035)));
          }

          const pLerp = Math.min(1, dt * 2.8 * this.speed);
          tk.x += (tx - tk.x) * pLerp;
          tk.y += (ty - tk.y) * pLerp;
        });
      };

      moveTokens(this.homeTokens, true);
      moveTokens(this.awayTokens, false);
    }

    syncDomHud() {
      const minEl = document.getElementById('fm2dClock');
      const scoreEl = document.getElementById('fm2dScore');
      const logEl = document.getElementById('fm2dLog');
      if (!minEl || !scoreEl || !logEl) return;

      const curMin = Math.floor(this.matchMin);
      minEl.textContent = curMin >= 90 ? "FINAL 90'" : `${curMin}'`;

      const eventsSoFar = this.rep.timeline.filter((_, idx) => this.triggeredEvents.has(idx));
      const hNow = eventsSoFar.filter((e) => e.type === 'goal' && e.side === 'home').length;
      const aNow = eventsSoFar.filter((e) => e.type === 'goal' && e.side === 'away').length;
      scoreEl.textContent = `${hNow} - ${aNow}`;

      logEl.innerHTML =
        eventsSoFar.length > 0
          ? [...eventsSoFar]
              .reverse()
              .map((ev) => `<div class="fm-log-line">${escapeHtml(ev.text)}</div>`)
              .join('')
          : `<div class="fm-log-line muted">⚽ Balón en disputa · Posesión ${this.rep.possHome}% - ${this.rep.possAway}%</div>`;
    }

    drawPitch() {
      const ctx = this.ctx;
      const W = this.w;
      const H = this.h;
      const pad = 18;
      const pw = W - pad * 2;
      const ph = H - pad * 2;

      // Franjas de césped
      const stripes = 10;
      for (let i = 0; i < stripes; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#065f46' : '#047857';
        ctx.fillRect(pad + (pw / stripes) * i, pad, pw / stripes + 1, ph);
      }

      // Borde exterior oscuro
      ctx.fillStyle = '#052e16';
      ctx.fillRect(0, 0, W, pad);
      ctx.fillRect(0, H - pad, W, pad);
      ctx.fillRect(0, 0, pad, H);
      ctx.fillRect(W - pad, 0, pad, H);

      // Líneas de cal
      ctx.strokeStyle = 'rgba(255,255,255,0.78)';
      ctx.lineWidth = 2;
      ctx.strokeRect(pad, pad, pw, ph);

      // Línea media y círculo central
      ctx.beginPath();
      ctx.moveTo(W / 2, pad);
      ctx.lineTo(W / 2, H - pad);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 42, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 3, 0, Math.PI * 2);
      ctx.fill();

      // Áreas grandes y chicas
      const areaW = 86;
      const areaH = 176;
      const smallW = 32;
      const smallH = 88;
      ctx.strokeRect(pad, (H - areaH) / 2, areaW, areaH);
      ctx.strokeRect(W - pad - areaW, (H - areaH) / 2, areaW, areaH);
      ctx.strokeRect(pad, (H - smallH) / 2, smallW, smallH);
      ctx.strokeRect(W - pad - smallW, (H - smallH) / 2, smallW, smallH);

      // Arcos
      const goalH = 52;
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(pad - 10, (H - goalH) / 2, 10, goalH);
      ctx.fillRect(W - pad, (H - goalH) / 2, 10, goalH);
      ctx.strokeRect(pad - 10, (H - goalH) / 2, 10, goalH);
      ctx.strokeRect(W - pad, (H - goalH) / 2, 10, goalH);

      // Función auxiliar para convertir 0..1 a píxeles
      const toX = (nx) => pad + nx * pw;
      const toY = (ny) => pad + ny * ph;

      // Dibujar las 22 fichitas
      const drawToken = (tk, kit, isCarrier) => {
        const cx = toX(tk.x);
        const cy = toY(tk.y);

        // Sombra
        ctx.fillStyle = 'rgba(0,0,0,0.38)';
        ctx.beginPath();
        ctx.ellipse(cx, cy + 9, 10, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Halo si lleva la pelota
        if (isCarrier) {
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, 14, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Cuerpo de la fichita
        ctx.fillStyle = kit.primary;
        ctx.beginPath();
        ctx.arc(cx, cy, 10.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.lineWidth = 2.2;
        ctx.strokeStyle = kit.secondary || '#ffffff';
        ctx.stroke();

        // Número de dorsal
        ctx.fillStyle = kit.text;
        ctx.font = 'bold 9.5px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(tk.num), cx, cy + 0.5);

        // Apellido sobre el jugador activo
        if (isCarrier) {
          ctx.fillStyle = 'rgba(7,11,20,0.82)';
          const tw = ctx.measureText(tk.name).width + 10;
          ctx.fillRect(cx - tw / 2, cy - 25, tw, 13);
          ctx.fillStyle = '#fde047';
          ctx.font = 'bold 9px Arial, sans-serif';
          ctx.fillText(tk.name, cx, cy - 18.5);
        }
      };

      this.homeTokens.forEach((tk, i) => drawToken(tk, this.homeKit, this.possTeam === 'home' && this.carrierIdx === i));
      this.awayTokens.forEach((tk, i) => drawToken(tk, this.awayKit, this.possTeam === 'away' && this.carrierIdx === i));

      // Dibujar Balón
      const bx = toX(this.ball.x);
      const by = toY(this.ball.y);
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.beginPath();
      ctx.arc(bx + 1.5, by + 3, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(bx, by, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Barra HUD inferior de mutación táctica en vivo (Con Balón vs Sin Balón)
      ctx.save();
      const homeHas = this.possTeam === 'home';
      const hShapeTxt = homeHas
        ? `${this.homeClub.formation} → ${this.homeSpec.morphAttackLabel || this.homeClub.formation} (Con balón)`
        : `${this.homeClub.formation} → ${this.homeSpec.morphDefendLabel || this.homeClub.formation} (Sin balón)`;
      const aShapeTxt = !homeHas
        ? `${this.awayClub.formation} → ${this.awaySpec.morphAttackLabel || this.awayClub.formation} (Con balón)`
        : `${this.awayClub.formation} → ${this.awaySpec.morphDefendLabel || this.awayClub.formation} (Sin balón)`;

      ctx.fillStyle = 'rgba(5, 12, 24, 0.84)';
      ctx.fillRect(pad + 4, H - pad - 20, pw - 8, 17);
      ctx.font = 'bold 9.5px system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillStyle = homeHas ? '#6ee7b7' : '#cbd5e1';
      ctx.fillText(`📋 ${this.homeClub.name.slice(0, 14)}: ${hShapeTxt}`, pad + 10, H - pad - 11);
      ctx.textAlign = 'right';
      ctx.fillStyle = !homeHas ? '#6ee7b7' : '#cbd5e1';
      ctx.fillText(`${this.awayClub.name.slice(0, 14)}: ${aShapeTxt}`, W - pad - 10, H - pad - 11);
      ctx.restore();

      // Banner de evento (GOL / ATAJADA / CAMBIOS)
      if (this.bannerTimer > 0 && this.bannerText) {
        ctx.save();
        ctx.fillStyle = 'rgba(7, 11, 20, 0.88)';
        ctx.strokeStyle = this.bannerColor;
        ctx.lineWidth = 2;
        const bw = Math.min(pw - 30, 440);
        const bx0 = (W - bw) / 2;
        ctx.fillRect(bx0, 26, bw, 32);
        ctx.strokeRect(bx0, 26, bw, 32);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12.5px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.bannerText.slice(0, 58), W / 2, 42);
        ctx.restore();
      }
    }

    frameLoop(now) {
      if (this.stopped) return;
      const dt = Math.min(0.08, (now - this.lastTs) / 1000);
      this.lastTs = now;

      this.updateSimulation(dt);
      this.drawPitch();

      if (this.matchMin >= 90 && this.bannerTimer <= 0.1) {
        this.stopped = true;
        this.onFinish();
        return;
      }
      requestAnimationFrame(this.frameLoop);
    }
  }

  // ==========================================================================
  // CLASE PRINCIPAL FOOTBALL MANAGER CHILE 2026
  // ==========================================================================
  class FootballManagerChile {
    constructor() {
      this.career = this.loadCareer();
      this.selectedLeaguePicker = 'primera';
      this.swapSourceIndex = null;
      this.activePitchSim = null;
      this.subTab = 'standings';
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
      if (this.career) localStorage.setItem(SAVE_KEY, JSON.stringify(this.career));
      else localStorage.removeItem(SAVE_KEY);
    }

    autoPickBestXI(roster, formationKey) {
      const spec = FORMATIONS[formationKey] || FORMATIONS['4-3-3'];
      const slots = spec.slots;
      const wbSet = new Set(spec.wingbackSlots || []);
      const pool = roster.map((p, i) => ({ ...p, origIdx: i }));
      const chosenIds = new Set();
      const starters = [];

      slots.forEach((neededPos, slotIdx) => {
        const isWingback = wbSet.has(slotIdx);
        const candidates = pool
          .filter((p) => !chosenIds.has(p.uid))
          .sort((a, b) => {
            const aExact = a.pos === neededPos ? 14 : slotAcceptsPos(spec, slotIdx, a.pos) ? 10 : (neededPos !== 'ARQ' && a.pos !== 'ARQ' ? 0 : -35);
            const bExact = b.pos === neededPos ? 14 : slotAcceptsPos(spec, slotIdx, b.pos) ? 10 : (neededPos !== 'ARQ' && b.pos !== 'ARQ' ? 0 : -35);
            // Para carrileros (3-5-2 / 3-4-3 / 3-4-2-1), priorizar aún más la energía disponible
            const stamWeight = isWingback ? 0.50 : 0.35;
            const aScore = a.ovr * ((1 - stamWeight) + (a.stamina / 100) * stamWeight) + aExact;
            const bScore = b.ovr * ((1 - stamWeight) + (b.stamina / 100) * stamWeight) + bExact;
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
      if (this.activePitchSim) {
        this.activePitchSim.stopped = true;
        this.activePitchSim = null;
      }
      const clubsRaw = FM_DB[divisionKey];
      const clubs = {};
      const table = {};

      clubsRaw.forEach((c) => {
        let roster = c.players.map(([name, pos, ovr, meta], idx) => ({
          uid: `${c.id}_${idx}`,
          name,
          pos,
          ovr,
          meta: meta || null,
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
        round: 0,
        phase: 'regular', // 'regular' | 'playoffs' | 'finished'
        playoffs: null,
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

    evaluateTeamMatchStrength(club, opponent, isHome, isUser) {
      const myForm = FORMATIONS[club.formation] || FORMATIONS['4-3-3'];
      const oppForm = FORMATIONS[opponent.formation] || FORMATIONS['4-3-3'];
      const slots = myForm.slots;
      const starters = club.roster.slice(0, 11);

      let sumEff = 0;
      let outOfPosCount = 0;
      let tiredCount = 0;

      starters.forEach((p, idx) => {
        const slotPos = slots[idx];
        const stamFactor = p.stamina >= 75
          ? 0.96 + (p.stamina - 75) * 0.0024
          : 0.72 + (p.stamina / 75) * 0.24;
        if (p.stamina < 72) tiredCount++;

        let posMod = 0;
        if (!slotAcceptsPos(myForm, idx, p.pos)) {
          outOfPosCount++;
          posMod = (p.pos === 'ARQ' || slotPos === 'ARQ') ? -14 : -4.5;
        }
        sumEff += p.ovr * stamFactor + posMod;
      });

      const baseXI = sumEff / 11;
      const myStyle = STYLES[club.style] || STYLES.possession;
      const oppStyle = STYLES[opponent.style] || STYLES.possession;
      let tacticBonus = 0;
      const reasons = [];

      // 1. Duelo de Estilos Tácticos
      if (myStyle.beats === opponent.style) {
        tacticBonus += isUser ? 3.8 : 2.6;
        reasons.push(`Tu ${myStyle.name} superó su ${oppStyle.name}`);
      } else if (myStyle.losesTo === opponent.style) {
        tacticBonus -= 2.4;
        reasons.push(`Su ${oppStyle.name} incomodó tu ${myStyle.name}`);
      }

      // 2. Duelo de Sistemas / Pizarra (4-1-4-1, 3-5-2, 3-4-3, etc.)
      let formAtkMod = 0;
      let formDefMod = 0;
      if ((myForm.strongVs || []).includes(opponent.formation)) {
        const fBoost = isUser ? 2.1 : 1.4;
        formAtkMod += fBoost;
        formDefMod += fBoost * 0.85;
        reasons.push(`Ventaja de pizarra: tu ${club.formation} neutralizó su ${opponent.formation}`);
      } else if ((myForm.weakVs || []).includes(opponent.formation)) {
        formAtkMod -= 1.3;
        formDefMod -= 1.3;
        reasons.push(`Su dibujo ${opponent.formation} explotó espacios de tu ${club.formation}`);
      }

      // 3. Roles específicos de cada sistema según manuales tácticos:
      // - 4-1-4-1: Pivote único (#6 en slot 5) blinda entrelíneas; único #9 (slot 10) requiere apoyo si juega cauteloso
      if (club.formation === '4-1-4-1') {
        const pivot = starters[5];
        const lone9 = starters[10];
        if (pivot && pivot.pos === 'MED' && pivot.stamina >= 74) {
          formDefMod += 1.5 + Math.max(0, (pivot.ovr - 75) * 0.14);
        }
        if (club.mentality === 'cautious' && club.style === 'lowblock') {
          formAtkMod -= 0.9; // delantero solitario más aislado
        } else if (lone9 && lone9.ovr >= 78) {
          formAtkMod += 0.9; // 9 capaz de aguantar de espaldas y activar el 4-3-3
        }
      }

      // - 3-5-2 / 3-1-4-2 / 3-4-1-2: Superioridad 3v2 central, pero exige carrileros frescos
      if (myForm.wingbackSlots && !['3-4-3', '3-4-3-rombo', '4-4-2', '4-4-2-rombo'].includes(club.formation)) {
        const wbs = myForm.wingbackSlots.map((i) => starters[i]).filter(Boolean);
        const avgWbStam = wbs.reduce((s, p) => s + p.stamina, 0) / Math.max(1, wbs.length);
        if (avgWbStam >= 80) {
          formAtkMod += 1.1;
          formDefMod += 0.8;
        } else if (avgWbStam < 72) {
          formDefMod -= 1.6;
          reasons.push(`Carrileros fatigados dejaron pasillos libres por las bandas`);
        }
      }

      // - 4-4-2 Clásico: Dos bancos de 4 muy eficientes en Contragolpe (Leicester) o Bloque Bajo/Presión (Simeone/Sacchi)
      if (club.formation === '4-4-2') {
        if (club.style === 'counter' || club.style === 'lowblock') {
          formDefMod += 1.3;
          formAtkMod += 0.9;
        } else if (club.style === 'possession') {
          formAtkMod -= 0.7; // líneas planas dificultan ángulos de posesión
        }
        const wideMids = [starters[5], starters[8]].filter(Boolean);
        const avgWmStam = wideMids.reduce((s, p) => s + p.stamina, 0) / Math.max(1, wideMids.length);
        if (avgWmStam < 72) {
          formDefMod -= 1.1;
          reasons.push(`Tus interiores de banda acusaron el desgaste del 4-4-2`);
        }
      }

      // - 4-4-2 en Rombo: Sobrecarga 4v2/4v3 central y amenaza Zona 14 con el #10, pero exige laterales frescos para dar amplitud
      if (club.formation === '4-4-2-rombo') {
        const ten = starters[8];
        const pivot = starters[5];
        if (ten && ten.ovr >= 77) formAtkMod += 1.25;
        if (pivot && pivot.ovr >= 76) formDefMod += 0.8;
        const fbs = [starters[1], starters[4]].filter(Boolean);
        const avgFbStam = fbs.reduce((s, p) => s + p.stamina, 0) / Math.max(1, fbs.length);
        if (avgFbStam < 72) {
          formDefMod -= 1.4;
          reasons.push(`Laterales cansados sufrieron el 2v1 por fuera en tu 4-4-2 en rombo`);
        }
      }

      // - 3-4-3 / 3-4-3-rombo: Frente ofensivo masivo de 5 jugadores y amplitud en 2 niveles
      if (club.formation === '3-4-3' || club.formation === '3-4-3-rombo') {
        formAtkMod += 1.5;
        const dp = (myForm.doublePivotSlots || [5, 7]).map((i) => starters[i]).filter(Boolean);
        const avgDpStam = dp.reduce((s, p) => s + p.stamina, 0) / Math.max(1, dp.length);
        if (avgDpStam < 73) {
          formDefMod -= 1.5;
          reasons.push(`Tu mediocampo sufrió las transiciones amplias del ${club.formation}`);
        } else {
          formDefMod += 0.5;
        }
      }

      // - 3-4-2-1 (Xabi Alonso / Conte / Rodgers): Doble #10 en pasillos interiores + doble pivote ancla contra contras
      if (club.formation === '3-4-2-1') {
        const tens = [starters[8], starters[9]].filter(Boolean);
        const avgTenOvr = tens.reduce((s, p) => s + p.ovr, 0) / Math.max(1, tens.length);
        if (avgTenOvr >= 77) formAtkMod += 1.25;
        if (opponent.style === 'counter') formDefMod += 1.1; // doble pivote ancla frena transiciones centrales
        if (opponent.style === 'lowblock' && club.mentality === 'cautious') formAtkMod -= 0.8; // congestión central
      }

      // - 3-2-4-1 (Guardiola / Arteta / Postecoglou): Cuadrado central domina posesión y presión tras pérdida
      if (club.formation === '3-2-4-1') {
        if (club.style === 'possession' || club.style === 'press') {
          formAtkMod += 1.2;
          formDefMod += 0.9;
        }
        const inv = starters[4];
        if (inv && inv.stamina < 72) formDefMod -= 1.1;
      }

      // - 4-2-3-1 / 4-2-3-1-flick: Doble pivote + #10 creativo; línea alta de Flick potencia ataque pero exige presión alta
      if (club.formation === '4-2-3-1' || club.formation === '4-2-3-1-flick') {
        const ten = starters[8];
        if (ten && ten.ovr >= 78) formAtkMod += 1.1;
        if (club.formation === '4-2-3-1-flick') {
          formAtkMod += 1.5;
          if (club.style === 'press') {
            formDefMod += 0.9; // línea alta sincronizada con presión arriba
          } else if (opponent.style === 'counter') {
            formDefMod -= 1.6; // línea adelantada sin presión expone 50m a la espalda
            reasons.push(`Tu línea adelantada sin presión intensa sufrió pases a la espalda`);
          }
        }
      }

      // - 4-3-3 / 4-3-3-falso9: Triángulos de posesión, pivote #6 y extremos/falso 9
      if (club.formation === '4-3-3' || club.formation === '4-3-3-falso9') {
        const piv = starters[6];
        if (piv && piv.ovr >= 78) formDefMod += 0.9;
        if (club.formation === '4-3-3-falso9' && (club.style === 'press' || club.style === 'possession')) {
          formAtkMod += 1.25;
        }
      }

      let managementBonus = 0;
      if (isUser) {
        if (outOfPosCount === 0 && tiredCount === 0) managementBonus += 2.2;
        if (club.morale >= 82) managementBonus += 1.1;
      }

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
        atkPower: baseXI + tacticBonus + formAtkMod + managementBonus + pepBonus + homeBonus + ment.atkMod,
        defPower: baseXI + tacticBonus * 0.8 + formDefMod + managementBonus + pepBonus * 0.7 + homeBonus + ment.defMod,
        tacticReason: reasons.slice(0, 2).join(' · ')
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

    performAutoSubs(club) {
      const starters = club.roster.slice(0, 11);
      const bench = club.roster.slice(11);
      const subsMade = [];
      const usedBench = new Set();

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

    simulateSingleMatch(homeId, awayId, opts = {}) {
      const isKnockout = Boolean(opts.isKnockout);
      const C = this.career;
      const home = C.clubs[homeId];
      const away = C.clubs[awayId];
      const userIsHome = homeId === C.userClubId;
      const userIsAway = awayId === C.userClubId;

      if (!userIsHome) home.roster = this.autoPickBestXI(home.roster, home.formation);
      if (!userIsAway) away.roster = this.autoPickBestXI(away.roster, away.formation);

      const hEval = this.evaluateTeamMatchStrength(home, away, true, userIsHome);
      const aEval = this.evaluateTeamMatchStrength(away, home, false, userIsAway);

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

      const checkpoints = [11, 24, 38, 53, 65, 75, 86];
      checkpoints.forEach((baseMin) => {
        const min = baseMin + Math.floor(Math.random() * 4);

        if (baseMin === 65) {
          if (userIsHome || userIsAway) {
            const mySubs = userIsHome ? hSubs : aSubs;
            if (mySubs.length > 0) {
              const names = mySubs.map((s) => `${s.in.name} por ${s.out.name}`).join(', ');
              timeline.push({ min: 65, type: 'sub', text: `🔄 65' Cambios automáticos: entran ${names}` });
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
            scorerName: scorer.name,
            text: `⚽ ${min}' ¡GOL de ${home.name}! ${scorer.name} (${hGoals}-${aGoals})`
          });
        } else if (Math.random() < pAwayGoal) {
          aGoals++;
          const scorer = this.pickScorer(aActive);
          scorer.goals = (scorer.goals || 0) + 1;
          timeline.push({
            min,
            type: 'goal',
            side: 'away',
            scorerName: scorer.name,
            text: `⚽ ${min}' ¡GOL de ${away.name}! ${scorer.name} (${hGoals}-${aGoals})`
          });
        } else if ((userIsHome || userIsAway) && Math.random() < 0.35) {
          const gk = (Math.random() < 0.5 ? hActive : aActive)[0];
          timeline.push({
            min,
            type: 'save',
            text: `🧤 ${min}' ¡Atajadón de ${gk.name} para salvar su arco!`
          });
        }
      });

      let winnerId = hGoals > aGoals ? homeId : aGoals > hGoals ? awayId : null;
      let penText = '';

      if (isKnockout && hGoals === aGoals) {
        const hGkOvr = hActive[0]?.ovr || 73;
        const aGkOvr = aActive[0]?.ovr || 73;
        const pHomePen = Math.min(0.66, Math.max(0.34, 0.52 + (hGkOvr - aGkOvr) * 0.015 + (home.morale - away.morale) * 0.002));
        const homeWonPens = Math.random() < pHomePen;
        winnerId = homeWonPens ? homeId : awayId;
        const penPairs = [[4, 3], [5, 4], [4, 2], [5, 3], [6, 5]];
        const [pw, pl] = penPairs[Math.floor(Math.random() * penPairs.length)];
        const penH = homeWonPens ? pw : pl;
        const penA = homeWonPens ? pl : pw;
        penText = `(${penH}-${penA} pen.)`;
        timeline.push({
          min: 90,
          type: 'pens',
          side: homeWonPens ? 'home' : 'away',
          text: `🥅 90+' ¡Definición a penales: clasifica ${homeWonPens ? home.name : away.name} ${penH}-${penA}!`
        });
      }

      if (!isKnockout) {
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
      }

      const applyFatigue = (club, subs, won, drew) => {
        const cost = STYLES[club.style].staminaCost;
        const spec = FORMATIONS[club.formation] || FORMATIONS['4-3-3'];
        const wbSet = new Set(spec.wingbackSlots || []);
        const subbedOutIds = new Set(subs.map((s) => s.out.uid));
        const subbedInIds = new Set(subs.map((s) => s.in.uid));

        club.roster.forEach((p, idx) => {
          if (idx < 11) {
            const wbExtra = wbSet.has(idx) ? 3 : 0;
            const baseDrop = p.pos === 'ARQ' ? 3 : subbedOutIds.has(p.uid) ? Math.round((cost + wbExtra) * 0.65) : cost + wbExtra;
            p.stamina = Math.max(50, p.stamina - baseDrop + Math.floor(Math.random() * 3));
          } else if (subbedInIds.has(p.uid)) {
            p.stamina = Math.min(100, p.stamina + 8);
          } else {
            p.stamina = Math.min(100, p.stamina + 22);
          }
          p.stamina = Math.min(100, p.stamina + 5);
        });

        if (won) club.morale = Math.min(99, club.morale + 6);
        else if (drew) club.morale = Math.min(95, Math.max(60, club.morale + 1));
        else club.morale = Math.max(52, club.morale - 6);
      };

      const homeWonMatch = isKnockout ? winnerId === homeId : hGoals > aGoals;
      const awayWonMatch = isKnockout ? winnerId === awayId : aGoals > hGoals;
      applyFatigue(home, hSubs, homeWonMatch, !isKnockout && hGoals === aGoals);
      applyFatigue(away, aSubs, awayWonMatch, !isKnockout && hGoals === aGoals);

      const possHome = Math.min(68, Math.max(32, Math.round(50 + (home.style === 'possession' ? 7 : home.style === 'lowblock' ? -6 : 0) + (hEval.atkPower - aEval.atkPower) * 0.6)));

      return {
        homeId,
        awayId,
        homeName: home.name,
        awayName: away.name,
        hGoals,
        aGoals,
        isKnockout,
        winnerId,
        winnerName: winnerId ? C.clubs[winnerId]?.name : '',
        penText,
        stageLabel: opts.stageLabel || '',
        possHome,
        possAway: 100 - possHome,
        shotsHome: Math.max(hGoals + 2, Math.round(hLambda * 6.5)),
        shotsAway: Math.max(aGoals + 2, Math.round(aLambda * 6.5)),
        timeline,
        tacticFeedback: userIsHome ? hEval.tacticReason : userIsAway ? aEval.tacticReason : ''
      };
    }

    initPlayoffsPhase() {
      const C = this.career;
      const standings = this.getSortedStandings();
      const seedMap = {};
      standings.forEach((row, idx) => {
        seedMap[row.id] = idx + 1;
      });

      if (C.division === 'primerab') {
        const qualifiedIds = standings.slice(1, 8).map((r) => r.id);
        C.playoffs = {
          title: 'Play-Offs · Liguilla de Ascenso Primera B',
          prizeLabel: '2° Ascenso a Primera División',
          directChampId: standings[0].id,
          directChampName: standings[0].team,
          seedMap,
          qualifiedIds,
          byeSeed2Id: standings[1].id,
          stageIdx: 0,
          stageNames: ['Cuartos de Final Liguilla', 'Semifinales Liguilla', 'Gran Final Liguilla de Ascenso'],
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
        const qualifiedIds = standings.slice(2, 6).map((r) => r.id);
        C.playoffs = {
          title: 'Play-Offs · Liguilla Pre-Libertadores',
          prizeLabel: 'Cupo Chile 3 a CONMEBOL Libertadores',
          directChampId: standings[0].id,
          directChampName: standings[0].team,
          seedMap,
          qualifiedIds,
          byeSeed2Id: null,
          stageIdx: 0,
          stageNames: ['Semifinales Pre-Libertadores', 'Gran Final Pre-Libertadores'],
          currentTies: [
            { home: standings[2].id, away: standings[5].id, label: '3° vs 6°' },
            { home: standings[3].id, away: standings[4].id, label: '4° vs 5°' }
          ],
          roundsHistory: [],
          winnerId: null,
          winnerName: ''
        };
      }

      C.phase = 'playoffs';
      this.fastForwardPlayoffsIfUserIdle();
    }

    advancePlayoffBracketWithResults(stageResults) {
      const C = this.career;
      const P = C.playoffs;
      if (!P) return;

      const stageName = P.stageNames[P.stageIdx] || 'Play-Offs';
      P.roundsHistory.push({
        stageName,
        matches: stageResults.map((r) => ({
          homeId: r.homeId,
          awayId: r.awayId,
          homeName: r.homeName,
          awayName: r.awayName,
          hGoals: r.hGoals,
          aGoals: r.aGoals,
          penText: r.penText || '',
          winnerId: r.winnerId,
          winnerName: r.winnerName
        }))
      });

      const winners = stageResults.map((r) => r.winnerId);

      if (C.division === 'primerab') {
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
        P.winnerName = C.clubs[P.winnerId]?.name || '';
        P.currentTies = [];
        C.phase = 'finished';
        C.finished = true;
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
        P.winnerName = C.clubs[P.winnerId]?.name || '';
        P.currentTies = [];
        C.phase = 'finished';
        C.finished = true;
      }
    }

    fastForwardPlayoffsIfUserIdle() {
      const C = this.career;
      const P = C.playoffs;
      if (!P || C.phase !== 'playoffs') return;

      while (C.phase === 'playoffs' && P.currentTies && P.currentTies.length > 0) {
        const userInCurrentStage = P.currentTies.some((t) => t.home === C.userClubId || t.away === C.userClubId);
        if (userInCurrentStage) break;

        const stLabel = P.stageNames[P.stageIdx] || 'Play-Offs';
        const results = P.currentTies.map((t) =>
          this.simulateSingleMatch(t.home, t.away, { isKnockout: true, stageLabel: stLabel })
        );
        C.lastRoundResults = results;
        this.advancePlayoffBracketWithResults(results);
      }
    }

    playCurrentRound(visual2D = true) {
      if (!this.career || this.career.finished || this.activePitchSim) return;
      const C = this.career;

      if (C.phase === 'playoffs' && C.playoffs) {
        const P = C.playoffs;
        const myTie = (P.currentTies || []).find((t) => t.home === C.userClubId || t.away === C.userClubId);
        if (!myTie) {
          this.fastForwardPlayoffsIfUserIdle();
          this.saveCareer();
          this.render(true);
          return;
        }

        const stLabel = P.stageNames[P.stageIdx] || 'Play-Offs';
        const snapHome = JSON.parse(JSON.stringify(C.clubs[myTie.home]));
        const snapAway = JSON.parse(JSON.stringify(C.clubs[myTie.away]));

        const results = [];
        let userReport = null;

        P.currentTies.forEach((tie) => {
          const rep = this.simulateSingleMatch(tie.home, tie.away, { isKnockout: true, stageLabel: stLabel });
          results.push(rep);
          if (tie.home === C.userClubId || tie.away === C.userClubId) {
            userReport = rep;
          }
        });

        C.lastRoundResults = results;
        C.lastMatchReport = userReport;
        this.advancePlayoffBracketWithResults(results);
        if (C.phase === 'playoffs') {
          this.fastForwardPlayoffsIfUserIdle();
        }
        this.subTab = 'playoffs';
        this.saveCareer();

        if (!visual2D || !userReport) {
          if (window.stadiumAudio) window.stadiumAudio.whistle();
          this.render(true);
          this.celebrateIfChampion();
          return;
        }

        this.launch2DPitchMatch(userReport, snapHome, snapAway);
        return;
      }

      const fixtures = C.schedule[C.round];
      if (!fixtures) return;

      const myFx = fixtures.find((f) => f.home === C.userClubId || f.away === C.userClubId);
      const snapHome = JSON.parse(JSON.stringify(C.clubs[myFx.home]));
      const snapAway = JSON.parse(JSON.stringify(C.clubs[myFx.away]));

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
        this.initPlayoffsPhase();
      }
      this.saveCareer();

      if (!visual2D || !userReport) {
        if (window.stadiumAudio) window.stadiumAudio.whistle();
        this.render(true);
        this.celebrateIfChampion();
        return;
      }

      this.launch2DPitchMatch(userReport, snapHome, snapAway);
    }

    launch2DPitchMatch(rep, homeSnap, awaySnap) {
      if (window.stadiumAudio) window.stadiumAudio.whistle();
      const box = document.getElementById('fmLiveSimBox');
      if (!box) {
        this.render(true);
        return;
      }
      box.classList.remove('hidden');
      box.innerHTML = `
        <div class="fm-sim-header">
          <span class="live-chip" id="fm2dClock">0'</span>
          <div class="fm-speed-controls">
            <button class="len-pill active" data-sim-speed="1">1x Normal</button>
            <button class="len-pill" data-sim-speed="2">2x Rápido</button>
            <button class="len-pill" data-sim-speed="4">4x Turbo</button>
            <button class="len-pill" id="fmSkipMatchBtn">⏭️ Final 90'</button>
          </div>
        </div>

        <div class="fm-sim-scoreline">
          <div class="fm-sim-team">${window.renderClubCrestHTML(rep.homeName, '', 'club-crest-img')} <strong>${escapeHtml(rep.homeName)}</strong></div>
          <div class="fm-sim-digits" id="fm2dScore">0 - 0</div>
          <div class="fm-sim-team"><strong>${escapeHtml(rep.awayName)}</strong> ${window.renderClubCrestHTML(rep.awayName, '', 'club-crest-img')}</div>
        </div>

        <div class="fm-2d-canvas-wrap">
          <canvas id="fm2dMatchCanvas" class="fm-2d-canvas"></canvas>
        </div>

        ${rep.tacticFeedback ? `<div class="fm-tactic-banner">📋 ${escapeHtml(rep.tacticFeedback)}</div>` : ''}
        <div class="fm-sim-log" id="fm2dLog">
          <div class="fm-log-line muted">⚽ Rueda el balón en ${escapeHtml(homeSnap.stadium)}...</div>
        </div>
      `;

      const canvas = document.getElementById('fm2dMatchCanvas');
      if (box.scrollIntoView) {
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      this.activePitchSim = new Match2DPitchSimulator(canvas, rep, homeSnap, awaySnap, () => {
        this.activePitchSim = null;
        if (window.stadiumAudio) window.stadiumAudio.whistle();
        this.render(true);
        this.celebrateIfChampion();
      });

      box.querySelectorAll('[data-sim-speed]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!this.activePitchSim) return;
          this.activePitchSim.setSpeed(Number(btn.dataset.simSpeed));
          box.querySelectorAll('[data-sim-speed]').forEach((b) => b.classList.toggle('active', b === btn));
        });
      });

      document.getElementById('fmSkipMatchBtn').addEventListener('click', () => {
        if (this.activePitchSim) this.activePitchSim.skipToEnd();
      });
    }

    celebrateIfChampion() {
      if (!this.career?.finished) return;
      const sorted = this.getSortedStandings();
      const wonLeague = sorted[0]?.id === this.career.userClubId;
      const wonPlayoffs = this.career.playoffs?.winnerId === this.career.userClubId;
      if ((wonLeague || wonPlayoffs) && window.stadiumAudio) {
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

    render(keepSimLog = false) {
      if (this.activePitchSim) return; // no sobrescribir mientras corre el partido 2D
      const root = document.getElementById('fmRootContainer');
      if (!root) return;

      if (!this.career) this.renderClubSelectionScreen(root);
      else this.renderCareerDashboard(root, keepSimLog);
    }

    renderClubSelectionScreen(root) {
      const list = FM_DB[this.selectedLeaguePicker];
      root.innerHTML = `
        <div class="fm-picker-header">
          <div>
            <span class="live-chip">👔 MODO DT 2D · PLANTILLAS DE CIERRE 2026 (SIN FICHAJES)</span>
            <h2>Elige tu Club para Dirigir las 30 Fechas</h2>
            <p class="muted">Partidos simulados en cancha 2D con las <strong>22 fichitas en movimiento</strong>. Con buena lectura táctica, rotación de energía y esquema adecuado, <strong>cualquier equipo puede salir campeón</strong>.</p>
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
      const formSpec = FORMATIONS[myClub.formation] || FORMATIONS['4-3-3'];

      let nextMatchHtml = '';
      if (!C.finished && C.phase === 'playoffs' && C.playoffs) {
        const P = C.playoffs;
        const myTie = (P.currentTies || []).find((t) => t.home === C.userClubId || t.away === C.userClubId);
        if (myTie) {
          const isHome = myTie.home === C.userClubId;
          const oppId = isHome ? myTie.away : myTie.home;
          const oppClub = C.clubs[oppId];
          const oppPos = standings.findIndex((r) => r.id === oppId) + 1;
          const oppStyle = STYLES[oppClub.style] || STYLES.possession;
          const oppFormSpec = FORMATIONS[oppClub.formation] || FORMATIONS['4-3-3'];
          const counterRec = Object.values(STYLES).find((s) => s.beats === oppClub.style) || STYLES.press;
          const bestFormCounters = Object.entries(FORMATIONS)
            .filter(([, sp]) => (sp.strongVs || []).includes(oppClub.formation))
            .map(([k]) => k);
          const stageTitle = P.stageNames[P.stageIdx] || 'Play-Offs';

          nextMatchHtml = `
            <div class="fm-next-card" style="border-color:rgba(250,204,21,0.55);">
              <div class="fm-next-header">
                <span class="live-chip">🔥 ${escapeHtml(stageTitle.toUpperCase())} · ${escapeHtml(myTie.label)} · ${isHome ? 'LOCAL' : 'VISITA'}</span>
                <span class="muted">🏆 En juego: ${escapeHtml(P.prizeLabel)}</span>
              </div>
              <div class="fm-versus-row">
                <div class="fm-vs-team">
                  ${window.renderClubCrestHTML(C.clubs[myTie.home].name, '', 'fm-big-crest')}
                  <strong>${escapeHtml(C.clubs[myTie.home].name)}</strong>
                  <span class="club-note">${isHome ? `Tú (${myPos}°)` : `Rival (${oppPos}°)`}</span>
                </div>
                <div class="fm-vs-badge">PLAY-OFF</div>
                <div class="fm-vs-team">
                  ${window.renderClubCrestHTML(C.clubs[myTie.away].name, '', 'fm-big-crest')}
                  <strong>${escapeHtml(C.clubs[myTie.away].name)}</strong>
                  <span class="club-note">${!isHome ? `Tú (${myPos}°)` : `Rival (${oppPos}°)`}</span>
                </div>
              </div>

              <div class="fm-scout-box">
                <strong>🕵️ Rival de Liguilla: ${escapeHtml(oppClub.name)} (${oppPos}° · ${escapeHtml(oppClub.formation)} · ${oppStyle.name})</strong>
                <p>💡 <em>Llave eliminatoria (si hay empate en los 90' se define a penales):</em> ${escapeHtml(oppFormSpec.counterTip || '')} El estilo <strong>${counterRec.name}</strong>${bestFormCounters.length ? ` y esquemas como <strong>${bestFormCounters.slice(0, 3).join(' / ')}</strong>` : ''} te dan ventaja directa.</p>
              </div>

              <div class="fm-sim-buttons">
                <button id="fmPlayAnimatedBtn" class="cta-primary">🏟️ Jugar Play-Off 2D (Fichitas en Cancha)</button>
                <button id="fmPlayInstantBtn" class="cta-secondary">⏩ Resultado Instantáneo</button>
              </div>
            </div>
          `;
        }
      } else if (!C.finished) {
        const fixtures = C.schedule[C.round];
        const myFx = fixtures.find((f) => f.home === C.userClubId || f.away === C.userClubId);
        const isHome = myFx.home === C.userClubId;
        const oppId = isHome ? myFx.away : myFx.home;
        const oppClub = C.clubs[oppId];
        const oppPos = standings.findIndex((r) => r.id === oppId) + 1;
        const oppStyle = STYLES[oppClub.style] || STYLES.possession;
        const oppFormSpec = FORMATIONS[oppClub.formation] || FORMATIONS['4-3-3'];
        const counterRec = Object.values(STYLES).find((s) => s.beats === oppClub.style) || STYLES.press;
        const bestFormCounters = Object.entries(FORMATIONS)
          .filter(([, sp]) => (sp.strongVs || []).includes(oppClub.formation))
          .map(([k]) => k);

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
                <span class="club-note">${isHome ? `Tú (${myPos}°)` : `Rival (${oppPos}°)`}</span>
              </div>
              <div class="fm-vs-badge">VS</div>
              <div class="fm-vs-team">
                ${window.renderClubCrestHTML(C.clubs[myFx.away].name, '', 'fm-big-crest')}
                <strong>${escapeHtml(C.clubs[myFx.away].name)}</strong>
                <span class="club-note">${!isHome ? `Tú (${myPos}°)` : `Rival (${oppPos}°)`}</span>
              </div>
            </div>

            <div class="fm-scout-box">
              <strong>🕵️ Rival: ${escapeHtml(oppClub.name)} (${oppPos}° · ${escapeHtml(oppClub.formation)} · ${oppStyle.name})</strong>
              <p>💡 <em>Clave para ganar hoy:</em> ${escapeHtml(oppFormSpec.counterTip || '')} El estilo <strong>${counterRec.name}</strong>${bestFormCounters.length ? ` y esquemas como <strong>${bestFormCounters.slice(0, 3).join(' / ')}</strong>` : ''} te dan ventaja directa.</p>
              <details class="fm-tactical-details">
                <summary>📋 Ver Fortalezas y Debilidades de Día de Partido (${escapeHtml(myClub.formation)} vs ${escapeHtml(oppClub.formation)})</summary>
                <div class="fm-matchday-compare">
                  <div class="fm-mc-col mine">
                    <div class="fm-mc-title">🟢 Tu ${escapeHtml(myClub.formation)}</div>
                    <div class="fm-mc-sub">⚽ ${escapeHtml(formSpec.morphAttackLabel)} · 🛡️ ${escapeHtml(formSpec.morphDefendLabel)}</div>
                    <p><strong style="color:#6ee7b7">✅ Fortalezas:</strong> ${escapeHtml(formSpec.pros)}</p>
                    <p><strong style="color:#fda4af">⚠️ Debilidades:</strong> ${escapeHtml(formSpec.cons)}</p>
                  </div>
                  <div class="fm-mc-col opp">
                    <div class="fm-mc-title">🔴 Su ${escapeHtml(oppClub.formation)}</div>
                    <div class="fm-mc-sub">⚽ ${escapeHtml(oppFormSpec.morphAttackLabel)} · 🛡️ ${escapeHtml(oppFormSpec.morphDefendLabel)}</div>
                    <p><strong style="color:#6ee7b7">✅ Fortalezas:</strong> ${escapeHtml(oppFormSpec.pros)}</p>
                    <p><strong style="color:#fda4af">⚠️ Debilidades:</strong> ${escapeHtml(oppFormSpec.cons)}</p>
                  </div>
                </div>
              </details>
            </div>

            <div class="fm-sim-buttons">
              <button id="fmPlayAnimatedBtn" class="cta-primary">🏟️ Ver Partido 2D (Fichitas en Cancha)</button>
              <button id="fmPlayInstantBtn" class="cta-secondary">⏩ Resultado Instantáneo</button>
            </div>
          </div>
        `;
      } else {
        const champ = standings[0];
        const isChamp = champ.id === C.userClubId;
        const P = C.playoffs;
        const wonPlayoffs = P && P.winnerId === C.userClubId;
        const playoffHeadline = P && P.winnerName
          ? C.division === 'primerab'
            ? `2° Ascenso (Ganador Liguilla): <strong>${escapeHtml(P.winnerName)}</strong>`
            : `Ganador Liguilla Pre-Libertadores (Chile 3): <strong>${escapeHtml(P.winnerName)}</strong>`
          : '';
        nextMatchHtml = `
          <div class="fm-next-card" style="text-align:center;">
            <div style="font-size:52px;margin-bottom:8px;">${isChamp || wonPlayoffs ? '🏆' : '🏁'}</div>
            <h3>${
              isChamp
                ? `¡CAMPEÓN CON ${escapeHtml(myClub.name).toUpperCase()}!`
                : wonPlayoffs
                ? C.division === 'primerab'
                  ? `¡GANASTE LA LIGUILLA Y ASCENDISTE A PRIMERA CON ${escapeHtml(myClub.name).toUpperCase()}!`
                  : `¡GANASTE LA LIGUILLA PRE-LIBERTADORES CON ${escapeHtml(myClub.name).toUpperCase()}!`
                : `Temporada Finalizada · Terminaste ${myPos}°`
            }</h3>
            <p class="muted" style="margin:8px 0 16px;">
              Campeón Regular: <strong>${escapeHtml(champ.team)} (${champ.pts} pts)</strong>${playoffHeadline ? ` · ${playoffHeadline}` : ''}.<br>
              Tu campaña regular: ${myRow.pts} pts (${myRow.g}G - ${myRow.e}E - ${myRow.p}P).
            </p>
            <button id="fmNewSeasonSameBtn" class="cta-primary">🔄 Jugar Nueva Temporada con ${escapeHtml(myClub.name)}</button>
          </div>
        `;
      }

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
              const roleLbl = (formSpec.roles && formSpec.roles[sIdx]) || reqPos;
              const wrongPos = !slotAcceptsPos(formSpec, sIdx, p.pos);
              const isSelected = this.swapSourceIndex === sIdx;
              const lastName = p.name.split(' ').slice(-1)[0];
              return `
              <button class="fm-pitch-token ${isSelected ? 'selected' : ''} ${wrongPos ? 'out-pos' : ''}" data-roster-idx="${sIdx}" title="${escapeHtml(p.name)} (${p.pos} · Rol ${roleLbl}) · Media ${p.ovr} · Energía ${p.stamina}%">
                <span class="fm-token-role">${escapeHtml(roleLbl)}</span>
                <span class="fm-token-ovr">${p.ovr}</span>
                <span class="fm-token-name">${escapeHtml(lastName)}</span>
                <span class="fm-token-stam" style="color:${p.stamina < 72 ? '#fda4af' : '#6ee7b7'}">⚡${p.stamina}%</span>
              </button>`;
            })
            .join('')}
        </div>`
        )
        .join('');

      let lastRepHtml = '';
      if (keepSimLog && C.lastMatchReport) {
        const rep = C.lastMatchReport;
        const headerBadge = rep.isKnockout
          ? `🔥 FINAL ${escapeHtml((rep.stageLabel || 'PLAY-OFF').toUpperCase())}`
          : `🏁 FINAL FECHA ${C.round}`;
        lastRepHtml = `
          <div class="fm-sim-header">
            <span class="live-chip">${headerBadge}</span>
            <span>Posesión: ${rep.possHome}% - ${rep.possAway}% · Tiros: ${rep.shotsHome} - ${rep.shotsAway}</span>
          </div>
          <div class="fm-sim-scoreline">
            <div class="fm-sim-team">${window.renderClubCrestHTML(rep.homeName, '', 'club-crest-img')} <strong>${escapeHtml(rep.homeName)}</strong></div>
            <div class="fm-sim-digits">${rep.hGoals} - ${rep.aGoals} ${rep.penText ? `<small style="font-size:12px;color:#fde047;">${escapeHtml(rep.penText)}</small>` : ''}</div>
            <div class="fm-sim-team"><strong>${escapeHtml(rep.awayName)}</strong> ${window.renderClubCrestHTML(rep.awayName, '', 'club-crest-img')}</div>
          </div>
          ${rep.tacticFeedback ? `<div class="fm-tactic-banner">📋 ${escapeHtml(rep.tacticFeedback)}</div>` : ''}
          <div class="fm-sim-log">
            ${
              rep.timeline.length > 0
                ? rep.timeline.map((ev) => `<div class="fm-log-line">${escapeHtml(ev.text)}</div>`).join('')
                : '<div class="fm-log-line muted">Empate 0-0 muy cerrado en todas las líneas.</div>'
            }
          </div>`;
      }

      root.innerHTML = `
        <div class="fm-career-bar">
          <div class="fm-career-club">
            ${window.renderClubCrestHTML(myClub.name, '', 'fm-big-crest')}
            <div>
              <span class="live-chip" style="margin-bottom:4px;">👔 ${escapeHtml(C.divisionTitle)} · PLANTEL OFICIAL CERRADO</span>
              <h2>${escapeHtml(myClub.name)}</h2>
              <span class="muted">Posición: <strong>${myPos}°</strong> · <strong>${myRow.pts} PTS</strong> (${myRow.g}G ${myRow.e}E ${myRow.p}P) · Moral: <strong>${myClub.morale}%</strong></span>
            </div>
          </div>
          <div class="sofa-actions">
            <button id="fmAutoPickBtn" class="cta-secondary">🪄 Mejor XI Fresco</button>
            <button id="fmResetCareerBtn" class="back-pill">🆕 Cambiar de Club</button>
          </div>
        </div>

        <div class="fm-dashboard-grid">
          <div class="fm-left-col">
            <div class="fm-panel-card">
              <h3>📋 Pizarra Táctica &amp; 11 Titular</h3>
              <div class="fm-tactics-controls">
                <label>
                  <span>Esquema / Formación</span>
                  <select id="fmFormationSelect" class="fm-select">
                    ${Object.entries(FORMATIONS)
                      .map(([k, v]) => `<option value="${k}" ${myClub.formation === k ? 'selected' : ''}>${escapeHtml(v.label.split(' (')[0])}</option>`)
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

              <details class="fm-tactical-details" style="margin-bottom:12px;">
                <summary>📘 Manual de tu Esquema: ${escapeHtml(formSpec.label.split(' (')[0])} (⚽ ${escapeHtml(formSpec.morphAttackLabel)} · 🛡️ ${escapeHtml(formSpec.morphDefendLabel)})</summary>
                <div style="margin-top:8px;">
                  <p class="fm-tg-summary">${escapeHtml(formSpec.summary)}</p>
                  <div class="fm-tg-grid">
                    <div><strong style="color:#6ee7b7">✅ Fortalezas:</strong> ${escapeHtml(formSpec.pros)}</div>
                    <div><strong style="color:#fda4af">⚠️ Debilidades:</strong> ${escapeHtml(formSpec.cons)}</div>
                  </div>
                  <div class="fm-tg-coaches">👔 <em>Referentes:</em> ${escapeHtml(formSpec.coaches)}</div>
                </div>
              </details>

              <div class="fm-pitch-2d">
                ${pitchRowsHtml}
              </div>

              <div class="fm-squad-help">
                <span>🔄 Haz clic en un titular y luego en cualquier suplente del plantel oficial ESPN 2026 (${myClub.roster.length} jugadores) para rotar o cambiar variantes.</span>
              </div>

              <div class="fm-roster-columns">
                <div>
                  <h4 class="fm-subhead">🟢 11 Titular</h4>
                  <div class="fm-player-list">
                    ${starters
                      .map((p, idx) => {
                        const req = formSpec.slots[idx];
                        const roleLbl = (formSpec.roles && formSpec.roles[idx]) || req;
                        const wrong = !slotAcceptsPos(formSpec, idx, p.pos);
                        return `
                        <button class="fm-roster-row ${this.swapSourceIndex === idx ? 'selected' : ''}" data-roster-idx="${idx}" title="Rol táctico: ${escapeHtml(roleLbl)}">
                          <span class="pos-chip pos-${p.pos}">${escapeHtml(roleLbl)}</span>
                          <span class="fm-r-name">${escapeHtml(p.name)} ${wrong ? '<small style="color:#fda4af">(' + p.pos + ')</small>' : ''}</span>
                          <span class="fm-r-stam" style="color:${p.stamina < 72 ? '#fda4af' : '#6ee7b7'}">⚡${p.stamina}%</span>
                          <strong class="fm-r-ovr">${p.ovr}</strong>
                        </button>`;
                      })
                      .join('')}
                  </div>
                </div>

                <div>
                  <h4 class="fm-subhead">🪑 Plantel &amp; Banca Oficial (${bench.length} Suplentes)</h4>
                  <div class="fm-player-list fm-bench-scroll">
                    ${bench
                      .map((p, bIdx) => {
                        const realIdx = 11 + bIdx;
                        const traitTxt = p.meta && p.meta.trait ? ` · ${p.meta.trait}` : '';
                        return `
                        <button class="fm-roster-row bench ${this.swapSourceIndex === realIdx ? 'selected' : ''}" data-roster-idx="${realIdx}" title="${escapeHtml(p.name)}${escapeHtml(traitTxt)}">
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

          <div class="fm-right-col">
            <div id="fmLiveSimBox" class="fm-live-sim-box ${lastRepHtml ? '' : 'hidden'}">
              ${lastRepHtml}
            </div>

            ${nextMatchHtml}

            <div class="fm-panel-card">
              <div class="sofa-mode-tabs" style="margin-bottom:14px;">
                <button class="sub-pill ${this.subTab === 'standings' ? 'active' : ''}" data-fm-sub="standings">📋 Tabla (${C.round}/30)</button>
                <button class="sub-pill ${this.subTab === 'playoffs' ? 'active' : ''}" data-fm-sub="playoffs">🏆 Play-Offs${C.playoffs ? ' 🔥' : ''}</button>
                <button class="sub-pill ${this.subTab === 'scorers' ? 'active' : ''}" data-fm-sub="scorers">⚽ Goleadores DT</button>
                <button class="sub-pill ${this.subTab === 'results' ? 'active' : ''}" data-fm-sub="results">📅 Última Fecha</button>
              </div>
              ${this.renderRightSubTabContent(standings)}
            </div>
          </div>
        </div>
      `;

      document.getElementById('fmFormationSelect').addEventListener('change', (e) => {
        myClub.formation = e.target.value;
        myClub.roster = this.autoPickBestXI(myClub.roster, myClub.formation);
        this.swapSourceIndex = null;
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
        if (confirm('¿Quieres cambiar de club e iniciar una nueva temporada de DT?')) {
          this.career = null;
          this.saveCareer();
          this.render();
        }
      });

      root.querySelectorAll('[data-roster-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.stadiumAudio) window.stadiumAudio.click();
          const idx = Number(btn.dataset.rosterIdx);
          if (this.swapSourceIndex === null) this.swapSourceIndex = idx;
          else if (this.swapSourceIndex === idx) this.swapSourceIndex = null;
          else {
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
      if (this.subTab === 'playoffs') {
        const isPB = C.division === 'primerab';
        if (!C.playoffs) {
          const previewTeams = isPB ? standings.slice(1, 8) : standings.slice(2, 6);
          return `
            <div class="fm-scout-box">
              <strong>🏆 ${isPB ? 'Play-Offs · Liguilla de Ascenso Primera B (2° al 8° lugar)' : 'Play-Offs · Liguilla Pre-Libertadores (3° al 6° lugar)'}</strong>
              <p class="muted" style="margin:6px 0 10px;">
                ${
                  isPB
                    ? 'Al cumplir las 30 fechas, el 1° asciende directo como Campeón y del 2° al 8° disputan los Play-Offs (Cuartos: 3°v8°, 4°v7°, 5°v6°; el 2° espera en Semifinales y luego Gran Final por el 2° Ascenso).'
                    : 'Al cumplir las 30 fechas, 1° y 2° clasifican directo a fase de grupos de Libertadores y del 3° al 6° juegan Play-Offs (3°v6° y 4°v5° → Final por el cupo Chile 3 a Copa Libertadores).'
                }
              </p>
              <div style="font-size:12px;">
                <strong>Clasificados provisionales hoy (Fecha ${C.round}/30):</strong>
                <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
                  ${previewTeams
                    .map((t, i) => `<span class="cat-badge">${(isPB ? 2 : 3) + i}° ${escapeHtml(t.team)} (${t.pts} pts)</span>`)
                    .join('')}
                </div>
              </div>
            </div>
          `;
        }

        const P = C.playoffs;
        return `
          <div>
            <div class="fm-scout-box" style="margin-bottom:12px;">
              <strong>🏆 ${escapeHtml(P.title)}</strong>
              <p class="muted" style="margin:4px 0 0;">
                🥇 Campeón Fase Regular: <strong>${escapeHtml(P.directChampName)}</strong> · Premio Liguilla: <strong>${escapeHtml(P.prizeLabel)}</strong>
                ${P.winnerName ? `<br>🎉 <strong>Ganador Play-Offs: ${escapeHtml(P.winnerName)}</strong>` : ''}
              </p>
            </div>
            ${(P.roundsHistory || [])
              .map(
                (rd) => `
                <div style="margin-bottom:12px;">
                  <h4 class="fm-subhead">⚡ ${escapeHtml(rd.stageName)}</h4>
                  <div class="fm-results-list">
                    ${rd.matches
                      .map((m) => {
                        const isMine = m.homeId === C.userClubId || m.awayId === C.userClubId;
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
              P.currentTies && P.currentTies.length
                ? `<div>
                    <h4 class="fm-subhead">🔥 Próxima Ronda: ${escapeHtml(P.stageNames[P.stageIdx] || 'Play-Offs')}</h4>
                    <div class="fm-results-list">
                      ${P.currentTies
                        .map((t) => {
                          const hName = C.clubs[t.home]?.name || t.home;
                          const aName = C.clubs[t.away]?.name || t.away;
                          const isMine = t.home === C.userClubId || t.away === C.userClubId;
                          return `
                            <div class="fm-res-item ${isMine ? 'mine' : ''}">
                              <div class="fm-res-side">${window.renderClubCrestHTML(hName, '', 'mini-crest')} <span>${escapeHtml(hName)}</span></div>
                              <strong class="fm-res-score">${escapeHtml(t.label)}</strong>
                              <div class="fm-res-side right"><span>${escapeHtml(aName)}</span> ${window.renderClubCrestHTML(aName, '', 'mini-crest')}</div>
                            </div>
                          `;
                        })
                        .join('')}
                    </div>
                  </div>`
                : ''
            }
          </div>
        `;
      }

      if (this.subTab === 'scorers') {
        const scorers = this.getTopScorers();
        if (scorers.length === 0) return `<p class="muted">Juega la Fecha 1 para ver los goleadores de la temporada.</p>`;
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
          return `<p class="muted">Aún no se han disputado jornadas.</p>`;
        }
        return `
          <div class="fm-results-list">
            ${C.lastRoundResults
              .map((r) => {
                const isMine = r.homeId === C.userClubId || r.awayId === C.userClubId;
                return `
                <div class="fm-res-item ${isMine ? 'mine' : ''}">
                  <div class="fm-res-side">${window.renderClubCrestHTML(r.homeName, '', 'mini-crest')} <span>${escapeHtml(r.homeName)}</span></div>
                  <strong class="fm-res-score">${r.hGoals} - ${r.aGoals} ${r.penText ? `<small style="color:#fde047;">${escapeHtml(r.penText)}</small>` : ''}</strong>
                  <div class="fm-res-side right"><span>${escapeHtml(r.awayName)}</span> ${window.renderClubCrestHTML(r.awayName, '', 'mini-crest')}</div>
                </div>`;
              })
              .join('')}
          </div>`;
      }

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
                    C.division === 'primerab'
                      ? pos === 1 ? 'libertadores' : pos <= 8 ? 'sudamericana' : pos >= 15 ? 'relegation' : 'mid'
                      : pos <= 2 ? 'libertadores' : pos <= 6 ? 'prelibertadores' : pos === 7 ? 'sudamericana' : pos >= 15 ? 'relegation' : 'mid';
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

  window.FM_FORMATIONS = FORMATIONS;
  window.FM_STYLES = STYLES;
  window.FM_SLOT_ACCEPTS = slotAcceptsPos;
  window.fmChile = new FootballManagerChile();
})();

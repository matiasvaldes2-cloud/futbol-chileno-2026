// ============================================================================
// PLANTELES OFICIALES CON LOS QUE CERRARON LA TEMPORADA 2026 (32 CLUBES)
// 18 jugadores oficiales por club (576 futbolistas únicos en total), sin
// duplicados entre equipos, con sus Medias (OVR) calculadas según su cierre
// de campaña 2026 + rivalidades clásicas definidas para el Modo Jugador.
// ============================================================================

window.FM_CHILE_DATA = {
  // --------------------------------------------------------------------------
  // LIGA DE PRIMERA 2026 (16 CLUBES · PLANTILLAS DE CIERRE DE TEMPORADA)
  // --------------------------------------------------------------------------
  primera: [
    {
      id: "cc",
      name: "Colo-Colo",
      rivalId: "uch",
      stadium: "Estadio Monumental",
      boardGoal: "Salir Campeón (Top 2)",
      aiFormation: "4-3-3-falso9",
      aiStyle: "press",
      players: [
        ["Brayan Cortés", "ARQ", 82], ["Fernando De Paul", "ARQ", 77],
        ["Erick Wiemberg", "DEF", 79], ["Jonathan Villagra", "DEF", 79], ["Iván Román", "DEF", 79], ["Joaquín Sosa", "DEF", 78], ["Diego Ulloa", "DEF", 75], ["Jeyson Rojas", "DEF", 74],
        ["Arturo Vidal", "MED", 85], ["Claudio Aquino", "MED", 81], ["Vicente Pizarro", "MED", 80], ["Javier Méndez", "MED", 77], ["Víctor Felipe Méndez", "MED", 77],
        ["Javier Correa", "DEL", 83], ["Maximiliano Romero", "DEL", 80], ["Lucas Cepeda", "DEL", 80], ["Leandro Hernández", "DEL", 76], ["Yastin Cuevas", "DEL", 74]
      ]
    },
    {
      id: "uch",
      name: "Universidad de Chile",
      rivalId: "cc",
      stadium: "Estadio Nacional",
      boardGoal: "Pelear el Título (Top 2)",
      aiFormation: "3-5-2",
      aiStyle: "possession",
      players: [
        ["Gabriel Castellón", "ARQ", 83], ["Cristopher Toselli", "ARQ", 76],
        ["Matías Zaldivia", "DEF", 81], ["Fabián Hormazábal", "DEF", 80], ["Marcelo Morales", "DEF", 80], ["Israel Lichnovsky", "DEF", 80], ["Nicolás Ramírez", "DEF", 78], ["Nicolás Fernández", "DEF", 76],
        ["Charles Aránguiz", "MED", 83], ["Marcelo Díaz", "MED", 79], ["Israel Poblete", "MED", 78], ["Agustín Arce", "MED", 77], ["Lucas Assadi", "MED", 77],
        ["Eduardo Vargas", "DEL", 82], ["Maximiliano Guerrero", "DEL", 81], ["Juan Martín Lucero", "DEL", 79], ["Octavio Rivero", "DEL", 78], ["Ignacio Vásquez", "DEL", 75]
      ]
    },
    {
      id: "uc",
      name: "Universidad Católica",
      rivalId: "uch",
      stadium: "Claro Arena",
      boardGoal: "Clasificar a Libertadores (Top 3)",
      aiFormation: "3-4-2-1",
      aiStyle: "possession",
      players: [
        ["Vicente Bernedo", "ARQ", 78], ["Darío Melo", "ARQ", 75],
        ["Gary Medel", "DEF", 80], ["Branco Ampuero", "DEF", 79], ["Cristián Cuevas", "DEF", 80], ["Daniel González", "DEF", 78], ["Eugenio Mena", "DEF", 77], ["Tomás Asta-Buruaga", "DEF", 76],
        ["Matías Palavecino", "MED", 80], ["Jhojan Valencia", "MED", 78], ["Fernando Zuqui", "MED", 78], ["Alfred Canales", "MED", 76], ["Agustín Farías", "MED", 75],
        ["Fernando Zampedri", "DEL", 85], ["Clemente Montes", "DEL", 78], ["Diego Valencia", "DEL", 77], ["Juan Francisco Rossel", "DEL", 77], ["Justo Giani", "DEL", 76]
      ]
    },
    {
      id: "eve",
      name: "Everton CD",
      rivalId: "sw",
      stadium: "Estadio Sausalito",
      boardGoal: "Clasificar a Copas (Top 6)",
      aiFormation: "4-2-3-1",
      aiStyle: "counter",
      players: [
        ["Ignacio González", "ARQ", 80], ["Esteban Kirkman", "ARQ", 72],
        ["Óscar Opazo", "DEF", 78], ["Hugo Magallanes", "DEF", 77], ["Diego Oyarzún", "DEF", 76], ["Vicente Fernández", "DEF", 75], ["Valentín Vidal", "DEF", 75], ["Cristopher Barrera", "DEF", 75],
        ["Benjamín Berríos", "MED", 78], ["Felipe Villagrán", "MED", 76], ["Joaquín Moya", "MED", 75], ["Nicolás Baeza", "MED", 75], ["Lucas Soto", "MED", 75],
        ["Alan Medina Silva", "DEL", 80], ["Braian Martínez", "DEL", 77], ["Julián Alfaro", "DEL", 76], ["Emiliano Ramos", "DEL", 76], ["Santiago Londoño", "DEL", 74]
      ]
    },
    {
      id: "coq",
      name: "Coquimbo Unido",
      rivalId: "ser",
      stadium: "Francisco Sánchez Rumoroso",
      boardGoal: "Clasificar a Copas (Top 6)",
      aiFormation: "4-4-2",
      aiStyle: "counter",
      players: [
        ["Diego 'Mono' Sánchez", "ARQ", 79], ["Gonzalo Flores", "ARQ", 72],
        ["Juan Cornejo", "DEF", 80], ["Benjamín Gazzolo", "DEF", 78], ["Manuel Fernández", "DEF", 77], ["Francisco Salinas", "DEF", 77], ["Sebastián Cabrera", "DEF", 76], ["Elvis Hernández", "DEF", 75],
        ["Sebastián Galani", "MED", 78], ["Alejandro Camargo", "MED", 77], ["Dylan Glaby", "MED", 76], ["Guido Vadalá", "MED", 76], ["Benjamín Chandía", "MED", 77],
        ["Cristián Zavala", "DEL", 78], ["Lucas Pratto", "DEL", 77], ["Nicolás Johansen", "DEL", 77], ["Martín Mundaca", "DEL", 76], ["Luis Riveros", "DEL", 75]
      ]
    },
    {
      id: "lim",
      name: "Deportes Limache",
      rivalId: "ulc",
      stadium: "Nicolás Chahuán / Lucio Fariña",
      boardGoal: "Pelear Sudamericana (Top 7)",
      aiFormation: "3-4-3",
      aiStyle: "counter",
      players: [
        ["César Rigamonti", "ARQ", 77], ["Claudio González", "ARQ", 72],
        ["Alfonso Parot", "DEF", 76], ["Dylan Escobar", "DEF", 76], ["Augusto Aguirre", "DEF", 76], ["Axel Alfonzo", "DEF", 75], ["Javier Rojas", "DEF", 74], ["Rodrigo Moreira", "DEF", 74],
        ["Jean Meneses", "MED", 83], ["César Fuentes", "MED", 77], ["Misael Llantén", "MED", 75], ["Tiago Galletto", "MED", 75], ["Yerko González", "MED", 74],
        ["Daniel 'Popín' Castro", "DEL", 81], ["Gonzalo Sosa", "DEL", 77], ["Marcos Arturia", "DEL", 75], ["Nelson Da Silva", "DEL", 75], ["Renato Tarifeño", "DEL", 73]
      ]
    },
    {
      id: "ser",
      name: "Deportes La Serena",
      rivalId: "coq",
      stadium: "Estadio La Portada",
      boardGoal: "Mitad Superior / Sudamericana",
      aiFormation: "4-1-4-1",
      aiStyle: "lowblock",
      players: [
        ["Federico Lanzillotta", "ARQ", 77], ["Eryin Sanhueza", "ARQ", 74],
        ["Andrés Zanini", "DEF", 76], ["Bruno Gutiérrez", "DEF", 75], ["Rafael Delgado", "DEF", 75], ["Joaquín Gutiérrez", "DEF", 75], ["Yahir Salazar", "DEF", 73], ["Lucas Alarcón", "DEF", 74],
        ["Jeisson Vargas", "MED", 79], ["Francis Mac Allister", "MED", 77], ["Gonzalo Escalante", "MED", 77], ["Felipe Chamorro", "MED", 76], ["Sebastián Díaz", "MED", 75],
        ["Diego Rubio", "DEL", 77], ["Ángelo Henríquez", "DEL", 76], ["Alexander Oroz", "DEL", 76], ["Nicolás Stefanelli", "DEL", 76], ["Matías Marín", "DEL", 75]
      ]
    },
    {
      id: "nub",
      name: "Ñublense",
      rivalId: "con",
      stadium: "Nelson Oyarzún Arenas",
      boardGoal: "Pelear Cupo Internacional",
      aiFormation: "3-2-4-1",
      aiStyle: "possession",
      players: [
        ["Nicola Pérez", "ARQ", 78], ["Hernán Muñoz", "ARQ", 72],
        ["Jovany Campusano", "DEF", 77], ["Osvaldo Bosso", "DEF", 76], ["Pablo Calderón", "DEF", 76], ["Carlos Salomón", "DEF", 75], ["Felipe Campos", "DEF", 74], ["Diego Sanhueza", "DEF", 73],
        ["Lorenzo Reyes", "MED", 78], ["Matías Plaza", "MED", 79], ["Manuel Rivera", "MED", 76], ["Gabriel Graciani", "MED", 77], ["Ignacio Tapia", "MED", 74],
        ["Ignacio Jeraldino", "DEL", 77], ["Fernando Ovelar", "DEL", 76], ["Franco Rami", "DEL", 75], ["Alex Valdés", "DEL", 74], ["Esteban Calderón", "DEL", 73]
      ]
    },
    {
      id: "con",
      name: "Deportes Concepción",
      rivalId: "udc",
      stadium: "Ester Roa Rebolledo",
      boardGoal: "Consolidarse en Primera",
      aiFormation: "4-4-2",
      aiStyle: "lowblock",
      players: [
        ["César Dutra", "ARQ", 76], ["Nicolás Araya", "ARQ", 74],
        ["Fausto Grillo", "DEF", 76], ["Diego Carrasco", "DEF", 75], ["Cristián Suárez", "DEF", 76], ["Brayan Véjar", "DEF", 75], ["Norman Rodríguez", "DEF", 75], ["Ariel Cáceres", "DEF", 74],
        ["Leonardo Valencia", "MED", 78], ["Misael Dávila", "MED", 77], ["Jorge Henríquez", "MED", 76], ["Yonatan Rodríguez", "MED", 76], ["Sebastián Martínez", "MED", 75],
        ["Joaquín Larrivey", "DEL", 78], ["Joaquín Montecinos", "DEL", 77], ["Fernando Romero", "DEL", 75], ["Matías Cavalleri", "DEL", 74], ["Carlos Escobar", "DEL", 74]
      ]
    },
    {
      id: "pal",
      name: "Palestino",
      rivalId: "aud",
      stadium: "Municipal de La Cisterna",
      boardGoal: "Clasificar a Copa Sudamericana",
      aiFormation: "4-1-4-1",
      aiStyle: "possession",
      players: [
        ["Sebastián 'Zanahoria' Pérez", "ARQ", 78], ["Sebastián Salas", "ARQ", 71],
        ["Enzo Roco", "DEF", 77], ["Fernando Meza", "DEF", 76], ["Dilan Zúñiga", "DEF", 76], ["José Bizama", "DEF", 75], ["Antonio Ceza", "DEF", 75], ["Jason León", "DEF", 75],
        ["Joe Abrigo", "MED", 79], ["Ariel Martínez", "MED", 77], ["Julián Fernández", "MED", 76], ["Sebastián Gallegos", "MED", 75], ["Nicolás Meza", "MED", 74],
        ["Bryan Carrasco", "DEL", 78], ["Ronnie Fernández", "DEL", 77], ["Jonathan Benítez", "DEL", 77], ["César Munder", "DEL", 76], ["Ian Garguez", "DEL", 74]
      ]
    },
    {
      id: "hua",
      name: "Huachipato",
      rivalId: "con",
      stadium: "Estadio Huachipato-CAP",
      boardGoal: "Mitad Superior de Tabla",
      aiFormation: "3-4-3",
      aiStyle: "press",
      players: [
        ["Rodrigo Odriozola", "ARQ", 76], ["Sebastián Mella", "ARQ", 71],
        ["Nicolás Vargas", "DEF", 76], ["Rafael Caroca", "DEF", 76], ["Renzo Malanca", "DEF", 75], ["José Castro", "DEF", 75], ["Maicol León", "DEF", 74], ["Lucas Velásquez", "DEF", 74],
        ["Claudio Sepúlveda", "MED", 77], ["Ezequiel Cañete", "MED", 76], ["Javier Cárcamo", "MED", 75], ["Santiago Silva", "MED", 75], ["Carlos Herrera", "MED", 74],
        ["Lionel Altamirano", "DEL", 79], ["Cris Martínez", "DEL", 77], ["Luciano Arriagada", "DEL", 75], ["Maximiliano Rodríguez", "DEL", 76], ["Mario Briceño", "DEL", 74]
      ]
    },
    {
      id: "ohi",
      name: "O'Higgins",
      rivalId: "aud",
      stadium: "Estadio El Teniente",
      boardGoal: "Pelear Puestos de Copas",
      aiFormation: "4-4-2-rombo",
      aiStyle: "possession",
      players: [
        ["Omar Carabalí", "ARQ", 76], ["Jorge Peña", "ARQ", 72],
        ["Luis Pavez Muñoz", "DEF", 76], ["Alan Robledo", "DEF", 76], ["Miguel Brizuela", "DEF", 75], ["Nicolás Garrido", "DEF", 74], ["Felipe Faúndez", "DEF", 73], ["Leandro Díaz", "DEF", 74],
        ["Bryan Rabello", "MED", 77], ["Juan Leiva", "MED", 77], ["Santiago Toloza", "MED", 76], ["Felipe Ogaz", "MED", 74], ["Martín Sarrafiore", "MED", 75],
        ["Arnaldo Castillo Benega", "DEL", 80], ["Walter Bou", "DEL", 77], ["Bastián Yáñez", "DEL", 76], ["Thiago Vecino", "DEL", 76], ["Ignacio Schor", "DEL", 75]
      ]
    },
    {
      id: "aud",
      name: "Audax Italiano",
      rivalId: "pal",
      stadium: "Bicentenario de La Florida",
      boardGoal: "Mitad de Tabla / Sudamericana",
      aiFormation: "3-1-4-2",
      aiStyle: "counter",
      players: [
        ["Tomás Ahumada", "ARQ", 77], ["Pedro Garrido", "ARQ", 71],
        ["Felipe Salomoni", "DEF", 76], ["Enzo Ferrario", "DEF", 75], ["Marcelo Ortiz", "DEF", 75], ["Cristóbal Muñoz", "DEF", 74], ["Diego Monreal", "DEF", 73], ["Oliver Rojas", "DEF", 74],
        ["Federico Mateos", "MED", 77], ["César Pinares", "MED", 77], ["Marco Collao", "MED", 76], ["Mario Sandoval", "MED", 75], ["Favian Loyola", "MED", 74],
        ["Ariel Uribe", "DEL", 77], ["Diego Coelho", "DEL", 76], ["Damián Pizarro", "DEL", 76], ["Paolo Guajardo", "DEL", 75], ["Rodrigo Cabral", "DEL", 75]
      ]
    },
    {
      id: "csl",
      name: "Cobresal",
      rivalId: "cob",
      stadium: "Estadio El Cobre",
      boardGoal: "Mantener la Categoría",
      aiFormation: "3-4-1-2",
      aiStyle: "counter",
      players: [
        ["Alejandro Santander", "ARQ", 74], ["Matías Vásquez", "ARQ", 71],
        ["Guillermo Pacheco", "DEF", 76], ["Franco Bechtholdt", "DEF", 76], ["Christian Moreno", "DEF", 75], ["José Tiznado", "DEF", 74], ["Aaron Astudillo", "DEF", 73], ["Antonio Castillo", "DEF", 73],
        ["Esteban Valencia", "MED", 76], ["Bryan Carvallo", "MED", 76], ["Matías Sepúlveda", "MED", 76], ["César Yanis", "MED", 75], ["Edgar Nava", "MED", 72],
        ["Steffan Pino", "DEL", 78], ["Franco Farías", "DEL", 75], ["Julián Brea", "DEL", 75], ["Renato Huerta", "DEL", 74], ["Benjamín Ramírez", "DEL", 73]
      ]
    },
    {
      id: "ulc",
      name: "Unión La Calera",
      rivalId: "slq",
      stadium: "Nicolás Chahuán Nazar",
      boardGoal: "Salvar el Descenso",
      aiFormation: "4-4-2",
      aiStyle: "lowblock",
      players: [
        ["Nicolás Avellaneda", "ARQ", 75], ["Nelson Espinoza", "ARQ", 72],
        ["Jonathan Andía", "DEF", 75], ["Daniel Gutiérrez", "DEF", 75], ["Cristián Gutiérrez", "DEF", 75], ["Rodrigo Cáceres", "DEF", 74], ["Christopher Díaz", "DEF", 73], ["Nicolás Palma", "DEF", 72],
        ["Kevin Méndez", "MED", 80], ["Camilo Moya", "MED", 76], ["Yerko Leiva", "MED", 75], ["Carlo Villanueva", "MED", 75], ["Joan Cruz", "MED", 74],
        ["Sebastián 'Sacha' Sáez", "DEL", 78], ["Bayron Oyarzo", "DEL", 76], ["Matías Campos López", "DEL", 74], ["Francisco Pozzo", "DEL", 73], ["Axel Encinas", "DEL", 73]
      ]
    },
    {
      id: "udc",
      name: "Universidad de Concepción",
      rivalId: "con",
      stadium: "Ester Roa Rebolledo",
      boardGoal: "Hacer la Heroica en Primera",
      aiFormation: "5-3-2",
      aiStyle: "lowblock",
      players: [
        ["Jorge 'Fatura' Broun", "ARQ", 75], ["José Sanhueza", "ARQ", 71],
        ["Osvaldo González", "DEF", 75], ["Miguel Barbieri", "DEF", 75], ["Antonio Díaz", "DEF", 74], ["Jorge Espejo", "DEF", 74], ["Yerco Oyanedel", "DEF", 73], ["Moisés González", "DEF", 73],
        ["Pablo Parra", "MED", 76], ["Cristhofer Mesías", "MED", 75], ["Jeison Fuentealba", "MED", 75], ["Facundo Mater", "MED", 74], ["Luis Rojas", "MED", 73],
        ["Cecilio Waterman", "DEL", 77], ["Rogelio Funes Mori", "DEL", 76], ["Daniel Barrea", "DEL", 74], ["Harol Salgado", "DEL", 73], ["Bastián Ubal", "DEL", 72]
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // PRIMERA B · LIGA DE ASCENSO 2026 (16 CLUBES · PLANTILLAS DE CIERRE)
  // --------------------------------------------------------------------------
  primerab: [
    {
      id: "cob",
      name: "Cobreloa",
      rivalId: "csl",
      stadium: "Zorros del Desierto",
      boardGoal: "Salir Campeón y Ascender",
      aiFormation: "4-2-3-1-flick",
      aiStyle: "press",
      players: [
        ["Hugo Araya", "ARQ", 77], ["Diego Tapia", "ARQ", 71],
        ["Bastián San Juan", "DEF", 75], ["Rodolfo González", "DEF", 75], ["Felipe Fritz", "DEF", 74], ["David Tapia", "DEF", 73], ["Diego García Medina", "DEF", 73], ["Yuseff González", "DEF", 72],
        ["Cristián Insaurralde", "MED", 78], ["Jorge Gatica", "MED", 75], ["Cristián Muga", "MED", 75], ["Sebastián Zúñiga", "MED", 74], ["Álvaro Delgado", "MED", 73],
        ["Gustavo Gotti", "DEL", 80], ["Juan Ignacio Duma", "DEL", 75], ["Vicente Conelli", "DEL", 74], ["Facundo Velazco", "DEL", 74], ["Yastin Navarro", "DEL", 72]
      ]
    },
    {
      id: "slq",
      name: "San Luis de Quillota",
      rivalId: "ulc",
      stadium: "Lucio Fariña Fernández",
      boardGoal: "Ascender a Primera División",
      aiFormation: "4-1-4-1",
      aiStyle: "counter",
      players: [
        ["Nicolás Peranic", "ARQ", 79], ["Tomás Charpentier", "ARQ", 70],
        ["Guillermo Avello", "DEF", 75], ["Mateo Guerra", "DEF", 74], ["Vicente Durán", "DEF", 74], ["Ignacio Meza", "DEF", 73], ["Joel Torres", "DEF", 72], ["Nicolás Muñoz", "DEF", 72],
        ["Danilo Catalán", "MED", 75], ["Gonzalo Bustos", "MED", 75], ["Diego González", "MED", 74], ["Fabián Pastenes", "MED", 75], ["Gamal Plaza", "MED", 72],
        ["Sebastián Parada", "DEL", 78], ["Sergio Vergara", "DEL", 75], ["Guillermo Madrigal", "DEL", 75], ["Carlos Acosta", "DEL", 73], ["Fabián González", "DEL", 72]
      ]
    },
    {
      id: "ant",
      name: "Deportes Antofagasta",
      rivalId: "iqq",
      stadium: "Calvo y Bascuñán",
      boardGoal: "Pelear Ascenso Directo",
      aiFormation: "3-4-3",
      aiStyle: "possession",
      players: [
        ["Fernando Hurtado", "ARQ", 77], ["Juan Cisternas", "ARQ", 70],
        ["Bastián Tapia", "DEF", 75], ["Alex Ibacache", "DEF", 75], ["Mathías Suárez", "DEF", 74], ["Simón Ramírez", "DEF", 74], ["Cristián Díaz", "DEF", 74], ["Zacarías Abuhadba", "DEF", 72],
        ["Sebastián Leyton", "MED", 75], ["Adrián Cuadra", "MED", 76], ["Diego Rojas", "MED", 75], ["Fabián Manzano", "MED", 74], ["Andrés Souper", "MED", 74],
        ["Brayan Hurtado", "DEL", 79], ["Josepablo Monreal", "DEL", 77], ["Christian Bravo", "DEL", 75], ["Franco Delgado", "DEL", 72], ["Kevin Campillay", "DEL", 72]
      ]
    },
    {
      id: "sw",
      name: "Santiago Wanderers",
      rivalId: "eve",
      stadium: "Elías Figueroa Brander",
      boardGoal: "Pelear Ascenso / Liguilla",
      aiFormation: "3-5-2",
      aiStyle: "press",
      players: [
        ["Eduardo Miranda", "ARQ", 75], ["Vicente Castellano", "ARQ", 73],
        ["Pedro Navarro", "DEF", 74], ["Sergio Felipe", "DEF", 75], ["Luis Margas", "DEF", 74], ["Víctor Espinoza", "DEF", 73], ["Amaro Silva", "DEF", 72], ["Cristóbal Cáceres", "DEF", 72],
        ["Jorge Luna", "MED", 78], ["Leandro Navarro", "MED", 76], ["Joaquín Silva", "MED", 74], ["Dylan Portilla", "MED", 74], ["Martín Villarroel", "MED", 74],
        ["Marcos Camarda", "DEL", 77], ["John Valladares", "DEL", 74], ["Esteban Luco", "DEL", 73], ["Ricardo Parra", "DEL", 73], ["Cristóbal Ponce", "DEL", 72]
      ]
    },
    {
      id: "mag",
      name: "Magallanes",
      rivalId: "rec",
      stadium: "Municipal de San Bernardo",
      boardGoal: "Clasificar a Liguilla de Ascenso",
      aiFormation: "4-1-4-1",
      aiStyle: "possession",
      players: [
        ["Joaquín Muñoz", "ARQ", 74], ["Juan Pablo Zozaya", "ARQ", 72],
        ["Hans Salinas", "DEF", 74], ["Jeremías James", "DEF", 74], ["Claudio Meneses", "DEF", 74], ["Matías Poblete", "DEF", 72], ["Abel Walters", "DEF", 72], ["Elías Berríos", "DEF", 71],
        ["Tomás Aránguiz", "MED", 77], ["Cristóbal Jorquera", "MED", 76], ["Santiago Coronel", "MED", 74], ["Bruno Liuzzi", "MED", 74], ["Javier Quiroz", "MED", 73],
        ["Facundo Peraza", "DEL", 76], ["Rubén Farfán", "DEL", 75], ["Milton Alegre", "DEL", 74], ["Matías Fredes", "DEL", 72], ["Diego Fernández", "DEL", 72]
      ]
    },
    {
      id: "sma",
      name: "San Marcos de Arica",
      rivalId: "iqq",
      stadium: "Carlos Dittborn",
      boardGoal: "Clasificar a Liguilla",
      aiFormation: "4-4-2",
      aiStyle: "lowblock",
      players: [
        ["Rodrigo Saracho", "ARQ", 75], ["Benjamín Tapia", "ARQ", 71],
        ["Augusto Barrios", "DEF", 74], ["Yerko Águila", "DEF", 74], ["Álvaro Cazula", "DEF", 74], ["Andrés Barboza", "DEF", 74], ["Javier Rivera", "DEF", 72], ["Guillermo Cubillos", "DEF", 72],
        ["Nahuel Donadell", "MED", 75], ["Boris Sagredo", "MED", 74], ["Agustín Maidana", "MED", 74], ["Camilo Rencoret", "MED", 73], ["Mauricio Iturra", "MED", 72],
        ["Bairon Monroy", "DEL", 75], ["Camilo Melivilú", "DEL", 74], ["Alfredo Ábalos", "DEL", 75], ["Nicolás Zedán", "DEL", 73], ["Gonzalo Reyes", "DEL", 73]
      ]
    },
    {
      id: "rec",
      name: "Deportes Recoleta",
      rivalId: "mag",
      stadium: "Municipal de Recoleta",
      boardGoal: "Meterse en Liguilla",
      aiFormation: "4-4-2",
      aiStyle: "counter",
      players: [
        ["Álvaro Salazar", "ARQ", 74], ["Jaime Vargas", "ARQ", 71],
        ["Francisco Alarcón", "DEF", 74], ["Camilo Rodríguez", "DEF", 74], ["Christian Cepeda", "DEF", 74], ["Ignacio Lara", "DEF", 73], ["Brayams Viveros", "DEF", 72], ["Daniel Viveros", "DEF", 72],
        ["Federico Martín", "MED", 75], ["Branco Provoste", "MED", 74], ["Mikel Arguinarena", "MED", 74], ["Felipe Báez", "MED", 73], ["Nicolás Carvajal", "MED", 72],
        ["Germán Estigarribia", "DEL", 76], ["Roberto Riveros", "DEL", 74], ["Gonzalo Álvarez", "DEL", 74], ["Pedro Sánchez", "DEL", 73], ["Javier Espinoza", "DEL", 72]
      ]
    },
    {
      id: "cop",
      name: "Deportes Copiapó",
      rivalId: "ant",
      stadium: "Luis Valenzuela Hermosilla",
      boardGoal: "Clasificar a Liguilla",
      aiFormation: "3-4-2-1",
      aiStyle: "counter",
      players: [
        ["Richard Leyton", "ARQ", 74], ["Nicolás Temperini", "ARQ", 72],
        ["Fabián Torres", "DEF", 74], ["Nozomi Kimura", "DEF", 73], ["John Santander", "DEF", 74], ["Diego Opazo", "DEF", 73], ["Salvador Sánchez", "DEF", 73], ["Marcelo Filla", "DEF", 72],
        ["Iván Ledezma", "MED", 75], ["Axl Ríos", "MED", 74], ["Claudio Zamorano", "MED", 73], ["Jorge Ortiz", "MED", 74], ["Gastón Pérez", "MED", 72],
        ["Manuel López", "DEL", 78], ["Lautaro Palacios", "DEL", 75], ["Carlos Ross", "DEL", 74], ["Carlos Soza", "DEL", 73], ["Maximiliano Rojas", "DEL", 72]
      ]
    },
    {
      id: "ue",
      name: "Unión Española",
      rivalId: "pal",
      stadium: "Estadio Santa Laura",
      boardGoal: "Pelear el Retorno a Primera",
      aiFormation: "3-4-3-rombo",
      aiStyle: "possession",
      players: [
        ["Martín Parra", "ARQ", 74], ["Julio Fierro", "ARQ", 72],
        ["José Aja", "DEF", 75], ["Bastián Roco", "DEF", 75], ["Sebastián Pereira", "DEF", 74], ["Gabriel Norambuena", "DEF", 73], ["Martín Ormeño", "DEF", 72], ["Milovan Celis", "DEF", 72],
        ["Ángelo Araos", "MED", 76], ["Renato Cordero", "MED", 75], ["Ignacio Núñez", "MED", 75], ["Felipe Massri", "MED", 74], ["Bruno Jáuregui", "MED", 73],
        ["Patricio Rubio", "DEL", 77], ["Pablo Aránguiz", "DEL", 77], ["Andrés Vilches", "DEL", 75], ["Franco Ratotti", "DEL", 73], ["Benjamín Droguett", "DEL", 73]
      ]
    },
    {
      id: "iqq",
      name: "Deportes Iquique",
      rivalId: "sma",
      stadium: "Tierra de Campeones",
      boardGoal: "Pelear Liguilla de Ascenso",
      aiFormation: "3-2-4-1",
      aiStyle: "press",
      players: [
        ["Leandro Requena", "ARQ", 75], ["Daniel Castillo", "ARQ", 74],
        ["Matías Blázquez", "DEF", 75], ["Franco Ledesma", "DEF", 74], ["Dilan Rojas", "DEF", 74], ["Vicente Concha", "DEF", 73], ["Felipe Espinoza", "DEF", 73], ["Jorge Ayala", "DEF", 72],
        ["Diego Orellana", "MED", 75], ["César González", "MED", 75], ["Joaquín Pereyra", "MED", 74], ["Brayan Garrido", "MED", 73], ["Agustín Olguín", "MED", 72],
        ["Edson Puch", "DEL", 77], ["Álvaro Ramos", "DEL", 76], ["Simón Contreras", "DEL", 74], ["Agustín Venezia", "DEL", 73], ["Bayron Barrera", "DEL", 72]
      ]
    },
    {
      id: "dpm",
      name: "Deportes Puerto Montt",
      rivalId: "tem",
      stadium: "Estadio Chinquihue",
      boardGoal: "Mitad de Tabla / Liguilla",
      aiFormation: "4-4-2",
      aiStyle: "lowblock",
      players: [
        ["Luis Ureta", "ARQ", 74], ["Gonzalo Collao", "ARQ", 73],
        ["Byron Nieto", "DEF", 75], ["Maximiliano Riveros", "DEF", 73], ["Nicolás Mancilla", "DEF", 73], ["Kevin Egaña", "DEF", 72], ["Ariel Morales", "DEF", 72], ["Francisco Calisto", "DEF", 72],
        ["Juan Jaime", "MED", 74], ["Jason Flores", "MED", 73], ["Alexis Sabella", "MED", 74], ["Cristóbal Vargas", "MED", 73], ["Danilo Díaz", "MED", 72],
        ["Reiner Castro", "DEL", 74], ["Richard Paredes", "DEL", 73], ["Luciano Vásquez", "DEL", 73], ["Bryan Taiva", "DEL", 72], ["Salvador Negrete", "DEL", 71]
      ]
    },
    {
      id: "tem",
      name: "Deportes Temuco",
      rivalId: "dpm",
      stadium: "Germán Becker",
      boardGoal: "Pelear Clasificación a Liguilla",
      aiFormation: "3-4-1-2",
      aiStyle: "possession",
      players: [
        ["Yerko Urra", "ARQ", 76], ["Bastián Escobar", "ARQ", 70],
        ["Luis Casanova", "DEF", 75], ["Brian Torrealba", "DEF", 74], ["Enzo Lettieri", "DEF", 73], ["Miguel Sanhueza", "DEF", 73], ["Rodrigo González", "DEF", 73], ["Frank Valenzuela", "DEF", 72],
        ["Diego Buonanotte", "MED", 76], ["Camilo Núñez", "MED", 74], ["Claudio Álvarez", "MED", 72], ["Juan José Garrido", "MED", 72], ["Franco Quijada", "MED", 71],
        ["Matías Donoso", "DEL", 75], ["Luis Miguel Acevedo", "DEL", 75], ["Maximiliano Cuadra", "DEL", 74], ["Felipe Reynero", "DEL", 73], ["Brayan Valdivia", "DEL", 72]
      ]
    },
    {
      id: "cur",
      name: "Curicó Unido",
      rivalId: "ran",
      stadium: "Estadio La Granja",
      boardGoal: "Consolidar Plantel en Primera B",
      aiFormation: "4-4-2-rombo",
      aiStyle: "possession",
      players: [
        ["Damián Tello", "ARQ", 73], ["Tomás Vergara", "ARQ", 70],
        ["Ronald De La Fuente", "DEF", 75], ["Rodrigo Colombo", "DEF", 74], ["Francisco Oliver", "DEF", 73], ["Henry Sanhueza", "DEF", 73], ["Cristopher Medina", "DEF", 72], ["Williams Sáez", "DEF", 71],
        ["Bruno Veglio", "MED", 74], ["Joaquín Romo", "MED", 73], ["Diego Muñoz", "MED", 72], ["Javier Retamales", "MED", 72], ["Enzo Ormeño", "MED", 71],
        ["Leandro Benegas", "DEL", 76], ["Cristián Bustamante", "DEL", 73], ["Mauro Lopes", "DEL", 73], ["Ian Aliaga", "DEL", 72], ["Benjamín Inostroza", "DEL", 72]
      ]
    },
    {
      id: "dsc",
      name: "Deportes Santa Cruz",
      rivalId: "cur",
      stadium: "Joaquín Muñoz García",
      boardGoal: "Mantener la Categoría",
      aiFormation: "4-4-2",
      aiStyle: "lowblock",
      players: [
        ["Juan Dobboletta", "ARQ", 73], ["Maximiliano Henríquez", "ARQ", 70],
        ["Hardy Cavero", "DEF", 73], ["David Tati", "DEF", 73], ["Gino Alucema", "DEF", 72], ["Esteban Flores", "DEF", 72], ["Braian Camisassa", "DEF", 72], ["Nazareno Romero", "DEF", 71],
        ["Matías Santos", "MED", 74], ["Santiago Mederos", "MED", 73], ["Hugo Herrera", "MED", 72], ["Diego Acevedo", "MED", 72], ["Diego Plaza Ramos", "MED", 71],
        ["Diego Arias", "DEL", 78], ["Mathías Pinto", "DEL", 74], ["Juan Delgado", "DEL", 74], ["Nadir Zeineddin", "DEL", 72], ["Cristián Pardo", "DEL", 72]
      ]
    },
    {
      id: "usf",
      name: "Unión San Felipe",
      rivalId: "slq",
      stadium: "Municipal de San Felipe",
      boardGoal: "Evitar el Descenso",
      aiFormation: "5-3-2",
      aiStyle: "lowblock",
      players: [
        ["Pablo Heredia", "ARQ", 73], ["Leandro Cañete", "ARQ", 72],
        ["Facundo Monteseirín", "DEF", 73], ["Yair Marín", "DEF", 72], ["Andrew Zamorano", "DEF", 72], ["Axel León", "DEF", 71], ["Byron Guajardo", "DEF", 71], ["Kevin Serrano", "DEF", 71],
        ["Gonzalo Jara González", "MED", 73], ["Norberto Palmieri", "MED", 72], ["Jorge Nicolás Brun", "MED", 72], ["Bryan González", "MED", 71], ["Raimundo Díaz", "MED", 70],
        ["Franco Lobos", "DEL", 73], ["Bruno Vides", "DEL", 73], ["Agustín Fontana", "DEL", 73], ["Bairo Riveros", "DEL", 71], ["Benjamín Aravena", "DEL", 71]
      ]
    },
    {
      id: "ran",
      name: "Rangers de Talca",
      rivalId: "cur",
      stadium: "Fiscal de Talca",
      boardGoal: "Salvar la Categoría y Pelear Arriba",
      aiFormation: "4-4-2",
      aiStyle: "counter",
      players: [
        ["Cristián Campestrini", "ARQ", 74], ["Fabián Cerda", "ARQ", 72],
        ["Carlos Labrín", "DEF", 73], ["Lautaro Rigazzi", "DEF", 72], ["Kevin Vásquez", "DEF", 72], ["José Navarrete", "DEF", 71], ["Agustín Mora", "DEF", 71], ["Claudio Servetti", "DEF", 71],
        ["Mauro González", "MED", 74], ["Alejandro Márquez", "MED", 73], ["Juan Méndez", "MED", 72], ["Alonso Rodríguez", "MED", 71], ["Sebastián Acuña", "MED", 71],
        ["Sebastián Ribas", "DEL", 74], ["Manuel Vicuña", "DEL", 72], ["Damián González", "DEL", 72], ["Javier Araya", "DEL", 71], ["Ignacio Ibáñez", "DEL", 71]
      ]
    }
  ]
};

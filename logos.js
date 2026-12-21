// ============================================================================
// ESCUDOS HERÁLDICOS SVG 100% LOCALES PARA LOS 32 CLUBES PROFESIONALES DE CHILE
// Cero llamadas a servidores externos (sin ESPN ni SofaScore API).
// También provee los colores oficiales de camiseta para las fichitas 2D.
// ============================================================================

(() => {
  const CLUB_CREST_CATALOG = [
    // --- LIGA DE PRIMERA 2026 (16) ---
    { keys: ["colocolo"], code: "CC", pattern: "halves", c1: "#ffffff", c2: "#111827", c3: "#facc15", star: true, text: "#0f172a" },
    { keys: ["universidaddechile", "udechile"], code: "U", pattern: "emblem", c1: "#1d4ed8", c2: "#dc2626", c3: "#ffffff", star: true, text: "#ffffff" },
    { keys: ["universidadcatolica", "ucatolica"], code: "UC", pattern: "band", c1: "#ffffff", c2: "#1d4ed8", c3: "#dc2626", star: false, text: "#ffffff" },
    { keys: ["everton", "evertoncd", "evertondevinadelmar"], code: "EVE", pattern: "sash", c1: "#1e3a8a", c2: "#facc15", c3: "#facc15", star: true, text: "#ffffff" },
    { keys: ["coquimbounido", "coquimbo"], code: "COQ", pattern: "stripes", c1: "#facc15", c2: "#111827", c3: "#ffffff", star: true, text: "#facc15" },
    { keys: ["deporteslimache", "limache"], code: "LIM", pattern: "halves", c1: "#ef4444", c2: "#111827", c3: "#facc15", star: false, text: "#ffffff" },
    { keys: ["deporteslaserena", "laserena"], code: "SER", pattern: "solid", c1: "#881337", c2: "#f8fafc", c3: "#fde047", star: false, text: "#ffffff" },
    { keys: ["nublense"], code: "ÑUB", pattern: "solid", c1: "#dc2626", c2: "#111827", c3: "#ffffff", star: false, text: "#ffffff" },
    { keys: ["deportesconcepcion", "concepcion"], code: "CON", pattern: "solid", c1: "#7e22ce", c2: "#ffffff", c3: "#facc15", star: false, text: "#ffffff" },
    { keys: ["palestino", "cdpalestino"], code: "PAL", pattern: "tricolor", c1: "#16a34a", c2: "#dc2626", c3: "#111827", star: false, text: "#ffffff" },
    { keys: ["huachipato", "huachipatofc"], code: "HUA", pattern: "halves", c1: "#1d4ed8", c2: "#0f172a", c3: "#38bdf8", star: true, text: "#ffffff" },
    { keys: ["ohiggins", "ohigginsfc"], code: "OHI", pattern: "solid", c1: "#0ea5e9", c2: "#16a34a", c3: "#facc15", star: true, text: "#ffffff" },
    { keys: ["audaxitaliano", "audax"], code: "AUD", pattern: "tricolor", c1: "#15803d", c2: "#ffffff", c3: "#dc2626", star: false, text: "#ffffff" },
    { keys: ["cobresal", "cdcobresal"], code: "CSL", pattern: "sash", c1: "#ffffff", c2: "#ea580c", c3: "#16a34a", star: true, text: "#0f172a" },
    { keys: ["unionlacalera", "ulacalera", "lacalera"], code: "ULC", pattern: "solid", c1: "#dc2626", c2: "#ffffff", c3: "#111827", star: false, text: "#ffffff" },
    { keys: ["universidaddeconcepcion", "univconcepcion", "udec"], code: "UDC", pattern: "halves", c1: "#facc15", c2: "#1e3a8a", c3: "#ffffff", star: false, text: "#ffffff" },

    // --- PRIMERA B 2026 (16) ---
    { keys: ["cobreloa"], code: "COB", pattern: "solid", c1: "#ea580c", c2: "#111827", c3: "#facc15", star: true, text: "#ffffff" },
    { keys: ["sanluisdequillota", "sanluis"], code: "SLQ", pattern: "sash", c1: "#facc15", c2: "#111827", c3: "#111827", star: false, text: "#0f172a" },
    { keys: ["deportesantofagasta", "antofagasta"], code: "ANT", pattern: "halves", c1: "#0284c7", c2: "#ffffff", c3: "#1e3a8a", star: false, text: "#0f172a" },
    { keys: ["santiagowanderers", "wanderers"], code: "SW", pattern: "solid", c1: "#15803d", c2: "#ffffff", c3: "#fde047", star: true, text: "#ffffff" },
    { keys: ["magallanes"], code: "MAG", pattern: "stripes", c1: "#0ea5e9", c2: "#ffffff", c3: "#0f172a", star: true, text: "#0f172a" },
    { keys: ["sanmarcosdearica", "sanmarcos"], code: "SMA", pattern: "solid", c1: "#0284c7", c2: "#1e3a8a", c3: "#ffffff", star: false, text: "#ffffff" },
    { keys: ["deportesrecoleta", "recoleta"], code: "REC", pattern: "stripes", c1: "#1d4ed8", c2: "#ffffff", c3: "#38bdf8", star: false, text: "#ffffff" },
    { keys: ["deportescopiapo", "copiapo"], code: "COP", pattern: "stripes", c1: "#dc2626", c2: "#ffffff", c3: "#15803d", star: false, text: "#ffffff" },
    { keys: ["unionespanola"], code: "UE", pattern: "solid", c1: "#dc2626", c2: "#facc15", c3: "#facc15", star: true, text: "#facc15" },
    { keys: ["deportesiquique", "iquique"], code: "IQQ", pattern: "solid", c1: "#38bdf8", c2: "#0c4a6e", c3: "#ffffff", star: false, text: "#0f172a" },
    { keys: ["deportespuertomontt", "puertomontt"], code: "DPM", pattern: "halves", c1: "#ffffff", c2: "#15803d", c3: "#0284c7", star: false, text: "#0f172a" },
    { keys: ["deportestemuco", "temuco"], code: "TEM", pattern: "band", c1: "#ffffff", c2: "#15803d", c3: "#15803d", star: false, text: "#ffffff" },
    { keys: ["curicounido", "curico"], code: "CUR", pattern: "sash", c1: "#ffffff", c2: "#dc2626", c3: "#111827", star: false, text: "#0f172a" },
    { keys: ["deportessantacruz", "santacruz"], code: "DSC", pattern: "band", c1: "#ffffff", c2: "#1e3a8a", c3: "#1e3a8a", star: false, text: "#ffffff" },
    { keys: ["unionsanfelipe", "sanfelipe"], code: "USF", pattern: "halves", c1: "#dc2626", c2: "#ffffff", c3: "#dc2626", star: true, text: "#0f172a" },
    { keys: ["rangersdetalca", "rangers"], code: "RAN", pattern: "stripes", c1: "#dc2626", c2: "#111827", c3: "#ffffff", star: false, text: "#ffffff" },
    { keys: ["trasandinodelosandes", "trasandino"], code: "TRA", pattern: "solid", c1: "#16a34a", c2: "#ffffff", c3: "#facc15", star: false, text: "#ffffff" }
  ];

  function norm(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '');
  }

  function buildSvgDataUri(cfg) {
    const { code, pattern, c1, c2, c3, star, text } = cfg;
    let bodyFill = `<rect x="8" y="8" width="84" height="96" fill="${c1}"/>`;

    if (pattern === 'halves') {
      bodyFill = `
        <rect x="8" y="8" width="42" height="96" fill="${c1}"/>
        <rect x="50" y="8" width="42" height="96" fill="${c2}"/>`;
    } else if (pattern === 'stripes') {
      bodyFill = `
        <rect x="8" y="8" width="84" height="96" fill="${c2}"/>
        <rect x="16" y="8" width="14" height="96" fill="${c1}"/>
        <rect x="43" y="8" width="14" height="96" fill="${c1}"/>
        <rect x="70" y="8" width="14" height="96" fill="${c1}"/>`;
    } else if (pattern === 'tricolor') {
      bodyFill = `
        <rect x="8" y="8" width="28" height="96" fill="${c1}"/>
        <rect x="36" y="8" width="28" height="96" fill="#ffffff"/>
        <rect x="64" y="8" width="28" height="96" fill="${c2}"/>`;
    } else if (pattern === 'band') {
      bodyFill = `
        <rect x="8" y="8" width="84" height="96" fill="${c1}"/>
        <rect x="8" y="38" width="84" height="26" fill="${c2}"/>`;
    } else if (pattern === 'sash') {
      bodyFill = `
        <rect x="8" y="8" width="84" height="96" fill="${c1}"/>
        <polygon points="8,76 8,96 26,96 92,28 92,8 74,8" fill="${c2}"/>`;
    } else if (pattern === 'emblem') {
      bodyFill = `
        <rect x="8" y="8" width="84" height="96" fill="${c1}"/>
        <circle cx="50" cy="54" r="24" fill="${c2}" stroke="#ffffff" stroke-width="3"/>`;
    }

    const badgePill =
      pattern === 'band' || pattern === 'emblem'
        ? ''
        : `<rect x="20" y="39" width="60" height="24" rx="7" fill="rgba(15,23,42,0.82)" stroke="${c3}" stroke-width="1.5"/>`;

    const textColor = pattern === 'band' || pattern === 'emblem' ? text : '#ffffff';
    const starSvg = star
      ? `<polygon points="50,15 52.8,21 59.2,21.5 54.3,25.6 55.8,31.8 50,28.4 44.2,31.8 45.7,25.6 40.8,21.5 47.2,21" fill="#facc15" stroke="#0f172a" stroke-width="1"/>`
      : '';

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 112">
      <defs>
        <clipPath id="sh">
          <path d="M50 6 L89 19 L89 56 C89 81 71 97 50 106 C29 97 11 81 11 56 L11 19 Z"/>
        </clipPath>
      </defs>
      <g clip-path="url(#sh)">
        ${bodyFill}
        <path d="M11 6 L89 6 L50 56 Z" fill="rgba(255,255,255,0.12)"/>
      </g>
      <path d="M50 6 L89 19 L89 56 C89 81 71 97 50 106 C29 97 11 81 11 56 L11 19 Z" fill="none" stroke="${c3}" stroke-width="4.5"/>
      ${starSvg}
      ${badgePill}
      <text x="50" y="56" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="${code.length > 2 ? 15 : 18}" fill="${textColor}">${code}</text>
    </svg>`;

    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  CLUB_CREST_CATALOG.forEach((c) => {
    c.svgUri = buildSvgDataUri(c);
  });

  function findClubEntry(teamName) {
    const n = norm(teamName);
    if (!n) return null;
    return (
      CLUB_CREST_CATALOG.find((c) => c.keys.some((k) => k === n)) ||
      CLUB_CREST_CATALOG.find((c) => c.keys.some((k) => n.includes(k) || k.includes(n))) ||
      null
    );
  }

  function genericFallbackSvg(teamName) {
    const code = String(teamName || 'CL')
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 3)
      .toUpperCase();
    return buildSvgDataUri({
      code,
      pattern: 'solid',
      c1: '#1e3a8a',
      c2: '#2563eb',
      c3: '#38bdf8',
      star: false,
      text: '#ffffff'
    });
  }

  window.getClubKitColors = function (teamName) {
    const entry = findClubEntry(teamName);
    if (!entry) return { primary: '#2563eb', secondary: '#ffffff', text: '#ffffff' };
    const isLight = entry.c1 === '#ffffff' || entry.c1 === '#f8fafc' || entry.c1 === '#facc15' || entry.c1 === '#38bdf8';
    return {
      primary: entry.c1,
      secondary: entry.c2,
      border: entry.c3,
      text: isLight ? '#0f172a' : '#ffffff'
    };
  };

  window.getClubCrestUrls = function (teamName) {
    const entry = findClubEntry(teamName);
    const uri = entry ? entry.svgUri : genericFallbackSvg(teamName);
    return { primary: uri, fallback: uri };
  };

  window.renderClubCrestHTML = function (teamName, _unused = '', className = 'club-crest-img') {
    const { primary } = window.getClubCrestUrls(teamName);
    const safeName = String(teamName || '').replace(/"/g, '&quot;');
    return `<img src="${primary}" alt="${safeName}" class="${className}">`;
  };

  window.hydrateAllClubLogos = function () {
    const D = window.CHILE_DATA;
    if (!D) return;
    const enrichList = (arr) => {
      (arr || []).forEach((row) => {
        const { primary } = window.getClubCrestUrls(row.team);
        row.logo = primary;
      });
    };
    enrichList(D.standings2026);
    if (D.sofascore) {
      enrichList(D.sofascore.primera?.standings);
      enrichList(D.sofascore.primera?.teamStats);
      enrichList(D.sofascore.primerab?.standings);
      enrichList(D.sofascore.primerab?.teamStats);
      enrichList(D.sofascore.copachile?.teamStats);
      (D.sofascore.copachile?.groups || []).forEach((g) => enrichList(g.rows));
    }
  };

  window.hydrateAllClubLogos();
})();

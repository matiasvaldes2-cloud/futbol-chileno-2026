// ============================================================================
// SISTEMA DE ESCUDOS OFICIALES + HERÁLDICA SVG PARA LOS 32 CLUBES DE CHILE
// Garantiza escudos nítidos al 100% (online con PNG oficial ESPN/SofaScore
// y fallback instantáneo SVG personalizado sin conexión, compatible con CSP MV3).
// ============================================================================

(() => {
  // Catálogo de los 32 clubes profesionales (16 Primera División + 16 Primera B)
  // espnId verificados para CDN oficial: https://a.espncdn.com/i/teamlogos/soccer/500/{id}.png
  const CLUB_CREST_CATALOG = [
    // --- LIGA DE PRIMERA 2026 (16) ---
    { keys: ["colocolo"], code: "CC", espnId: 2688, pattern: "halves", c1: "#ffffff", c2: "#111827", c3: "#facc15", star: true, text: "#0f172a" },
    { keys: ["universidaddechile", "udechile"], code: "U", espnId: 4139, pattern: "emblem", c1: "#1d4ed8", c2: "#dc2626", c3: "#ffffff", star: true, text: "#ffffff" },
    { keys: ["universidadcatolica", "ucatolica"], code: "UC", espnId: 885, pattern: "band", c1: "#ffffff", c2: "#1d4ed8", c3: "#dc2626", star: false, text: "#ffffff" },
    { keys: ["everton", "evertoncd", "evertondevinadelmar"], code: "EVE", espnId: 4129, pattern: "sash", c1: "#1e3a8a", c2: "#facc15", c3: "#facc15", star: true, text: "#ffffff" },
    { keys: ["coquimbounido", "coquimbo"], code: "COQ", espnId: 8186, pattern: "stripes", c1: "#facc15", c2: "#111827", c3: "#ffffff", star: true, text: "#facc15" },
    { keys: ["deporteslimache", "limache"], code: "LIM", espnId: 19195, pattern: "halves", c1: "#ef4444", c2: "#111827", c3: "#facc15", star: false, text: "#ffffff" },
    { keys: ["deporteslaserena", "laserena"], code: "SER", espnId: 4137, pattern: "solid", c1: "#881337", c2: "#f8fafc", c3: "#fde047", star: false, text: "#ffffff" },
    { keys: ["nublense"], code: "ÑUB", espnId: 7427, pattern: "solid", c1: "#dc2626", c2: "#111827", c3: "#ffffff", star: false, text: "#ffffff" },
    { keys: ["deportesconcepcion", "concepcion"], code: "CON", espnId: 8110, pattern: "solid", c1: "#7e22ce", c2: "#ffffff", c3: "#facc15", star: false, text: "#ffffff" },
    { keys: ["palestino", "cdpalestino"], code: "PAL", espnId: 4422, pattern: "tricolor", c1: "#16a34a", c2: "#dc2626", c3: "#111827", star: false, text: "#ffffff" },
    { keys: ["huachipato", "huachipatofc"], code: "HUA", espnId: 4134, pattern: "halves", c1: "#1d4ed8", c2: "#0f172a", c3: "#38bdf8", star: true, text: "#ffffff" },
    { keys: ["ohiggins", "ohigginsfc"], code: "OHI", espnId: 6072, pattern: "solid", c1: "#0ea5e9", c2: "#16a34a", c3: "#facc15", star: true, text: "#ffffff" },
    { keys: ["audaxitaliano", "audax"], code: "AUD", espnId: 4138, pattern: "tricolor", c1: "#15803d", c2: "#ffffff", c3: "#dc2626", star: false, text: "#ffffff" },
    { keys: ["cobresal", "cdcobresal"], code: "CSL", espnId: 4133, pattern: "sash", c1: "#ffffff", c2: "#ea580c", c3: "#16a34a", star: true, text: "#0f172a" },
    { keys: ["unionlacalera", "ulacalera", "lacalera"], code: "ULC", espnId: 10144, pattern: "solid", c1: "#dc2626", c2: "#ffffff", c3: "#111827", star: false, text: "#ffffff" },
    { keys: ["universidaddeconcepcion", "univconcepcion", "udec"], code: "UDC", espnId: 5362, pattern: "halves", c1: "#facc15", c2: "#1e3a8a", c3: "#ffffff", star: false, text: "#ffffff" },

    // --- PRIMERA B 2026 (16) ---
    { keys: ["cobreloa"], code: "COB", espnId: 4132, pattern: "solid", c1: "#ea580c", c2: "#111827", c3: "#facc15", star: true, text: "#ffffff" },
    { keys: ["sanluisdequillota", "sanluis"], code: "SLQ", espnId: 10145, pattern: "sash", c1: "#facc15", c2: "#111827", c3: "#111827", star: false, text: "#0f172a" },
    { keys: ["deportesantofagasta", "antofagasta"], code: "ANT", espnId: 8185, pattern: "halves", c1: "#0284c7", c2: "#ffffff", c3: "#1e3a8a", star: false, text: "#0f172a" },
    { keys: ["santiagowanderers", "wanderers"], code: "SW", espnId: 4136, pattern: "solid", c1: "#15803d", c2: "#ffffff", c3: "#fde047", star: true, text: "#ffffff" },
    { keys: ["magallanes"], code: "MAG", espnId: 17605, pattern: "stripes", c1: "#0ea5e9", c2: "#ffffff", c3: "#0f172a", star: true, text: "#0f172a" },
    { keys: ["sanmarcosdearica", "sanmarcos"], code: "SMA", espnId: 14259, pattern: "solid", c1: "#0284c7", c2: "#1e3a8a", c3: "#ffffff", star: false, text: "#ffffff" },
    { keys: ["deportesrecoleta", "recoleta"], code: "REC", espnId: null, pattern: "stripes", c1: "#1d4ed8", c2: "#ffffff", c3: "#38bdf8", star: false, text: "#ffffff" },
    { keys: ["deportescopiapo", "copiapo"], code: "COP", espnId: 17606, pattern: "stripes", c1: "#dc2626", c2: "#ffffff", c3: "#15803d", star: false, text: "#ffffff" },
    { keys: ["unionespanola"], code: "UE", espnId: 4140, pattern: "solid", c1: "#dc2626", c2: "#facc15", c3: "#facc15", star: true, text: "#facc15" },
    { keys: ["deportesiquique", "iquique"], code: "IQQ", espnId: 8187, pattern: "solid", c1: "#38bdf8", c2: "#0c4a6e", c3: "#ffffff", star: false, text: "#0f172a" },
    { keys: ["deportespuertoMontt", "deportespuertomontt", "puertomontt"], code: "DPM", espnId: null, pattern: "halves", c1: "#ffffff", c2: "#15803d", c3: "#0284c7", star: false, text: "#0f172a" },
    { keys: ["deportestemuco", "temuco"], code: "TEM", espnId: 14764, pattern: "band", c1: "#ffffff", c2: "#15803d", c3: "#15803d", star: false, text: "#ffffff" },
    { keys: ["curicounido", "curico"], code: "CUR", espnId: 10143, pattern: "sash", c1: "#ffffff", c2: "#dc2626", c3: "#111827", star: false, text: "#0f172a" },
    { keys: ["deportessantacruz", "santacruz"], code: "DSC", espnId: null, pattern: "band", c1: "#ffffff", c2: "#1e3a8a", c3: "#1e3a8a", star: false, text: "#ffffff" },
    { keys: ["unionsanfelipe", "sanfelipe"], code: "USF", espnId: 8188, pattern: "halves", c1: "#dc2626", c2: "#ffffff", c3: "#dc2626", star: true, text: "#0f172a" },
    { keys: ["rangersdetalca", "rangers"], code: "RAN", espnId: 4135, pattern: "stripes", c1: "#dc2626", c2: "#111827", c3: "#ffffff", star: false, text: "#ffffff" },
    { keys: ["trasandinodelosandes", "trasandino"], code: "TRA", espnId: null, pattern: "solid", c1: "#16a34a", c2: "#ffffff", c3: "#facc15", star: false, text: "#ffffff" }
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
        : `<rect x="20" y="39" width="60" height="24" rx="7" fill="rgba(15,23,42,0.78)" stroke="${c3}" stroke-width="1.5"/>`;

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
        <path d="M11 6 L89 6 L50 56 Z" fill="rgba(255,255,255,0.09)"/>
      </g>
      <path d="M50 6 L89 19 L89 56 C89 81 71 97 50 106 C29 97 11 81 11 56 L11 19 Z" fill="none" stroke="${c3}" stroke-width="4.5"/>
      ${starSvg}
      ${badgePill}
      <text x="50" y="56" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="${code.length > 2 ? 15 : 18}" fill="${textColor}">${code}</text>
    </svg>`;

    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  // Pre-compilar SVG de cada club
  CLUB_CREST_CATALOG.forEach((c) => {
    c.svgUri = buildSvgDataUri(c);
    c.cdnUrl = c.espnId ? `https://a.espncdn.com/i/teamlogos/soccer/500/${c.espnId}.png` : null;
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

  // Devuelve { primary, fallback } para cualquier club
  window.getClubCrestUrls = function (teamName, existingLogo = '') {
    const entry = findClubEntry(teamName);
    const fallback = entry ? entry.svgUri : genericFallbackSvg(teamName);
    const primary = existingLogo || entry?.cdnUrl || fallback;
    return { primary, fallback };
  };

  // Devuelve HTML <img> listo con fallback automático CSP-safe
  window.renderClubCrestHTML = function (teamName, existingLogo = '', className = 'club-crest-img') {
    const { primary, fallback } = window.getClubCrestUrls(teamName, existingLogo);
    const safeName = String(teamName || '').replace(/"/g, '&quot;');
    return `<img src="${primary}" data-fallback="${fallback}" alt="${safeName}" class="${className}" loading="lazy">`;
  };

  // Listener global CSP-compatible (sin atributos inline onerror) para cambiar a SVG si falla un PNG externo
  window.addEventListener(
    'error',
    (e) => {
      const target = e.target;
      if (target && target.tagName === 'IMG' && target.dataset && target.dataset.fallback) {
        if (target.src !== target.dataset.fallback) {
          target.src = target.dataset.fallback;
        }
      }
    },
    true
  );

  // Hidrata automáticamente todas las tablas de window.CHILE_DATA con sus escudos
  window.hydrateAllClubLogos = function () {
    const D = window.CHILE_DATA;
    if (!D) return;

    const enrichList = (arr) => {
      (arr || []).forEach((row) => {
        const { primary, fallback } = window.getClubCrestUrls(row.team, row.logo);
        row.logo = primary;
        row.logoFallback = fallback;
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

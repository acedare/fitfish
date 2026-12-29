// Drawings for every catch.
(function () {
  const K = '#06232f';
  const S = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const p = (d, f) => `<path d="${d}" fill="${f}" ${S}/>`;
  const line = (d, c = K, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const dot = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const eye = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${S}/>` + dot(x - 1, y, r / 2.2, K);
  const body = (c, fin, h = 26) => p('M82 40 L112 18 Q102 40 112 62 Z', fin) +
    p(`M10 40 Q50 ${40 - h * 1.7} 90 40 Q50 ${40 + h * 1.7} 10 40 Z`, c);
  const ART = {
    'Sardine': body('#b9d3dc', '#7fa3b0', 14) + line('M30 38 Q55 34 80 39', '#4d7f99') + eye(25, 37, 5),
    'Old Boot': p('M40 8 H72 V46 L100 54 Q110 58 108 70 H40 Z', '#8a5a36') + p('M40 70 H108 V76 H40 Z', '#3d2a1c') +
      line('M44 18 H62 M44 28 H62 M44 38 H62', '#f2cd7e') + dot(88, 61, 4, K),
    'Mullet': body('#9fb3a0', '#6f8572', 20) + line('M34 32 H76 M34 42 H80 M36 52 H72', '#5d7461', 2) + eye(25, 36),
    'Snapper': p('M32 24 L48 6 L76 20 Z', '#d94f4f') + body('#f2796b', '#d94f4f', 30) + line('M36 26 Q46 40 36 54') +
      line('M11 43 L22 45') + eye(25, 34),
    'Whiting': body('#e8dfbd', '#bfae78', 16) + dot(50, 38, 3, '#a8935a') + dot(62, 42, 3, '#a8935a') +
      dot(74, 38, 3, '#a8935a') + eye(25, 37, 5),
    'Clownfish': body('#ff8a2b', '#ff8a2b', 29) + p('M38 17 Q48 40 38 63 L48 65 Q58 40 48 15 Z', '#fff') +
      p('M68 22 Q74 40 68 58 L77 52 Q81 40 77 28 Z', '#fff') + eye(25, 36),
    'Pufferfish': line('M58 4 V14 M30 10 L36 19 M86 10 L80 19 M18 30 L28 33 M30 70 L36 61 M58 76 V66 M86 70 L80 61') +
      p('M84 40 L110 24 Q102 40 110 56 Z', '#c9a23c') + `<circle cx="58" cy="40" r="28" fill="#f5d76e" ${S}/>` +
      dot(70, 30, 3, '#a8842a') + dot(62, 54, 4, '#a8842a') + dot(76, 46, 3, '#a8842a') + eye(46, 32, 7) + line('M32 46 Q38 50 42 45'),
    'Swordfish': p('M48 30 L66 4 L74 28 Z', '#33539e') + p('M86 40 L114 14 Q103 40 114 66 Z', '#33539e') +
      p('M2 39 L34 35 Q64 16 96 40 Q64 64 34 45 L2 41 Z', '#5b7fd0') + eye(42, 36, 5),
    'Manta Ray': line('M70 56 Q92 66 114 76') + p('M60 14 Q82 22 116 34 Q84 40 68 58 Q60 64 52 58 Q36 40 4 34 Q38 22 60 14 Z', '#46597a') +
      p('M50 18 L44 4 L57 15 Z', '#46597a') + p('M70 18 L76 4 L63 15 Z', '#46597a') + eye(49, 27, 4) + eye(71, 27, 4),
    'Golden Marlin': p('M30 28 Q52 -6 84 32 Z', '#e08a1e') + p('M86 40 L114 14 Q103 40 114 66 Z', '#e08a1e') +
      p('M2 38 L30 34 Q62 16 96 40 Q62 64 30 46 L2 41 Z', '#ffc928') + line('M34 42 Q60 48 86 42', '#fff0a8') + eye(40, 36, 5),
    'Ghost Shark': `<g opacity=".85">` + p('M46 28 L62 4 L72 28 Z', '#bfeaf0') + p('M88 40 L116 12 L104 42 L112 60 Z', '#bfeaf0') +
      p('M6 42 Q40 14 96 40 Q56 66 6 42 Z', '#d8f7fa') + p('M46 52 L54 72 L66 52 Z', '#bfeaf0') +
      line('M42 32 V46 M49 32 V47 M56 33 V47') + line('M12 46 L18 49 L22 46 L27 51 L32 47') + dot(26, 37, 4, '#ff3b5c') + `</g>`,
    'Anchovy': body('#8fc7b5', '#5e9786', 11) + line('M32 40 H80', '#eafcff') + eye(24, 37, 5),
    'Tin Can': p('M40 14 H80 V66 H40 Z', '#aab7bd') + p('M40 27 H80 V54 H40 Z', '#d94f4f') +
      `<ellipse cx="60" cy="14" rx="20" ry="6" fill="#d5dee2" ${S}/>` + line('M60 14 L72 6'),
    'Salmon': body('#f59a86', '#8c9aa3', 22) + p('M22 33 Q50 8 80 37 Q50 26 22 33 Z', '#8c9aa3') + eye(25, 39),
    'Crab': line('M38 52 L18 62 M42 60 L28 74 M82 52 L102 62 M78 60 L92 74 M42 36 L24 26 M78 36 L96 26') +
      dot(22, 20, 11, '#e8543f') + dot(98, 20, 11, '#e8543f') + line('M22 20 L18 8 M98 20 L102 8') +
      `<ellipse cx="60" cy="48" rx="28" ry="19" fill="#e8543f" ${S}/>` + eye(50, 32) + eye(70, 32),
    'Seahorse': p('M62 10 Q84 14 76 34 Q70 44 76 54 Q80 72 60 74 Q46 72 50 62 Q56 56 62 62 Q68 58 60 50 Q48 38 58 28 L34 30 L34 22 L54 16 Z', '#ffb13d') +
      p('M76 32 L92 38 L76 50 Z', '#ffd98a') + eye(62, 20, 5),
    'Anglerfish': line('M44 24 Q34 0 18 14') + dot(18, 16, 7, '#fff27a') + p('M84 46 L112 26 Q102 46 112 66 Z', '#5a4670') +
      p('M16 46 Q50 6 92 46 Q56 82 16 56 Z', '#6d5487') + p('M16 52 L22 46 L27 56 L33 48 L38 59 L44 52 L50 60 L22 62 Z', '#fff') + eye(42, 36),
    'Coelacanth': p('M36 26 L46 8 L56 24 Z', '#2f5d8a') + p('M44 56 L40 74 L56 60 Z M70 56 L74 72 L82 56 Z', '#2f5d8a') +
      p('M88 40 L104 20 Q120 40 104 60 Z', '#2f5d8a') + p('M8 40 Q48 8 94 40 Q48 72 8 40 Z', '#3f75a8') +
      dot(46, 34, 3, '#cfe9ff') + dot(62, 46, 4, '#cfe9ff') + dot(74, 34, 3, '#cfe9ff') + dot(54, 52, 2, '#cfe9ff') + eye(25, 36),
    'Armoured Fish': p('M70 40 L114 16 Q100 40 114 62 Z', '#5f7a5a') + p('M40 24 Q72 18 92 40 Q70 58 40 58 Z', '#7d9a70') +
      p('M6 44 Q10 14 46 14 L52 62 Q22 68 6 44 Z', '#8d8f86') + p('M8 46 L20 50 L26 46 L32 54 L40 50 L42 58 L18 58 Z', '#fff') +
      line('M46 26 L32 28 M50 40 L38 44') + eye(24, 32, 7),
    'Kraken Pup': line('M42 46 Q20 56 26 72 M50 52 Q42 72 52 76 M62 52 Q74 62 66 76 M74 46 Q100 52 96 72', '#d9486b', 8) +
      p('M34 46 Q34 4 60 4 Q86 4 86 46 Q60 62 34 46 Z', '#ef5d80') + eye(49, 32, 9) + eye(72, 32, 9) + line('M55 46 Q60 50 66 46'),
    'Rainbow Koi': p('M82 40 L116 8 Q104 40 116 72 Z', '#b78bff') + p('M36 22 L60 2 L74 26 Z', '#6cc4ff') +
      p('M6 40 Q46 2 92 40 Q46 78 6 40 Z', '#fff') + dot(44, 32, 9, '#ff6b57') + dot(60, 46, 10, '#ffc44d') +
      dot(74, 36, 8, '#7fe08a') + line('M10 46 Q2 56 8 62') + eye(24, 36),
    'Founder Flounder': p('M82 46 L114 28 Q104 46 114 68 Z', '#c99a55') + p('M8 46 Q48 -2 92 46 Q48 94 8 46 Z', '#f2cd7e') +
      dot(58, 36, 5, '#c99a55') + dot(70, 54, 6, '#c99a55') + dot(46, 62, 4, '#c99a55') + eye(28, 36, 7) + eye(43, 32, 6) +
      line('M18 53 Q28 60 38 52') + p('M20 24 L18 4 L30 14 L38 2 L45 13 L55 6 L50 25 Z', '#ffd83d')
  };
  window.fishArt = name => `<svg viewBox="0 0 120 80" role="img" aria-label="${name}">${ART[name]}</svg>`;
})();

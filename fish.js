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
  // Extra catches, built from shared shapes.
  const crown = (x, y) => p(`M${x-12} ${y+14} L${x-14} ${y} L${x-5} ${y+6} L${x} ${y-4} L${x+6} ${y+6} L${x+14} ${y} L${x+12} ${y+14} Z`, '#ffd83d');
  const star = (x, y, r, f) => `<path d="M${x} ${y-r} L${x+r/3} ${y-r/3} L${x+r} ${y} L${x+r/3} ${y+r/3} L${x} ${y+r} L${x-r/3} ${y+r/3} L${x-r} ${y} L${x-r/3} ${y-r/3} Z" fill="${f}"/>`;
  const SHAPES = {
    fish: (color, fin, height, ...markings) => {
      const has = marking => markings.includes(marking);
      const t = height * .8;
      return (has('spikes') ? line('M30 26 L22 4 M42 22 L40 2 M54 23 L60 3 M66 27 L80 10 M40 58 L34 76 M58 58 L62 76') : '') +
        p(`M34 ${44 - t} L54 ${Math.max(3, 30 - t)} L70 ${44 - t} Z`, fin) + body(color, fin, height) +
        (has('stripe') ? line('M36 40 H80', fin, 5) : '') +
        (has('stripes') ? line(`M42 ${44 - t} V${36 + t} M56 ${42 - t} V${38 + t} M70 ${48 - t} V${32 + t}`, fin, 5) : '') +
        (has('band') ? line('M34 32 Q56 22 80 42', fin, 7) : '') +
        (has('spots') ? dot(48, 34, 3, fin) + dot(62, 46, 4, fin) + dot(72, 36, 3, fin) : '') +
        (has('gems') ? star(46, 40, 8, '#fff') + star(66, 32, 6, '#fff') + star(68, 50, 5, '#fff') : '') +
        (has('moon') ? '<path d="M62 24 A17 17 0 1 0 62 56 A22 22 0 0 1 62 24 Z" fill="#ffe98a"/>' : '') +
        (has('whisk') ? line('M14 44 Q4 56 8 68 M20 46 Q22 60 30 66') : '') +
        eye(25, 36) + (has('crown') ? crown(34, 6) : '');
    },
    eel: (c, d, glow = false) => (glow ? line('M20 40 Q40 10 62 40 T112 40', d, 24) : '') +
      line('M20 40 Q40 10 62 40 T112 40', K, 19) + line('M20 40 Q40 10 62 40 T112 40', c, 13) +
      line('M30 28 Q40 16 52 30 M72 50 Q84 62 96 50', d, 4) + p('M6 36 Q18 18 36 30 L30 48 Q14 52 6 42 Z', c) + eye(21, 32),
    shark: (c, d) => p('M46 28 L64 4 L76 30 Z', c) + p('M88 40 L116 10 L104 42 L112 66 Z', c) +
      p('M4 42 Q40 10 98 40 Q56 70 4 42 Z', c) + p('M10 46 Q44 62 82 46 Q48 52 10 46 Z', d) +
      p('M46 54 L56 74 L68 52 Z', c) + line('M46 34 V46 M53 34 V47') + line('M14 46 L20 50 L24 46 L29 51 L34 47') + eye(27, 36, 5),
    hammer: (c, d) => SHAPES.shark(c, d) + p('M4 18 Q18 12 22 22 L26 40 L18 62 Q4 68 4 56 L14 40 L4 28 Z', c) + eye(11, 21, 5),
    narwhal: (c, d) => line('M26 30 L2 4', d, 6) + p('M90 44 L116 24 L108 46 L116 62 Z', c) +
      p('M16 46 Q22 14 58 20 Q84 26 96 46 Q70 70 36 66 Q18 62 16 46 Z', c) + dot(52, 34, 3, '#7a8cab') + dot(64, 42, 3, '#7a8cab') + eye(30, 42, 5),
    whale: (c, d) => p('M88 40 Q104 34 102 16 Q110 24 118 14 Q118 36 98 52 Z', c) +
      p('M6 46 Q10 14 52 16 Q82 20 98 42 Q76 70 36 68 Q10 66 6 46 Z', c) + line('M10 52 Q40 58 70 52', d) +
      star(40, 30, 7, '#fff') + star(62, 40, 5, d) + star(74, 30, 4, '#fff') + star(52, 60, 4, '#fff') + line('M34 14 Q30 2 22 6 M36 14 Q40 2 48 6', d) + eye(24, 40, 5),
    ray: (c, d) => line('M70 52 Q94 56 114 76', d, 4) + p('M60 8 Q76 30 112 40 Q76 46 60 68 Q44 46 8 40 Q44 30 60 8 Z', c) +
      line('M60 26 V54 M40 40 H80', d) + eye(50, 26, 5) + eye(70, 26, 5),
    jelly: (c, d) => line('M40 42 Q32 56 40 74 M52 44 Q60 58 50 76 M68 44 Q60 58 70 76 M80 42 Q90 56 82 74', d, 4) +
      p('M30 44 Q30 6 60 6 Q90 6 90 44 Q75 36 60 44 Q45 36 30 44 Z', c) + eye(50, 26, 5) + eye(70, 26, 5),
    squid: (c, d) => line('M50 50 L40 76 M56 52 L52 76 M64 52 L68 76 M70 50 L82 76', d, 5) +
      p('M60 2 L86 30 L74 30 L74 54 H46 V30 L34 30 Z', c) + eye(52, 42) + eye(68, 42),
    octo: (c, d, crowned = false) => line('M42 46 Q14 46 12 68 M48 52 Q34 70 40 76 M58 54 Q52 66 62 76 M70 52 Q86 62 78 76 M78 46 Q106 46 108 68', c, 9) +
      p('M32 48 Q28 8 60 8 Q92 8 88 48 Q60 62 32 48 Z', c) + dot(46, 20, 4, d) + dot(76, 24, 3, d) +
      eye(49, 36, 8) + eye(71, 36, 8) + (crowned ? crown(60, 2) : ''),
    turtle: (c, d) => p('M38 46 L20 70 L44 58 Z M78 56 L96 72 L88 48 Z', d) + `<circle cx="22" cy="38" r="13" fill="${d}" ${S}/>` +
      p('M30 46 Q36 10 66 12 Q94 16 98 48 Q64 64 30 46 Z', c) + line('M48 18 L56 34 L44 50 M56 34 H76 L88 46 M76 34 L72 18', d) + eye(19, 35, 5),
    star: (c, d) => p('M60 4 L71 29 L100 31 L78 49 L86 76 L60 60 L34 76 L42 49 L20 31 L49 29 Z', c) +
      dot(60, 22, 3, d) + dot(80, 38, 3, d) + dot(40, 38, 3, d) + eye(52, 42, 5) + eye(68, 42, 5),
    prawn: (c, d) => line('M30 26 Q8 4 4 30 M34 24 Q30 2 66 6 M44 54 L40 70 M56 58 L56 74 M68 56 L74 70') +
      p('M24 38 Q30 18 64 22 Q100 28 96 58 L108 68 L88 74 L86 60 Q82 46 60 50 Q34 56 24 38 Z', c) + line('M52 24 L50 49 M68 24 L64 49 M84 32 L75 51', d) + eye(33, 33, 5),
    lobster: (c, d) => line('M44 40 L24 28 M76 40 L96 28 M44 50 L28 60 M76 50 L92 60 M46 58 L36 72 M74 58 L84 72 M54 18 Q40 2 26 6 M66 18 Q80 2 94 6') +
      p('M22 34 Q4 28 10 8 L18 18 L26 8 Q36 26 22 34 Z', c) + p('M98 34 Q116 28 110 8 L102 18 L94 8 Q84 26 98 34 Z', c) +
      p('M46 22 H74 L72 56 L82 74 H38 L48 56 Z', c) + line('M48 40 H72 M50 52 H70', d) + eye(52, 22, 5) + eye(68, 22, 5),
    dragon: (c, d) => p('M58 30 L84 8 L76 34 L96 30 L76 48 Z M52 50 L36 68 L62 62 Z', d) +
      line('M36 24 Q62 26 62 46 Q62 68 86 66 Q104 62 94 50', K, 16) + line('M36 24 Q62 26 62 46 Q62 68 86 66 Q104 62 94 50', c, 10) +
      p('M46 16 Q28 6 24 26 L4 32 L6 40 L30 36 Q48 36 46 16 Z', c) + line('M34 10 L30 2 M42 12 L48 2', d) + eye(33, 21, 5),
    fossil: (c, d) => p('M6 40 Q18 10 42 24 L40 56 Q18 70 6 40 Z', c) + line('M42 40 H92 M52 20 V60 M64 24 V56 M76 28 V52 M86 32 V48', c, 6) +
      p('M90 40 L114 18 L106 40 L114 62 Z', c) + dot(24, 34, 7, K) + line('M10 48 L18 46 L22 52 L28 47 L34 52', d),
    weed: (c, d) => line('M60 76 Q40 56 58 40 Q74 24 56 4', c, 9) + line('M46 76 Q56 54 36 42 Q22 32 34 16', d, 8) + line('M76 76 Q66 58 86 46 Q100 34 88 20', d, 8),
    tyre: (c, d) => `<circle cx="60" cy="40" r="34" fill="${c}" ${S}/><circle cx="60" cy="40" r="15" fill="${d}" ${S}/>` +
      line('M60 6 V16 M60 64 V74 M26 40 H36 M84 40 H94 M36 16 L43 23 M84 16 L77 23 M36 64 L43 57 M84 64 L77 57', d)
  };
  ART['Herring'] = SHAPES.fish('#c4d6e0', '#8aa7b8', 14);
  ART['Goby'] = SHAPES.fish('#c2a878', '#8f764a', 17, 'spots');
  ART['Pilchard'] = SHAPES.fish('#9fc0d8', '#5f86a6', 12, 'stripe');
  ART['Seaweed'] = SHAPES.weed('#4fae5c', '#2f7d3c');
  ART['Old Tyre'] = SHAPES.tyre('#3a3f44', '#8b949b');
  ART['Flathead'] = SHAPES.fish('#b59b72', '#8c7450', 13, 'spots');
  ART['Bream'] = SHAPES.fish('#c9ced3', '#e0b33c', 30);
  ART['Tailor'] = SHAPES.fish('#8fd0c4', '#e3c95a', 17);
  ART['Trevally'] = SHAPES.fish('#d8e4e8', '#f0c541', 32, 'stripe');
  ART['Starfish'] = SHAPES.star('#ff9a3c', '#ffd08a');
  ART['Prawn'] = SHAPES.prawn('#ff8f7a', '#ffc0b0');
  ART['Catfish'] = SHAPES.fish('#8b8173', '#635a4f', 19, 'whisk');
  ART['Angelfish'] = SHAPES.fish('#ffe066', '#3b3f8f', 36, 'stripes');
  ART['Blue Tang'] = SHAPES.fish('#2f7ee6', '#ffd83d', 30, 'band');
  ART['Jellyfish'] = SHAPES.jelly('#f2a6ff', '#d36be8');
  ART['Sea Turtle'] = SHAPES.turtle('#4e9a66', '#8fc98a');
  ART['Lionfish'] = SHAPES.fish('#e8674a', '#fff1e0', 24, 'stripes', 'spikes');
  ART['Squid'] = SHAPES.squid('#f7b7c6', '#e07f99');
  ART['Barramundi'] = SHAPES.fish('#b8c9b0', '#6f8a6a', 28, 'stripe');
  ART['Moray Eel'] = SHAPES.eel('#7a9a3c', '#c3d96a');
  ART['Lobster'] = SHAPES.lobster('#d9372c', '#ff7a5c');
  ART['Tuna'] = SHAPES.fish('#3d5a80', '#ffd83d', 28, 'band');
  ART['Octopus'] = SHAPES.octo('#9b59d0', '#c79bee');
  ART['Hammerhead'] = SHAPES.hammer('#8ea3b0', '#64798a');
  ART['Great White'] = SHAPES.shark('#93a7b5', '#f4f8fa');
  ART['Sunfish'] = SHAPES.fish('#b7c0cc', '#7d8796', 40, 'spots');
  ART['Narwhal'] = SHAPES.narwhal('#aebfd6', '#f7f2d8');
  ART['Megalodon'] = SHAPES.shark('#5b6470', '#e8d9c0');
  ART['Oarfish'] = SHAPES.eel('#cfe6f2', '#ff5a5a');
  ART['Fossil Fish'] = SHAPES.fossil('#d8c7a0', '#8d7a55');
  ART['Sea Dragon'] = SHAPES.dragon('#62c48a', '#f2c14e');
  ART['Lava Eel'] = SHAPES.eel('#ff5a1f', '#ffe14a', true);
  ART['Crystal Fish'] = SHAPES.fish('#b9f3ff', '#7ad9ff', 28, 'gems');
  ART['Moonfish'] = SHAPES.fish('#e9ecff', '#9aa6ff', 38, 'moon');
  ART['Phantom Ray'] = SHAPES.ray('#7fe8d8', '#3fb6a8');
  ART['Golden Kraken'] = SHAPES.octo('#ffc928', '#fff0a8', true);
  ART['Galaxy Whale'] = SHAPES.whale('#3b2a7a', '#ff8ae2');
  ART['Neptune Carp'] = SHAPES.fish('#22c1b5', '#ffd83d', 28, 'whisk', 'crown', 'gems');
  window.fishArt = name => `<svg viewBox="0 0 120 80" role="img" aria-label="${name}">${ART[name]}</svg>`;
})();

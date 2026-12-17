/* Illustrated scenes for each place. Each returns SVG markup for a 1600x900 canvas.
   To use your own picture instead, add "image": "/img/yourfile.jpg" to a venue in venues.json. */
window.SCENES = (function () {
  function dot(x, y, r, c) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + c + '"/>'; }
  function curve(x1, y1, x2, y2, sag, n, r, colors) {
    var s = '';
    for (var i = 0; i <= n; i++) {
      var t = i / n;
      s += dot(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + sag * 4 * t * (1 - t), r, colors[i % colors.length]);
    }
    return s;
  }
  function arc(cx, cy, r, a0, a1, n, rad, colors) {
    var s = '';
    for (var i = 0; i <= n; i++) {
      var a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      s += dot(cx + r * Math.cos(a), cy + r * Math.sin(a), rad, colors[i % colors.length]);
    }
    return s;
  }
  function rnd(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function lotus(cx, cy, k) {
    var s = '';
    for (var a = -72; a <= 72; a += 36) {
      s += '<ellipse cx="' + cx + '" cy="' + (cy - 55 * k) + '" rx="' + 26 * k + '" ry="' + 62 * k + '" fill="#fdf6f0" stroke="#e9c9d4" stroke-width="3" transform="rotate(' + a + ' ' + cx + ' ' + cy + ')"/>';
    }
    return s;
  }

  return {
    truck: function () {
      var s = '<circle cx="1220" cy="360" r="130" fill="#ffe0a0" opacity=".8"/>' +
        '<polygon points="0,640 250,360 470,540 700,330 1000,580 1300,390 1600,620 1600,900 0,900" fill="#b45f3f"/>' +
        '<polygon points="0,720 320,560 640,700 980,580 1300,710 1600,600 1600,900 0,900" fill="#8a432e"/>' +
        '<rect y="760" width="1600" height="140" fill="#3a2418"/>' +
        '<line x1="0" y1="840" x2="1600" y2="840" stroke="#f3c969" stroke-width="6" stroke-dasharray="70 50" opacity=".7"/>' +
        '<rect x="560" y="500" width="470" height="250" rx="8" fill="#c8502d"/>' +
        '<polygon points="540,500 1050,500 1010,420 600,430" fill="#4d5a3a"/>';
      for (var x = 600; x < 1020; x += 60) s += '<rect x="' + x + '" y="520" width="14" height="210" fill="#f3e2b8" opacity=".85"/>';
      s += '<polygon points="1030,560 1110,560 1180,640 1180,750 1030,750" fill="#e08a2c"/>' +
        '<polygon points="1050,580 1105,580 1148,632 1050,632" fill="#cfe7ef"/>';
      [680, 800, 1110].forEach(function (x) { s += dot(x, 760, 46, '#17100d') + dot(x, 760, 18, '#9a8f84'); });
      return s;
    },
    salon: function () {
      var s = '<rect y="780" width="1600" height="120" fill="#1c0a16"/>' +
        '<defs><pattern id="bp" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="30" height="60" fill="#e63946"/><rect x="30" width="30" height="60" fill="#f1f1f1"/></pattern></defs>' +
        '<ellipse cx="800" cy="380" rx="200" ry="260" fill="#f6dfe8" opacity=".92" stroke="#e0a64a" stroke-width="16"/>' +
        '<path d="M690 250 Q740 200 810 190" stroke="#fff" stroke-width="14" stroke-linecap="round" fill="none" opacity=".7"/>' +
        '<rect x="270" y="300" width="64" height="400" rx="32" fill="url(#bp)" stroke="#e0a64a" stroke-width="8"/>' +
        dot(302, 290, 26, '#e0a64a') + '<rect x="262" y="696" width="80" height="22" rx="8" fill="#e0a64a"/>' +
        '<rect x="660" y="500" width="280" height="170" rx="44" fill="#33253a"/>' +
        '<rect x="640" y="650" width="320" height="64" rx="28" fill="#43304a"/>' +
        '<rect x="780" y="714" width="40" height="80" fill="#9a8f84"/>' +
        '<ellipse cx="800" cy="796" rx="120" ry="22" fill="#9a8f84"/>' +
        '<rect x="1130" y="470" width="320" height="14" rx="6" fill="#e0a64a"/>';
      ['#ff5fa2', '#7fd1c7', '#f6c453', '#b98cff'].forEach(function (c, i) {
        s += '<rect x="' + (1160 + i * 70) + '" y="' + (400 - i * 6) + '" width="38" height="' + (70 + i * 6) + '" rx="10" fill="' + c + '"/>';
      });
      return s;
    },
    shadi: function () {
      var g = ['#ff9f1c', '#ffbf3f', '#ff7b00'];
      var s = '<circle cx="800" cy="560" r="420" fill="#ff9f1c" opacity=".12"/>' +
        curve(0, 70, 1600, 70, 70, 44, 6, ['#ffd166', '#fff3b0']) +
        curve(0, 130, 1600, 130, 50, 44, 5, ['#fff3b0', '#ffd166']) +
        '<rect x="500" y="300" width="28" height="520" fill="#e8a33d"/><rect x="1072" y="300" width="28" height="520" fill="#e8a33d"/>' +
        '<polygon points="450,300 1150,300 1060,190 540,190" fill="#b3122e"/>' +
        '<rect x="450" y="296" width="700" height="14" fill="#e8a33d"/>' +
        curve(528, 318, 1072, 318, 80, 30, 13, g) +
        curve(660, 318, 660, 560, 0, 9, 11, g) + curve(800, 318, 800, 600, 0, 11, 11, g) + curve(940, 318, 940, 560, 0, 9, 11, g) +
        '<rect x="440" y="800" width="720" height="50" fill="#7a1020"/><rect x="440" y="796" width="720" height="8" fill="#e8a33d"/>' +
        '<rect y="850" width="1600" height="50" fill="#2a0a14"/>';
      for (var i = 0; i < 9; i++) s += '<ellipse cx="' + (330 + i * 120) + '" cy="878" rx="22" ry="9" fill="#c9742c"/>' + '<path d="M' + (330 + i * 120) + ' 850 q9 14 0 24 q-9 -10 0 -24" fill="#ffd27a"/>';
      return s;
    },
    sagai: function () {
      var r = rnd(7), s = '<rect y="820" width="1600" height="80" fill="#7a3d66"/>' +
        '<rect x="458" y="700" width="24" height="130" fill="#6b8f5e"/><rect x="1118" y="700" width="24" height="130" fill="#6b8f5e"/>' +
        arc(800, 700, 330, 180, 360, 64, 17, ['#5e8c5a', '#7aa874']) +
        arc(800, 700, 330, 180, 360, 26, 24, ['#ff8fab', '#ffb3c6', '#fb6f92', '#ffffff']) +
        arc(800, 700, 330, 180, 360, 26, 9, ['#ffd166']) +
        '<circle cx="758" cy="640" r="72" fill="none" stroke="#f2c14e" stroke-width="15"/>' +
        '<circle cx="846" cy="640" r="72" fill="none" stroke="#f6d77a" stroke-width="15"/>' +
        '<polygon points="846,548 868,578 846,596 824,578" fill="#e8f6ff" stroke="#bfe3f5" stroke-width="3"/>';
      for (var i = 0; i < 40; i++) s += '<ellipse cx="' + Math.round(r() * 1600) + '" cy="' + Math.round(560 + r() * 330) + '" rx="12" ry="6" fill="' + (i % 2 ? '#ffb3c6' : '#fff') + '" opacity=".8" transform="rotate(' + Math.round(r() * 180) + ' 800 700)"/>';
      return s;
    },
    tervi: function () {
      return '<polygon points="0,640 300,520 620,620 980,500 1300,610 1600,540 1600,900 0,900" fill="#3b4b61" opacity=".75"/>' +
        '<rect y="780" width="1600" height="120" fill="#1f2a3a"/>' +
        '<defs><radialGradient id="gl"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs>' +
        '<circle cx="800" cy="560" r="300" fill="url(#gl)"/>' +
        '<path d="M650 650 Q800 790 950 650 Z" fill="#b3601f"/><ellipse cx="800" cy="650" rx="150" ry="34" fill="#d98a3d"/>' +
        '<path d="M800 450 Q858 548 800 624 Q742 548 800 450 Z" fill="#ffb347"/>' +
        '<path d="M800 520 Q826 566 800 610 Q774 566 800 520 Z" fill="#fff2c4"/>' +
        '<path d="M520 330 Q480 250 540 190 T 520 60" stroke="#fff" stroke-width="5" fill="none" opacity=".35"/>' +
        '<path d="M1090 330 Q1130 250 1070 190 T 1090 60" stroke="#fff" stroke-width="5" fill="none" opacity=".35"/>' +
        curve(0, 40, 520, 40, 60, 16, 9, ['#ffb347', '#ffd166']) + curve(1080, 40, 1600, 40, 60, 16, 9, ['#ffd166', '#ffb347']) +
        lotus(360, 790, 1) + lotus(1240, 790, 1);
    }
  };
})();

/* Level 4 — The Sunlit Greenhouse. */
(function () {
  'use strict';
  var SD = window.SD;

  function leafyPot(ctx, x, y, s, pot, leaf, leaf2) {
    ctx.fillStyle = pot;
    SD.poly(ctx, [[x - 20 * s, y], [x + 20 * s, y], [x + 14 * s, y + 30 * s], [x - 14 * s, y + 30 * s]], pot);
    ctx.fillRect(x - 22 * s, y - 7 * s, 44 * s, 9 * s);
    var rand = SD.rng(Math.round(x * 3 + y));
    for (var i = 0; i < 9; i++) {
      var a = -Math.PI / 2 + (rand() - 0.5) * 1.9;
      var len = (30 + rand() * 26) * s;
      var lx = x + Math.cos(a) * len;
      var ly = y - 6 * s + Math.sin(a) * len;
      SD.ell(ctx, lx, ly, 13 * s, 6 * s, i % 2 ? leaf : leaf2, a + 0.5);
    }
  }

  function sunflower(ctx, x, y, s, petalCol) {
    ctx.strokeStyle = '#4e8a4e';
    ctx.lineWidth = 5 * s;
    ctx.beginPath();
    ctx.moveTo(x, y + 96 * s);
    ctx.quadraticCurveTo(x + 6 * s, y + 48 * s, x, y + 12 * s);
    ctx.stroke();
    SD.ell(ctx, x - 16 * s, y + 58 * s, 17 * s, 7 * s, '#5da65d', -0.6);
    SD.ell(ctx, x + 16 * s, y + 74 * s, 17 * s, 7 * s, '#4e8a4e', 0.6);
    for (var p = 0; p < 12; p++) {
      var a = (p / 12) * Math.PI * 2;
      SD.ell(ctx, x + Math.cos(a) * 24 * s, y + Math.sin(a) * 24 * s, 14 * s, 6.5 * s, petalCol, a);
    }
    SD.circ(ctx, x, y, 17 * s, '#7a4a1e');
    var rand = SD.rng(Math.round(x));
    for (var d = 0; d < 16; d++) {
      var da = rand() * Math.PI * 2, dr = rand() * 13 * s;
      SD.circ(ctx, x + Math.cos(da) * dr, y + Math.sin(da) * dr, 1.8 * s, '#5e3714');
    }
  }

  SD.paintGreenhouse = function (ctx, alt, t) {
    /* glasshouse shell */
    ctx.fillStyle = SD.grad(ctx, 0, 0, 0, 480, [[0, '#bfe8f2'], [0.6, '#dff3e2'], [1, '#cfe8c8']]);
    ctx.fillRect(0, 0, 600, 480);
    SD.glow(ctx, 96, 66, 96, 'rgba(255,238,170,.85)');
    SD.circ(ctx, 96, 66, 30, '#ffe89a');
    SD.cloud(ctx, 300, 58, 0.9, 'rgba(255,255,255,.8)');
    SD.cloud(ctx, 492, 92, 0.7, 'rgba(255,255,255,.7)');
    /* one glass pane is tinted rose on the twin */
    if (alt('pane')) {
      ctx.fillStyle = 'rgba(244,150,180,.45)';
      SD.poly(ctx, [[150, 36], [226, 22], [226, 148], [150, 162]], null);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(90,130,120,.55)';
    ctx.lineWidth = 4;
    for (var arch = 0; arch < 4; arch++) {
      ctx.beginPath();
      ctx.arc(300, 430, 150 + arch * 74, Math.PI, 0);
      ctx.stroke();
    }
    for (var rib = 0; rib < 7; rib++) {
      var ra = Math.PI + (rib / 6) * Math.PI;
      SD.line(ctx, 300 + Math.cos(ra) * 140, 430 + Math.sin(ra) * 140, 300 + Math.cos(ra) * 372, 430 + Math.sin(ra) * 372, 'rgba(90,130,120,.45)', 3);
    }
    /* sunbeams */
    ctx.fillStyle = 'rgba(255,246,200,.20)';
    SD.poly(ctx, [[60, 30], [180, 10], [330, 430], [210, 440]], null); ctx.fill();
    SD.poly(ctx, [[240, 8], [320, 4], [470, 420], [390, 430]], null); ctx.fill();

    /* back hedge */
    var hedge = SD.rng(31);
    for (var hI = 0; hI < 26; hI++) {
      SD.circ(ctx, hedge() * 600, 318 + hedge() * 40, 22 + hedge() * 26, hI % 2 ? '#5da65d' : '#4e9455');
    }
    /* ground and stone path */
    ctx.fillStyle = SD.grad(ctx, 0, 352, 0, 480, [[0, '#8fce7e'], [1, '#5da65d']]);
    ctx.fillRect(0, 352, 600, 128);
    var pathStones = [[300, 468, 52], [292, 434, 42], [304, 406, 34], [296, 384, 27], [302, 366, 21]];
    pathStones.forEach(function (ps) {
      SD.ell(ctx, ps[0], ps[1], ps[2], ps[2] * 0.34, '#e8dcc2');
      SD.ell(ctx, ps[0], ps[1] - 3, ps[2] * 0.86, ps[2] * 0.27, '#f3ead2');
    });
    var flowers = SD.rng(43);
    for (var fl = 0; fl < 60; fl++) {
      var fx = flowers() * 600, fy = 368 + flowers() * 104;
      if (Math.abs(fx - 300) < 56) continue;
      SD.circ(ctx, fx, fy, 3.2, ['#f28bb4', '#ffd97a', '#ffffff', '#c49aff'][fl % 4]);
      SD.circ(ctx, fx, fy, 1.3, '#e8913a');
    }

    /* hanging baskets; the middle one's blooms change colour */
    [[150, 118], [300, 96], [450, 118]].forEach(function (hb, hi) {
      SD.line(ctx, hb[0], 0, hb[0], hb[1] - 6, 'rgba(90,70,40,.7)', 2.5);
      ctx.fillStyle = '#a87c4a';
      ctx.beginPath();
      ctx.arc(hb[0], hb[1], 30, 0, Math.PI);
      ctx.closePath(); ctx.fill();
      var rand = SD.rng(hi * 17 + 5);
      for (var i = 0; i < 12; i++) {
        var a = rand() * Math.PI * 2;
        var lx = hb[0] + Math.cos(a) * 26;
        var ly = hb[1] - 6 - Math.abs(Math.sin(a)) * 18;
        SD.ell(ctx, lx, ly, 11, 5.5, i % 2 ? '#5da65d' : '#4e8a4e', a);
      }
      var bloom = hi === 1 && alt('hanging') ? '#6aa8e8' : '#f28bb4';
      for (var bl = 0; bl < 7; bl++) {
        var ba = (bl / 7) * Math.PI * 2;
        SD.circ(ctx, hb[0] + Math.cos(ba) * 22, hb[1] - 14 + Math.sin(ba) * 10, 5.5, bloom);
        SD.circ(ctx, hb[0] + Math.cos(ba) * 22, hb[1] - 14 + Math.sin(ba) * 10, 2, '#ffe89a');
      }
      /* trailing vines */
      ctx.strokeStyle = 'rgba(78,138,78,.8)';
      ctx.lineWidth = 2.4;
      for (var v = -1; v <= 1; v++) {
        ctx.beginPath();
        ctx.moveTo(hb[0] + v * 18, hb[1] + 18);
        ctx.quadraticCurveTo(hb[0] + v * 24, hb[1] + 44, hb[0] + v * 16, hb[1] + 62);
        ctx.stroke();
        SD.ell(ctx, hb[0] + v * 16, hb[1] + 64, 8, 4, '#5da65d', v * 0.6);
      }
    });

    /* sunflowers on the left; the tall one's petals turn cream */
    sunflower(ctx, 78, 252, 1.15, alt('sunflower') ? '#fff3d9' : '#ffb81e');
    sunflower(ctx, 138, 292, 0.9, '#ffb81e');
    sunflower(ctx, 44, 318, 0.8, '#f5a623');

    /* tomato vine on the right; one tomato is missing on the twin */
    ctx.strokeStyle = '#8a6a44';
    ctx.lineWidth = 4;
    SD.line(ctx, 512, 392, 512, 222, '#8a6a44', 4);
    SD.line(ctx, 478, 392, 492, 240, '#8a6a44', 3);
    SD.line(ctx, 546, 392, 532, 240, '#8a6a44', 3);
    var vineRand = SD.rng(59);
    for (var lv = 0; lv < 22; lv++) {
      SD.ell(ctx, 512 + (vineRand() - 0.5) * 96, 238 + vineRand() * 140, 15, 7, lv % 2 ? '#4e9455' : '#5da65d', vineRand() * 3);
    }
    var tomatoes = [[486, 272], [526, 256], [504, 308], [540, 322], [478, 340], [518, 356]];
    tomatoes.forEach(function (tm, ti) {
      if (ti === 3 && alt('tomato')) return;
      SD.circ(ctx, tm[0], tm[1], 13, '#e84a3a');
      SD.circ(ctx, tm[0] - 4, tm[1] - 4, 4, 'rgba(255,255,255,.65)');
      SD.poly(ctx, [[tm[0] - 7, tm[1] - 11], [tm[0] + 7, tm[1] - 11], [tm[0], tm[1] - 18]], '#4e8a4e');
    });
    ctx.fillStyle = '#b56545';
    SD.poly(ctx, [[472, 392], [552, 392], [540, 434], [484, 434]], '#b56545');
    ctx.fillRect(466, 384, 92, 12);

    /* birdhouse; its little tenant is away on the twin */
    SD.line(ctx, 548, 300, 548, 206, '#8a6a44', 6);
    ctx.fillStyle = '#e8a13a';
    SD.rr(ctx, 524, 158, 48, 52, 6); ctx.fill();
    SD.poly(ctx, [[518, 160], [578, 160], [548, 132]], '#b5543e');
    SD.circ(ctx, 548, 182, 11, '#5e3714');
    SD.line(ctx, 548, 196, 548, 206, '#8a6a44', 4);
    if (!alt('bird')) {
      SD.ell(ctx, 548, 184, 9, 8, '#6aa8e8');
      SD.circ(ctx, 548, 176, 6.5, '#8ac4f0');
      SD.circ(ctx, 546, 175, 1.6, '#20303e');
      SD.circ(ctx, 551, 175, 1.6, '#20303e');
      SD.poly(ctx, [[545, 179], [552, 179], [548.5, 183]], '#e8913a');
    }

    /* shelves of potted plants */
    ctx.fillStyle = '#a87c4a';
    ctx.fillRect(168, 356, 120, 8);
    ctx.fillRect(178, 364, 8, 34);
    ctx.fillRect(270, 364, 8, 34);
    leafyPot(ctx, 196, 322, 0.85, '#c96f4a', '#4e9455', '#6ab06a');
    leafyPot(ctx, 244, 326, 0.75, '#6a8ab0', '#5da65d', '#4e8a4e');
    leafyPot(ctx, 356, 398, 1, '#c96f4a', '#4e9455', '#7ab87a');
    leafyPot(ctx, 420, 404, 0.85, '#8a6ab0', '#5da65d', '#4e8a4e');

    /* butterfly; its wings change colour */
    var bFlap = Math.abs(Math.sin(t / 160)) * 0.55 + 0.45;
    var wing = alt('butterfly') ? '#f28bb4' : '#6aa8e8';
    ctx.save();
    ctx.translate(438 + Math.sin(t / 1300) * 10, 196 + Math.cos(t / 1000) * 8);
    ctx.rotate(Math.sin(t / 1300) * 0.18);
    SD.ell(ctx, -13 * bFlap, -7, 14, 9, wing, -0.55);
    SD.ell(ctx, 13 * bFlap, -7, 14, 9, wing, 0.55);
    SD.ell(ctx, -10 * bFlap, 7, 10, 7, wing, 0.5);
    SD.ell(ctx, 10 * bFlap, 7, 10, 7, wing, -0.5);
    SD.circ(ctx, -13 * bFlap, -8, 3, 'rgba(255,255,255,.8)');
    SD.circ(ctx, 13 * bFlap, -8, 3, 'rgba(255,255,255,.8)');
    SD.ell(ctx, 0, 0, 3.4, 12, '#40301c');
    SD.circ(ctx, 0, -13, 4, '#40301c');
    ctx.restore();

    /* watering can; it changes colour */
    var canCol = alt('can') ? '#e86a6a' : '#53a6a0';
    ctx.fillStyle = canCol;
    SD.rr(ctx, 150, 414, 52, 36, 8); ctx.fill();
    SD.poly(ctx, [[150, 424], [118, 402], [112, 410], [148, 438]], canCol);
    SD.ell(ctx, 112, 406, 9, 6, canCol, -0.7);
    ctx.strokeStyle = canCol;
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(176, 414, 17, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(206, 432, 13, -1.3, 1.3); ctx.stroke();
    SD.circ(ctx, 176, 414, 5, 'rgba(255,255,255,.5)');

    /* pond with a frog; the frog hops away on the twin */
    SD.ell(ctx, 262, 452, 62, 17, '#8ad4e8');
    SD.ell(ctx, 262, 449, 52, 13, '#b8e8f2');
    SD.ell(ctx, 236, 450, 15, 6, '#5da65d');
    SD.circ(ctx, 232, 446, 4.5, '#f28bb4');
    SD.ell(ctx, 292, 454, 12, 5, '#4e9455');
    if (!alt('frog')) {
      SD.ell(ctx, 262, 442, 13, 9, '#53b769');
      SD.circ(ctx, 255, 434, 5, '#53b769');
      SD.circ(ctx, 269, 434, 5, '#53b769');
      SD.circ(ctx, 255, 433, 2.4, '#20303e');
      SD.circ(ctx, 269, 433, 2.4, '#20303e');
      ctx.strokeStyle = '#2e6e3e';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(262, 443, 6, 0.3, Math.PI - 0.3); ctx.stroke();
    }

    /* sleeping cat on a cushion; its collar bell changes colour */
    SD.ell(ctx, 452, 452, 52, 15, '#c96f8a');
    SD.ell(ctx, 452, 447, 46, 12, '#e08aa4');
    SD.ell(ctx, 446, 436, 34, 15, '#e8913a');
    SD.circ(ctx, 478, 432, 14, '#e8913a');
    SD.poly(ctx, [[468, 422], [470, 410], [477, 420]], '#e8913a');
    SD.poly(ctx, [[482, 420], [488, 410], [490, 422]], '#e8913a');
    ctx.strokeStyle = '#c96f2a';
    ctx.lineWidth = 3;
    [428, 442, 456].forEach(function (sx) {
      ctx.beginPath();
      ctx.moveTo(sx, 424);
      ctx.quadraticCurveTo(sx + 3, 436, sx, 448);
      ctx.stroke();
    });
    ctx.strokeStyle = '#e8913a';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(414, 442);
    ctx.quadraticCurveTo(398, 436, 404, 422);
    ctx.stroke();
    SD.line(ctx, 472, 433, 478, 433, '#7a4a1e', 2.2);   /* closed eye */
    SD.circ(ctx, 466, 444, 5.5, alt('cat') ? '#6aa8e8' : '#ffd94d');
    SD.circ(ctx, 464, 442, 1.8, 'rgba(255,255,255,.85)');

    SD.vignette(ctx);
  };
})();

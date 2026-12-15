/* Level 1 — Lantern Harbor at dusk. alt(id) is true on the twin panel
   for each difference, so the twin quietly changes exactly those spots. */
(function () {
  'use strict';
  var SD = window.SD;

  SD.paintHarbor = function (ctx, alt, t) {
    /* sky */
    ctx.fillStyle = SD.grad(ctx, 0, 0, 0, 330, [[0, '#232a5e'], [0.45, '#5b4a8a'], [0.78, '#c96f7d'], [1, '#f2a56b']]);
    ctx.fillRect(0, 0, 600, 330);
    SD.stars(ctx, 11, 70, 190, '#ffeecb');
    SD.cloud(ctx, 120, 74, 1.05, 'rgba(70,58,120,.75)');
    SD.cloud(ctx, 330, 52, 0.8, 'rgba(90,66,128,.65)');
    SD.cloud(ctx, 452, 128, 0.9, 'rgba(120,78,118,.55)');

    /* moon — full on the left, crescent on the twin */
    SD.glow(ctx, 512, 68, 74, 'rgba(255,236,180,.45)');
    SD.circ(ctx, 512, 68, 30, '#ffedb8');
    SD.circ(ctx, 502, 58, 6, 'rgba(220,190,130,.55)');
    SD.circ(ctx, 522, 78, 4.5, 'rgba(220,190,130,.5)');
    if (alt('moon')) SD.circ(ctx, 528, 58, 26, '#3a3570');

    /* gulls — one extra gull flies on the left only */
    SD.gull(ctx, 205, 118, 1, '#2c2a55');
    SD.gull(ctx, 252, 142, 0.75, '#2c2a55');
    if (!alt('gull')) SD.gull(ctx, 392, 96, 0.95, '#2c2a55');

    /* distant hills */
    SD.poly(ctx, [[0, 300], [90, 238], [190, 282], [285, 246], [400, 292], [505, 252], [600, 296], [600, 330], [0, 330]], '#4a3f74');
    SD.poly(ctx, [[0, 318], [140, 278], [300, 312], [450, 282], [600, 314], [600, 340], [0, 340]], '#3a3264');

    /* harbour houses along the shore */
    var houses = [
      { x: 168, w: 62, h: 74, c: '#8a5a6b', roof: '#4c3358' },
      { x: 236, w: 54, h: 92, c: '#a06a5e', roof: '#54354e' },
      { x: 418, w: 66, h: 80, c: '#7d5f7a', roof: '#463058' },
      { x: 490, w: 58, h: 66, c: '#96655a', roof: '#4c3358' },
      { x: 350, w: 60, h: 64, c: '#86627c', roof: '#503a5e' }
    ];
    houses.forEach(function (hs, hi) {
      var base = 322;
      ctx.fillStyle = hs.c;
      ctx.fillRect(hs.x, base - hs.h, hs.w, hs.h);
      SD.poly(ctx, [[hs.x - 6, base - hs.h], [hs.x + hs.w + 6, base - hs.h], [hs.x + hs.w / 2, base - hs.h - 26]], hs.roof);
      ctx.fillStyle = 'rgba(0,0,0,.18)';
      ctx.fillRect(hs.x + hs.w - 10, base - hs.h, 10, hs.h);
      for (var r = 0; r < 2; r++) {
        for (var c = 0; c < 2; c++) {
          var wx = hs.x + 10 + c * (hs.w - 30);
          var wy = base - hs.h + 14 + r * 30;
          var lit = (hi + r + c) % 3 !== 0;
          /* the marked window goes dark on the twin */
          if (hi === 2 && r === 0 && c === 1) lit = !alt('window');
          SD.windowLit(ctx, wx, wy, 15, 19, lit);
        }
      }
    });

    /* lighthouse on its rocks; its middle stripe changes colour */
    SD.poly(ctx, [[18, 356], [58, 318], [112, 322], [140, 356], [128, 376], [30, 376]], '#37315e');
    SD.poly(ctx, [[40, 340], [76, 322], [104, 342], [92, 360], [48, 360]], '#453d70');
    var beam = 0.16 + 0.05 * Math.sin(t / 900);
    ctx.fillStyle = 'rgba(255,232,160,' + beam + ')';
    SD.poly(ctx, [[84, 168], [300, 118], [300, 196]], null);
    ctx.fill();
    for (var band = 0; band < 4; band++) {
      var by = 330 - band * 38;
      var bw = 46 - band * 5;
      var col = band % 2 ? '#f3ead8' : '#d94f4f';
      if (band === 2 && alt('lighthouse')) col = '#3a8fd9';
      ctx.fillStyle = col;
      SD.poly(ctx, [[84 - bw / 2, by], [84 + bw / 2, by], [84 + (bw - 5) / 2, by - 38], [84 - (bw - 5) / 2, by - 38]], col);
    }
    ctx.fillStyle = '#2e2a52';
    ctx.fillRect(66, 158, 36, 22);
    SD.glow(ctx, 84, 169, 46, 'rgba(255,226,150,.75)');
    SD.circ(ctx, 84, 169, 9, '#fff3c4');
    SD.poly(ctx, [[60, 158], [108, 158], [84, 132]], '#8c3b4a');
    SD.circ(ctx, 84, 128, 4, '#ffd97a');
    SD.windowLit(ctx, 77, 262, 14, 18, true);

    /* sea */
    ctx.fillStyle = SD.grad(ctx, 0, 322, 0, 480, [[0, '#7a5a8c'], [0.25, '#4c4a86'], [1, '#232a5e']]);
    ctx.fillRect(0, 322, 600, 158);
    var rand = SD.rng(23);
    for (var i = 0; i < 90; i++) {
      var sx = rand() * 600;
      var sy = 330 + rand() * 140;
      var len = 8 + rand() * 30;
      var tw = 0.25 + 0.55 * Math.abs(Math.sin(t / 700 + i * 1.7));
      ctx.strokeStyle = 'rgba(255,205,150,' + (tw * 0.55) + ')';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + len, sy);
      ctx.stroke();
    }
    /* moon path on the water */
    for (var m = 0; m < 12; m++) {
      ctx.strokeStyle = 'rgba(255,237,184,.5)';
      ctx.lineWidth = 3;
      var mw = 16 + m * 4;
      ctx.beginPath();
      ctx.moveTo(512 - mw / 2 + Math.sin(t / 500 + m) * 4, 336 + m * 11);
      ctx.lineTo(512 + mw / 2 + Math.sin(t / 500 + m) * 4, 336 + m * 11);
      ctx.stroke();
    }

    /* string of festival lanterns across the top */
    ctx.strokeStyle = 'rgba(30,24,60,.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, 26);
    ctx.quadraticCurveTo(300, 92, 606, 18);
    ctx.stroke();
    var lanternCols = ['#ff9d5c', '#ffd97a', '#ff7a8a', '#ffb84d', '#8ad4ff', '#ffd97a', '#ff9d5c'];
    for (var li = 0; li < 7; li++) {
      var lx = 52 + li * 82;
      var ly = 30 + Math.sin((li / 6) * Math.PI) * 30;
      var col = lanternCols[li];
      if (li === 3 && alt('lantern')) col = '#53d7c4';   /* amber turns teal */
      SD.line(ctx, lx, ly, lx, ly + 10, 'rgba(30,24,60,.8)', 2);
      SD.lantern(ctx, lx, ly + 10, 13, col);
    }

    /* big sailboat; its pennant changes colour */
    var bob = Math.sin(t / 800) * 2.5;
    ctx.save();
    ctx.translate(318, 392 + bob);
    SD.ell(ctx, 0, 34, 74, 9, 'rgba(20,18,50,.35)');
    SD.poly(ctx, [[-64, 0], [64, 0], [46, 30], [-44, 30]], '#7a4a2e');
    SD.poly(ctx, [[-64, 0], [64, 0], [58, 10], [-58, 10]], '#96603a');
    ctx.fillStyle = '#5a3d24';
    ctx.fillRect(-3, -148, 6, 150);
    SD.poly(ctx, [[6, -142], [6, -14], [58, -14]], '#f6efdf');
    SD.poly(ctx, [[-8, -132], [-8, -14], [-50, -14]], '#ffe3b3');
    SD.poly(ctx, [[6, -96], [6, -62], [38, -62]], 'rgba(217,79,79,.85)');
    SD.poly(ctx, [[3, -150], [34, -142], [3, -134]], alt('flag') ? '#3a8fd9' : '#d94f4f');
    SD.lantern(ctx, -44, -34, 9, '#ffd97a');
    SD.cat(ctx, 34, -4, 0.72, '#2e2a52', null);
    ctx.restore();

    /* little fishing boat; its stern lantern is missing on the twin */
    ctx.save();
    ctx.translate(498, 414 + Math.sin(t / 700 + 2) * 2);
    SD.ell(ctx, 0, 24, 52, 7, 'rgba(20,18,50,.35)');
    SD.poly(ctx, [[-46, 0], [46, 0], [34, 20], [-34, 20]], '#4c6a8a');
    SD.poly(ctx, [[-46, 0], [46, 0], [42, 7], [-42, 7]], '#6a8ab0');
    ctx.fillStyle = '#5a3d24';
    ctx.fillRect(28, -52, 4, 54);
    if (!alt('boat-lantern')) SD.lantern(ctx, 30, -66, 9, '#ffb84d');
    SD.circ(ctx, -18, -8, 9, '#c9a06a');               // basket of fish
    SD.ell(ctx, -22, -15, 8, 3.5, '#b9d6e8', -0.5);
    SD.ell(ctx, -12, -16, 8, 3.5, '#9fc4de', 0.4);
    ctx.restore();

    /* buoy — red on the left, green on the twin */
    var buoyY = 408 + Math.sin(t / 650) * 2;
    SD.poly(ctx, [[150, buoyY - 20], [164, buoyY + 8], [136, buoyY + 8]], alt('buoy') ? '#53b769' : '#d94f4f');
    ctx.fillStyle = '#f6efdf';
    ctx.fillRect(140, buoyY - 4, 20, 6);
    SD.circ(ctx, 150, buoyY - 24, 4, '#ffd97a');
    SD.ell(ctx, 150, buoyY + 14, 24, 4, 'rgba(255,255,255,.25)');

    /* wooden pier in the foreground */
    ctx.fillStyle = '#4a3350';
    ctx.fillRect(0, 448, 240, 32);
    ctx.fillStyle = '#5e4166';
    for (var p = 0; p < 6; p++) ctx.fillRect(4 + p * 40, 448, 34, 7);
    ctx.fillStyle = '#3a2742';
    ctx.fillRect(26, 430, 10, 26);
    ctx.fillRect(196, 430, 10, 26);
    SD.lantern(ctx, 201, 398, 11, '#ffd97a');
    SD.cat(ctx, 92, 438, 0.9, '#241f45', '#d94f4f');

    SD.vignette(ctx);
  };
})();

/* Level 2 — Morning on Bakery Lane. */
(function () {
  'use strict';
  var SD = window.SD;

  function bread(ctx, x, y, s, col) {
    SD.ell(ctx, x, y, 15 * s, 9 * s, col);
    ctx.strokeStyle = 'rgba(120,70,20,.55)';
    ctx.lineWidth = 1.8 * s;
    for (var i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 7 * s - 3 * s, y - 5 * s);
      ctx.lineTo(x + i * 7 * s + 2 * s, y + 1 * s);
      ctx.stroke();
    }
  }

  SD.paintBakery = function (ctx, alt, t) {
    ctx.fillStyle = SD.grad(ctx, 0, 0, 0, 400, [[0, '#a8dcf0'], [0.55, '#cdeef2'], [1, '#fdeed3']]);
    ctx.fillRect(0, 0, 600, 400);
    SD.glow(ctx, 548, 58, 90, 'rgba(255,230,150,.8)');
    SD.circ(ctx, 548, 58, 30, '#ffe89a');
    SD.cloud(ctx, 150, 56, 1, 'rgba(255,255,255,.92)');
    SD.cloud(ctx, 392, 40, 0.75, 'rgba(255,255,255,.85)');
    SD.gull(ctx, 268, 92, 0.8, '#5a7a96');
    SD.gull(ctx, 312, 112, 0.6, '#5a7a96');

    /* bunting across the lane; one flag changes colour */
    ctx.strokeStyle = 'rgba(90,70,50,.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, 66);
    ctx.quadraticCurveTo(300, 128, 604, 58);
    ctx.stroke();
    var flagCols = ['#e86a6a', '#ffb84d', '#53b7a6', '#f28bb4', '#6aa8e8', '#ffd97a', '#e86a6a', '#53b7a6', '#ffb84d'];
    for (var f = 0; f < 9; f++) {
      var fx = 44 + f * 64;
      var fy = 72 + Math.sin((f / 8) * Math.PI) * 34;
      var fc = flagCols[f];
      if (f === 4 && alt('bunting')) fc = '#9b6ae8';
      SD.poly(ctx, [[fx - 13, fy], [fx + 13, fy], [fx, fy + 26]], fc);
    }

    /* clock tower, left; its hands tell a different time on the twin */
    ctx.fillStyle = '#d9b48c';
    ctx.fillRect(48, 150, 88, 238);
    ctx.fillStyle = 'rgba(0,0,0,.08)';
    ctx.fillRect(116, 150, 20, 238);
    SD.poly(ctx, [[38, 152], [146, 152], [92, 96]], '#8a5a6b');
    SD.circ(ctx, 92, 92, 5, '#c47a1e');
    SD.circ(ctx, 92, 196, 34, '#fff8e8');
    ctx.strokeStyle = '#7a5a34';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(92, 196, 34, 0, Math.PI * 2); ctx.stroke();
    for (var tick = 0; tick < 12; tick++) {
      var a = (tick / 12) * Math.PI * 2;
      SD.circ(ctx, 92 + Math.sin(a) * 27, 196 - Math.cos(a) * 27, 2, '#7a5a34');
    }
    var hourA = alt('clock') ? 2.6 : -0.9;
    SD.line(ctx, 92, 196, 92 + Math.sin(hourA) * 17, 196 - Math.cos(hourA) * 17, '#40301c', 5);
    SD.line(ctx, 92, 196, 92 + Math.sin(0.5) * 25, 196 - Math.cos(0.5) * 25, '#40301c', 3.5);
    SD.circ(ctx, 92, 196, 4, '#c0392b');
    SD.windowLit(ctx, 78, 262, 28, 40, false);
    SD.windowLit(ctx, 78, 322, 28, 40, true);

    /* the bakery, centre */
    ctx.fillStyle = '#f3d9ae';
    ctx.fillRect(188, 168, 224, 220);
    ctx.fillStyle = 'rgba(160,100,40,.14)';
    ctx.fillRect(376, 168, 36, 220);
    SD.poly(ctx, [[176, 170], [424, 170], [300, 108]], '#b5543e');
    SD.poly(ctx, [[176, 170], [424, 170], [408, 184], [192, 184]], '#9c4632');
    ctx.fillStyle = '#c9c2b8';
    ctx.fillRect(352, 96, 26, 44);                       /* chimney */
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    var puff = (t / 1400) % 1;
    SD.circ(ctx, 365 + puff * 12, 86 - puff * 26, 8 + puff * 7, 'rgba(255,255,255,.75)');
    SD.circ(ctx, 372 + ((puff + 0.5) % 1) * 12, 86 - ((puff + 0.5) % 1) * 26, 7 + ((puff + 0.5) % 1) * 7, 'rgba(255,255,255,.6)');
    /* upstairs windows with flower boxes */
    [214, 282, 350].forEach(function (wx) {
      SD.windowLit(ctx, wx, 196, 34, 42, true);
      ctx.fillStyle = '#8a5a34';
      ctx.fillRect(wx - 3, 238, 40, 10);
      var rand = SD.rng(wx);
      for (var i = 0; i < 6; i++) SD.circ(ctx, wx + 3 + rand() * 30, 236 - rand() * 4, 4, ['#e86a8a', '#ffb84d', '#f28bb4'][i % 3]);
    });
    /* hanging sign; its croissant vanishes on the twin */
    SD.line(ctx, 300, 252, 300, 262, '#7a5a34', 3);
    ctx.fillStyle = '#6b4527';
    SD.rr(ctx, 222, 262, 156, 40, 12); ctx.fill();
    ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 2;
    SD.rr(ctx, 227, 267, 146, 30, 9); ctx.stroke();
    SD.text(ctx, 'BAKERY', 312, 283, 24, '#ffe9bd');
    if (!alt('sign')) {
      ctx.strokeStyle = '#ffb84d';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(252, 283, 11, Math.PI * 0.75, Math.PI * 2.1);
      ctx.stroke();
      SD.circ(ctx, 242, 274, 4, '#ffb84d');
      SD.circ(ctx, 262, 274, 4, '#ffb84d');
    }
    /* striped awning; the middle stripe changes colour */
    for (var sIdx = 0; sIdx < 8; sIdx++) {
      var ax = 196 + sIdx * 26;
      var ac = sIdx % 2 ? '#f6efdf' : '#d94f4f';
      if (sIdx === 4 && alt('awning')) ac = '#3a8fd9';
      SD.poly(ctx, [[ax, 312], [ax + 26, 312], [ax + 30, 340], [ax - 4, 340]], ac);
      SD.circ(ctx, ax + 13, 341, 13, ac);
    }
    /* shop window full of bread, and the door */
    ctx.fillStyle = '#ffe9bd';
    SD.rr(ctx, 206, 348, 118, 40, 6); ctx.fill();
    ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 3;
    SD.rr(ctx, 206, 348, 118, 40, 6); ctx.stroke();
    bread(ctx, 232, 368, 1, '#d99a4e');
    bread(ctx, 268, 362, 0.85, '#c98436');
    bread(ctx, 300, 370, 0.95, '#e8ac5e');
    ctx.fillStyle = '#7a4a5e';
    SD.rr(ctx, 344, 344, 48, 44, 6); ctx.fill();
    SD.windowLit(ctx, 356, 352, 24, 20, true);
    SD.circ(ctx, 386, 374, 3.5, '#ffd97a');

    /* house on the right */
    ctx.fillStyle = '#cfe3d8';
    ctx.fillRect(432, 212, 128, 176);
    SD.poly(ctx, [[422, 214], [570, 214], [496, 158]], '#5e7a6e');
    SD.windowLit(ctx, 452, 240, 30, 38, true);
    SD.windowLit(ctx, 508, 240, 30, 38, false);
    ctx.fillStyle = '#5e7a6e';
    SD.rr(ctx, 478, 330, 40, 58, 6); ctx.fill();
    SD.circ(ctx, 510, 360, 3.5, '#ffd97a');

    /* apple tree; one apple turns golden on the twin */
    SD.leafTree(ctx, 512, 396, 190, '#4e8a4e', '#6ab06a');
    var apples = [[468, 268], [500, 240], [540, 262], [486, 300], [528, 306], [556, 292]];
    apples.forEach(function (ap, ai) {
      var col = ai === 1 && alt('apple') ? '#ffd94d' : '#d94f4f';
      SD.circ(ctx, ap[0], ap[1], 8, col);
      SD.circ(ctx, ap[0] - 2.5, ap[1] - 2.5, 2.4, 'rgba(255,255,255,.75)');
      SD.ell(ctx, ap[0] + 5, ap[1] - 9, 6, 3, '#4e8a4e', -0.6);
    });

    /* cobbled street */
    ctx.fillStyle = SD.grad(ctx, 0, 388, 0, 480, [[0, '#c9a87e'], [1, '#a8825e']]);
    ctx.fillRect(0, 388, 600, 92);
    var rand2 = SD.rng(41);
    ctx.strokeStyle = 'rgba(120,86,50,.35)';
    ctx.lineWidth = 2;
    for (var cob = 0; cob < 46; cob++) {
      var cx = rand2() * 600, cy = 396 + rand2() * 76;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 16 + rand2() * 14, 6 + rand2() * 4, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    /* bicycle with a flower basket; the flowers change colour */
    ctx.strokeStyle = '#3a4a5e';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    [[96, 424], [168, 424]].forEach(function (wpos) {
      ctx.beginPath(); ctx.arc(wpos[0], wpos[1], 27, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1.6;
      for (var sp = 0; sp < 6; sp++) {
        var sa = (sp / 6) * Math.PI * 2;
        SD.line(ctx, wpos[0], wpos[1], wpos[0] + Math.cos(sa) * 26, wpos[1] + Math.sin(sa) * 26, 'rgba(58,74,94,.6)', 1.4);
      }
      ctx.lineWidth = 4;
    });
    SD.line(ctx, 96, 424, 128, 388, '#c0392b', 5);
    SD.line(ctx, 128, 388, 168, 424, '#c0392b', 5);
    SD.line(ctx, 128, 388, 122, 424, '#c0392b', 5);
    SD.line(ctx, 122, 424, 96, 424, '#c0392b', 5);
    SD.line(ctx, 122, 380, 142, 380, '#3a4a5e', 5);      /* saddle */
    SD.line(ctx, 164, 384, 178, 376, '#3a4a5e', 4);      /* handlebar */
    ctx.fillStyle = '#c9a06a';
    SD.poly(ctx, [[172, 388], [202, 388], [196, 410], [178, 410]], '#c9a06a');
    var flowerCol = alt('bicycle') ? '#6aa8e8' : '#f28bb4';
    [[178, 384], [188, 378], [198, 384], [183, 388], [194, 389]].forEach(function (fl) {
      SD.circ(ctx, fl[0], fl[1], 6, flowerCol);
      SD.circ(ctx, fl[0], fl[1], 2.2, '#ffe89a');
    });

    /* cat on the bakery step; its scarf changes colour */
    ctx.fillStyle = '#b09a7e';
    ctx.fillRect(336, 388, 64, 10);
    SD.cat(ctx, 366, 382, 0.95, '#e8913a', alt('cat') ? '#3a8fd9' : '#53b7a6');

    /* crates of baguettes by the door */
    ctx.fillStyle = '#a87c4a';
    ctx.fillRect(252, 404, 58, 34);
    ctx.strokeStyle = 'rgba(90,60,25,.6)';
    ctx.lineWidth = 2;
    ctx.strokeRect(252, 404, 58, 34);
    SD.line(ctx, 252, 421, 310, 421, 'rgba(90,60,25,.6)', 2);
    [-0.35, -0.12, 0.14, 0.36].forEach(function (tilt, bi) {
      ctx.save();
      ctx.translate(264 + bi * 13, 406);
      ctx.rotate(tilt);
      SD.ell(ctx, 0, -20, 6, 24, '#e0a558');
      ctx.restore();
    });

    /* lamppost; its lamp is lit only on the left */
    ctx.fillStyle = '#33415e';
    ctx.fillRect(572, 316, 6, 96);
    SD.line(ctx, 575, 316, 575, 300, '#33415e', 6);
    if (!alt('lamp')) SD.glow(ctx, 575, 290, 44, 'rgba(255,214,120,.75)');
    SD.poly(ctx, [[562, 302], [588, 302], [582, 278], [568, 278]], alt('lamp') ? '#8aa4ba' : '#ffe3a3');
    SD.poly(ctx, [[560, 278], [590, 278], [575, 264]], '#33415e');

    SD.vignette(ctx);
  };
})();

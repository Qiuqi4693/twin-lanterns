/* Level 5 — Snowfall Village under the aurora. */
(function () {
  'use strict';
  var SD = window.SD;

  function cabin(ctx, x, base, w, h, wall, roof) {
    ctx.fillStyle = wall;
    ctx.fillRect(x, base - h, w, h);
    ctx.fillStyle = 'rgba(0,0,0,.14)';
    ctx.fillRect(x + w - 14, base - h, 14, h);
    /* log lines */
    ctx.strokeStyle = 'rgba(60,35,15,.28)';
    ctx.lineWidth = 2;
    for (var ly = base - h + 14; ly < base - 6; ly += 14) SD.line(ctx, x + 3, ly, x + w - 3, ly, 'rgba(60,35,15,.28)', 2);
    SD.poly(ctx, [[x - 12, base - h], [x + w + 12, base - h], [x + w / 2, base - h - 42]], roof);
    SD.poly(ctx, [[x - 12, base - h], [x + w + 12, base - h], [x + w / 2, base - h - 42]], null);
    /* snow cap */
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 8, base - h - 2);
    ctx.lineTo(x + w / 2, base - h - 42);
    ctx.lineTo(x + w + 8, base - h - 2);
    ctx.stroke();
  }

  SD.paintSnow = function (ctx, alt, t) {
    ctx.fillStyle = SD.grad(ctx, 0, 0, 0, 480, [[0, '#131c42'], [0.55, '#2a3a6e'], [0.8, '#4a5a8e'], [1, '#dfe9f5']]);
    ctx.fillRect(0, 0, 600, 480);
    SD.stars(ctx, 13, 90, 220, '#eaf2ff');
    /* aurora ribbons */
    for (var band = 0; band < 3; band++) {
      ctx.fillStyle = ['rgba(90,230,180,.20)', 'rgba(110,200,255,.16)', 'rgba(200,140,255,.13)'][band];
      ctx.beginPath();
      ctx.moveTo(-20, 66 + band * 30);
      for (var ax = 0; ax <= 620; ax += 40) {
        ctx.lineTo(ax, 66 + band * 30 + Math.sin(ax / 130 + t / 2600 + band) * 22);
      }
      for (var bx = 620; bx >= -20; bx -= 40) {
        ctx.lineTo(bx, 104 + band * 30 + Math.sin(bx / 130 + t / 2600 + band) * 22);
      }
      ctx.closePath();
      ctx.fill();
    }
    /* shooting star — only on the left */
    if (!alt('star')) {
      var grad = ctx.createLinearGradient(118, 96, 176, 58);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(1, '#ffffff');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3.4;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(118, 96); ctx.lineTo(176, 58); ctx.stroke();
      SD.sparkle(ctx, 180, 56, 11, '#ffffff');
    }
    SD.glow(ctx, 528, 62, 58, 'rgba(220,235,255,.45)');
    SD.circ(ctx, 528, 62, 24, '#eef4ff');
    SD.circ(ctx, 520, 54, 5, 'rgba(180,200,225,.6)');
    SD.circ(ctx, 536, 70, 4, 'rgba(180,200,225,.55)');

    /* far snowy ridge and pines */
    SD.poly(ctx, [[0, 300], [110, 238], [230, 286], [360, 240], [480, 288], [600, 252], [600, 360], [0, 360]], '#8ea6cc');
    SD.poly(ctx, [[0, 300], [110, 238], [150, 262], [96, 300]], '#ffffff');
    SD.poly(ctx, [[330, 262], [360, 240], [398, 266], [366, 292]], '#ffffff');
    var ridge = SD.rng(37);
    for (var i = 0; i < 13; i++) SD.pine(ctx, 22 + i * 47 + ridge() * 10, 344, 78 + ridge() * 44, '#2c4a5e', '#385e72');

    /* snow ground */
    ctx.fillStyle = SD.grad(ctx, 0, 330, 0, 480, [[0, '#eef4fc'], [1, '#c9d9ee']]);
    ctx.beginPath();
    ctx.ellipse(300, 520, 400, 200, 0, 0, Math.PI * 2);
    ctx.fill();
    SD.ell(ctx, 120, 420, 130, 20, 'rgba(170,195,228,.5)');
    SD.ell(ctx, 480, 446, 140, 18, 'rgba(170,195,228,.45)');

    /* big decorated pine, left; one bauble changes colour */
    SD.pine(ctx, 92, 408, 300, '#1f4a3e', '#2c6350');
    ctx.strokeStyle = 'rgba(255,255,255,.85)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    [[92, 128], [76, 196], [108, 196], [64, 272], [120, 272], [54, 348], [130, 348]].forEach(function (sp) {
      ctx.beginPath();
      ctx.moveTo(sp[0] - 16, sp[1]);
      ctx.quadraticCurveTo(sp[0], sp[1] + 8, sp[0] + 16, sp[1]);
      ctx.stroke();
    });
    SD.sparkle(ctx, 92, 100, 15, '#ffd94d');
    SD.glow(ctx, 92, 100, 36, 'rgba(255,217,77,.55)');
    var baubles = [[78, 168, '#e84a6a'], [108, 186, '#ffd94d'], [64, 238, '#6aa8e8'], [96, 252, '#e84a6a'], [124, 244, '#a8e8a0'], [58, 312, '#ffd94d'], [92, 326, '#c49aff'], [128, 316, '#e84a6a'], [76, 368, '#6aa8e8'], [112, 372, '#ffd94d']];
    baubles.forEach(function (bb, bi) {
      var col = bi === 3 && alt('bauble') ? '#53d7c4' : bb[2];
      SD.glow(ctx, bb[0], bb[1], 15, 'rgba(255,230,170,.35)');
      SD.circ(ctx, bb[0], bb[1], 7, col);
      SD.circ(ctx, bb[0] - 2.4, bb[1] - 2.4, 2.2, 'rgba(255,255,255,.9)');
    });
    /* gift under the tree; its ribbon changes colour */
    ctx.fillStyle = '#c94a6a';
    SD.rr(ctx, 132, 398, 42, 34, 4); ctx.fill();
    ctx.fillStyle = alt('gift') ? '#53b7a6' : '#ffd94d';
    ctx.fillRect(149, 398, 8, 34);
    ctx.fillRect(132, 410, 42, 7);
    SD.ell(ctx, 146, 394, 9, 5.5, alt('gift') ? '#53b7a6' : '#ffd94d', -0.6);
    SD.ell(ctx, 161, 394, 9, 5.5, alt('gift') ? '#53b7a6' : '#ffd94d', 0.6);

    /* main cabin, centre; chimney smoke, wreath and a window differ */
    cabin(ctx, 196, 392, 150, 112, '#8a5f3e', '#5e3a4a');
    ctx.fillStyle = '#9a8a7a';
    ctx.fillRect(316, 216, 24, 40);
    if (!alt('smoke')) {
      var puff = (t / 1800) % 1;
      SD.circ(ctx, 328 + puff * 14, 204 - puff * 30, 9 + puff * 8, 'rgba(255,255,255,.8)');
      SD.circ(ctx, 334 + ((puff + 0.5) % 1) * 14, 204 - ((puff + 0.5) % 1) * 30, 8 + ((puff + 0.5) % 1) * 8, 'rgba(255,255,255,.62)');
    }
    SD.windowLit(ctx, 216, 312, 34, 40, true);
    SD.windowLit(ctx, 292, 312, 34, 40, !alt('window'));
    ctx.fillStyle = '#5e3a2a';
    SD.rr(ctx, 252, 322, 40, 70, 6); ctx.fill();
    SD.circ(ctx, 284, 358, 3.5, '#ffd94d');
    if (!alt('wreath')) {
      ctx.strokeStyle = '#2c7a4a';
      ctx.lineWidth = 9;
      ctx.beginPath(); ctx.arc(272, 342, 14, 0, Math.PI * 2); ctx.stroke();
      var wr = SD.rng(71);
      for (var wi = 0; wi < 9; wi++) {
        var wa = wr() * Math.PI * 2;
        SD.circ(ctx, 272 + Math.cos(wa) * 14, 342 + Math.sin(wa) * 14, 3, '#e84a3a');
      }
      SD.poly(ctx, [[272, 358], [262, 368], [272, 366]], '#d94f4f');
      SD.poly(ctx, [[272, 358], [282, 368], [272, 366]], '#d94f4f');
    }
    /* icicles */
    ctx.fillStyle = 'rgba(220,240,255,.92)';
    [206, 232, 306, 336].forEach(function (ix, ii) {
      SD.poly(ctx, [[ix, 282], [ix + 8, 282], [ix + 4, 300 + ii * 3]], 'rgba(220,240,255,.92)');
    });

    /* smaller cabin, right */
    cabin(ctx, 396, 380, 104, 84, '#7a6a8e', '#463a5e');
    SD.windowLit(ctx, 414, 322, 28, 34, true);
    ctx.fillStyle = '#463a5e';
    SD.rr(ctx, 456, 326, 32, 54, 5); ctx.fill();
    SD.circ(ctx, 482, 354, 3, '#ffd94d');

    /* lamppost between the cabins; its lamp goes out on the twin */
    ctx.fillStyle = '#2c3550';
    ctx.fillRect(366, 336, 6, 76);
    if (!alt('lamp')) SD.glow(ctx, 369, 322, 52, 'rgba(255,214,120,.8)');
    SD.poly(ctx, [[356, 336], [382, 336], [377, 310], [361, 310]], alt('lamp') ? '#93a8c4' : '#ffe3a3');
    SD.poly(ctx, [[354, 310], [384, 310], [369, 296]], '#2c3550');
    SD.ell(ctx, 369, 414, 30, 6, 'rgba(150,175,215,.6)');

    /* snowman; its scarf changes colour */
    SD.ell(ctx, 492, 432, 46, 10, 'rgba(150,175,215,.55)');
    SD.circ(ctx, 492, 404, 34, '#ffffff');
    SD.circ(ctx, 492, 356, 25, '#ffffff');
    SD.circ(ctx, 492, 320, 18, '#ffffff');
    SD.ell(ctx, 480, 392, 16, 10, 'rgba(190,210,238,.6)', 0.5);
    ctx.fillStyle = '#2c3550';
    ctx.fillRect(476, 286, 32, 26);
    ctx.fillRect(466, 308, 52, 7);
    ctx.fillStyle = '#d94f4f';
    ctx.fillRect(476, 303, 32, 7);
    SD.circ(ctx, 486, 318, 2.6, '#20303e');
    SD.circ(ctx, 498, 318, 2.6, '#20303e');
    SD.poly(ctx, [[492, 322], [516, 326], [492, 329]], '#e8763a');
    ctx.strokeStyle = '#20303e';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(492, 328, 8, 0.4, Math.PI - 0.9); ctx.stroke();
    var scarfCol = alt('scarf') ? '#53b7a6' : '#d94f6a';
    ctx.fillStyle = scarfCol;
    SD.rr(ctx, 472, 334, 40, 11, 5); ctx.fill();
    SD.rr(ctx, 500, 342, 12, 30, 5); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    ctx.fillRect(500, 356, 12, 4);
    SD.circ(ctx, 492, 362, 3.4, '#20303e');
    SD.circ(ctx, 492, 378, 3.4, '#20303e');
    SD.circ(ctx, 492, 400, 3.8, '#20303e');
    SD.line(ctx, 470, 352, 438, 330, '#6b4527', 5);
    SD.line(ctx, 438, 330, 430, 318, '#6b4527', 3.5);
    SD.line(ctx, 438, 330, 448, 320, '#6b4527', 3.5);
    SD.line(ctx, 514, 352, 542, 334, '#6b4527', 5);

    /* wooden sled; it changes colour */
    var sledCol = alt('sled') ? '#3a8fd9' : '#c94a4a';
    ctx.strokeStyle = '#8a6a44';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(196, 452);
    ctx.lineTo(272, 452);
    ctx.quadraticCurveTo(288, 452, 288, 436);
    ctx.stroke();
    SD.line(ctx, 212, 452, 212, 436, '#8a6a44', 4);
    SD.line(ctx, 256, 452, 256, 436, '#8a6a44', 4);
    ctx.fillStyle = sledCol;
    SD.rr(ctx, 200, 426, 82, 11, 5); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.fillRect(206, 429, 70, 3);
    SD.line(ctx, 282, 438, 306, 428, '#a87c4a', 2.5);

    /* little fox in the snow — away on the twin */
    if (!alt('fox')) {
      SD.ell(ctx, 552, 446, 30, 8, 'rgba(150,175,215,.55)');
      SD.ell(ctx, 548, 430, 24, 14, '#e8763a');
      SD.circ(ctx, 570, 420, 12, '#e8763a');
      SD.poly(ctx, [[562, 411], [564, 398], [570, 409]], '#e8763a');
      SD.poly(ctx, [[574, 409], [580, 398], [582, 411]], '#e8763a');
      SD.ell(ctx, 578, 426, 9, 6, '#fff3e0');
      SD.circ(ctx, 585, 423, 2.6, '#20303e');
      SD.circ(ctx, 568, 418, 2.2, '#20303e');
      ctx.strokeStyle = '#e8763a';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(526, 432);
      ctx.quadraticCurveTo(504, 424, 508, 406);
      ctx.stroke();
      SD.circ(ctx, 508, 404, 7, '#fff3e0');
      ctx.fillStyle = '#c95f2a';
      ctx.fillRect(536, 438, 7, 12);
      ctx.fillRect(558, 438, 7, 12);
    }

    /* frozen pond with skate swirls */
    SD.ell(ctx, 386, 452, 66, 17, '#b8d8ee');
    SD.ell(ctx, 386, 449, 56, 13, '#d6ecfa');
    ctx.strokeStyle = 'rgba(255,255,255,.9)';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(368, 450, 16, 0.4, 4.6); ctx.stroke();
    ctx.beginPath(); ctx.arc(404, 452, 12, 2.6, 6.6); ctx.stroke();

    /* falling snow, identical flakes on both panels */
    var snow = SD.rng(83);
    for (var sf = 0; sf < 90; sf++) {
      var sx0 = snow() * 620;
      var sy0 = snow() * 500;
      var fall = (sy0 + t / 34) % 500;
      var sway = Math.sin(t / 900 + sf * 1.7) * 7;
      ctx.globalAlpha = 0.45 + snow() * 0.55;
      SD.circ(ctx, (sx0 + sway) % 600, fall - 10, 1.4 + snow() * 2.2, '#ffffff');
    }
    ctx.globalAlpha = 1;

    SD.vignette(ctx);
  };
})();

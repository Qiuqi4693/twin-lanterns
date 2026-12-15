/* Level 3 — Firefly Camp in the pines. */
(function () {
  'use strict';
  var SD = window.SD;

  SD.paintCamp = function (ctx, alt, t) {
    ctx.fillStyle = SD.grad(ctx, 0, 0, 0, 480, [[0, '#101736'], [0.5, '#1d2a52'], [0.78, '#2c3a5e'], [1, '#1c2b3a']]);
    ctx.fillRect(0, 0, 600, 480);
    SD.stars(ctx, 7, 110, 250, '#dfeaff');
    /* a bright guiding star that the twin loses */
    if (!alt('star')) {
      SD.glow(ctx, 138, 78, 42, 'rgba(255,240,190,.7)');
      SD.sparkle(ctx, 138, 78, 17, '#fff3c4');
    }
    /* crescent moon */
    SD.glow(ctx, 520, 70, 66, 'rgba(220,235,255,.4)');
    SD.circ(ctx, 520, 70, 27, '#eaf2ff');
    SD.circ(ctx, 533, 60, 23, '#16204a');

    /* far pine ridge */
    var ridge = SD.rng(19);
    for (var i = 0; i < 16; i++) {
      SD.pine(ctx, 14 + i * 38 + ridge() * 12, 318, 120 + ridge() * 70, '#1a2c46', '#22385a');
    }
    /* clearing */
    ctx.fillStyle = SD.grad(ctx, 0, 300, 0, 480, [[0, '#2e4a3e'], [1, '#1e362c']]);
    ctx.beginPath();
    ctx.ellipse(300, 505, 380, 215, 0, 0, Math.PI * 2);
    ctx.fill();
    var grass = SD.rng(29);
    ctx.strokeStyle = 'rgba(120,200,150,.4)';
    ctx.lineWidth = 2;
    for (var gI = 0; gI < 70; gI++) {
      var gx = grass() * 600, gy = 350 + grass() * 120;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + 2, gy - 7, gx + 5, gy - 10);
      ctx.stroke();
    }

    /* big framing pines */
    SD.pine(ctx, 44, 430, 330, '#16302a', '#1f4438');
    SD.pine(ctx, 562, 436, 350, '#16302a', '#1f4438');
    SD.pine(ctx, 108, 392, 215, '#1a3a30', '#26503f');

    /* owl on the right branch — gone on the twin */
    SD.line(ctx, 566, 196, 500, 178, '#4a3421', 9);
    if (!alt('owl')) {
      SD.ell(ctx, 512, 152, 19, 25, '#8a6a4a');
      SD.ell(ctx, 512, 160, 12, 16, '#d9c2a0');
      SD.circ(ctx, 505, 140, 8, '#f3e6cc');
      SD.circ(ctx, 519, 140, 8, '#f3e6cc');
      var blink = (t % 3400) > 3250;
      if (blink) {
        SD.line(ctx, 500, 140, 510, 140, '#40301c', 2.4);
        SD.line(ctx, 514, 140, 524, 140, '#40301c', 2.4);
      } else {
        SD.circ(ctx, 505, 140, 3.4, '#2c2114');
        SD.circ(ctx, 519, 140, 3.4, '#2c2114');
      }
      SD.poly(ctx, [[508, 147], [516, 147], [512, 153]], '#e8913a');
      SD.poly(ctx, [[496, 126], [500, 114], [506, 124]], '#8a6a4a');
      SD.poly(ctx, [[518, 124], [524, 114], [528, 126]], '#8a6a4a');
    }

    /* string lights between the pines; one bulb changes colour */
    ctx.strokeStyle = 'rgba(10,14,30,.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(58, 150);
    ctx.quadraticCurveTo(300, 226, 548, 142);
    ctx.stroke();
    var bulbCols = ['#ffd97a', '#ff9d8a', '#8ad4ff', '#ffd97a', '#a8e8a0', '#ffb8d9', '#ffd97a', '#8ad4ff', '#ff9d8a'];
    for (var b = 0; b < 9; b++) {
      var bx = 92 + b * 52;
      var by = 164 + Math.sin((b / 8) * Math.PI) * 34;
      var bc = bulbCols[b];
      if (b === 2 && alt('lights')) bc = '#c49aff';
      SD.line(ctx, bx, by - 8, bx, by, 'rgba(10,14,30,.85)', 2);
      SD.glow(ctx, bx, by + 6, 26, 'rgba(255,220,150,.4)');
      SD.circ(ctx, bx, by + 6, 7, bc);
      SD.circ(ctx, bx - 2, by + 3, 2, 'rgba(255,255,255,.85)');
    }

    /* tent with a glowing doorway; its patch changes colour */
    ctx.save();
    ctx.translate(215, 402);
    SD.ell(ctx, 0, 8, 118, 14, 'rgba(0,0,0,.3)');
    SD.poly(ctx, [[-108, 0], [0, -118], [108, 0]], '#e8763a');
    SD.poly(ctx, [[0, -118], [108, 0], [30, 0]], '#d9642e');
    SD.poly(ctx, [[-34, 0], [0, -78], [34, 0]], '#7a3a1e');
    SD.poly(ctx, [[-26, 0], [0, -66], [26, 0]], '#ffd97a');
    SD.glow(ctx, 0, -26, 56, 'rgba(255,205,110,.5)');
    SD.poly(ctx, [[0, -78], [34, 0], [8, 0]], '#a34a24');
    ctx.fillStyle = alt('tent') ? '#53b7a6' : '#f2d13d';
    SD.rr(ctx, -76, -44, 30, 24, 4); ctx.fill();
    ctx.strokeStyle = 'rgba(90,45,10,.6)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    SD.rr(ctx, -76, -44, 30, 24, 4); ctx.stroke();
    ctx.setLineDash([]);
    SD.line(ctx, -108, 0, -132, 16, '#c9b896', 2);
    SD.line(ctx, 108, 0, 132, 16, '#c9b896', 2);
    SD.poly(ctx, [[0, -118], [30, -108], [0, -98]], '#d94f4f');
    ctx.restore();

    /* campfire with a kettle; the kettle changes colour */
    var fireX = 392, fireY = 408;
    SD.glow(ctx, fireX, fireY - 18, 104, 'rgba(255,160,70,.42)');
    SD.ell(ctx, fireX, fireY + 16, 62, 12, 'rgba(0,0,0,.35)');
    for (var st = 0; st < 9; st++) {
      var sa = (st / 9) * Math.PI;
      SD.ell(ctx, fireX + Math.cos(sa) * 52, fireY + 12 - Math.sin(sa) * 8, 11, 8, '#5e6a72');
    }
    ctx.save();
    ctx.translate(fireX, fireY);
    ctx.rotate(0.5); ctx.fillStyle = '#6b4527'; SD.rr(ctx, -34, 2, 68, 11, 5); ctx.fill();
    ctx.rotate(-1); SD.rr(ctx, -34, 2, 68, 11, 5); ctx.fill();
    ctx.restore();
    var flick = Math.sin(t / 130) * 3 + Math.sin(t / 57) * 2;
    SD.poly(ctx, [[fireX - 22, fireY + 4], [fireX, fireY - 58 + flick], [fireX + 22, fireY + 4]], '#f08a2e');
    SD.poly(ctx, [[fireX - 14, fireY + 4], [fireX + 2, fireY - 40 - flick], [fireX + 15, fireY + 4]], '#ffb84d');
    SD.poly(ctx, [[fireX - 7, fireY + 4], [fireX, fireY - 24 + flick], [fireX + 8, fireY + 4]], '#ffe89a');
    var sparkRand = SD.rng(53);
    for (var sp = 0; sp < 12; sp++) {
      var rise = ((t / 1600) + sparkRand()) % 1;
      SD.circ(ctx, fireX + (sparkRand() - 0.5) * 44 + Math.sin(t / 300 + sp) * 5, fireY - 30 - rise * 76, 2.2 - rise * 1.2, 'rgba(255,205,110,' + (1 - rise) + ')');
    }
    /* tripod + kettle */
    SD.line(ctx, fireX - 40, fireY + 14, fireX, fireY - 86, '#4a3421', 5);
    SD.line(ctx, fireX + 40, fireY + 14, fireX, fireY - 86, '#4a3421', 5);
    SD.line(ctx, fireX, fireY - 86, fireX, fireY - 72, '#2c2114', 2.5);
    SD.ell(ctx, fireX, fireY - 58, 17, 14, alt('kettle') ? '#d94f6a' : '#3a8fd9');
    SD.ell(ctx, fireX - 5, fireY - 63, 6, 4, 'rgba(255,255,255,.5)', -0.5);
    SD.poly(ctx, [[fireX + 14, fireY - 62], [fireX + 26, fireY - 70], [fireX + 16, fireY - 52]], alt('kettle') ? '#d94f6a' : '#3a8fd9');

    /* log bench, mug of cocoa; the mug changes colour */
    ctx.fillStyle = '#7a5636';
    SD.rr(ctx, 268, 436, 118, 20, 10); ctx.fill();
    SD.ell(ctx, 272, 446, 9, 10, '#c9a06a');
    SD.ell(ctx, 382, 446, 9, 10, '#c9a06a');
    ctx.fillStyle = alt('mug') ? '#9b6ae8' : '#e86a6a';
    SD.rr(ctx, 318, 416, 22, 20, 4); ctx.fill();
    ctx.strokeStyle = alt('mug') ? '#9b6ae8' : '#e86a6a';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(344, 426, 7, -1.2, 1.2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.65)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(325, 412);
    ctx.quadraticCurveTo(321, 402, 326, 394 + Math.sin(t / 400) * 2);
    ctx.stroke();

    /* backpack by the tent; its flap changes colour */
    ctx.fillStyle = '#4e7a9e';
    SD.rr(ctx, 452, 392, 46, 54, 14); ctx.fill();
    ctx.fillStyle = alt('backpack') ? '#f2d13d' : '#e8763a';
    SD.rr(ctx, 452, 392, 46, 24, 12); ctx.fill();
    ctx.fillStyle = '#3a5e7c';
    SD.rr(ctx, 462, 424, 26, 18, 6); ctx.fill();
    SD.circ(ctx, 475, 433, 4, '#ffd97a');
    ctx.strokeStyle = '#2e4a62';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(475, 392, 12, Math.PI, 0); ctx.stroke();

    /* mushrooms in the foreground; the big cap changes colour */
    function mushroom(x, y, s, cap) {
      ctx.fillStyle = '#f3e6cc';
      SD.rr(ctx, x - 5 * s, y - 16 * s, 10 * s, 17 * s, 4 * s); ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y - 14 * s, 17 * s, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = cap; ctx.fill();
      SD.circ(ctx, x - 7 * s, y - 22 * s, 3 * s, 'rgba(255,255,255,.85)');
      SD.circ(ctx, x + 5 * s, y - 27 * s, 2.4 * s, 'rgba(255,255,255,.85)');
      SD.circ(ctx, x + 10 * s, y - 18 * s, 2 * s, 'rgba(255,255,255,.85)');
    }
    mushroom(104, 446, 1.15, alt('mushroom') ? '#53b7a6' : '#d94f4f');
    mushroom(140, 452, 0.8, '#e8763a');
    mushroom(76, 454, 0.65, '#d94f4f');

    /* fireflies drifting, identical on both panels */
    var ff = SD.rng(67);
    for (var fi = 0; fi < 16; fi++) {
      var fx0 = 60 + ff() * 480, fy0 = 250 + ff() * 170;
      var fx = fx0 + Math.sin(t / 900 + fi * 2.1) * 14;
      var fy = fy0 + Math.cos(t / 1100 + fi * 1.6) * 9;
      var glowA = 0.35 + 0.65 * Math.abs(Math.sin(t / 600 + fi * 1.9));
      SD.glow(ctx, fx, fy, 13, 'rgba(255,240,160,' + glowA * 0.55 + ')');
      SD.circ(ctx, fx, fy, 2.1, 'rgba(255,246,190,' + glowA + ')');
    }

    SD.vignette(ctx);
  };
})();

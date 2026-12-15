/* Twin Lanterns — tiny canvas painting helpers shared by every scene.
   All art is drawn from code at run time: no image files, no network. */
(function () {
  'use strict';
  var SD = (window.SD = window.SD || {});
  SD.W = 600;
  SD.H = 480;

  /* Deterministic pseudo-random stream, so both panels sprinkle their
     stars, flowers and snowflakes in exactly the same places. */
  SD.rng = function (seed) {
    var s = seed >>> 0 || 1;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  };

  SD.grad = function (ctx, x0, y0, x1, y1, stops) {
    var g = ctx.createLinearGradient(x0, y0, x1, y1);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  };

  SD.rr = function (ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  SD.circ = function (ctx, x, y, r, fill) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  };

  SD.ell = function (ctx, x, y, rx, ry, fill, rot) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  };

  SD.poly = function (ctx, pts, fill) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  };

  SD.line = function (ctx, x0, y0, x1, y1, color, width) {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.strokeStyle = color;
    ctx.lineWidth = width || 2;
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  /* A soft radial glow, used for lamps, moons and fireflies. */
  SD.glow = function (ctx, x, y, r, color) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };

  /* Four-point sparkle star. */
  SD.sparkle = function (ctx, x, y, r, color) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fillStyle = color;
    ctx.fill();
  };

  SD.stars = function (ctx, seed, count, maxY, color) {
    var rand = SD.rng(seed);
    for (var i = 0; i < count; i++) {
      var x = rand() * SD.W;
      var y = rand() * maxY;
      var r = 0.8 + rand() * 1.7;
      ctx.globalAlpha = 0.35 + rand() * 0.65;
      if (rand() > 0.82) SD.sparkle(ctx, x, y, r * 3.2, color);
      else SD.circ(ctx, x, y, r, color);
    }
    ctx.globalAlpha = 1;
  };

  SD.cloud = function (ctx, x, y, s, color) {
    ctx.fillStyle = color;
    SD.ell(ctx, x, y, 34 * s, 15 * s, color);
    SD.ell(ctx, x - 26 * s, y + 5 * s, 24 * s, 11 * s, color);
    SD.ell(ctx, x + 27 * s, y + 5 * s, 26 * s, 12 * s, color);
    SD.ell(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
  };

  /* Pine tree with layered branches and a trunk. */
  SD.pine = function (ctx, x, baseY, h, dark, light) {
    ctx.fillStyle = '#5a3d24';
    ctx.fillRect(x - h * 0.035, baseY - h * 0.14, h * 0.07, h * 0.14);
    var tiers = 4;
    for (var i = 0; i < tiers; i++) {
      var t = i / tiers;
      var w = h * (0.52 - t * 0.3);
      var yTop = baseY - h * (0.22 + t * 0.72);
      var yBot = baseY - h * (0.05 + t * 0.62);
      SD.poly(ctx, [[x - w / 2, yBot], [x + w / 2, yBot], [x, yTop]], i % 2 ? light : dark);
    }
  };

  /* Round leafy tree. */
  SD.leafTree = function (ctx, x, baseY, h, dark, light) {
    ctx.strokeStyle = '#6b4527';
    ctx.lineWidth = h * 0.07;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + h * 0.04, baseY - h * 0.4, x - h * 0.02, baseY - h * 0.62);
    ctx.stroke();
    var blobs = [[0, -0.78, 0.34], [-0.24, -0.62, 0.25], [0.24, -0.62, 0.26], [0, -0.55, 0.28]];
    for (var i = 0; i < blobs.length; i++) {
      SD.circ(ctx, x + blobs[i][0] * h, baseY + blobs[i][1] * h, blobs[i][2] * h, i % 2 ? light : dark);
    }
  };

  /* Lit window with cross frame. */
  SD.windowLit = function (ctx, x, y, w, h, lit) {
    ctx.fillStyle = lit ? '#ffd97a' : '#33415e';
    SD.rr(ctx, x, y, w, h, 3);
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,26,12,.55)';
    ctx.lineWidth = 2;
    SD.rr(ctx, x, y, w, h, 3);
    ctx.stroke();
    SD.line(ctx, x + w / 2, y, x + w / 2, y + h, 'rgba(40,26,12,.45)', 1.6);
    SD.line(ctx, x, y + h / 2, x + w, y + h / 2, 'rgba(40,26,12,.45)', 1.6);
    if (lit) SD.glow(ctx, x + w / 2, y + h / 2, w * 1.5, 'rgba(255,205,110,.28)');
  };

  /* Paper lantern hanging from (x, y). */
  SD.lantern = function (ctx, x, y, r, color, glowColor) {
    SD.glow(ctx, x, y + r, r * 3.1, glowColor || 'rgba(255,190,90,.35)');
    SD.ell(ctx, x, y + r, r * 0.82, r, color);
    ctx.strokeStyle = 'rgba(90,45,10,.5)';
    ctx.lineWidth = 1.4;
    for (var i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.ellipse(x, y + r, Math.abs(i) * r * 0.42 + r * 0.18, r, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#7a4a16';
    ctx.fillRect(x - r * 0.34, y - 2, r * 0.68, 4);
    ctx.fillRect(x - r * 0.34, y + r * 2 - 2, r * 0.68, 4);
    SD.line(ctx, x, y + r * 2 + 2, x, y + r * 2 + 10, '#c0392b', 2);
  };

  /* Simple sitting cat silhouette with tail; scarf colour optional. */
  SD.cat = function (ctx, x, y, s, body, scarf) {
    ctx.fillStyle = body;
    SD.ell(ctx, x, y, 17 * s, 13 * s, body);                    // haunch
    SD.circ(ctx, x + 8 * s, y - 16 * s, 10.5 * s, body);       // head
    SD.poly(ctx, [[x + 0 * s, y - 24 * s], [x + 3 * s, y - 33 * s], [x + 8 * s, y - 25 * s]], body);
    SD.poly(ctx, [[x + 10 * s, y - 25 * s], [x + 15 * s, y - 33 * s], [x + 17 * s, y - 23 * s]], body);
    ctx.strokeStyle = body;
    ctx.lineWidth = 5 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();                                            // tail curling up
    ctx.moveTo(x - 14 * s, y + 6 * s);
    ctx.quadraticCurveTo(x - 27 * s, y + 2 * s, x - 23 * s, y - 16 * s);
    ctx.stroke();
    SD.circ(ctx, x + 5 * s, y - 17 * s, 1.5 * s, '#ffe9a8');   // eyes
    SD.circ(ctx, x + 12 * s, y - 17 * s, 1.5 * s, '#ffe9a8');
    if (scarf) {
      ctx.fillStyle = scarf;
      SD.rr(ctx, x - 1 * s, y - 9 * s, 19 * s, 6 * s, 3 * s);
      ctx.fill();
      SD.rr(ctx, x + 12 * s, y - 4 * s, 6 * s, 13 * s, 3 * s);
      ctx.fill();
    }
  };

  /* Little bird / gull: two swept wings and a body. */
  SD.gull = function (ctx, x, y, s, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.4 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 17 * s, y - 6 * s);
    ctx.quadraticCurveTo(x - 8 * s, y + 3 * s, x, y);
    ctx.quadraticCurveTo(x + 8 * s, y + 3 * s, x + 17 * s, y - 6 * s);
    ctx.stroke();
    SD.ell(ctx, x, y + 1 * s, 5 * s, 3 * s, color);
  };

  SD.text = function (ctx, str, x, y, size, color, align, font) {
    ctx.fillStyle = color;
    ctx.font = (font || '700 ') + size + 'px Georgia, serif';
    ctx.textAlign = align || 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(str, x, y);
  };

  /* Vignette to give every picture a painted edge. */
  SD.vignette = function (ctx) {
    var g = ctx.createRadialGradient(300, 235, 240, 300, 240, 460);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(10,8,30,.30)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, SD.W, SD.H);
  };
})();

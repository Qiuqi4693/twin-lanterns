/* Twin Lanterns — rendering: paints both pictures each frame and layers
   found markers, hint rings, wrong-tap crosses and confetti on top. */
(function () {
  'use strict';
  var SD = window.SD;
  var particles = [];

  /* Confetti / sparkle burst at a found difference, on both panels. */
  SD.burst = function (x, y) {
    var cols = ['#ffd94d', '#53d769', '#ff9d8a', '#8ad4ff', '#f28bb4'];
    for (var i = 0; i < 26; i++) {
      var a = Math.random() * Math.PI * 2;
      var sp = 0.6 + Math.random() * 2.4;
      particles.push({
        x: x, y: y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.4,
        life: 1, decay: 0.012 + Math.random() * 0.014,
        r: 2 + Math.random() * 3.4,
        col: cols[i % cols.length]
      });
    }
  };

  function stepParticles(ctx) {
    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.055;
      p.life -= p.decay;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(p.life, 0);
      SD.circ(ctx, p.x, p.y, p.r, p.col);
    }
    ctx.globalAlpha = 1;
  }

  function foundMarker(ctx, d, now, fresh) {
    var pulse = fresh ? 1 + Math.sin(now / 90) * 0.1 : 1;
    var r = Math.min(d.r, 34) * pulse;
    ctx.save();
    ctx.strokeStyle = 'rgba(20,60,30,.55)';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#53d769';
    ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    /* check badge at the ring's shoulder */
    var bx = d.x + r * 0.72, by = d.y - r * 0.72;
    SD.circ(ctx, bx, by, 11, '#53d769');
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#0c3316';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 5, by);
    ctx.lineTo(bx - 1.5, by + 4);
    ctx.lineTo(bx + 5.5, by - 4.5);
    ctx.stroke();
    ctx.restore();
  }

  function hintRing(ctx, d, now) {
    var phase = (now % 1100) / 1100;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,217,77,.95)';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([9, 7]);
    ctx.lineDashOffset = -now / 28;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 30 + Math.sin(now / 180) * 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(255,217,77,' + (0.55 * (1 - phase)) + ')';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 30 + phase * 34, 0, Math.PI * 2);
    ctx.stroke();
    SD.sparkle(ctx, d.x, d.y - 44, 9, '#ffd94d');
    ctx.restore();
  }

  function wrongCross(ctx, w, now) {
    var age = now - w.at;
    if (age > 750) return;
    var a = 1 - age / 750;
    var r = 13 + age / 60;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.strokeStyle = '#ff5a4e';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w.x - r, w.y - r); ctx.lineTo(w.x + r, w.y + r);
    ctx.moveTo(w.x + r, w.y - r); ctx.lineTo(w.x - r, w.y + r);
    ctx.stroke();
    ctx.restore();
  }

  function cursorRing(ctx, cur, now) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,.95)';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 6]);
    ctx.lineDashOffset = -now / 40;
    ctx.beginPath(); ctx.arc(cur.x, cur.y, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = '#ffb84d';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cur.x, cur.y, 24, 0, Math.PI * 2); ctx.stroke();
    SD.circ(ctx, cur.x, cur.y, 3, '#ffb84d');
    ctx.restore();
  }

  /* Draw one picture. side 0 = original, side 1 = twin (differences on). */
  SD.drawPanel = function (ctx, game, side, now) {
    var level = SD.LEVELS[game.levelIndex];
    ctx.clearRect(0, 0, SD.W, SD.H);
    ctx.save();
    /* gentle zoom-in when a level starts */
    var zoomAge = now - game.levelStartedAt;
    if (zoomAge < 650 && !game.reducedMotion) {
      var k = 1.045 - 0.045 * (zoomAge / 650);
      ctx.translate(SD.W / 2, SD.H / 2);
      ctx.scale(k, k);
      ctx.translate(-SD.W / 2, -SD.H / 2);
    }
    var alt = function (id) { return side === 1; };
    /* The painter asks alt(id) per difference; on the twin every listed
       difference is switched on, on the original none is. */
    level.paint(ctx, alt, game.paused ? game.frozenAt : now);

    level.diffs.forEach(function (d) {
      if (game.found[d.id]) foundMarker(ctx, d, now, now - game.found[d.id] < 900);
    });
    if (game.hintId && now < game.hintUntil) {
      var hd = level.diffs.filter(function (d) { return d.id === game.hintId; })[0];
      if (hd && !game.found[hd.id]) hintRing(ctx, hd, now);
    }
    game.wrongs.forEach(function (w) {
      if (w.side === side) wrongCross(ctx, w, now);
    });
    if (game.cursor.visible && game.cursor.side === side && game.mode === 'playing') {
      cursorRing(ctx, game.cursor, now);
    }
    stepParticles(ctx);
    ctx.restore();

    if (game.mode === 'paused') {
      ctx.fillStyle = 'rgba(16,18,44,.45)';
      ctx.fillRect(0, 0, SD.W, SD.H);
    }
  };
})();

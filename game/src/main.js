/* Twin Lanterns — game flow: levels, timer, scoring, hints, overlays.
   Two near-identical pictures side by side; find every difference
   before the lanterns burn down. */
(function () {
  'use strict';
  var SD = window.SD;
  var $ = function (id) { return document.getElementById(id); };

  var game = {
    mode: 'menu',               /* menu | playing | paused | complete | failed */
    levelIndex: 0,
    found: {},                  /* diff id -> timestamp found */
    foundCount: 0,
    score: 0,
    levelScoreStart: 0,
    combo: 1,
    lastFindAt: 0,
    wrongs: [],
    wrongCount: 0,
    hintsLeft: 3,
    hintsUsed: 0,
    hintId: null,
    hintUntil: 0,
    timeLeft: 180,
    levelStartedAt: performance.now(),
    frozenAt: 0,
    paused: false,
    cursor: { x: 300, y: 240, side: 0, visible: false },
    reducedMotion: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    progress: loadProgress()
  };

  function loadProgress() {
    try {
      return JSON.parse(window.localStorage.getItem('twin-lanterns') || '{}');
    } catch (e) { return {}; }
  }
  function saveProgress() {
    try { window.localStorage.setItem('twin-lanterns', JSON.stringify(game.progress)); } catch (e) { /* private mode */ }
  }

  var leftCtx = $('panel-left').getContext('2d');
  var rightCtx = $('panel-right').getContext('2d');

  function level() { return SD.LEVELS[game.levelIndex]; }
  function remaining() { return level().diffs.length - game.foundCount; }

  function setMessage(text, kind) {
    var el = $('message');
    el.textContent = text;
    el.className = kind || '';
  }

  function formatClock(sec) {
    sec = Math.max(0, Math.ceil(sec));
    return Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2);
  }

  function refreshHud() {
    $('level-kicker').textContent = 'Level ' + (game.levelIndex + 1) + ' of ' + SD.LEVELS.length;
    $('level-name').textContent = level().name;
    $('score').textContent = game.score.toLocaleString('en-US');
    $('streak').textContent = '×' + game.combo;
    $('clock').textContent = formatClock(game.timeLeft);
    $('remaining').textContent = remaining() + ' left';
    $('hints').textContent = game.hintsLeft;
    $('hint-btn').disabled = game.hintsLeft <= 0 || game.mode !== 'playing';
    $('pause-btn').textContent = game.mode === 'paused' ? '▶ Resume' : '❚❚ Pause';
    var pct = Math.max(0, Math.min(100, (game.timeLeft / level().time) * 100));
    $('time-fill').style.width = pct + '%';
    $('time-fill').className = game.timeLeft <= 30 ? 'low' : '';
    $('time-fill').id = 'time-fill';
    document.querySelector('.stat.time').classList.toggle('low', game.timeLeft <= 30 && game.mode === 'playing');
    var dots = $('found-dots');
    dots.innerHTML = '';
    level().diffs.forEach(function (d) {
      var dot = document.createElement('i');
      dot.textContent = '✓';
      if (game.found[d.id]) dot.className = 'found';
      dots.appendChild(dot);
    });
  }

  /* ---------- overlays ---------- */
  function showOverlay(opts) {
    $('overlay-kicker').textContent = opts.kicker || 'Twin Lanterns';
    $('overlay-title').textContent = opts.title;
    var text = $('overlay-text');
    text.textContent = opts.text || '';
    var oldStars = $('overlay-stars');
    if (oldStars) oldStars.remove();
    if (opts.stars) {
      var stars = document.createElement('div');
      stars.id = 'overlay-stars';
      stars.textContent = '★★★'.slice(0, opts.stars) + '☆☆☆'.slice(0, 3 - opts.stars);
      text.after(stars);
    }
    var grid = $('level-grid');
    grid.innerHTML = '';
    if (opts.levels) {
      SD.LEVELS.forEach(function (lv, i) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'level-card';
        var best = game.progress[i];
        card.innerHTML =
          '<span class="no">Level ' + (i + 1) + '</span>' +
          '<span class="nm"></span>' +
          '<span class="meta">' + lv.diffs.length + ' differences · ' + formatClock(lv.time) + '</span>' +
          (best ? '<div class="stars">' + '★★★'.slice(0, best.stars) + '☆☆☆'.slice(0, 3 - best.stars) + '</div>' : '');
        card.querySelector('.nm').textContent = lv.name;
        card.addEventListener('click', function () { SD.sound.click(); startLevel(i, true); });
        grid.appendChild(card);
      });
    }
    var actions = $('overlay-actions');
    actions.innerHTML = '';
    (opts.buttons || []).forEach(function (btn) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = btn.label;
      if (btn.primary) b.className = 'primary';
      b.addEventListener('click', btn.onClick);
      actions.appendChild(b);
    });
    $('overlay-foot').textContent = opts.foot || '';
    $('overlay').hidden = false;
  }
  function hideOverlay() { $('overlay').hidden = true; }

  function showMenu() {
    game.mode = 'menu';
    game.paused = false;
    showOverlay({
      title: 'Two pictures. Tiny secrets.',
      text: 'Every scene is painted twice — but the twin hides small changes: a vanished owl, a swapped scarf, a lamp gone dark.\nFind them all before time runs out. Click either picture, or steer the ring with your keyboard.',
      levels: true,
      buttons: [{
        label: '▶ Start at Lantern Harbor', primary: true,
        onClick: function () { SD.sound.unlock(); SD.sound.click(); startLevel(0, true); }
      }],
      foot: 'H hint · P pause · M sound · wrong taps cost 3 seconds'
    });
    refreshHud();
  }

  /* ---------- level flow ---------- */
  function startLevel(index, resetScore) {
    game.levelIndex = index;
    game.found = {};
    game.foundCount = 0;
    game.wrongs = [];
    game.wrongCount = 0;
    game.hintsLeft = level().hints;
    game.hintsUsed = 0;
    game.hintId = null;
    game.combo = 1;
    game.lastFindAt = 0;
    game.timeLeft = level().time;
    if (resetScore) game.score = 0;
    game.levelScoreStart = game.score;
    game.levelStartedAt = performance.now();
    game.cursor = { x: 300, y: 240, side: 0, visible: false };
    game.mode = 'playing';
    game.paused = false;
    hideOverlay();
    setMessage(level().place + ' — find ' + level().diffs.length + ' differences. Click either picture!');
    refreshHud();
  }

  function starsForLevel() {
    var stars = 1;
    if (game.wrongCount <= 3 && game.hintsUsed <= 2) stars = 2;
    if (game.wrongCount <= 1 && game.hintsUsed <= 1 && game.timeLeft >= level().time * 0.25) stars = 3;
    return stars;
  }

  function completeLevel() {
    game.mode = 'complete';
    var bonus = Math.ceil(game.timeLeft) * 5;
    game.score += bonus;
    var stars = starsForLevel();
    var prev = game.progress[game.levelIndex];
    if (!prev || stars > prev.stars) {
      game.progress[game.levelIndex] = { stars: stars, score: game.score - game.levelScoreStart };
      saveProgress();
    }
    SD.sound.complete();
    level().diffs.forEach(function (d, i) {
      setTimeout(function () { SD.burst(d.x, d.y); }, i * 90);
    });
    var last = game.levelIndex === SD.LEVELS.length - 1;
    var buttons = [];
    if (!last) {
      buttons.push({
        label: '▶ Next: ' + SD.LEVELS[game.levelIndex + 1].name, primary: true,
        onClick: function () { SD.sound.click(); startLevel(game.levelIndex + 1, false); }
      });
    } else {
      buttons.push({
        label: '↺ Play again from the harbour', primary: true,
        onClick: function () { SD.sound.click(); startLevel(0, true); }
      });
    }
    buttons.push({ label: '☰ All levels', onClick: function () { SD.sound.click(); showMenu(); } });
    refreshHud();
    setTimeout(function () {
      showOverlay({
        kicker: last ? 'Every lantern lit' : 'Level complete',
        title: last ? 'You found every secret!' : level().name + ' — solved!',
        text: 'All ' + level().diffs.length + ' differences found with ' + formatClock(game.timeLeft) +
          ' to spare.\nTime bonus +' + bonus + ' · Score ' + game.score.toLocaleString('en-US') +
          (game.wrongCount ? ' · ' + game.wrongCount + ' wrong tap' + (game.wrongCount > 1 ? 's' : '') : ' · flawless hunting!'),
        stars: stars,
        buttons: buttons,
        foot: last ? 'Five scenes, forty-three tiny secrets — all spotted.' : 'Quick finds build a streak multiplier. Hints cost 50 points.'
      });
    }, 850);
  }

  function failLevel() {
    game.mode = 'failed';
    game.timeLeft = 0;
    SD.sound.fail();
    refreshHud();
    showOverlay({
      kicker: 'The lanterns burned down',
      title: 'So close — ' + remaining() + ' still hiding',
      text: 'You found ' + game.foundCount + ' of ' + level().diffs.length + ' differences in ' + level().name +
        '.\nThe unfound ones stay secret… this time.',
      buttons: [
        { label: '↺ Try this scene again', primary: true, onClick: function () { SD.sound.click(); game.score = game.levelScoreStart; startLevel(game.levelIndex, false); } },
        { label: '☰ All levels', onClick: function () { SD.sound.click(); showMenu(); } }
      ],
      foot: 'Tip: scan in a grid — sky, middle, foreground — and compare colours first.'
    });
  }

  function togglePause() {
    if (game.mode === 'playing') {
      game.mode = 'paused';
      game.paused = true;
      game.frozenAt = performance.now();
      showOverlay({
        kicker: 'Paused',
        title: level().name,
        text: remaining() + ' difference' + (remaining() === 1 ? '' : 's') + ' still hiding · ' +
          formatClock(game.timeLeft) + ' left · score ' + game.score.toLocaleString('en-US'),
        buttons: [
          { label: '▶ Keep hunting', primary: true, onClick: togglePause },
          { label: '↺ Restart scene', onClick: function () { game.score = game.levelScoreStart; startLevel(game.levelIndex, false); } },
          { label: '☰ All levels', onClick: showMenu }
        ]
      });
    } else if (game.mode === 'paused') {
      game.mode = 'playing';
      game.paused = false;
      hideOverlay();
    }
    refreshHud();
  }

  /* ---------- marking differences ---------- */
  function onMark(x, y, side) {
    if (game.mode !== 'playing') return;
    SD.sound.unlock();
    var now = performance.now();
    var best = null;
    var bestDist = Infinity;
    level().diffs.forEach(function (d) {
      var dist = Math.hypot(x - d.x, y - d.y);
      if (dist < bestDist) { bestDist = dist; best = d; }
    });
    if (best && bestDist <= best.r + 6) {
      if (game.found[best.id]) {
        setMessage('Already found: ' + best.label + '.', '');
        SD.sound.click();
        return;
      }
      game.found[best.id] = now;
      game.foundCount++;
      game.combo = (now - game.lastFindAt < 12000 && game.lastFindAt) ? Math.min(4, game.combo + 1) : 1;
      game.lastFindAt = now;
      var points = 100 * game.combo;
      game.score += points;
      if (game.hintId === best.id) game.hintId = null;
      SD.sound.found(game.combo);
      SD.burst(best.x, best.y);
      if (remaining() === 0) {
        setMessage('That was the last one — ' + best.label + '!', 'good');
        refreshHud();
        completeLevel();
        return;
      }
      setMessage('Found it! ' + best.label + '  (+' + points + ') · ' + remaining() + ' to go', 'good');
    } else {
      game.wrongCount++;
      game.combo = 1;
      game.score = Math.max(0, game.score - 25);
      game.timeLeft = Math.max(0, game.timeLeft - 3);
      game.wrongs.push({ x: x, y: y, side: side, at: now });
      SD.sound.wrong();
      var canvas = side === 0 ? $('panel-left') : $('panel-right');
      canvas.classList.remove('shake');
      void canvas.offsetWidth;
      canvas.classList.add('shake');
      setMessage('Not there — the twins agree at that spot. −3 seconds', 'bad');
      if (game.timeLeft <= 0) { refreshHud(); failLevel(); return; }
    }
    refreshHud();
  }

  function onHint() {
    if (game.mode !== 'playing' || game.hintsLeft <= 0) return;
    var unfound = level().diffs.filter(function (d) { return !game.found[d.id]; });
    if (!unfound.length) return;
    var pick = unfound[Math.floor(Math.random() * unfound.length)];
    game.hintId = pick.id;
    game.hintUntil = performance.now() + 2800;
    game.hintsLeft--;
    game.hintsUsed++;
    game.score = Math.max(0, game.score - 50);
    SD.sound.hint();
    setMessage('Hint: watch the golden ring… (−50)', '');
    refreshHud();
  }

  function onSound() {
    var on = !SD.sound.isEnabled();
    SD.sound.setEnabled(on);
    $('sound-btn').textContent = on ? '♪ Sound' : '♪ Muted';
    $('sound-btn').setAttribute('aria-pressed', String(on));
    if (on) SD.sound.click();
  }

  /* ---------- wiring ---------- */
  $('hint-btn').addEventListener('click', onHint);
  $('pause-btn').addEventListener('click', function () { SD.sound.click(); togglePause(); });
  $('sound-btn').addEventListener('click', onSound);
  $('menu-btn').addEventListener('click', function () { SD.sound.click(); showMenu(); });

  SD.attachInput(game, {
    leftCanvas: $('panel-left'),
    rightCanvas: $('panel-right'),
    onMark: onMark,
    onHover: function () {},
    onCursor: function () {},
    onHint: onHint,
    onPause: togglePause,
    onSound: onSound,
    onNext: function () {
      if (game.mode === 'complete' && game.levelIndex < SD.LEVELS.length - 1) startLevel(game.levelIndex + 1, false);
    }
  });

  /* ---------- screenshot staging (?shot=…) ----------
     Puts the real game into a mid-hunt state so its maker can take
     honest screenshots of actual play: markers on, several still
     hiding, the remaining counter doing its job. */
  function applyShot(name) {
    var shots = {
      cover: { level: 0, found: ['lighthouse', 'flag', 'buoy'], score: 420, combo: 2, timeLeft: 134, hints: 3,
               msg: 'Found it! The sail pennant changed colour (+200) · 5 to go' },
      bakery: { level: 1, found: ['clock', 'awning', 'cat'], score: 860, combo: 3, timeLeft: 121, hints: 2,
                msg: 'Found it! The cat swapped its scarf (+300) · 5 to go' },
      camp: { level: 2, found: ['owl', 'tent', 'kettle', 'mushroom'], score: 1420, combo: 2, timeLeft: 96, hints: 2,
              msg: 'Found it! The owl left its branch (+200) · 4 to go' },
      snow: { level: 4, found: ['bauble', 'wreath', 'scarf', 'sled'], score: 2310, combo: 3, timeLeft: 88, hints: 1,
              msg: 'Found it! The snowman swapped its scarf (+300) · 6 to go' }
    };
    var shot = shots[name];
    if (!shot) return false;
    startLevel(shot.level, true);
    shot.found.forEach(function (id) {
      game.found[id] = performance.now() - 4000;
      game.foundCount++;
    });
    game.score = shot.score;
    game.combo = shot.combo;
    game.timeLeft = shot.timeLeft;
    game.hintsLeft = shot.hints;
    game.levelStartedAt = performance.now() - 5000;
    setMessage(shot.msg, 'good');
    refreshHud();
    return true;
  }

  /* ---------- main loop ---------- */
  var lastFrame = performance.now();
  var lastWholeSecond = -1;
  function frame(now) {
    var dt = Math.min(0.1, (now - lastFrame) / 1000);
    lastFrame = now;
    if (game.mode === 'playing') {
      game.timeLeft -= dt;
      var whole = Math.ceil(game.timeLeft);
      if (whole !== lastWholeSecond) {
        lastWholeSecond = whole;
        if (whole <= 10 && whole > 0) SD.sound.tick();
        refreshHud();
      }
      if (game.timeLeft <= 0) failLevel();
    }
    SD.drawPanel(leftCtx, game, 0, now);
    SD.drawPanel(rightCtx, game, 1, now);
    requestAnimationFrame(frame);
  }

  var shotName = new URLSearchParams(window.location.search).get('shot');
  if (!applyShot(shotName)) {
    startLevel(0, true);
    showMenu();
  }
  refreshHud();
  requestAnimationFrame(frame);
})();

/* Twin Lanterns — input: mouse taps on either picture, plus a full
   keyboard ring (arrows/WASD to move, Enter to mark, Tab to switch). */
(function () {
  'use strict';
  var SD = window.SD;

  function toPicture(canvas, ev) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * SD.W,
      y: ((ev.clientY - rect.top) / rect.height) * SD.H
    };
  }

  SD.attachInput = function (game, hooks) {
    [hooks.leftCanvas, hooks.rightCanvas].forEach(function (canvas, side) {
      canvas.addEventListener('pointerdown', function (ev) {
        ev.preventDefault();
        var p = toPicture(canvas, ev);
        game.cursor = { x: p.x, y: p.y, side: side, visible: false };
        hooks.onMark(p.x, p.y, side);
      });
      canvas.addEventListener('pointermove', function (ev) {
        var p = toPicture(canvas, ev);
        hooks.onHover(p.x, p.y, side);
      });
    });

    document.addEventListener('keydown', function (ev) {
      var key = ev.key;
      var lower = key.length === 1 ? key.toLowerCase() : key;
      if (key === 'Tab' && game.mode === 'playing') {
        ev.preventDefault();
        game.cursor.side = game.cursor.side === 0 ? 1 : 0;
        game.cursor.visible = true;
        hooks.onCursor();
        return;
      }
      var step = ev.shiftKey ? 34 : 15;
      var moved = true;
      if (key === 'ArrowLeft' || lower === 'a') game.cursor.x -= step;
      else if (key === 'ArrowRight' || lower === 'd') game.cursor.x += step;
      else if (key === 'ArrowUp' || lower === 'w') game.cursor.y -= step;
      else if (key === 'ArrowDown' || lower === 's') game.cursor.y += step;
      else moved = false;
      if (moved) {
        ev.preventDefault();
        game.cursor.x = Math.max(12, Math.min(SD.W - 12, game.cursor.x));
        game.cursor.y = Math.max(12, Math.min(SD.H - 12, game.cursor.y));
        game.cursor.visible = true;
        hooks.onCursor();
        return;
      }
      if ((key === 'Enter' || key === ' ') && game.mode === 'playing' && game.cursor.visible) {
        ev.preventDefault();
        hooks.onMark(game.cursor.x, game.cursor.y, game.cursor.side);
      } else if (lower === 'h') hooks.onHint();
      else if (lower === 'p' || key === 'Escape') hooks.onPause();
      else if (lower === 'm') hooks.onSound();
      else if (lower === 'n' && game.mode !== 'playing') hooks.onNext();
    });
  };
})();

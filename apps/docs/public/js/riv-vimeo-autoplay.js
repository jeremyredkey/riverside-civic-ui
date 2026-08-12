/**
 * Force muted Vimeo autoplay for hero/background iframes.
 * Browsers allow muted autoplay; Vimeo Player API makes that explicit.
 */
(function (global) {
  'use strict';

  function whenVimeoReady(cb) {
    if (global.Vimeo && global.Vimeo.Player) {
      cb();
      return;
    }
    var existing = document.querySelector('script[data-riv-vimeo-api]');
    if (existing) {
      existing.addEventListener('load', cb, { once: true });
      return;
    }
    var script = document.createElement('script');
    script.src = 'https://player.vimeo.com/api/player.js';
    script.async = true;
    script.dataset.rivVimeoApi = '';
    script.addEventListener('load', cb, { once: true });
    document.head.appendChild(script);
  }

  function forcePlay(player, iframe) {
    return player
      .setMuted(true)
      .then(function () {
        return player.setVolume(0);
      })
      .then(function () {
        return player.play();
      })
      .catch(function (err) {
        if (global.console && console.warn && iframe && !iframe.__rivVimeoWarned) {
          iframe.__rivVimeoWarned = true;
          console.warn('[riv] Vimeo autoplay:', err && err.message ? err.message : err);
        }
      });
  }

  /**
   * @param {HTMLIFrameElement} iframe
   */
  function rivForceVimeoAutoplay(iframe) {
    if (!iframe || iframe.hasAttribute('hidden')) return;

    whenVimeoReady(function () {
      var player;
      try {
        player = new global.Vimeo.Player(iframe);
      } catch (err) {
        if (global.console && console.warn) console.warn('[riv] Vimeo Player init failed', err);
        return;
      }

      player.ready().then(function () {
        forcePlay(player, iframe);
      }).catch(function (err) {
        if (global.console && console.warn) console.warn('[riv] Vimeo ready failed', err);
      });

      player.on('loaded', function () {
        forcePlay(player, iframe);
      });

      player.on('play', function () {
        player.setMuted(true);
        player.setVolume(0);
      });

      document.addEventListener(
        'visibilitychange',
        function () {
          if (!document.hidden) forcePlay(player, iframe);
        },
        { passive: true }
      );

      function unlock() {
        forcePlay(player, iframe);
        ['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach(function (evt) {
          document.removeEventListener(evt, unlock, true);
        });
      }
      ['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach(function (evt) {
        document.addEventListener(evt, unlock, true);
      });

      var tries = 0;
      var timer = global.setInterval(function () {
        tries += 1;
        player
          .getPaused()
          .then(function (paused) {
            if (!paused || tries > 16) {
              global.clearInterval(timer);
              return;
            }
            forcePlay(player, iframe);
          })
          .catch(function () {
            global.clearInterval(timer);
          });
      }, 400);
    });
  }

  global.rivForceVimeoAutoplay = rivForceVimeoAutoplay;

  /* Auto-bind any marked iframes after DOM is ready */
  function bindAll() {
    document.querySelectorAll('[data-riv-vimeo-autoplay]').forEach(function (el) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      rivForceVimeoAutoplay(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindAll, { once: true });
  } else {
    bindAll();
  }
})(typeof window !== 'undefined' ? window : globalThis);

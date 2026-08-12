/**
 * Homepage content behaviors: service tabs + media card carousel.
 * Works with the City riv-home chrome scripts already on the page.
 */
(function () {
  'use strict';

  function initTabs(root) {
    var list = root.querySelector('[data-riv-tabs-list]');
    if (!list) return;
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    var panels = tabs
      .map(function (tab) {
        return document.getElementById(tab.getAttribute('aria-controls'));
      })
      .filter(Boolean);

    function activate(next) {
      tabs.forEach(function (tab, i) {
        var on = tab === next;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
        if (panels[i]) {
          if (on) panels[i].removeAttribute('hidden');
          else panels[i].setAttribute('hidden', 'hidden');
        }
      });
      next.focus();
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        activate(tab);
      });
      tab.addEventListener('keydown', function (e) {
        var i = tabs.indexOf(tab);
        var target = null;
        if (e.key === 'ArrowRight') target = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') target = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') target = tabs[0];
        if (e.key === 'End') target = tabs[tabs.length - 1];
        if (target) {
          e.preventDefault();
          activate(target);
        }
      });
    });
  }

  function initMediaCarousel(root) {
    var track = root.querySelector('[data-riv-media-track]');
    var prev = root.querySelector('[data-riv-media-prev]');
    var next = root.querySelector('[data-riv-media-next]');
    if (!track || !prev || !next) return;

    function step() {
      var slide = track.querySelector('.riv-home-media__slide');
      if (!slide) return 280;
      var styles = window.getComputedStyle(track);
      var gap = parseFloat(styles.columnGap || styles.gap || '0') || 0;
      return slide.getBoundingClientRect().width + gap;
    }

    prev.addEventListener('click', function () {
      track.scrollBy({ left: -step(), behavior: 'smooth' });
    });
    next.addEventListener('click', function () {
      track.scrollBy({ left: step(), behavior: 'smooth' });
    });
  }

  document.querySelectorAll('[data-riv-tabs]').forEach(initTabs);
  document.querySelectorAll('[data-riv-media-carousel]').forEach(initMediaCarousel);
})();

/* Kleen theme control. Dark is the default. Light is stored in localStorage under kleen.theme.v1.
   The inline script in each page head applies the stored theme before the first paint. */
(function () {
  'use strict';
  var KEY = 'kleen.theme.v1';

  function read() {
    try { return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; }
  }

  function label(theme) {
    return theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
  }

  function apply(theme) {
    var root = document.documentElement;
    if (theme === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    root.style.colorScheme = theme;
    var text = label(theme);
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-label', text);
      buttons[i].setAttribute('title', text);
      // The name says which theme the button switches TO, so it is never a pressed/on state.
      buttons[i].setAttribute('aria-pressed', 'false');
    }
  }

  function save(theme) {
    try { localStorage.setItem(KEY, theme); } catch (e) {}
  }

  function announce(theme) {
    try {
      window.dispatchEvent(new CustomEvent('kleentheme', { detail: { theme: theme } }));
    } catch (e) {}
  }

  function set(theme, persist) {
    if (persist) save(theme);
    apply(theme);
    announce(theme);
  }

  apply(read());

  document.addEventListener('click', function (e) {
    var target = e.target;
    var btn = target && target.closest ? target.closest('[data-theme-toggle]') : null;
    if (!btn) return;
    e.preventDefault();
    set(read() === 'light' ? 'dark' : 'light', true);
  });

  window.addEventListener('storage', function (e) {
    if (e.key !== KEY) return;
    apply(read());
    announce(read());
  });

  window.addEventListener('pageshow', function () { apply(read()); });

  window.kleenTheme = {
    get: read,
    set: function (theme) { set(theme === 'light' ? 'light' : 'dark', true); }
  };
})();

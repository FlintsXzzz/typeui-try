/* Theme filter for the TypeUI design-comparison harness.
 * Vanilla JS, no dependencies, no build step.
 * Load with: <script defer src="js/theme-toggle.js"></script>
 *
 * Panels are discovered from consecutive .panel-label groups, so adding a
 * new design system (.nm, .ed, ...) requires no changes to this file.
 */
(function () {
  'use strict';

  var GROUP_ATTR = 'data-theme-group';
  var FILTER_ATTR = 'data-theme-filter';
  var ISOLATION_STYLE_ID = 'theme-toggle-isolation';
  var FALLBACK_STYLE_ID = 'theme-toggle-fallback';

  /* Only used when the toolbar markup from snippets/theme-toggle.html is not
   * present and this script has to build the control itself. */
  var FALLBACK_CSS = [
    '.theme-filter{max-width:1180px;margin:18px auto 0;padding:0 32px;font-family:"Plus Jakarta Sans",system-ui,sans-serif}',
    '.theme-filter[hidden]{display:none}',
    '.theme-filter__inner{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 12px;background:#121216;border:1px solid #26262c;border-radius:10px}',
    '.theme-filter__label{font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#8b8b95;padding:0 4px 0 2px}',
    '.theme-filter__buttons{display:flex;flex-wrap:wrap;gap:6px}',
    '.theme-filter__btn{appearance:none;background:#1a1a1f;color:#c9c9d1;border:1px solid #2e2e36;border-radius:999px;padding:6px 13px;font:inherit;font-size:13px;line-height:1.1;cursor:pointer;transition:background-color .15s,border-color .15s,color .15s}',
    '.theme-filter__btn:hover{background:#23232a;border-color:#3a3a44;color:#e8e8ea}',
    '.theme-filter__btn[aria-pressed="true"]{background:#e8e8ea;border-color:#e8e8ea;color:#0b0b0d;font-weight:600}',
    '.theme-filter__btn:focus-visible{outline:2px solid #e8e8ea;outline-offset:2px}',
    '.theme-filter__status{margin:0 0 0 auto;font-family:"JetBrains Mono",monospace;font-size:12px;color:#8b8b95}',
    '@media (max-width:640px){.theme-filter{padding:0 20px}.theme-filter__status{margin-left:0;flex-basis:100%}}',
    '@media (prefers-reduced-motion: reduce){.theme-filter__btn{transition:none}}'
  ].join('\n');

  function toArray(list) {
    return Array.prototype.slice.call(list);
  }

  function cssString(value) {
    return String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  }

  function isPanelDiv(el) {
    return el.tagName === 'DIV' && !el.classList.contains('tokens');
  }

  /* Each group is: section.panel-label, div.tokens, div.<theme>, hr.hr.
   * Walk forward from every label, stop after the trailing hr (or right after
   * the panel when a group has no hr), and skip anything that follows it. */
  function collectGroups() {
    var groups = [];

    toArray(document.querySelectorAll('.panel-label')).forEach(function (label, index) {
      var elements = [label];
      var panel = null;
      var el = label.nextElementSibling;

      while (el && !el.matches('.panel-label')) {
        if (panel && !el.matches('hr.hr')) break;
        elements.push(el);
        if (!panel && isPanelDiv(el)) panel = el;
        if (el.matches('hr.hr')) break;
        el = el.nextElementSibling;
      }

      if (!panel) return;

      var key = (panel.className || '').trim().split(/\s+/)[0] || 'panel-' + (index + 1);
      var heading = label.querySelector('h2');
      var name = heading
        ? heading.textContent.split(/\s*[\u2014\u2013]\s*|\s+-\s+/)[0].trim()
        : key;

      groups.push({ key: key, name: name || key, elements: elements });
    });

    return groups;
  }

  function injectStyle(id, css) {
    var style = document.getElementById(id);
    if (!style) {
      style = document.createElement('style');
      style.id = id;
      document.head.appendChild(style);
    }
    style.textContent = css;
  }

  function injectIsolationCss(groups) {
    var rules = groups.map(function (group) {
      var key = cssString(group.key);
      return 'body[' + FILTER_ATTR + '="' + key + '"] [' + GROUP_ATTR +
        ']:not([' + GROUP_ATTR + '="' + key + '"]){display:none !important}';
    });

    /* The isolated panel reads cleaner without a dangling divider. */
    rules.push('body[' + FILTER_ATTR + '] hr.hr[' + GROUP_ATTR + ']{display:none !important}');
    injectStyle(ISOLATION_STYLE_ID, rules.join('\n'));
  }

  function createBar() {
    var bar = document.createElement('div');
    bar.className = 'theme-filter';
    bar.setAttribute('data-theme-filter-bar', '');
    bar.innerHTML =
      '<div class="theme-filter__inner">' +
        '<span class="theme-filter__label" id="theme-filter-label">Design system</span>' +
        '<div class="theme-filter__buttons" role="toolbar" aria-labelledby="theme-filter-label" data-theme-buttons></div>' +
        '<p class="theme-filter__status" role="status" aria-live="polite" aria-atomic="true" data-theme-status></p>' +
      '</div>';

    var header = document.querySelector('.harness-head') || document.querySelector('header');
    if (header && header.parentNode) {
      header.parentNode.insertBefore(bar, header.nextSibling);
    } else {
      document.body.insertBefore(bar, document.body.firstChild);
    }

    return bar;
  }

  /* Roving tabindex: exactly one button is the Tab stop at any time. */
  function setTabStop(buttons, target) {
    buttons.forEach(function (btn) {
      btn.tabIndex = btn === target ? 0 : -1;
    });
  }

  function enableArrowKeys(host) {
    host.addEventListener('keydown', function (event) {
      var buttons = toArray(host.querySelectorAll('button'));
      var current = buttons.indexOf(document.activeElement);
      if (current === -1) return;

      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        next = buttons[(current + 1) % buttons.length];
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        next = buttons[(current - 1 + buttons.length) % buttons.length];
      } else if (event.key === 'Home') {
        next = buttons[0];
      } else if (event.key === 'End') {
        next = buttons[buttons.length - 1];
      }

      if (next) {
        event.preventDefault();
        setTabStop(buttons, next);
        next.focus();
      }
    });
  }

  function init() {
    var groups = collectGroups();
    if (!groups.length) return;

    groups.forEach(function (group) {
      group.elements.forEach(function (el) {
        el.setAttribute(GROUP_ATTR, group.key);
      });
    });

    injectIsolationCss(groups);

    var bar = document.querySelector('[data-theme-filter-bar]');
    var created = false;
    if (!bar) {
      bar = createBar();
      created = true;
    }
    if (created) injectStyle(FALLBACK_STYLE_ID, FALLBACK_CSS);

    var buttonsHost = bar.querySelector('[data-theme-buttons]');
    if (!buttonsHost) {
      buttonsHost = document.createElement('div');
      buttonsHost.className = 'theme-filter__buttons';
      buttonsHost.setAttribute('role', 'toolbar');
      buttonsHost.setAttribute('aria-label', 'Filter design system panels');
      bar.appendChild(buttonsHost);
    }

    var status = bar.querySelector('[data-theme-status]');
    if (!status) {
      status = document.createElement('p');
      status.className = 'theme-filter__status';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      status.setAttribute('aria-atomic', 'true');
      bar.appendChild(status);
    }

    var buttons = [];

    function select(key) {
      var known = key === 'all' || groups.some(function (group) { return group.key === key; });
      if (!known) key = 'all';

      if (key === 'all') {
        document.body.removeAttribute(FILTER_ATTR);
      } else {
        document.body.setAttribute(FILTER_ATTR, key);
      }

      buttons.forEach(function (btn) {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-theme-key') === key));
      });

      setTabStop(buttons, buttons.filter(function (btn) {
        return btn.getAttribute('data-theme-key') === key;
      })[0] || buttons[0]);

      status.textContent = key === 'all'
        ? 'Showing all ' + groups.length + ' panels'
        : 'Showing 1 of ' + groups.length + ' panels';
    }

    function addButton(key, label) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-filter__btn';
      btn.setAttribute('data-theme-key', key);
      btn.setAttribute('aria-pressed', 'false');
      btn.tabIndex = -1;
      btn.textContent = label;
      btn.addEventListener('click', function () { select(key); });
      buttonsHost.appendChild(btn);
      buttons.push(btn);
    }

    addButton('all', 'All');
    groups.forEach(function (group) { addButton(group.key, group.name); });

    enableArrowKeys(buttonsHost);

    bar.hidden = false;
    select('all');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

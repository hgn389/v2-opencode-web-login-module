import { i18n } from '/login/i18n-client.js';

(() => {
  'use strict';
  const items = [['providers', 'Nhà cung cấp tùy chỉnh'], ['general', 'General Settings'], ['updates', 'Cập nhật Web Login Module'], ['opencode', 'Update & Downgrade'], ['changelog', 'Changelog']];
  let dialog, frame, focusBefore, providerPending = false;
  function close() {
    if (!dialog || providerPending) return;
    dialog.close(); dialog.remove(); i18n.prune(dialog); dialog = null; frame = null;
    if (focusBefore?.isConnected) focusBefore.focus();
  }
  function open(id, title) {
    if (providerPending) return;
    close(); focusBefore = document.activeElement;
    dialog = document.createElement('dialog'); dialog.className = 'web-login-dialog'; i18n.attr(dialog, 'aria-label', () => (title));
    const header = document.createElement('div'); header.className = 'web-login-dialog-header';
    const navigation = document.createElement('nav'); navigation.className = 'web-login-dialog-tabs'; i18n.attr(navigation, 'aria-label', 'Cài đặt Web Login Module');
    const select = (selected, label) => {
      i18n.attr(dialog, 'aria-label', () => label); i18n.attr(frame, 'title', () => label);
      for (const link of navigation.children) {
        if (link.dataset.page === selected) {
          link.setAttribute('aria-current', 'page');
          link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
        else link.removeAttribute('aria-current');
      }
    };
    for (const [page, label] of items) {
      const link = document.createElement('a'); link.href = `/web-login/${page}?embedded=1`; link.dataset.page = page; i18n.text(link, () => label);
      link.addEventListener('click', event => {
        if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (providerPending) return;
        if (link.getAttribute('aria-current') === 'page') return;
        select(page, label); frame.src = link.href;
      });
      navigation.append(link);
    }
    const button = document.createElement('button'); button.type = 'button'; i18n.text(button, () => ('Đóng')); button.addEventListener('click', close);
    header.append(navigation, button);
    frame = document.createElement('iframe'); frame.src = `/web-login/${id}?embedded=1`; i18n.attr(frame, 'title', () => (title));
    const currentFrame = frame;
    frame.addEventListener('load', () => {
      if (frame !== currentFrame) return;
      try {
        const page = items.find(([page]) => currentFrame.contentWindow.location.pathname === `/web-login/${page}`);
        if (page) select(...page);
        currentFrame.contentWindow.postMessage({ type: 'web-login-language', locale: i18n.locale }, location.origin);
      } catch { /* Ignore a frame that has navigated outside this origin. */ }
    });
    select(id, title);
    dialog.append(header, frame); document.body.append(dialog);
    dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
    let outside = false;
    const isOutside = event => {
      const rect = dialog.getBoundingClientRect();
      return event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom);
    };
    dialog.addEventListener('pointerdown', event => { outside = isOutside(event); });
    dialog.addEventListener('click', event => { if (outside && isOutside(event)) close(); outside = false; });
    dialog.showModal(); button.focus();
  }
  const icons = {
    providers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h2"/><path d="M10 17h10"/><circle cx="8" cy="17" r="2"/></svg>',
    general: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
    updates: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 20v-4h-4"/></svg>',
    opencode: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/></svg>',
    changelog: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l3 3v15H6z"/><path d="M15 3v3h3"/><path d="M9 11h6"/><path d="M9 15h6"/><path d="M9 19h4"/></svg>'
  };
  function menu(className, withIcons = false) {
    const group = document.createElement('div'); group.className = `web-login-menu ${className}`;
    const label = document.createElement('div'); label.className = 'web-login-menu-label'; i18n.text(label, () => ('Web Login Module')); group.append(label);
    for (const [id, title] of items) {
      const button = document.createElement('button'); button.type = 'button'; button.dataset.page = id;
      if (withIcons) {
        const icon = document.createElement('span'); icon.className = 'web-login-menu-icon'; icon.innerHTML = icons[id] || '';
        button.append(icon);
      }
      const text = document.createElement('span'); i18n.text(text, () => (title)); button.append(text);
      button.addEventListener('click', () => open(id, title)); group.append(button);
    }
    return group;
  }
  let scheduled = false, nativeNav = null, nativeNavFrame = 0;
  function attachLauncher() {
    if (document.querySelector('.web-login-launcher')) return;
    const button = document.createElement('button'); button.type = 'button'; button.className = 'web-login-launcher';
    i18n.text(button, () => ('Web Login Module'));
    i18n.attr(button, 'title', () => ('Web Login Module'));
    i18n.attr(button, 'aria-label', () => ('Web Login Module'));
    button.addEventListener('click', () => open('general', 'General Settings'));
    document.body.append(button);
  }
  function syncNativeSettingsNav() {
    nativeNavFrame = 0;
    // OpenCode v2 (Rune canvas) exposes the Settings sidebar as an accessibility DOM:
    // #settings-nav-groups > #settings-nav-list > button[role=tab], including "About".
    const groups = document.querySelector('#settings-nav-groups');
    const about = groups && [...groups.querySelectorAll('button[role="tab"]')].find(button => button.textContent.trim() === 'About');
    if (!groups || !about) {
      if (nativeNav) { nativeNav.remove(); i18n.prune(nativeNav); nativeNav = null; }
      const launcher = document.querySelector('.web-login-launcher');
      if (launcher) launcher.style.display = '';
      return;
    }
    const rect = about.getBoundingClientRect();
    const listRect = (document.querySelector('#settings-nav-list') || groups).getBoundingClientRect();
    const left = rect.width ? rect.left : listRect.left;
    const bottom = rect.height ? rect.bottom : listRect.bottom;
    const width = rect.width || listRect.width;
    if (!width || !window.innerWidth || !window.innerHeight) { if (nativeNav) nativeNav.style.display = 'none'; return; }
    const short = window.innerHeight - bottom < 250;
    const top = Math.round(bottom + (short ? 8 : 14));
    const available = Math.round(window.innerHeight - top - 10);
    if (available < 48) {
      if (nativeNav) nativeNav.style.display = 'none';
      const launcher = document.querySelector('.web-login-launcher');
      if (launcher) launcher.style.display = '';
      return;
    }
    if (!nativeNav || !nativeNav.isConnected) {
      nativeNav = menu('web-login-settings-nav', true);
      nativeNav.setAttribute('role', 'navigation');
      i18n.attr(nativeNav, 'aria-label', () => ('Web Login Module'));
      document.body.append(nativeNav);
    }
    nativeNav.style.display = '';
    nativeNav.style.left = `${Math.round(left)}px`;
    nativeNav.style.top = `${top}px`;
    nativeNav.style.width = `${Math.round(width)}px`;
    nativeNav.style.maxHeight = `${available}px`;
    nativeNav.classList.remove('compact', 'no-label');
    let rowHeight = 28;
    if (available < 220) {
      nativeNav.classList.add('compact');
      const keepLabel = available >= 158;
      if (!keepLabel) nativeNav.classList.add('no-label');
      const count = items.length;
      const gaps = (keepLabel ? count : count - 1) * 2;
      rowHeight = Math.max(18, Math.min(28, Math.floor((available - (keepLabel ? 24 : 0) - gaps) / count)));
    }
    nativeNav.style.setProperty('--web-login-row-height', `${rowHeight}px`);
    const launcher = document.querySelector('.web-login-launcher');
    if (launcher) launcher.style.display = 'none';
  }
  function scheduleNativeSettingsNav() {
    if (nativeNavFrame) return;
    nativeNavFrame = requestAnimationFrame(syncNativeSettingsNav);
  }
  function attach() {
    scheduled = false;
    // OpenCode v2 renders its UI on a canvas (Rune/WASM) with an accessibility DOM.
    if (document.querySelector('canvas[data-rune-canvas], canvas[data-rune-cpu]')) { attachLauncher(); scheduleNativeSettingsNav(); }
    const settings = document.querySelector('[data-testid="settings-screen"]');
    const legacy = document.querySelector('.settings-dialog');
    if (!settings && !legacy) return;
    const sidebar = settings?.querySelector('.settings-nav-groups');
    if (sidebar && !sidebar.querySelector('.web-login-menu')) sidebar.append(menu('web-login-desktop'));
    const mobile = settings?.querySelector('.settings-mobile-nav');
    if (mobile && !settings.querySelector('.web-login-mobile')) mobile.after(menu('web-login-mobile'));
    const legacySidebar = legacy?.querySelector('[role="tablist"]');
    if (legacySidebar && !legacySidebar.querySelector('.web-login-menu')) legacySidebar.append(menu('web-login-legacy'));
  }
  new MutationObserver(records => {
    if (scheduled || records.every(record => record.target.closest?.('.web-login-dialog, .web-login-menu'))) return;
    scheduled = true; requestAnimationFrame(attach);
  }).observe(document.body, { childList: true, subtree: true });
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || !frame || event.source !== frame.contentWindow) return;
    if (event.data?.type === 'web-login-close') close();
    if (event.data?.type === 'web-login-provider-pending' && typeof event.data.pending === 'boolean') {
      providerPending = event.data.pending;
      dialog.querySelector('.web-login-dialog-header>button').disabled = providerPending;
      for (const link of dialog.querySelectorAll('.web-login-dialog-tabs a')) {
        if (providerPending) link.setAttribute('aria-disabled', 'true');
        else link.removeAttribute('aria-disabled');
      }
    }
  });
  window.addEventListener('beforeunload', event => { if (providerPending) { event.preventDefault(); event.returnValue = ''; } });
  window.addEventListener('resize', scheduleNativeSettingsNav);
  window.addEventListener('scroll', scheduleNativeSettingsNav, true);
  setInterval(scheduleNativeSettingsNav, 600);
  i18n.subscribe(locale => {
    frame?.contentWindow?.postMessage({ type: 'web-login-language', locale }, location.origin);
  });
  attach();
})();

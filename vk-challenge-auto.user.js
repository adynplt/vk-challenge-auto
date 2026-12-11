// ==UserScript==
// @name         VK Challenge Auto-Continue
// @namespace    local.vk
// @version      1.2.0
// @description  Automatically presses Continue on VK's "confirm you are not a robot" page.
// @match        https://*.vk.com/challenge.html*
// @match        https://*.vkvideo.ru/challenge.html*
// @noframes
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  'use strict';
  if (window.top !== window || location.protocol !== 'https:' || location.pathname !== '/challenge.html') return;

  const params = new URLSearchParams(location.search);
  if (params.has('key') || !params.get('hash429')) return;

  // Leave repeats to the user, including attempts recorded by older versions.
  const guard = 'vk-challenge-auto:' + params.get('hash429');
  try {
    if (sessionStorage.getItem(guard) !== null) return;
  } catch {
    return; // Without storage the one-attempt limit cannot be enforced.
  }

  const startedUrl = location.href;
  const deadline = performance.now() + 10000;
  let timer;
  window.addEventListener('pagehide', () => clearTimeout(timer), { once: true });

  function pressContinue() {
    if (location.href !== startedUrl || performance.now() >= deadline) return;

    const button = document.querySelector('button.start');
    if (!button || typeof button.onclick !== 'function' || button.disabled) {
      timer = setTimeout(pressContinue, 200);
      return;
    }

    try {
      sessionStorage.setItem(guard, '1');
    } catch {
      return;
    }
    button.click();
  }

  pressContinue();
})();

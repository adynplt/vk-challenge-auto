// ==UserScript==
// @name         VK Challenge Auto-Continue
// @namespace    local.vk
// @version      1.1.0
// @description  Automatically presses Continue on VK's "confirm you are not a robot" page.
// @match        *://vk.com/challenge.html*
// @match        *://*.vk.com/challenge.html*
// @match        *://vkvideo.ru/challenge.html*
// @match        *://*.vkvideo.ru/challenge.html*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  'use strict';
  if (location.pathname !== '/challenge.html') return;

  const params = new URLSearchParams(location.search);
  if (params.has('key')) return; // continuing from a solved attempt; let the server decide

  // Bounded per challenge token so a rejected attempt cannot loop.
  const guard = 'vk-challenge-auto:' + params.get('hash429');
  let solves = 0;
  try { solves = Number(sessionStorage.getItem(guard)) || 0; } catch {}
  if (solves >= 2) return;

  const startedUrl = location.href;
  let attempts = 0;

  // VK attaches its own onclick handler that computes a proof-of-work and
  // reloads the page with ?key=. Wait for it, then press it.
  function pressContinue() {
    if (location.href !== startedUrl || attempts >= 2) return;

    const button = document.querySelector('button.start');
    if (!button || typeof button.onclick !== 'function' || button.disabled) {
      setTimeout(pressContinue, 200);
      return;
    }

    attempts += 1;
    try { sessionStorage.setItem(guard, String(solves + attempts)); } catch {}
    button.click();
    setTimeout(pressContinue, 4000);
  }

  pressContinue();
})();

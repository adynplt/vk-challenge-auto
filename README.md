# VK Challenge Auto-Continue

Tampermonkey userscript for VK's "confirm you are not a robot" interstitial
(`/challenge.html` on `vk.com` and `vkvideo.ru`). It presses VK's own
**Continue** button for you, once the page's own proof-of-work handler is
attached.

It does **not** bypass the server-side check: the page's own handler still
computes the proof-of-work and reloads with `?key=`. If VK rejects the attempt,
the script stops after a bounded number of tries instead of looping.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Open `vk-challenge-auto.user.js` and click **Raw**; Tampermonkey offers to install it.
3. Finish a VK challenge once by hand to confirm the flow works on your account.

## Scope and limits

- Matches only `*/challenge.html` on the VK hosts below; no other page is touched.
- Waits for VK's own `onclick` handler; a hook or missing handler makes it do nothing.
- At most 2 presses per challenge token (`hash429`), tracked in `sessionStorage`.
- Nothing is sent anywhere; no remote code, no `@connect`.

## License

MIT

# VK Challenge Auto-Continue

Tampermonkey userscript for VK's "confirm you are not a robot" interstitial
(`/challenge.html` on `vk.com` and `vkvideo.ru`). It presses VK's own
**Continue** button for you, once the page's own proof-of-work handler is
attached.

VK decides whether verification succeeds. The script does not retry a rejected
attempt for the same challenge in the same tab.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Open `vk-challenge-auto.user.js` and click **Raw**; Tampermonkey offers to install it.
3. Finish a VK challenge once by hand to confirm the flow works on your account.

## Scope and limits

- HTTPS only, on top-level `/challenge.html` pages on `vk.com`, `vkvideo.ru` and their subdomains.
- Stops waiting after 10 seconds, when leaving the page, or when the URL changes.
- At most one attempt per challenge in a tab. Without a challenge ID or writable session storage, it does nothing.
- No remote code, external requests by the script, or `@connect` permissions.

## Why does VK show this page?

VK displays the check before this script runs. The script cannot tell why VK
selected a particular visit. An [HTTP 429 response](https://www.rfc-editor.org/rfc/rfc6585#section-4)
means a request limit was reached, but the page URL alone does not establish that.
If the check keeps returning, pause repeated requests, follow any wait time VK
shows, and try once with the script disabled. Contact VK support if it persists.

## License

MIT

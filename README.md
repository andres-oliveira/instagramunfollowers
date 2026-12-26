# 📱 Instagram Unfollowers

[![Maintenance](https://img.shields.io/maintenance/yes/2026)](https://github.com/davidarroyo1234/InstagramUnfollowers)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A nifty tool that lets you see who doesn't follow you back on Instagram.  
<u>Browser-based and requires no downloads or installations!</u>

> ⚡ **Live Streaming & Fast Cache:** Accounts now appear dynamically on screen in real time as batches are fetched from Instagram. In addition, completed scans are cached locally so you can reload your audit instantly (0ms) without making unnecessary API calls!

## 🧩 One-Click Access (Browser Extension)

Opens the tool directly on your Instagram account, without the developer console. Works in Chrome, Edge, Brave and other Chromium desktop browsers.

1. Clone this repository and run `npm install` and `npm run build-extension`
2. Open `chrome://extensions` and turn on **Developer mode**
3. Click **Load unpacked** and choose the `dist/extension` folder
4. Click the extension icon. It opens Instagram and starts the tool on the account you are logged in to

If you are not logged in, log in on Instagram's own page and the tool starts afterwards (if it doesn't, click the icon again). The extension uses the session already open in your browser: it never asks for, reads or stores your password, and it only has access to `www.instagram.com`.

After updating the repository, run `npm run build-extension` again and reload the extension.

## 🖥️ Desktop Usage

1. Copy the code from: [InstagramUnfollowers Tool](https://davidarroyo1234.github.io/InstagramUnfollowers/)
2. Press the COPY button to copy the code:
   <br/><img src="./assets/copy_code.png" alt="Copy code button" />
3. Go to the Instagram website and log in to your account.
4. Open the developer console:
   - Windows / Linux: `Ctrl + Shift + J`
   - Mac OS: `⌘ + ⌥ + I`
5. Paste the code into the console and press `Enter`. You'll see this interface:
   <br/><img src="./assets/initial.png" alt="Initial screen" />
6. Click **"Run Scan"** to start scanning (or **"⚡ Load previous scan"** to open your saved results instantly).
7. As scanning runs, accounts appear live on screen, and follow-back status updates automatically:
   <br/><img src="./assets/results.png" alt="Results screen" />
8. 🤍 **Whitelist users** by clicking their profile image.
9. 🌐 **Switch language** anytime between English, Spanish and Turkish using the `🌐 EN / ES / TR` button in the top bar.
10. 💾 **Manage your whitelist** via Settings:
    - Export: Save your whitelist as a JSON backup file
    - Import: Restore or merge whitelisted users from a file
    - Paste: Bulk-paste usernames directly into your protected whitelist
    - Clear: Remove all users from whitelist
    <br/><img src="./assets/settings_whitelist.png" alt="Settings screen" />
11. ✅ **Select users** to unfollow using the checkboxes.
12. ⚙️ **Customize script timings and language** via the "Settings" button:
    <br/><img src="./assets/settings.png" alt="Settings screen" />

## 👋 See Who Unfollowed You

1. Run a scan. It saves your current followers in this browser
2. Run another scan later. Whoever is gone is confirmed with Instagram and listed under **Unfollowed you**, on the start screen and next to the result tabs

Instagram does not provide past unfollows, so only those after your first saved scan can be detected. Each browser keeps its own list. A deleted, deactivated or blocking account, or a follower you removed, is also listed. Up to 20 accounts are confirmed per scan; the rest wait for the next one.

## 📭 Manage Pending Follow Requests

1. Export `pending_follow_requests.json` from your Instagram data export (`connections/followers_and_following`)
2. Drop it on the "Manage pending requests" area next to RUN
3. Scan and select which requests to manage
4. Optional: in the "Whitelisted" tab, select pending accounts and use ♻️ **Recycle** to cancel each request and send it again

   <br/><img src="./assets/pending_requests.png" alt="Pending requests screen" />

## 📱 Mobile Usage

### iPhone / iPad (Safari)

Needs iOS 15.1 or later and the free, open-source [Userscripts](https://apps.apple.com/us/app/userscripts/id1463298887) app.

1. Run `npm install` and `npm run build-userscript` on a computer, and send `dist/instagram-unfollowers.user.js` to the iPhone
2. Open the Userscripts app once, then save the file into its scripts folder with the Files app (keep the `.user.js` ending)
3. Turn on Userscripts in Settings > Apps > Safari > Extensions (Settings > Safari > Extensions before iOS 18) and allow it on `instagram.com`
4. In Safari, type `www.instagram.com` in the address bar and log in. Following a link may open the Instagram app instead
5. Open the Userscripts popup once from Safari's address bar menu so it finds the new file, and reload the page
6. Tap the **Unfollowers** button that appears on the page

Keep Safari open and the screen on during a scan or an unfollow queue: iOS pauses pages in the background.

### Android

For Android users who want to use it on mobile:
1. Download the latest version of [Eruda Android Browser](https://github.com/liriliri/eruda-android/releases/)
2. Open Instagram web through the Eruda browser
3. Follow the same steps as desktop (the console will be automatically available when clicking the Eruda icon)

## ✨ Features

- 🔍 **Scan & Detect**: Accurately identifies users who don't follow you back.
- ⚡ **Live Progressive Streaming**: Accounts stream dynamically onto your screen as each batch arrives, eliminating blank waiting screens on large accounts.
- ⚡ **Instant Local Cache (0ms load)**: Re-open and review previously completed audits instantly without re-scraping from scratch.
- 🌐 **Trilingual (EN / ES / TR)**: Native English, Spanish and Turkish support with instant switching.
- 🛡️ **Anti-Ban & Session Protection**: Uses full Instagram Web headers (`X-ASBD-ID`, `X-CSRFToken`, `XMLHttpRequest`) to prevent forced logouts and suspicious activity flags.
- 🛡️ **Action-Block Guard**: Double-checks unfollow API responses to prevent ghost unfollows; halts the queue automatically if Instagram returns `feedback_required` to protect your account.
- ⏳ **Smart Rate-Limit & Soft-Block Backoff**: Automatically pauses and retries if Instagram returns HTTP 429 or HTTP 400 (`feedback_required`) with exponential cooldowns instead of failing.
- ⚠️ **Wrong-Detect Guard**: Expanded page limits supporting accounts with tens of thousands of followers, with safe lock preventing accidental unfollows if a scan is interrupted.
- 🤍 **Persistent & Bulk Whitelist**: Protect specific accounts with local persistence, JSON export/import, and direct username list pasting.
- 📭 **Pending Requests Manager**: Upload `pending_follow_requests.json` from your Instagram data export to review the follow requests you sent and cancel the pending ones.
- ⚙️ **Customizable Timings**: Control request pacing to match your account safety preferences.
- 🎨 **Apple-inspired UI**: Clean, responsive, and minimalist interface.
- 🔒 **100% Client-Side Privacy**: All data is processed locally in your browser. No credentials or data are sent to external servers.

## 🛠️ Development

- Node version: Node 16+ / Node 18+ / Node 20+
- Install dependencies: `npm install`
- Build: `npm run build`
- Build the browser extension: `npm run build-extension` (output in `dist/extension`)
- Build the iPhone userscript: `npm run build-userscript` (output in `dist/instagram-unfollowers.user.js`)
- Dev server with live reload: `npm run build-dev`
- Do not edit `public/index.html` manually: it is regenerated automatically by GitHub Actions, and PRs that modify it are rejected.

---

## ⚖️ Legal & License

**Disclaimer:** This tool is not affiliated, associated, authorized, endorsed by, or officially connected with Instagram.

⚠️ **Use at your own risk!**

📜 Licensed under the [MIT License](LICENSE)

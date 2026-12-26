// ==UserScript==
// @name         Instagram Unfollowers
// @description  Adds a button to instagram.com that opens Instagram Unfollowers on your own session.
// @version      1.1.0
// @match        https://www.instagram.com/*
// @run-at       document-end
// @inject-into  auto
// @noframes
// ==/UserScript==

(function () {
  "use strict";

  const BUTTON_ID = "iu-launcher";
  const AUTH_PATHS = /^\/(accounts\/(login|suspended)|challenge|auth_platform|two_factor)(\/|$)/;

  function launchTool() {
    /* __TOOL_CODE__ */
  }

  // Only checks that a session exists; the cookie is not read any further.
  const canLaunch = () =>
    /(?:^|;\s*)ds_user_id=[^;]/.test(document.cookie) && !AUTH_PATHS.test(location.pathname);

  function createButton() {
    const button = document.createElement("button");
    button.id = BUTTON_ID;
    button.type = "button";
    button.textContent = "Unfollowers";
    // Sits above Instagram's bottom navigation bar and the home indicator.
    button.style.cssText = [
      "position:fixed",
      "right:16px",
      "bottom:calc(72px + env(safe-area-inset-bottom, 0px))",
      "z-index:2147483647",
      "min-height:44px",
      "padding:0 18px",
      "border:0",
      "border-radius:22px",
      "background:#e0a33a",
      "color:#15130f",
      "font:600 16px system-ui,sans-serif",
      "box-shadow:0 4px 16px rgba(0,0,0,.35)",
    ].join(";");
    button.addEventListener("click", () => {
      clearInterval(timer);
      button.remove();
      launchTool();
    });
    return button;
  }

  // Instagram navigates without reloading and can redraw the page, so the
  // button is kept in step with the login state instead of being added once.
  function syncButton() {
    const existing = document.getElementById(BUTTON_ID);
    if (document.querySelector("main.iu")) {
      existing?.remove();
      clearInterval(timer);
    } else if (!canLaunch()) {
      existing?.remove();
    } else if (!existing && document.body) {
      document.body.appendChild(createButton());
    }
  }

  const timer = setInterval(syncButton, 1000);
})();

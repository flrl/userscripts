// ==UserScript==
// @name        redditfix
// @namespace   https://github.com/flrl/userscripts/
// @version     0
// @grant       none
// @include     https://www.reddit.com
// @include     https://www.reddit.com/*
// ==/UserScript==

'use strict';

var remove_selectors = [
    'div[id="desktop-dynamic-upsell-dialog"]',
];

var observer = new window.MutationObserver(function() {
    document.body.classList.remove("rpl-scroll-lock");

    remove_selectors.forEach(function(s) {
        var e = document.querySelector(s);
        if (e) {
            e.remove();
        }
    });
});

observer.observe(document, { childList: true, subtree: true });

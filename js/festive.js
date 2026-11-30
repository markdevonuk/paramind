/* ============================================================
   PARAMIND — FESTIVE LAYER (Christmas 2026)
   Used by index.html and landing.html only.

   Adds Christmas decorations ON TOP of the page: snow, fairy
   lights under the top bar, a Santa hat on the logo, a greeting,
   the Christmas card button (members' home) and red/gold accents.
   Nothing on the page is moved or removed.

   WHEN IT SHOWS
   - Automatically from 1 December 2026 to the end of 26 December
     2026 (UK time). Outside those dates this file does nothing.

   TO PREVIEW OR HIDE IT BY HAND (for testing)
   - Add ?festive=on  to the page address to see it on any date.
   - Add ?festive=off to the page address to hide it.

   TO REMOVE IT FOR GOOD
   - Delete the one <script src="js/festive.js" defer></script>
     line from index.html and landing.html.
   ============================================================ */
(function () {
    'use strict';

    var FIRST_DAY = '2026-12-01';          // first day it shows (UK date)
    var LAST_DAY  = '2026-12-26';          // last day it shows (UK date)
    var CARD_PAGE = 'xmas2026.html';       // the Night Shift Before Christmas card
    var TREE = '🎄';             // Christmas tree emoji

    var BULB_COLOURS = ['#E5484D', '#F5B83D', '#5BC166', '#35B0C8'];
    var BULB_SPACING = 64;                 // must match background-size in css/festive.css
    var HAT_SVG =
        '<svg class="festive-hat" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
        '<path d="M7,35 C9,20 19,8 33,7 C39,7 43,11 44,17 C40,14 36,14 33,16 C36,22 38,29 38,35 Z" fill="#D8343F"/>' +
        '<path d="M14,33 C16,22 23,13 32,10" fill="none" stroke="#B02A33" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>' +
        '<rect x="3" y="32" width="39" height="10" rx="5" fill="#FFFFFF" stroke="#D5E3E8" stroke-width="1"/>' +
        '<circle cx="43.5" cy="19" r="4.5" fill="#FFFFFF" stroke="#D5E3E8" stroke-width="1"/>' +
        '</svg>';

    /* ---------------- Should it show today? ---------------- */
    function ukDateToday() {
        // Returns today's date in the UK as "YYYY-MM-DD", whatever time zone the device is in.
        try {
            var parts = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit'
            }).formatToParts(new Date());
            var got = {};
            for (var i = 0; i < parts.length; i++) got[parts[i].type] = parts[i].value;
            if (got.year && got.month && got.day) return got.year + '-' + got.month + '-' + got.day;
        } catch (e) { /* fall through to the device's own date */ }
        var d = new Date();
        return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    }
    function shouldShow() {
        var override = null;
        try { override = new URLSearchParams(window.location.search).get('festive'); } catch (e) {}
        if (override === 'on') return true;
        if (override === 'off') return false;
        var today = ukDateToday();
        return today >= FIRST_DAY && today <= LAST_DAY;
    }
    if (!shouldShow()) return;

    /* ---------------- Snow ---------------- */
    var snowResize = null;
    function startSnow() {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        var canvas = document.createElement('canvas');
        canvas.id = 'festiveSnow';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);
        var ctx = canvas.getContext('2d');
        if (!ctx) return;
        var flakes = [];
        var w = 0, h = 0, raf = null, last = 0;

        function makeFlake(anywhere) {
            var depth = Math.random();                       // 0 = far away, 1 = close
            return {
                x: Math.random() * w,
                y: anywhere ? Math.random() * h : -10,
                r: 1.4 + depth * 2.8,
                speed: 16 + depth * 34,                      // pixels per second
                sway: 8 + Math.random() * 18,
                phase: Math.random() * Math.PI * 2,
                alpha: 0.5 + depth * 0.45
            };
        }
        function size() {
            var dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth; h = window.innerHeight;
            canvas.width = w * dpr; canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            var want = Math.max(18, Math.min(60, Math.round(w / 24)));
            while (flakes.length < want) flakes.push(makeFlake(true));
            flakes.length = want;
        }
        function frame(now) {
            raf = window.requestAnimationFrame(frame);
            var dt = Math.min((now - last) / 1000, 0.05);
            last = now;
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#A9DCE7';                       // pale icy teal, so flakes show on white and on dark
            for (var i = 0; i < flakes.length; i++) {
                var f = flakes[i];
                f.y += f.speed * dt;
                f.phase += dt * 0.9;
                if (f.y - f.r > h) { flakes[i] = makeFlake(false); continue; }
                ctx.globalAlpha = f.alpha;
                ctx.beginPath();
                ctx.arc(f.x + Math.sin(f.phase) * f.sway, f.y, f.r, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        }
        function run() { if (!raf) { last = performance.now(); raf = window.requestAnimationFrame(frame); } }
        function pause() { if (raf) { window.cancelAnimationFrame(raf); raf = null; } }

        size(); run();
        snowResize = size;
        // Stop drawing while the page is in the background (saves battery)
        document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); else run(); });
    }

    /* ---------------- Fairy lights + hat ---------------- */
    function drawBulbs(strip) {
        strip.innerHTML = '';
        var count = Math.ceil((strip.offsetWidth || window.innerWidth) / BULB_SPACING);
        for (var i = 0; i < count; i++) {
            var b = document.createElement('span');
            b.className = 'festive-bulb';
            b.style.left = (i * BULB_SPACING + BULB_SPACING / 2) + 'px';
            b.style.setProperty('--bulb', BULB_COLOURS[i % BULB_COLOURS.length]);
            b.style.animationDelay = (-(i % 5) * 0.56) + 's';
            strip.appendChild(b);
        }
    }
    function addLightsAndHat() {
        var bar = document.querySelector('.member-navbar');
        if (!bar) return;
        if (!bar.querySelector('.festive-lights')) {
            var strip = document.createElement('div');
            strip.className = 'festive-lights';
            strip.setAttribute('aria-hidden', 'true');
            bar.appendChild(strip);
            drawBulbs(strip);
        }
        var brand = bar.querySelector('.navbar-brand');
        if (brand && !brand.querySelector('.festive-hat')) brand.insertAdjacentHTML('beforeend', HAT_SVG);
    }

    /* ---------------- Public homepage: greeting line ---------------- */
    function addHomepageGreeting() {
        var badge = document.querySelector('header.hero-section .hero-badge');
        if (!badge || badge.parentNode.querySelector('.festive-greeting')) return;
        var wrap = document.createElement('div');
        wrap.className = 'festive-greeting-wrap';
        wrap.innerHTML = '<span class="festive-greeting">' + TREE + ' Merry Christmas from Paramind</span>';
        badge.parentNode.insertBefore(wrap, badge);
    }

    /* ---------------- Members' home: tree + Christmas card button ---------------- */
    function addMembersExtras() {
        // Tree instead of the wave. personalise.js writes the wave in after login,
        // so we watch the emoji and put the tree back whenever it changes.
        var emoji = document.getElementById('greetingEmoji');
        if (emoji) {
            var setTree = function () { if (emoji.textContent !== TREE) emoji.textContent = TREE; };
            setTree();
            if (window.MutationObserver) {
                new MutationObserver(setTree).observe(emoji, { childList: true, characterData: true, subtree: true });
            }
        }

        // Christmas card button, next to the quiz button
        var quizPill = document.querySelector('.landing-page .hero-section .whatsnew-pill');
        if (!quizPill || document.querySelector('.festive-card-pill')) return;
        var card = document.createElement('a');
        card.className = 'whatsnew-pill festive-card-pill';
        // Fades in with the quiz button if that button uses the page-load animation
        if (quizPill.classList.contains('page-load-5')) card.classList.add('page-load-5');
        card.href = CARD_PAGE;
        card.setAttribute('aria-label', 'Open your Christmas card');
        card.innerHTML = '<i class="bi bi-envelope-heart"></i><span>Your Christmas card</span>';
        quizPill.parentNode.insertBefore(card, quizPill.nextSibling);

        // The card greets the member by first name. The name arrives after login,
        // so we keep the link up to date whenever the name on the page changes.
        var nameEl = document.getElementById('userFirstName');
        function updateCardLink() {
            var name = nameEl ? (nameEl.textContent || '').trim() : '';
            card.href = (name && name.toLowerCase() !== 'there')
                ? CARD_PAGE + '?name=' + encodeURIComponent(name)
                : CARD_PAGE;
        }
        updateCardLink();
        if (nameEl && window.MutationObserver) {
            new MutationObserver(updateCardLink).observe(nameEl, { childList: true, characterData: true, subtree: true });
        }
    }

    /* ---------------- Start ---------------- */
    function decorate() {
        document.documentElement.setAttribute('data-festive', 'on');
        startSnow();
        addLightsAndHat();
        addHomepageGreeting();
        addMembersExtras();

        var resizeTimer = null;
        window.addEventListener('resize', function () {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(function () {
                if (snowResize) snowResize();
                var strip = document.querySelector('.festive-lights');
                if (strip) drawBulbs(strip);
            }, 150);
        });
    }
    function start() {
        // Load the festive stylesheet first, then add the decorations,
        // so nothing appears unstyled even for a moment.
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'css/festive.css';
        link.onload = decorate;
        document.head.appendChild(link);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();

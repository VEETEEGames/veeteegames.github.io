/* ==========================================================================
   VEETEE Games — site script
   Renders the shared header/footer, game cards, game pages and news from
   games-data.js / news-data.js, and handles theme, menu, trailers, forms.
   ========================================================================== */
(() => {
    "use strict";

    const doc = document.documentElement;
    const body = document.body;
    const ROOT = doc.dataset.root || "";
    const GAMES = typeof GAMES_DATA !== "undefined" ? GAMES_DATA : [];
    const NEWS = typeof NEWS_DATA !== "undefined" ? NEWS_DATA : [];
    const S = typeof STUDIO !== "undefined" ? STUDIO : {
        name: "VEETEE Games",
        email: "support@veeteegames.com",
        youtube: "https://www.youtube.com/@VEETEEGames",
        youtubeChannelId: "UCo5HGBR8fH5bIFdO4t87mSQ",
        x: "https://x.com/VEETEEGames",
        discord: "https://discord.gg/vRTEazs3x5"
    };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    doc.classList.add("js");

    /* ---------- helpers ---------- */

    const isAbs = (u) => /^(https?:|mailto:|tel:|#|\/)/.test(u);
    const href = (p) => (!p ? "#" : isAbs(p) ? p : ROOT + p);
    const blank = (u) => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "");
    const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const $ = (sel, el = document) => el.querySelector(sel);
    const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
    const featured = GAMES.find((g) => g.featured) || GAMES[0];
    const steamLink = featured && (featured.links || []).find((l) => l.type === "steam");
    const gameUrl = (g) => href(`games/${g.slug}.html`);

    const status = (s) => {
        const k = String(s || "").toLowerCase();
        if (k.includes("available") || k.includes("out")) return { cls: "out", text: "Out now" };
        if (k.includes("develop")) return { cls: "dev", text: "In development" };
        return { cls: "soon", text: "Coming soon" };
    };

    /* ---------- icons ---------- */

    const svg = (d, extra = "") => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ${extra}>${d}</svg>`;
    const I = {
        youtube: svg('<path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z"/>'),
        x: svg('<path fill="currentColor" d="M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9Zm-1.3 19.5h2L6.5 3.2H4.3l13.3 17.5Z"/>'),
        discord: svg('<path fill="currentColor" d="M19.6 5.3A17 17 0 0 0 15.4 4l-.5 1.1a15.6 15.6 0 0 0-5.8 0L8.6 4a17 17 0 0 0-4.2 1.3C1.7 9.3 1 13.2 1.3 17a17 17 0 0 0 5.2 2.6l1.1-1.8c-.6-.2-1.2-.5-1.7-.8l.4-.3a12.2 12.2 0 0 0 11.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.4-4.4-.7-8.3-3.1-11.7ZM8.7 14.7c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1Zm6.6 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1Z"/>'),
        steam: svg('<path fill="currentColor" d="M12 1A11 11 0 0 0 1 11.1l5.9 2.4a3.1 3.1 0 0 1 1.8-.6h.2l2.6-3.8v-.1a4.2 4.2 0 1 1 4.2 4.2h-.1l-3.7 2.7v.2a3.1 3.1 0 0 1-6.2.4l-4.2-1.7A11 11 0 1 0 12 1ZM8 18.4l-1.4-.6a2.3 2.3 0 1 0 1.3-3.1l1.4.6A1.7 1.7 0 1 1 8 18.4Zm10.6-8.7a2.8 2.8 0 1 0-2.8 2.8 2.8 2.8 0 0 0 2.8-2.8Zm-4.9 0a2.1 2.1 0 1 1 2.1 2.1 2.1 2.1 0 0 1-2.1-2.1Z"/>'),
        play: svg('<path fill="currentColor" d="M4.3 2.4 19.9 11a1.2 1.2 0 0 1 0 2L4.3 21.6A1.2 1.2 0 0 1 2.5 20.6V3.4a1.2 1.2 0 0 1 1.8-1Z"/><path fill="none" stroke="var(--btn-bg, #fff)" stroke-width="1.6" d="M2.8 3 13 13.2M2.8 21 13 10.8"/>'),
        apple: svg('<path fill="currentColor" d="M16.4 12.7c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.7-2c-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.3-.9a4.9 4.9 0 0 0-4.2 2.6c-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.1-2.5a11 11 0 0 0 1.4-2.9s-2.8-1-2.8-4.1ZM13.9 5.1A4.4 4.4 0 0 0 15 1.9a4.6 4.6 0 0 0-3 1.6 4.3 4.3 0 0 0-1.1 3.1 3.8 3.8 0 0 0 3-1.5Z"/>'),
        video: svg('<path fill="currentColor" d="M8 5.1v13.8a1 1 0 0 0 1.5.8l10.9-6.9a1 1 0 0 0 0-1.6L9.5 4.3A1 1 0 0 0 8 5.1Z"/>'),
        sun: svg('<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></g>', 'class="i-sun"'),
        moon: svg('<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1Z"/>', 'class="i-moon"'),
        left: svg('<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/>'),
        right: svg('<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>'),
        close: svg('<path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/>'),
        download: svg('<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M12 3v12m0 0-5-5m5 5 5-5M4 20h16"/>'),
        mail: svg('<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3.5 6.5 8.5 7 8.5-7"/></g>'),
        help: svg('<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.3 9.2a2.8 2.8 0 1 1 3.7 2.6c-.6.3-1 .8-1 1.5v.7"/><circle cx="12" cy="17.2" r=".4" fill="currentColor"/></g>'),
        press: svg('<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 4.5h12.5v15H6a2 2 0 0 1-2-2v-13Z"/><path d="M16.5 8.5H20v9a2 2 0 0 1-2 2h-1.5M7.5 8.5h5.5M7.5 12h5.5M7.5 15.5h3.5"/></g>'),
        pause: svg('<path fill="currentColor" d="M7 4.5h3.4v15H7zM13.6 4.5H17v15h-3.4z"/>'),
        check: svg('<path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/>'),
        shield: svg('<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" d="M12 2.8 4 6v5.6c0 4.8 3.3 8.4 8 9.6 4.7-1.2 8-4.8 8-9.6V6l-8-3.2Z"/>')
    };
    const storeIcon = { steam: I.steam, play: I.play, appstore: I.apple, trailer: I.video, web: I.right };

    /* ---------- theme ---------- */

    const THEME_KEY = "vt-theme";
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const readTheme = () => { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } };
    const currentTheme = () => doc.dataset.theme || (media.matches ? "dark" : "light");

    function setTheme(mode) {
        if (mode === "light" || mode === "dark") {
            doc.dataset.theme = mode;
            try { localStorage.setItem(THEME_KEY, mode); } catch (e) { /* storage blocked */ }
        } else {
            delete doc.dataset.theme;
            try { localStorage.removeItem(THEME_KEY); } catch (e) { /* storage blocked */ }
        }
        syncThemeUI();
    }

    function syncThemeUI() {
        const now = currentTheme();
        const saved = readTheme();
        $$(".theme-toggle").forEach((b) => b.setAttribute("aria-label", now === "dark" ? "Switch to light mode" : "Switch to dark mode"));
        $$(".theme-switch button").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.mode === "auto" && !saved) || b.dataset.mode === saved)));
    }

    media.addEventListener?.("change", syncThemeUI);

    /* ---------- header ---------- */

    const NAV = [
        { key: "games", label: "Games", url: "games.html" },
        { key: "news", label: "News", url: "news.html" },
        { key: "press", label: "Press Kit", url: "press.html" },
        { key: "support", label: "Support", url: "support.html" }
    ];

    function renderHeader() {
        const slot = $("[data-site-header]");
        if (!slot) return;
        const active = body.dataset.nav || "";
        const cur = (k) => (k === active ? ' aria-current="page"' : "");
        const wish = steamLink ? `<a class="btn btn--amber btn--sm nav-cta" href="${steamLink.url}" target="_blank" rel="noopener">${I.steam}Wishlist</a>` : "";

        slot.innerHTML = `
        <div class="wrap nav">
            <a class="brand" href="${href("index.html")}" aria-label="VEETEE Games home">
                <img src="${href("images/brand/mark.png")}" alt="" width="38" height="38">
                <span class="brand-word">VEETEE <small>Games</small></span>
            </a>
            <nav aria-label="Main">
                <ul class="nav-links">
                    ${NAV.map((n) => `<li><a href="${href(n.url)}"${cur(n.key)}>${n.label}</a></li>`).join("")}
                </ul>
            </nav>
            <div class="nav-tools">
                <button class="icon-btn theme-toggle" type="button" aria-label="Switch theme">${I.moon}${I.sun}</button>
                ${wish}
                <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="mobileMenu" aria-label="Open menu"><span class="bars"><span></span></span></button>
            </div>
        </div>
        <div class="mobile-menu" id="mobileMenu">
            <ul>
                <li><a class="big" href="${href("index.html")}"${cur("home")}>Home</a></li>
                ${NAV.map((n) => `<li><a class="big" href="${href(n.url)}"${cur(n.key)}>${n.label}</a></li>`).join("")}
            </ul>
            ${steamLink ? `<a class="btn btn--amber" href="${steamLink.url}" target="_blank" rel="noopener">${I.steam}Wishlist ${esc(featured.title)}</a>` : ""}
            ${socialsHTML()}
        </div>`;

        const menuBtn = $(".menu-btn", slot);
        const setMenu = (open) => {
            slot.classList.toggle("nav-open", open);
            body.classList.toggle("menu-lock", open);
            menuBtn.setAttribute("aria-expanded", String(open));
            menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        };
        menuBtn.addEventListener("click", () => setMenu(!slot.classList.contains("nav-open")));
        $$(".mobile-menu a", slot).forEach((a) => a.addEventListener("click", () => setMenu(false)));
        document.addEventListener("keydown", (e) => { if (e.key === "Escape" && slot.classList.contains("nav-open")) { setMenu(false); menuBtn.focus(); } });
        window.matchMedia("(min-width: 901px)").addEventListener?.("change", (e) => { if (e.matches) setMenu(false); });

        $(".theme-toggle", slot).addEventListener("click", () => setTheme(currentTheme() === "dark" ? "light" : "dark"));
    }

    function socialsHTML() {
        return `<div class="socials">
            <a class="social" href="${S.youtube}" target="_blank" rel="noopener" aria-label="VEETEE Games on YouTube">${I.youtube}</a>
            <a class="social" href="${S.x}" target="_blank" rel="noopener" aria-label="VEETEE Games on X">${I.x}</a>
            <a class="social" href="${S.discord}" target="_blank" rel="noopener" aria-label="Join the VEETEE Games Discord">${I.discord}</a>
        </div>`;
    }

    /* ---------- footer ---------- */

    function renderFooter() {
        const slot = $("[data-site-footer]");
        if (!slot) return;
        slot.innerHTML = `
        <footer class="footer">
            <div class="wrap">
                <div class="footer-top">
                    <div class="footer-brand">
                        <a class="pill continue" href="#top" data-continue>Continue? <b>9</b></a>
                        <div class="footer-word rgb">VEETEE<br>Games</div>
                        ${steamLink ? `<a class="btn btn--amber" href="${steamLink.url}" target="_blank" rel="noopener">${I.steam}Wishlist ${esc(featured.title)}</a>` : ""}
                    </div>
                    <div>
                        <h4 class="label">Play</h4>
                        <ul>${GAMES.map((g) => `<li><a href="${gameUrl(g)}">${esc(g.title)}</a></li>`).join("")}</ul>
                    </div>
                    <div>
                        <h4 class="label">Studio</h4>
                        <ul>
                            <li><a href="${href("games.html")}">All games</a></li>
                            <li><a href="${href("news.html")}">News &amp; devlogs</a></li>
                            <li><a href="${href("press.html")}">Press kit</a></li>
                            <li><a href="${href("support.html")}">Support</a></li>
                            <li><a href="${href("privacy.html")}">Privacy policies</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="label">Follow</h4>
                        <ul>
                            <li><a href="${S.youtube}" target="_blank" rel="noopener">YouTube</a></li>
                            <li><a href="${S.x}" target="_blank" rel="noopener">X / Twitter</a></li>
                            <li><a href="${S.discord}" target="_blank" rel="noopener">Discord</a></li>
                        </ul>
                    </div>
                </div>
                <div class="footer-bottom">
                    <span class="label">&copy; ${new Date().getFullYear()} VEETEE Games. All rights reserved.</span>
                    <div class="theme-switch" role="group" aria-label="Color theme">
                        <button type="button" data-mode="auto">Auto</button>
                        <button type="button" data-mode="light">Light</button>
                        <button type="button" data-mode="dark">Dark</button>
                    </div>
                </div>
            </div>
        </footer>`;

        $$(".theme-switch button", slot).forEach((b) => b.addEventListener("click", () => setTheme(b.dataset.mode)));

        const cont = $("[data-continue]", slot);
        cont.addEventListener("click", (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
        if (!reduceMotion && "IntersectionObserver" in window) {
            const num = $("b", cont);
            let n = 9, timer = null;
            const tick = () => { n = n <= 0 ? 9 : n - 1; num.textContent = n; };
            new IntersectionObserver(([en]) => {
                if (en.isIntersecting && !timer) timer = setInterval(tick, 1000);
                if (!en.isIntersecting && timer) { clearInterval(timer); timer = null; }
            }).observe(cont);
        }
    }

    /* ---------- game cards ---------- */

    function artHTML(g, eager = false) {
        const src = (!eager && g.cardImage) || g.image;
        const focus = (!eager && g.cardFocus) || g.focus || "center";
        if (src) {
            return `<img src="${href(src)}" alt="${esc(g.title)} artwork" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} style="--focus-pos:${esc(focus)}">`;
        }
        return `<div class="cover-ph"><div><b>${esc(g.title)}</b><small>Art coming soon</small></div></div>`;
    }

    function cardHTML(g, big = false) {
        const st = status(g.status);
        return `
        <a class="gcard${big ? " gcard--big" : ""}" href="${gameUrl(g)}" style="--c:${g.color};--on:${g.on}" data-status="${st.cls}">
            <div class="gcard-art">
                ${artHTML(g)}
                <span class="tag tag--${st.cls}"><span class="dot"></span>${st.text}</span>
            </div>
            <div class="gcard-body">
                <h3 class="gcard-title">${esc(g.title)}</h3>
                <p class="gcard-genre">${esc(g.genre)}</p>
                ${big ? `<p class="gcard-desc">${esc(g.tagline)}</p>` : ""}
                <div class="gcard-foot">
                    <span>${esc((g.platforms || []).join(" and "))}</span>
                    ${I.right}
                </div>
            </div>
        </a>`;
    }

    function renderGameLists() {
        $$("[data-games]").forEach((el) => {
            const mode = el.dataset.games;
            const skip = el.dataset.exclude;
            const list = GAMES.filter((g) => g.slug !== skip);
            el.innerHTML = list.map((g) => cardHTML(g, mode === "grid")).join("");
        });

        // filter chips on games.html
        const chips = $$("[data-filter]");
        chips.forEach((chip) => {
            const f = chip.dataset.filter;
            if (f !== "all" && !GAMES.some((g) => status(g.status).cls === f)) chip.hidden = true;
        });
        chips.forEach((chip) => chip.addEventListener("click", () => {
            chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
            const f = chip.dataset.filter;
            $$("[data-games='grid'] .gcard").forEach((card) => { card.hidden = f !== "all" && card.dataset.status !== f; });
        }));
    }

    /* ---------- store buttons ---------- */

    function storeButtons(g) {
        const links = g.links || [];
        const out = links.map((l, i) => {
            const cls = i === 0 ? "btn btn--amber" : "btn btn--white";
            return `<a class="${cls}" href="${esc(l.url)}"${blank(l.url)}>${storeIcon[l.type] || I.right}${esc(l.label)}</a>`;
        });
        if (g.trailer) {
            out.push(`<a class="btn btn--white" href="https://youtu.be/${esc(g.trailer)}" data-trailer="${esc(g.trailer)}" data-title="${esc(g.title)} trailer"${blank("https://")}>${I.video}Watch trailer</a>`);
        }
        return out.join("");
    }

    /* ---------- game page ---------- */

    function renderGamePage() {
        const root = $("[data-game-page]");
        if (!root) return;
        const slug = body.dataset.game;
        const g = GAMES.find((x) => x.slug === slug);
        if (!g) {
            root.innerHTML = `<section class="block block--paper on-paper"><div class="wrap center"><h1 class="h-xl">Game not found</h1><p class="lead" style="margin:18px auto 0">This one slipped out of the lineup.</p><p style="margin-top:24px"><a class="btn btn--ink" href="${href("games.html")}">See all games</a></p></div></section>`;
            return;
        }
        const st = status(g.status);
        const desc = Array.isArray(g.description) ? g.description : [g.description];
        const thumb = g.trailerThumb ? href(g.trailerThumb) : `https://i.ytimg.com/vi/${esc(g.trailer)}/hqdefault.jpg`;

        const facts = [
            ["Status", `<span class="tag tag--${st.cls}"><span class="dot"></span>${st.text}</span>`],
            ["Platforms", esc((g.platforms || []).join(", "))],
            ["Genre", esc(g.genre)],
            g.players ? ["Players", esc(g.players)] : null,
            ["Studio", "VEETEE Games"],
            g.privacy ? ["Privacy", `<a href="${href(g.privacy)}">Privacy policy</a>`] : null,
            g.pressKit ? ["Press", `<a href="${href(g.pressKit.file)}" download>Press kit (${esc(g.pressKit.size)})</a>`] : null,
            ["Help", `<a href="${href("support.html")}?game=${esc(g.slug)}">Get support</a>`]
        ].filter(Boolean);

        root.innerHTML = `
        <section class="block block--game dots game-hero on-color" style="--c:${g.color};--on:${g.on}">
            <div class="wrap game-hero-grid">
                <div>
                    <nav class="crumbs label" aria-label="Breadcrumb">
                        <a href="${href("games.html")}">Games</a><span aria-hidden="true">/</span><span aria-current="page">${esc(g.title)}</span>
                    </nav>
                    <h1 class="h-mega slam-c">${esc(g.title)}</h1>
                    <p class="lead">${esc(g.tagline)}</p>
                    <div class="tags">
                        <span class="tag tag--${st.cls}"><span class="dot"></span>${st.text}</span>
                        ${(g.platforms || []).map((p) => `<span class="tag">${esc(p)}</span>`).join("")}
                    </div>
                    <div class="ctas">${storeButtons(g)}</div>
                </div>
                <div class="game-art game-art--${g.image ? g.art || "square" : "square"}" style="--c:${g.color};--on:${g.on}">
                    ${artHTML(g, true)}
                </div>
            </div>
        </section>

        <section class="block block--paper on-paper">
            <div class="wrap about-grid">
                <div class="about-text">
                    <h2 class="h-lg">What is ${esc(g.title)}?</h2>
                    ${desc.map((p) => `<p>${esc(p)}</p>`).join("")}
                </div>
                <aside class="sticker facts" aria-label="Game facts">
                    <dl>${facts.map(([k, v]) => `<div class="row"><dt class="label">${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
                </aside>
            </div>
        </section>

        ${(g.clips || []).length ? `
        <section class="block block--ink gameplay">
            <div class="wrap">
                <div class="section-head"><div><h2 class="h-xl">See it move</h2><p>Straight from the game. Pick a clip.</p></div></div>
                ${clipsHTML(g)}
            </div>
        </section>` : (g.features || []).length ? `
        <section class="block block--game dots on-color" style="--c:${g.color};--on:${g.on}">
            <div class="wrap inside">
                <h2 class="h-xl">What's inside</h2>
                <ul role="list">${g.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
            </div>
        </section>` : ""}

        ${(g.screenshots || []).length ? `
        <section class="block block--paper on-paper block--tight">
            <div class="wrap">
                <div class="section-head"><div><h2 class="h-lg">In the game</h2></div></div>
                <ul class="shots" role="list">
                    ${g.screenshots.map((s, i) => `<li><a href="${href(s)}" target="_blank" rel="noopener"><img src="${href(s)}" alt="${esc(g.title)} screenshot ${i + 1}" loading="lazy"></a></li>`).join("")}
                </ul>
            </div>
        </section>` : ""}

        ${g.trailer ? `
        <section class="block block--ink">
            <div class="wrap">
                <div class="section-head"><div><h2 class="h-xl">Watch the trailer</h2></div></div>
                <div>${ytHTML(g.trailer, `${g.title} trailer`, thumb)}</div>
            </div>
        </section>` : ""}

        <section class="block block--paper on-paper">
            <div class="wrap">
                <div class="section-head">
                    <div><h2 class="h-lg">More from VEETEE</h2></div>
                </div>
                <div class="more-games" data-games="more" data-exclude="${esc(g.slug)}"></div>
            </div>
        </section>`;
    }

    /* ---------- YouTube (click to load) + trailer dialog ---------- */

    function ytHTML(id, title, thumb) {
        return `<div class="yt" data-yt="${esc(id)}" data-title="${esc(title)}">
            <img src="${thumb}" alt="" loading="lazy">
            <button class="yt-play" type="button" aria-label="Play ${esc(title)}"><i>${I.video}</i></button>
        </div>`;
    }

    const embed = (id, title) => `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;

    function wireMedia() {
        document.addEventListener("click", (e) => {
            const play = e.target.closest(".yt-play");
            if (play) {
                const box = play.closest("[data-yt]");
                box.innerHTML = embed(box.dataset.yt, box.dataset.title || "Video");
                return;
            }
            const t = e.target.closest("[data-trailer]");
            if (t && typeof HTMLDialogElement === "function") {
                e.preventDefault();
                openTrailer(t.dataset.trailer, t.dataset.title || "Trailer", t);
            }
        });
    }

    function openTrailer(id, title, opener) {
        let d = $("#vtTrailer");
        if (!d) {
            d = document.createElement("dialog");
            d.className = "vt-dialog";
            d.id = "vtTrailer";
            d.setAttribute("aria-label", "Trailer");
            d.innerHTML = `<button class="close" type="button" aria-label="Close trailer">${I.close}</button><div class="frame-16x9"></div>`;
            body.append(d);
            $(".close", d).addEventListener("click", () => d.close());
            d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
            d.addEventListener("close", () => { $(".frame-16x9", d).innerHTML = ""; d._opener?.focus(); });
        }
        d._opener = opener;
        $(".frame-16x9", d).innerHTML = embed(id, title);
        d.showModal();
    }

    /* ---------- news + devlogs ---------- */

    const fmtDate = (s) => {
        const d = new Date(String(s).length <= 10 ? `${s}T00:00:00` : s);
        return isNaN(d) ? "" : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    };

    function newsCardHTML(n, feature = false) {
        return `
        <a class="ncard${feature ? " ncard--feature" : ""}" href="${href(n.link)}"${blank(n.link)}>
            <div class="ncard-art">
                ${n.image ? `<img src="${href(n.image)}" alt="" loading="lazy">` : ""}
                <span class="tag">${esc(n.category || "News")}</span>
            </div>
            <div class="ncard-body">
                <span class="label ncard-meta">${fmtDate(n.date)}</span>
                <h3 class="ncard-title">${esc(n.title)}</h3>
                ${n.excerpt ? `<p class="ncard-text">${esc(n.excerpt)}</p>` : ""}
                <span class="arrow-link" style="margin-top:6px">${feature ? "Watch now" : "Read more"} ${I.right}</span>
            </div>
        </a>`;
    }

    function renderNews() {
        $$("[data-news]").forEach((el) => {
            const limit = parseInt(el.dataset.news, 10) || NEWS.length;
            const sorted = [...NEWS].sort((a, b) => new Date(b.date) - new Date(a.date));
            const top = sorted.find((n) => n.featured) || sorted[0];
            const rest = sorted.filter((n) => n !== top).slice(0, Math.max(0, limit - 1));
            if (!top) { el.innerHTML = `<p class="muted">No news yet. Check back soon.</p>`; return; }
            el.innerHTML = newsCardHTML(top, true) + rest.map((n) => newsCardHTML(n)).join("");
        });
    }

    async function renderDevlogs() {
        const grids = $$("[data-devlogs]");
        if (!grids.length) return;
        const fallback = `
            <a class="ncard" href="${S.youtube}" target="_blank" rel="noopener">
                <div class="ncard-art" style="display:grid;place-items:center;color:#fff">${I.youtube.replace("<svg", '<svg style="width:72px;height:72px"')}</div>
                <div class="ncard-body"><span class="label ncard-meta">YouTube</span><h3 class="ncard-title">Watch every devlog on our channel</h3><span class="arrow-link">Open YouTube ${I.right}</span></div>
            </a>`;
        grids.forEach((g) => { g.innerHTML = Array.from({ length: parseInt(g.dataset.devlogs, 10) || 3 }, () => `<div class="ncard"><div class="ncard-art skeleton"></div><div class="ncard-body"><div class="skeleton" style="height:14px;width:40%;border-radius:6px"></div><div class="skeleton" style="height:18px;border-radius:6px"></div></div></div>`).join(""); });

        try {
            const rss = `https://www.youtube.com/feeds/videos.xml?channel_id=${S.youtubeChannelId}`;
            const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rss)}`);
            if (!res.ok) throw new Error(res.status);
            const data = await res.json();
            const items = (data.items || []).filter((v) => !/#shorts?\b/i.test(v.title || ""));
            if (!items.length) throw new Error("empty");
            grids.forEach((g) => {
                const n = parseInt(g.dataset.devlogs, 10) || 3;
                g.innerHTML = items.slice(0, n).map((v) => {
                    const link = /^https:\/\/(www\.)?youtube\.com\//.test(v.link) ? v.link : S.youtube;
                    const thumb = /^https:\/\//.test(v.thumbnail || "") ? v.thumbnail : "";
                    return `
                    <a class="ncard" href="${esc(link)}" target="_blank" rel="noopener">
                        <div class="ncard-art">${thumb ? `<img src="${esc(thumb)}" alt="" loading="lazy">` : ""}<span class="tag">Video</span></div>
                        <div class="ncard-body"><span class="label ncard-meta">${fmtDate(v.pubDate)}</span><h3 class="ncard-title">${esc(v.title)}</h3></div>
                    </a>`;
                }).join("");
            });
        } catch (err) {
            grids.forEach((g) => { g.innerHTML = fallback; });
        }
    }

    /* ---------- support form ---------- */

    function wireSupport() {
        const form = $("#supportForm");
        if (!form) return;

        const select = $("#game", form);
        const fromUrl = new URLSearchParams(location.search).get("game");
        GAMES.forEach((g) => {
            const o = document.createElement("option");
            o.value = g.title;
            o.textContent = g.title;
            if (g.slug === fromUrl) o.selected = true;
            select.insertBefore(o, select.querySelector('[value="General"]'));
        });

        const msg = $("#message", form);
        const count = $("#charCount", form);
        msg.addEventListener("input", () => { count.textContent = msg.value.length; });

        const errBox = $(".form-error", form);
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            let firstBad = null;
            $$("[required]", form).forEach((f) => {
                const bad = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
                f.closest(".field").classList.toggle("invalid", bad);
                f.setAttribute("aria-invalid", String(bad));
                if (bad && !firstBad) firstBad = f;
            });
            if (firstBad) {
                errBox.textContent = "Please fill in the highlighted fields.";
                firstBad.focus();
                return;
            }
            errBox.textContent = "";
            const v = (id) => $(`#${id}`, form).value.trim();
            const subject = encodeURIComponent(`[${v("topic")}] ${v("game") || "General"} - ${v("name")}`);
            const bodyText = encodeURIComponent(`Name: ${v("name")}\nEmail: ${v("email")}\nGame: ${v("game") || "N/A"}\nPlatform: ${v("platform") || "N/A"}\nTopic: ${v("topic")}\n\n${v("message")}`);
            window.location.href = `mailto:${S.email}?subject=${subject}&body=${bodyText}`;
            $("#formWrap").hidden = true;
            $("#formSent").hidden = false;
            $("#formSent h2").focus();
        });

        $("#sendAnother")?.addEventListener("click", () => {
            form.reset();
            count.textContent = "0";
            $("#formSent").hidden = true;
            $("#formWrap").hidden = false;
            $("#name", form).focus();
        });
    }

    /* ---------- gameplay clips ---------- */

    function clipsHTML(g) {
        const titles = g.clips.map((c) => c.title);
        const rest = (g.features || []).filter((f) => !titles.includes(f));
        return `
        <div class="clips">
            <div class="clips-screen">
                <video muted loop playsinline preload="none" width="1280" height="720" poster="${href(g.clips[0].file)}.webp" src="${href(g.clips[0].file)}.mp4" aria-label="${esc(g.title)} gameplay: ${esc(titles[0])}"></video>
                <button class="clips-pause" type="button" aria-label="Play clip">${I.video}</button>
            </div>
            <div class="clips-list">
                ${g.clips.map((c, i) => `<button type="button" data-clip="${i}" aria-pressed="${i === 0}">${esc(c.title)}</button>`).join("")}
                ${rest.length ? `<p>Plus ${esc(rest.map((f) => f.charAt(0).toLowerCase() + f.slice(1)).join(", "))}.</p>` : ""}
            </div>
        </div>`;
    }

    function wireClips() {
        $$("[data-clips]").forEach((el) => {
            const g = GAMES.find((x) => x.slug === el.dataset.clips);
            if (g && g.clips) el.innerHTML = clipsHTML(g);
        });
        $$(".clips").forEach((box) => {
            const g = GAMES.find((x) => x.slug === (box.closest("[data-clips]")?.dataset.clips || body.dataset.game));
            const video = $("video", box);
            const toggle = $(".clips-pause", box);
            const tabs = $$("[data-clip]", box);
            let wanted = !reduceMotion;   // false once the visitor pauses
            let visible = false;

            const sync = () => {
                toggle.innerHTML = video.paused ? I.video : I.pause;
                toggle.setAttribute("aria-label", video.paused ? "Play clip" : "Pause clip");
            };
            const update = () => { if (wanted && visible) video.play().catch(() => {}); else video.pause(); };
            video.addEventListener("play", sync);
            video.addEventListener("pause", sync);

            toggle.addEventListener("click", () => { wanted = video.paused; visible = true; update(); });
            tabs.forEach((tab) => tab.addEventListener("click", () => {
                const clip = g.clips[tab.dataset.clip];
                tabs.forEach((t) => t.setAttribute("aria-pressed", String(t === tab)));
                video.poster = `${href(clip.file)}.webp`;
                video.src = `${href(clip.file)}.mp4`;
                video.setAttribute("aria-label", `${g.title} gameplay: ${clip.title}`);
                wanted = true;            // choosing a clip is asking to see it
                visible = true;
                update();
            }));

            if ("IntersectionObserver" in window) {
                new IntersectionObserver(([en]) => { visible = en.isIntersecting; update(); }, { threshold: 0.35 }).observe(video);
            }
        });
    }

    /* ---------- hero: the word "Ragdoll." goes limp, letter by letter ---------- */

    function wireTumble() {
        const REST = [-5, 4, -3, 6, -6, 3, 8, 0];
        $$("[data-tumble]").forEach((el) => {
            const word = el.textContent;
            const heading = el.closest("h1, h2");
            heading?.setAttribute("aria-label", heading.textContent.trim().replace(/\s+/g, " "));
            el.innerHTML = `<span class="tumble" aria-hidden="true">${[...word].map((c, i) => `<span><i style="--r:${REST[i % REST.length]}deg;--i:${i}">${esc(c)}</i></span>`).join("")}</span>`;
        });
    }

    /* ---------- boot ---------- */

    function fillSlots() {
        $$("[data-icon]").forEach((el) => { if (I[el.dataset.icon]) el.outerHTML = I[el.dataset.icon]; });
        $$("[data-socials]").forEach((el) => { el.outerHTML = socialsHTML(); });
    }

    renderHeader();
    renderGamePage();
    fillSlots();
    renderGameLists();
    renderNews();
    renderFooter();
    wireMedia();
    wireSupport();
    syncThemeUI();
    wireClips();
    wireTumble();
    renderDevlogs();
})();

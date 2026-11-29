"use strict";

/* =========================================================
   CYBERGUARD X — THREAT RADAR 4.1
   Локальная визуализация результатов проверок.
   ========================================================= */

(() => {
    if (window.__radarV4Loaded) return;
    window.__radarV4Loaded = true;

    const $ = id => document.getElementById(id);

    const words = {
        ru: {
            live: "ВАШИ ПРОВЕРКИ",
            demo: "ДЕМО-СИГНАЛЫ",
            liveNote: "Показаны предупреждения из ваших проверок. Новые события сверху.",
            demoNote: "Пока нет предупреждений. Сейчас показаны демонстрационные сигналы.",
            total: "Всего сигналов",
            critical: "Критический",
            high: "Высокий",
            medium: "Средний",
            low: "Низкий",
            source: "Источник",
            risk: "Уровень риска",
            time: "Время события",
            demoEvent: "Демонстрационное событие",
            link: "Проверка ссылки",
            message: "Проверка сообщения",
            im: "Проверка мессенджера",
            pay: "Проверка платежа",
            wl: "Проверка Wi-Fi / Bluetooth",
            noEvents: "Событий с таким уровнем риска нет.",
            refresh: "Обновить радар",
            pause: "Пауза",
            resume: "Продолжить",
            selected: "Выбранный сигнал",
            selectHint: "Нажми на точку радара или событие, чтобы увидеть подробности.",
            simulated: "Демонстрационные данные",
            local: "Локальные результаты",
            riskInfo: "Оценка риска рассчитана локальными правилами сайта и не является подтверждением реальной угрозы.",
            point: "Сигнал",
            scanInfo: "Сигнал получен из локальной проверки. Радар не проверяет устройство или сеть.",
            updated: "Радар обновлён"
        },
        tj: {
            live: "САНҶИШҲОИ ШУМО",
            demo: "СИГНАЛҲОИ НАМОИШӢ",
            liveNote: "Огоҳиномаҳо аз санҷишҳои шумо нишон дода шудаанд. Ҳодисаҳои нав дар боло.",
            demoNote: "Ҳоло огоҳинома нест. Сигналҳои намоишӣ нишон дода шудаанд.",
            total: "Ҳамаи сигналҳо",
            critical: "Интиқодӣ",
            high: "Баланд",
            medium: "Миёна",
            low: "Паст",
            source: "Манбаъ",
            risk: "Сатҳи хатар",
            time: "Вақти ҳодиса",
            demoEvent: "Ҳодисаи намоишӣ",
            link: "Санҷиши истинод",
            message: "Санҷиши паём",
            im: "Санҷиши мессенҷер",
            pay: "Санҷиши пардохт",
            wl: "Санҷиши Wi-Fi / Bluetooth",
            noEvents: "Дар ин сатҳи хатар ҳодиса нест.",
            refresh: "Нав кардани радар",
            pause: "Таваққуф",
            resume: "Идома",
            selected: "Сигнали интихобшуда",
            selectHint: "Барои дидани тафсилот нуқтаи радар ё ҳодисаро пахш кунед.",
            simulated: "Маълумоти намоишӣ",
            local: "Натиҷаҳои маҳаллӣ",
            riskInfo: "Арзёбии хатар бо қоидаҳои маҳаллии сайт ҳисоб шудааст ва тасдиқи хатари воқеӣ нест.",
            point: "Сигнал",
            scanInfo: "Сигнал аз санҷиши маҳаллӣ гирифта шудааст. Радар дастгоҳ ё шабакаро намесанҷад.",
            updated: "Радар нав карда шуд"
        },
        en: {
            live: "YOUR CHECKS",
            demo: "DEMO SIGNALS",
            liveNote: "Warnings from your checks are shown here, newest first.",
            demoNote: "No warnings yet. Illustrative demo signals are displayed.",
            total: "Total signals",
            critical: "Critical",
            high: "High",
            medium: "Medium",
            low: "Low",
            source: "Source",
            risk: "Risk level",
            time: "Event time",
            demoEvent: "Demo event",
            link: "URL check",
            message: "Message check",
            im: "Messenger check",
            pay: "Payment check",
            wl: "Wi-Fi / Bluetooth check",
            noEvents: "No events at this risk level.",
            refresh: "Refresh radar",
            pause: "Pause",
            resume: "Resume",
            selected: "Selected signal",
            selectHint: "Select a radar point or event to see its details.",
            simulated: "Illustrative data",
            local: "Local results",
            riskInfo: "Risk is estimated using local website rules and does not confirm a real threat.",
            point: "Signal",
            scanInfo: "This signal comes from a local check. The radar does not inspect your device or network.",
            updated: "Radar refreshed"
        }
    };

    const demoEvents = [
        { level: "critical", name: "event1", risk: 94 },
        { level: "high", name: "event2", risk: 76 },
        { level: "medium", name: "event3", risk: 48 },
        { level: "high", name: "event4", risk: 69 },
        { level: "medium", name: "event5", risk: 42 },
        { level: "low", name: "event6", risk: 18 }
    ];

    let selectedId = null;
    let paused = false;
    let demoSeed = Date.now();

    const tr = key => {
        const lang = typeof language !== "undefined" ? language : "ru";
        return (words[lang] || words.ru)[key] || words.ru[key] || key;
    };

    const safeText = value => String(value ?? "").slice(0, 180);

    function hash(value) {
        let h = 2166136261;
        const s = String(value);
        for (let i = 0; i < s.length; i++) {
            h ^= s.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return h >>> 0;
    }

    function getLevel(risk) {
        if (risk >= 85) return "critical";
        if (risk >= 60) return "high";
        if (risk >= 30) return "medium";
        return "low";
    }

    function getEvents() {
        const log = Array.isArray(activityLog) ? activityLog : [];

        const actual = log
            .filter(item =>
                ["url", "msg", "im", "pay", "wl"].includes(item.kind) &&
                Number(item.risk) >= 30
            )
            .slice(0, 30)
            .map((item, index) => {
                const risk = Math.max(0, Math.min(100, Number(item.risk) || 0));
                return {
                    id: "local-" + String(item.ts) + "-" + index,
                    title: safeText(item.title),
                    level: getLevel(risk),
                    risk,
                    source: tr({ url: "link", msg: "message", im: "im", pay: "pay", wl: "wl" }[item.kind]),
                    time: Number(item.ts) || Date.now(),
                    demo: false
                };
            });

        if (actual.length) {
            return { live: true, items: actual };
        }

        const examples = demoEvents.map((event, index) => ({
            id: "demo-" + index,
            title: typeof t === "function" ? t(event.name) : event.name,
            level: event.level,
            risk: event.risk,
            source: tr("demoEvent"),
            time: null,
            demo: true,
            seed: demoSeed + "-" + index
        }));

        return { live: false, items: examples };
    }

    function create(tag, className, content) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (content !== undefined) node.textContent = content;
        return node;
    }

    function formatTime(timestamp) {
        if (!timestamp) return tr("demoEvent");
        const lang = language === "tj" ? "ru-RU" : language === "en" ? "en-GB" : "ru-RU";
        return new Date(timestamp).toLocaleString(lang, {
            day: "2-digit",
            month: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    function ensureInterface() {
        const screen = document.querySelector(".radar-screen");
        if (!screen) return;

        if (!$("radarToolbar")) {
            const toolbar = create("div", "radar-toolbar");
            toolbar.id = "radarToolbar";

            const source = create("span", "radar-source");
            source.id = "radarSource";

            const actions = create("div", "radar-actions");

            const refresh = create("button", "radar-control", "↻");
            refresh.id = "radarRefresh";
            refresh.type = "button";
            refresh.addEventListener("click", () => {
                demoSeed = Date.now();
                render();
            });

            const pauseButton = create("button", "radar-control", "Ⅱ");
            pauseButton.id = "radarPause";
            pauseButton.type = "button";
            pauseButton.addEventListener("click", togglePause);

            actions.append(refresh, pauseButton);
            toolbar.append(source, actions);
            screen.parentNode.insertBefore(toolbar, screen);
        }

        if (!$("radarDetail")) {
            const detail = create("div", "radar-detail");
            detail.id = "radarDetail";

            const heading = create("strong", "radar-detail-heading", tr("selected"));
            heading.id = "radarDetailHeading";

            const body = create("p", "radar-detail-body", tr("selectHint"));
            body.id = "radarDetailBody";

            const meta = create("div", "radar-detail-meta");
            meta.id = "radarDetailMeta";

            detail.append(heading, body, meta);

            const panel = document.querySelector(".radar-panel");
            if (panel) panel.append(detail);
        }

        if (!$("radarRiskInfo")) {
            const info = create("p", "radar-risk-info", tr("riskInfo"));
            info.id = "radarRiskInfo";

            const detail = $("radarDetail");
            if (detail) detail.after(info);
        }
    }

    function togglePause() {
        paused = !paused;
        const grid = document.querySelector(".radar-grid");
        const button = $("radarPause");

        if (grid) grid.classList.toggle("radar-paused", paused);
        if (button) {
            button.textContent = paused ? "▶" : "Ⅱ";
            button.title = paused ? tr("resume") : tr("pause");
            button.setAttribute("aria-label", button.title);
        }
    }

    function selectEvent(item) {
        selectedId = item.id;

        const heading = $("radarDetailHeading");
        const body = $("radarDetailBody");
        const meta = $("radarDetailMeta");
        if (!heading || !body || !meta) return;

        heading.textContent = tr("selected") + ": " + item.title;
        body.textContent = tr("risk") + ": " + item.risk + "%";

        meta.replaceChildren();

        const source = create("span", "radar-detail-chip", tr("source") + ": " + item.source);
        const time = create("span", "radar-detail-chip", tr("time") + ": " + formatTime(item.time));
        const level = create("span", "radar-detail-chip " + item.level, tr(item.level) + " · " + item.risk + "%");
        meta.append(source, time, level);

        const note = create("p", "radar-detail-note", item.demo ? tr("simulated") : tr("scanInfo"));
        meta.append(note);

        document.querySelectorAll(".radar-point").forEach(point => {
            point.classList.toggle("selected", point.dataset.eventId === item.id);
        });
        document.querySelectorAll(".radar-event").forEach(row => {
            row.classList.toggle("selected", row.dataset.eventId === item.id);
        });
    }

    function renderPoints(items) {
        const container = $("radarPoints");
        if (!container) return;

        container.replaceChildren();

        const radius = {
            critical: [12, 21],
            high: [22, 31],
            medium: [32, 40],
            low: [41, 46]
        };

        items.slice(0, 24).forEach(item => {
            const seed = hash(item.id + (item.seed || ""));
            const angle = (seed % 360) * Math.PI / 180;
            const range = radius[item.level] || radius.low;
            const distance = range[0] + ((seed >>> 8) % 1000) / 1000 * (range[1] - range[0]);

            const point = create("button", "radar-point " + item.level);
            point.type = "button";
            point.dataset.eventId = item.id;

            point.style.left = (50 + distance * Math.cos(angle)) + "%";
            point.style.top = (50 + distance * Math.sin(angle)) + "%";
            point.style.animationDelay = ((seed % 20) / 10) + "s";

            point.title = item.title + " — " + item.risk + "%";
            point.setAttribute("aria-label", item.title + ", " + item.risk + "%");

            point.addEventListener("click", () => selectEvent(item));
            container.append(point);
        });
    }

    function renderEvents(items) {
        const container = $("radarEvents");
        if (!container) return;

        const filter = $("radarFilter")?.value || "all";
        const shown = items.filter(item => filter === "all" || item.level === filter);

        container.replaceChildren();

        if (!shown.length) {
            container.append(create("p", "empty-state", tr("noEvents")));
            return;
        }

        shown.forEach(item => {
            const row = create("button", "radar-event");
            row.type = "button";
            row.dataset.eventId = item.id;

            const indicator = create("span", "event-indicator " + item.level);
            const info = create("span", "event-info");
            const title = create("strong", "", item.title);
            const subtitle = create("small", "", item.source + " • " + formatTime(item.time));
            info.append(title, subtitle);

            const level = create("span", "event-level " + item.level, tr(item.level).toUpperCase());

            row.append(indicator, info, level);
            row.addEventListener("click", () => selectEvent(item));
            container.append(row);
        });
    }

    function updateStats(items, live) {
        const count = level => items.filter(item => item.level === level).length;

        if ($("radarTotal")) $("radarTotal").textContent = String(items.length).padStart(2, "0");
        if ($("radarCritical")) $("radarCritical").textContent = String(count("critical")).padStart(2, "0");
        if ($("radarHigh")) $("radarHigh").textContent = String(count("high")).padStart(2, "0");
        if ($("radarMedium")) $("radarMedium").textContent = String(count("medium")).padStart(2, "0");
        if ($("radarMode")) $("radarMode").textContent = live ? tr("live") : tr("demo");
        if ($("radarNote")) $("radarNote").textContent = live ? tr("liveNote") : tr("demoNote");
        if ($("radarSource")) $("radarSource").textContent = live ? tr("local") : tr("simulated");
    }

    function render() {
        ensureInterface();
        const result = getEvents();

        updateStats(result.items, result.live);
        renderPoints(result.items);
        renderEvents(result.items);

        const chosen = result.items.find(item => item.id === selectedId);
        if (chosen) selectEvent(chosen);
        else if (result.items.length) selectEvent(result.items[0]);

        const refresh = $("radarRefresh");
        if (refresh) {
            refresh.title = tr("refresh");
            refresh.setAttribute("aria-label", tr("refresh"));
        }

        const pauseButton = $("radarPause");
        if (pauseButton) {
            pauseButton.title = paused ? tr("resume") : tr("pause");
            pauseButton.setAttribute("aria-label", pauseButton.title);
        }
    }

    $("radarFilter")?.addEventListener("change", render);
    window.renderRadar = render;
    render();

    window.addEventListener("cg:radar-update", render);
    window.addEventListener("cg:lang-change", render);
    window.addEventListener("cg:reset-all", () => {
        selectedId = null;
        render();
    });
})();

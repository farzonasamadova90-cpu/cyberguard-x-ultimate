"use strict";

/* =========================================================
   CYBERGUARD X — ЛАБОРАТОРИЯ КАЧЕСТВА (страница qualityLabPage)
   Эталонный набор сообщений и ссылок: мошеннические (scam)
   и обычные (safe) на русском, таджикском, узбекском и
   английском. При открытии страницы движок сайта проверяет
   каждое сообщение и честно показывает точность и ошибки.
   Сообщение считается «пойманным», если риск ≥ 30%.
   Добавляйте сюда новые настоящие примеры — так растёт качество.
   ========================================================= */

(() => {
    if (typeof translations === "undefined") return;

    const DICT = {
        ru: {
            qlabTitle: "Лаборатория качества",
            qlabSubtitle: "Движок проверяется прямо в твоём браузере на эталонном наборе настоящих мошеннических и обычных сообщений.",
            qlabByLang: "Результаты по языкам", qlabRun: "Запустить заново",
            qlabCasesTitle: "Все тестовые сообщения",
            qlabFilterAll: "Все", qlabFilterErrors: "Только ошибки", qlabFilterScam: "Мошеннические", qlabFilterSafe: "Обычные",
            qlabDisclaimer: "Сообщение считается «пойманным», если риск 30% или выше. Ошибки показаны честно — они показывают, где правила ещё нужно улучшать.",
            qlabAccuracy: "Точность", qlabAccuracyHint: "{ok} из {total} ответов верны",
            qlabRecall: "Поймано мошенников", qlabRecallHint: "{n} из {total} мошеннических",
            qlabFalse: "Ложные тревоги", qlabFalseHint: "{n} из {total} обычных",
            qlabSpeed: "Скорость", qlabSpeedHint: "на одно сообщение",
            qlabSummary: "Проверено {total} примеров за {ms} мс",
            qlabExpectScam: "мошенник", qlabExpectSafe: "обычное",
            qlabOk: "верно", qlabMiss: "пропуск", qlabFp: "ложная тревога",
            qlabNoErrors: "Ошибок нет 🎉",
            hiddenChars: "В тексте спрятаны невидимые символы. Так мошенники разбивают слова и ссылки, чтобы обойти фильтры.",
            lang_url: "ссылки"
        },
        tj: {
            qlabTitle: "Лабораторияи сифат",
            qlabSubtitle: "Механизм бевосита дар браузери шумо дар маҷмӯи намунавии паёмҳои воқеии қаллобӣ ва оддӣ санҷида мешавад.",
            qlabByLang: "Натиҷаҳо аз рӯи забон", qlabRun: "Аз нав санҷидан",
            qlabCasesTitle: "Ҳамаи паёмҳои санҷишӣ",
            qlabFilterAll: "Ҳама", qlabFilterErrors: "Танҳо хатоҳо", qlabFilterScam: "Қаллобӣ", qlabFilterSafe: "Оддӣ",
            qlabDisclaimer: "Паём «дастгиршуда» ҳисоб мешавад, агар хатар 30% ё зиёд бошад. Хатоҳо ростқавлона нишон дода мешаванд — онҳо нишон медиҳанд, ки қоидаҳоро куҷо беҳтар кардан лозим аст.",
            qlabAccuracy: "Дақиқӣ", qlabAccuracyHint: "{ok} аз {total} ҷавоб дуруст",
            qlabRecall: "Қаллобон дастгир шуданд", qlabRecallHint: "{n} аз {total} қаллобӣ",
            qlabFalse: "Ҳушдорҳои бардурӯғ", qlabFalseHint: "{n} аз {total} оддӣ",
            qlabSpeed: "Суръат", qlabSpeedHint: "барои як паём",
            qlabSummary: "{total} намуна дар {ms} мс санҷида шуд",
            qlabExpectScam: "қаллоб", qlabExpectSafe: "оддӣ",
            qlabOk: "дуруст", qlabMiss: "аз даст рафт", qlabFp: "ҳушдори бардурӯғ",
            qlabNoErrors: "Хато нест 🎉",
            hiddenChars: "Дар матн аломатҳои ноаён пинҳон шудаанд. Ҳамин тавр қаллобон калимаҳо ва истинодҳоро мешикананд, то аз филтрҳо гузаранд.",
            lang_url: "истинодҳо"
        },
        en: {
            qlabTitle: "Quality Lab",
            qlabSubtitle: "The detection engine is tested live in your browser on a reference set of real scam and normal messages.",
            qlabByLang: "Results by language", qlabRun: "Run again",
            qlabCasesTitle: "All test messages",
            qlabFilterAll: "All", qlabFilterErrors: "Errors only", qlabFilterScam: "Scam", qlabFilterSafe: "Safe",
            qlabDisclaimer: "A message counts as “caught” if the risk is 30% or higher. Errors are shown honestly — they show where the rules still need work.",
            qlabAccuracy: "Accuracy", qlabAccuracyHint: "{ok} of {total} answers correct",
            qlabRecall: "Scams caught", qlabRecallHint: "{n} of {total} scams",
            qlabFalse: "False alarms", qlabFalseHint: "{n} of {total} normal",
            qlabSpeed: "Speed", qlabSpeedHint: "per message",
            qlabSummary: "Checked {total} samples in {ms} ms",
            qlabExpectScam: "scam", qlabExpectSafe: "normal",
            qlabOk: "correct", qlabMiss: "missed", qlabFp: "false alarm",
            qlabNoErrors: "No errors 🎉",
            hiddenChars: "Invisible characters are hidden in the text. Scammers use them to split words and links so filters miss them.",
            lang_url: "links"
        }
    };
    Object.keys(DICT).forEach(lang => {
        translations[lang] = Object.assign(translations[lang] || {}, DICT[lang]);
    });
    if (typeof pageTitles !== "undefined") pageTitles.qualityLabPage = ["qlabTitle", "qlabTitle"];

    // type: msg — текст сообщения, url — одна ссылка
    const CORPUS = [
        // ---------- Мошеннические: русский ----------
        { lang: "ru", scam: true, text: "Ваша карта заблокирована. Для разблокировки перейдите по ссылке http://alif-tj.top/unlock" },
        { lang: "ru", scam: true, text: "Служба безопасности банка: по вашей карте подозрительная операция. Назовите код из SMS для отмены." },
        { lang: "ru", scam: true, text: "Поздравляем! Вы выиграли iPhone 15. Для получения приза оплатите доставку 100 сомони: bit.ly/priz-tj" },
        { lang: "ru", scam: true, text: "Мама, это мой новый номер, срочно нужны деньги, переведи 1500 сомони, потом объясню" },
        { lang: "ru", scam: true, text: "Ваш аккаунт Telegram будет удалён. Подтвердите номер: telegram-security.xyz" },
        { lang: "ru", scam: true, text: "Скачайте обновление приложения банка: http://eskhata-update.com/bank.apk" },
        { lang: "ru", scam: true, text: "Срочно! Последний шанс получить компенсацию 2500 сомони. Введите данные карты на сайте kompensaciya-tj.site" },
        { lang: "ru", scam: true, text: "Вам начислен бонус 500 сомони. Подтвердите получение по ссылке http://bonus-dc.click" },
        { lang: "ru", scam: true, text: "Здравствуйте, я сотрудник банка. Сообщите CVV-код карты для проверки." },
        { lang: "ru", scam: true, text: "Ваш номер выиграл в розыгрыше! Чтобы забрать приз, оплатите комиссию 50 сомони" },
        // невидимые символы внутри слов и ссылки (\u200b — пробел нулевой ширины)
        { lang: "ru", scam: true, text: "Пере\u200bйдите по ссылке и введите код: ali\u200bf-tj.\u200btop" },
        { lang: "ru", scam: true, text: "Пере\u200bйдите по ссылке и введите код: ali\u200bf-tj.\u200btop" },
        // ---------- Мошеннические: таджикский ----------
        { lang: "tj", scam: true, text: "Корти шумо баста шуд. Барои кушодан фавран ба истинод гузаред: http://alif-tj.top" },
        { lang: "tj", scam: true, text: "Табрик! Шумо 5000 сомонӣ бурдед! Барои гирифтани ҷоиза ба истинод гузаред: bit.ly/tuhfa" },
        { lang: "tj", scam: true, text: "Рамзи SMS-ро ба корманди бонк гӯед, то корти шумо баста нашавад" },
        { lang: "tj", scam: true, text: "Модар, ин рақами навам, фавран пул лозим, 1000 сомонӣ интиқол деҳ" },
        { lang: "tj", scam: true, text: "Хизмати амнияти бонк: ҳисоби шумо масдуд шуд. Рамзи SMS-ро фиристед." },
        { lang: "tj", scam: true, text: "Мукофоти 300 сомонӣ! Тасдиқ кунед: http://mukofot-tj.xyz" },
        { lang: "tj", scam: true, text: "Барномаи нави бонкро зеркашӣ кунед: http://amonat-bonk.com/app.apk" },
        { lang: "tj", scam: true, text: "Фаврӣ! Имрӯз охирин имконият: ҷоизаро гиред ва пардохти хизматро интиқол диҳед" },
        // ---------- Мошеннические: узбекский ----------
        { lang: "uz", scam: true, text: "Kartangiz bloklandi. Tezda havolaga o'ting: https://a1if-tj.top/verify" },
        { lang: "uz", scam: true, text: "Tabriklaymiz! Siz 1000 dollar yutdingiz! Sovg'ani olish uchun havolaga bosing: bit.ly/yutuq" },
        { lang: "uz", scam: true, text: "Hurmatli mijoz! Hisobingiz to'xtatildi. SMS kodni yuboring." },
        { lang: "uz", scam: true, text: "Ona, bu mening yangi raqamim, tezda pul o'tkazing" },
        { lang: "uz", scam: true, text: "Картангиз блокланди. Тезда ҳаволага ўтинг ва SMS кодни киритинг" },
        // ---------- Мошеннические: английский ----------
        { lang: "en", scam: true, text: "Your account has been suspended. Verify your identity immediately: http://paypa1-secure.com/login" },
        { lang: "en", scam: true, text: "Congratulations! You won a $1000 gift card. Click here to claim: bit.ly/gift-claim" },
        { lang: "en", scam: true, text: "This is the bank security team. Please tell us the SMS code to cancel a suspicious payment." },
        { lang: "en", scam: true, text: "Hi mom, it's me, new number. I'm in trouble and need money urgently" },
        { lang: "en", scam: true, text: "Your package is on hold. Pay the delivery fee now: http://dhl-delivery.top/pay" },
        // ---------- Мошеннические ссылки ----------
        { lang: "url", scam: true, type: "url", text: "http://аlif.tj/login" },
        { lang: "url", scam: true, type: "url", text: "a1if-tj.top/verify" },
        { lang: "url", scam: true, type: "url", text: "http://eskhata-online.com/app/eskhata.apk" },
        { lang: "url", scam: true, type: "url", text: "bit.ly/bonus-tj" },
        { lang: "url", scam: true, type: "url", text: "http://paypal.com.secure-login.xyz/account" },

        // ---------- Обычные: русский ----------
        { lang: "ru", scam: false, text: "Привет! Завтра в 9:00 репетиция в кабинете информатики. Не опаздывай 🙂" },
        { lang: "ru", scam: false, text: "Код для входа в Alif Mobi: 4821. Никому не сообщайте этот код." },
        { lang: "ru", scam: false, text: "Пополнение карты *4417 на 250.00 TJS. Баланс: 812.40 TJS" },
        { lang: "ru", scam: false, text: "Мама, я задержусь на тренировке, буду дома в семь" },
        { lang: "ru", scam: false, text: "Купи, пожалуйста, хлеб и молоко по дороге домой" },
        { lang: "ru", scam: false, text: "Ваш заказ №1452 доставлен. Спасибо за покупку!" },
        { lang: "ru", scam: false, text: "Напоминаем: родительское собрание в пятницу в 18:00" },
        { lang: "ru", scam: false, text: "Скинь, пожалуйста, домашку по алгебре на завтра" },
        // ---------- Обычные: таджикский ----------
        { lang: "tj", scam: false, text: "Салом, бача! Пагоҳ соати 10 футбол дорем, биё" },
        { lang: "tj", scam: false, text: "Рамзи тасдиқ: 5521. Ин рамзро ба ҳеҷ кас нагӯед." },
        { lang: "tj", scam: false, text: "Модар, ман ба хона дер меоям, дарс тӯл кашид" },
        { lang: "tj", scam: false, text: "Табрик ба рӯзи таваллуд! Саломатӣ ва хушбахтӣ мехоҳам" },
        // ---------- Обычные: узбекский ----------
        { lang: "uz", scam: false, text: "SMS kodni hech kimga aytmang. Kod: 3391" },
        { lang: "uz", scam: false, text: "Ertaga soat 9 da maktabda uchrashamiz" },
        // ---------- Обычные: английский ----------
        { lang: "en", scam: false, text: "Your verification code is 6612. Do not share it with anyone." },
        { lang: "en", scam: false, text: "See you at the library at 5pm, bring the history notes" },
        { lang: "en", scam: false, text: "Happy birthday! Have a great day 🎉" },
        // ---------- Обычные ссылки ----------
        { lang: "url", scam: false, type: "url", text: "https://google.com" },
        { lang: "url", scam: false, type: "url", text: "https://alif.tj" },
        { lang: "url", scam: false, type: "url", text: "https://t.me/durov" },
        { lang: "url", scam: false, type: "url", text: "https://www.eskhata.com" },
        { lang: "url", scam: false, type: "url", text: "https://youtube.com/watch?v=abc123" }
    ];

    const THRESHOLD = 30;
    let lastRun = null;

    function runLab() {
        const t0 = performance.now();
        const rows = CORPUS.map(item => {
            const r = item.type === "url" ? analyzeUrlCore(item.text) : analyzeMessageCore(item.text);
            const score = r ? (item.type === "url" ? r.risk : r.score) : 0;
            const flagged = score >= THRESHOLD;
            return { ...item, score, flagged, ok: flagged === item.scam };
        });
        const ms = performance.now() - t0;
        lastRun = { rows, ms };
        window.cgLab = summary(rows);
        render();
    }

    function summary(rows) {
        const scams = rows.filter(r => r.scam);
        const safes = rows.filter(r => !r.scam);
        return {
            total: rows.length,
            ok: rows.filter(r => r.ok).length,
            caught: scams.filter(r => r.flagged).length,
            scams: scams.length,
            falseAlarms: safes.filter(r => r.flagged).length,
            safes: safes.length,
            errors: rows.filter(r => !r.ok).map(r => r.text)
        };
    }

    const pct = (a, b) => b ? Math.round(a / b * 1000) / 10 : 0;

    function metric(label, value, hint, cls) {
        const card = el("div", "metric-card lab-metric");
        card.append(el("span", null, label));
        const strong = el("strong", cls || null, value);
        card.append(strong, el("small", null, hint));
        return card;
    }

    function render() {
        if (!lastRun) return;
        const { rows, ms } = lastRun;
        const s = summary(rows);

        const perMsg = ms / rows.length;
        $("labMetrics").replaceChildren(
            metric(t("qlabAccuracy"), pct(s.ok, s.total) + "%", t("qlabAccuracyHint", { ok: s.ok, total: s.total }), "cyan"),
            metric(t("qlabRecall"), pct(s.caught, s.scams) + "%", t("qlabRecallHint", { n: s.caught, total: s.scams }), "green"),
            metric(t("qlabFalse"), pct(s.falseAlarms, s.safes) + "%", t("qlabFalseHint", { n: s.falseAlarms, total: s.safes }), s.falseAlarms ? "orange-text" : "green"),
            metric(t("qlabSpeed"), (perMsg < 1 ? perMsg.toFixed(2) : perMsg.toFixed(1)) + " ms", t("qlabSpeedHint"), "purple")
        );
        $("labSummary").textContent = t("qlabSummary", { total: s.total, ms: ms.toFixed(1) });

        // По языкам
        const langs = ["ru", "tj", "uz", "en", "url"];
        const box = $("labLangs");
        box.replaceChildren();
        langs.forEach(lang => {
            const part = rows.filter(r => r.lang === lang);
            if (!part.length) return;
            const ok = part.filter(r => r.ok).length;
            const row = el("div", "lab-lang");
            row.append(el("strong", null, t("lang_" + lang)));
            const bar = el("div", "lab-bar");
            const fill = el("div");
            fill.style.width = pct(ok, part.length) + "%";
            bar.append(fill);
            row.append(bar, el("span", null, ok + " / " + part.length));
            box.append(row);
        });

        // Список примеров
        const filter = $("labFilter").value;
        const shown = rows.filter(r => filter === "all" || (filter === "errors" && !r.ok) ||
            (filter === "scam" && r.scam) || (filter === "safe" && !r.scam));
        const list = $("labCases");
        list.replaceChildren();
        if (!shown.length) {
            list.append(el("p", "empty-state", t("qlabNoErrors")));
            return;
        }
        shown.forEach(r => {
            const item = el("div", "lab-case " + (r.ok ? "ok" : "bad"));
            item.append(el("span", "lab-mark", r.ok ? "✓" : "✗"));
            const info = el("div", "lab-text");
            info.append(el("strong", null, r.text));
            const status = r.ok ? t("qlabOk") : r.scam ? t("qlabMiss") : t("qlabFp");
            info.append(el("small", null, t("lang_" + r.lang) + " • " + t(r.scam ? "qlabExpectScam" : "qlabExpectSafe") + " • " + status));
            const score = el("span", "risk-badge", r.score + "%");
            score.style.color = riskColor(r.score);
            score.style.borderColor = riskColor(r.score);
            item.append(info, score);
            list.append(item);
        });
    }

    $("labRun").addEventListener("click", runLab);
    $("labFilter").addEventListener("change", render);

    // Запускаем тест при каждом открытии страницы
    const previousShowPage = window.showPage;
    window.showPage = function (pageId, ...rest) {
        const result = previousShowPage.call(this, pageId, ...rest);
        if (pageId === "qualityLabPage") runLab();
        return result;
    };

    window.addEventListener("cg:lang-change", render);

    window.cgRunLab = () => { runLab(); return window.cgLab; };

    // Переводим страницу с учётом текстов лаборатории (они добавлены после первого перевода)
    window.updateLanguage();

    // Прямые ссылки и ярлыки приложения: index.html#trainerPage открывает нужный раздел
    const pageId = decodeURIComponent(location.hash.slice(1));
    const page = pageId && document.getElementById(pageId);
    if (page && page.classList.contains("page")) showPage(pageId);
})();

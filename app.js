"use strict";
/* CYBERGUARD X — Ultimate Edition (v6.0 Core).
   Всё работает в браузере, без интернета и без сервера. */

const $ = id => document.getElementById(id);

const store = {
    get(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (raw === null) return fallback;
            const value = JSON.parse(raw);
            return value === null || value === undefined ? fallback : value;
        } catch {
            return fallback;
        }
    },
    set(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* хранилище недоступно */ }
    },
    getString(key) {
        try { return localStorage.getItem(key); } catch { return null; }
    },
    setString(key, value) {
        try { localStorage.setItem(key, value); } catch { /* хранилище недоступно */ }
    },
    // Удаляет весь прогресс (все ключи cg_*), но оставляет настройки: язык, тему и звук.
    // Раньше список ключей был зашит вручную, и новые разделы (тренажёр, Wi-Fi)
    // после «сброса» и перезагрузки возвращали старые результаты.
    clearAll() {
        const keep = new Set(["cg_language", "cg_theme", "cg_sound"]);
        try {
            Object.keys(localStorage)
                .filter(k => k.startsWith("cg_") && !keep.has(k))
                .forEach(k => localStorage.removeItem(k));
        } catch { /* игнорируем */ }
    }
};

const LANGS = ["ru", "tj", "en"];
function initialLanguage() {
    const saved = store.getString("cg_language");
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.language || "").toLowerCase();
    if (nav.startsWith("tg")) return "tj";
    if (nav.startsWith("en")) return "en";
    return "ru";
}

let language = initialLanguage();
let scanHistory = asArray(store.get("cg_history", []));
let scanCount = asNumber(store.get("cg_scan_count", 0));
let threatCount = asNumber(store.get("cg_threat_count", 0));
let quizScore = asNumber(store.get("cg_quiz_score", 0));
let quizBest = asNumber(store.get("cg_quiz_best", 0));
let activityLog = asArray(store.get("cg_log", []));

function asArray(v) { return Array.isArray(v) ? v : []; }
function asNumber(v) { const n = Number(v); return Number.isFinite(n) && n >= 0 ? n : 0; }

/* ============================================================
   ПЕРЕВОДЫ: ru — русский, tj — тоҷикӣ, en — English
   ============================================================ */
const translations = {
    en: {
        workspace: "WORKSPACE", dashboard: "Dashboard", scanner: "Smart Scanner",
        radar: "Threat Radar", fortress: "Digital Fortress",
        phishing: "Phishing Detector", academy: "Cyber Academy",
        assistant: "Cyber Assistant", systemOnline: "System online",
        themeLight: "Light",
        themeDark: "Dark",
        localMode: "Local offline mode", securityOverview: "Security Overview",
        protectedSession: "Protected local session", welcomeLabel: "CYBER SECURITY CENTER",
        welcomeTitle: "Your digital world, protected.",
        welcomeText: "Explore your security tools, test your reflexes against live scam simulations, and earn your Cyber Defender certificate.",
        startScan: "Start a scan →", securityMetrics: "Security metrics",
        localStatistics: "Local browser statistics", resetProgress: "Reset all data",
        resetConfirm: "Reset all statistics, XP, badges, scan history, checklists and quiz progress?",
        totalScans: "Total checks", urlChecks: "Links, messages and payments checked",
        suspiciousSignals: "Suspicious signals", flaggedChecks: "Checks with warning signals",
        academyProgress: "Academy progress", quizCompletion: "Best quiz result",
        securityTools: "Security tools", availableModules: "Available modules",
        activityOverview: "Activity overview", lastSevenDays: "Checks over the last 7 days",
        legendChecks: "Checks", legendRisky: "With warnings",
        chartEmpty: "No checks yet — try the scanner", quickActions: "Quick actions",
        chooseTool: "Choose a security tool", checkUrl: "Check a URL",
        checkMessage: "Check a message", passwordCheck: "Password check",
        learnSecurity: "Learn security", recentActivity: "Recent activity",
        recentActivityDescription: "Your latest local checks",
        actUrl: "Link check", actMsg: "Message check", actQuiz: "Quiz completed",

        scannerTitle: "Smart Scanner",
        scannerSubtitle: "Analyze a website address using local checks.",
        urlAnalysis: "URL security analysis",
        urlAnalysisText: "Enter a website address to check for suspicious characteristics.",
        urlPlaceholder: "https://example.com", analyze: "Analyze URL", examples: "Examples:",
        scannerDisclaimer: "This tool uses local heuristics. It does not visit websites or verify their actual safety.",
        scanHistory: "Scan history", clearHistory: "Clear history",
        openInScanner: "Open in Smart Scanner →",

        radarTitle: "Threat Radar", radarSubtitle: "Threats found in your link, message, messenger and payment checks.",
        radarActive: "SYSTEM ACTIVE", globalRadar: "THREAT RADAR",
        demoMode: "DEMO MODE", radarLive: "LIVE · YOUR CHECKS",
        critical: "Critical", high: "High", medium: "Medium", low: "Low",
        radarDisclaimer: "Points are your own risky checks. When there are none, illustrative demo signals are shown.",
        totalSignals: "Total signals", criticalThreats: "Critical",
        highThreats: "High risk", mediumThreats: "Medium risk",
        demoSignals: "Threats found", criticalLevel: "Critical level",
        highLevel: "High level", mediumLevel: "Medium level",
        detectedEvents: "Detected signals",
        radarNoteDemo: "No threats in your checks yet — demo signals are shown.",
        radarNoteLive: "Threats found in your checks, newest first",
        filterAll: "All levels", filterCritical: "Critical",
        filterHigh: "High", filterMedium: "Medium", filterLow: "Low",
        eventLink: "Link", eventMessage: "Message", noEvents: "Nothing at this level.",

        fortressTitle: "Digital Fortress",
        fortressSubtitle: "Learn the basics of account protection.",
        passwordAnalyzer: "Password strength estimator",
        passwordAnalyzerText: "Use a fictional sample password to see how the estimator works.",
        passwordPlaceholder: "Enter a sample password",
        passwordEmpty: "Enter a sample password to begin.",
        passwordDisclaimer: "Never enter or share your real password here. This is a local educational estimator.",
        show: "Show", hide: "Hide",
        genPassphrase: "✨ Generate strong passphrase",
        copyBtn: "📋 Copy", copiedBtn: "✓ Copied!",
        exportMemo: "↓ Download memo (.txt)",
        exportReport: "📊 Security Report (PNG)",
        qrUploadBtn: "📷 Scan QR-code image",
        qrNotSupported: "Browser QR detector unavailable — paste the link manually.",
        qrNotFound: "No QR code found in this image.",
        qrDecoded: "QR decoded: {data}",
        atkOnline: "Online attack (100/sec)",
        atkGpu: "Offline GPU cluster (10B/sec)",
        atkSuper: "Supercomputer (1T/sec)",
        securityChecklist: "Security checklist", check1: "I use unique passwords for important accounts.",
        check2: "I enable two-factor authentication.",
        check3: "I install software updates.",
        check4: "I check links before opening them.",
        check5: "I keep backups of important files.",

        phishingTitle: "Phishing Detector",
        phishingSubtitle: "Checks SMS, messages and links in Russian, Tajik, Uzbek and English.",
        messageAnalyzer: "Message analyzer",
        messageAnalyzerText: "Paste an example message. Do not include private information.",
        messagePlaceholder: "Paste a sample message here...",
        analyzeMessage: "Analyze message",
        phishingDisclaimer: "This is a basic pattern checker, not a guarantee that a message is safe or fraudulent.",
        exBlocked: "card blocked", exRelative: "“Mom, new number”", exApk: "Fake bank app (.apk)", exNormal: "✓ Normal message",

        academyTitle: "Cyber Academy",
        academySubtitle: "Test your cybersecurity knowledge & earn your CyberGuard X learning certificate.",
        nextQuestion: "Next question →", quizRestart: "Try again ↻",
        questionLabel: "QUESTION", pointsLabel: "POINTS",

        assistantTitle: "Cyber Assistant",
        assistantSubtitle: "A local cybersecurity learning assistant.",
        assistantTag: "OFFLINE HELP",
        assistantOffline: "Offline knowledge base",
        chatPlaceholder: "Ask a cybersecurity question...",
        assistantDisclaimer: "This assistant uses a small local knowledge base. It is not a connected AI service.",
        qPassword: "Strong password?", qSms: "Bank asks for an SMS code",
        qTelegram: "Protect Telegram / WhatsApp", qSafeAcc: "“Safe account” & AnyDesk",
        qDeepfake: "AI Voice Clone / Deepfake",
        qApk: "App from a link (.apk)", qWifi: "Public Wi-Fi",

        footerText: "Educational cybersecurity demonstration platform",
        noActivity: "No activity yet. Try one of the tools.",
        noHistory: "No scans yet.",

        scanHigh: "Dangerous link",
        scanWarning: "Suspicious link",
        scanLow: "No obvious warning signs",
        scanInvalid: "Please enter a valid website address.",
        scanSignals: "Analysis signals",
        recommendation: "Recommendation",
        recommendationText: "Do not open this link and do not enter passwords or codes. Open the official website yourself.",
        recommendationSafe: "Basic checks found nothing obvious, but this does not prove the site is safe. Check the address before entering passwords.",
        riskLabel: "risk",
        secureProtocol: "HTTPS: the connection is encrypted (this alone doesn’t prove the site is honest).",
        noHttps: "The address does not use HTTPS.",
        ipAddress: "The address uses an IP address instead of a website name.",
        unusualLength: "The address is unusually long.",
        manySubdomains: "The address contains many subdomains.",
        suspiciousWords: "Bait words in the address: {words}",
        unusualSymbols: "The address contains unusual symbols or encoding.",
        sigOfficial: "Official website: {brand}",
        sigAt: "The address contains “@” — the real site is hidden after it.",
        sigHomoglyph: "Letters from another alphabet pretend to be Latin: {details}",
        sigMixedScript: "Mixed alphabets in one domain name — classic IDN spoofing trick.",
        sigRedirect: "Hidden redirect parameter points to another site: {target}",
        sigPunycode: "The address is encoded (xn--) — a common trick to fake well-known sites.",
        sigLookalike: "Looks like “{brand}”, but this is NOT the official site.",
        sigBrand: "Contains “{token}”, but the site does not belong to {brand}.",
        sigTld: "The “.{tld}” zone is often used by scammers.",
        sigShortener: "A short link hides the real address.",
        sigHyphens: "Many hyphens in the address.",
        sigFile: "The link downloads a program or archive ({ext}) — fake bank apps spread this way.",

        pw0: "Very weak sample password", pw1: "Weak sample password", pw2: "Moderate sample password",
        pw3: "Good sample password", pw4: "Strong sample password",
        pwCrackTime: "Time to crack (offline attack): {time}",
        pwInstant: "instantly", pwMillions: "millions of years",
        pwCommon: "One of the most popular passwords — it is checked first.",
        pwKeyboard: "Keyboard pattern: {p}",
        pwSequence: "Sequence: {p}",
        pwRepeat: "Repeated characters: {p}",
        pwYear: "Contains a year: {p}",
        pwWord: "Common word: {p}",
        pwShort: "Shorter than 12 characters.",
        pwPattern: "Typical scheme “Word + digits + symbol” — attackers try it first.",
        pwGoodLength: "Long password — length matters most!",
        pwOneClass: "Only one type of character.",
        passwordTip: "Use a long, unique passphrase and enable two-factor authentication.",

        messageEmpty: "Please enter a sample message.",
        msgDanger: "Dangerous — looks like fraud",
        msgSuspect: "Suspicious",
        msgSafe: "No fraud signs found",
        msgLang: "Message language: {lang}",
        msgFound: "What we found",
        msgLinks: "Links in the message",
        msgYourText: "Your message (dangerous words are highlighted)",
        adviceTitle: "What to do",
        messageTip: "No checker gives a 100% guarantee. Verify unexpected requests through the official website or app.",
        lang_ru: "Russian", lang_tj: "Tajik", lang_uz: "Uzbek", lang_en: "English",
        cat_block: "Scares you with a blocked card or account",
        cat_prize: "Promises a win, prize or payout",
        cat_secret: "Asks for an SMS code, password or card details",
        cat_code: "Mentions a code",
        cat_urgency: "Rushes you: “urgent”, “today only”",
        cat_money: "Asks you to send or pay money",
        cat_action: "Pushes you to open a link or install something",
        cat_impersonation: "Pretends to be a bank, security service or support",
        cat_relative: "Looks like the “relative with a new number” scam",
        combo_block_secret: "Classic scheme: “card blocked — tell us the code”",
        combo_impersonation_secret: "Classic scheme: “call from the bank — tell us the code”",
        combo_prize_money: "Scheme: “you won — pay a fee first”",
        combo_prize_action: "Scheme: “claim your prize via the link”",
        combo_relative_money: "Scheme: “relative in trouble — send money now”",
        safeHintOtp: "Looks like a normal SMS with a code: it warns you not to share it.",
        noFindings: "No suspicious words or links found.",

        quizCorrect: "Correct! Well done.",
        quizWrong: "Not quite.",
        quizFinished: "Quiz completed! Your score:",

        welcomeAssistant: "Hello! I can explain passwords, phishing, AI voice deepfakes, Telegram/WhatsApp protection, fake bank calls, AnyDesk, Wi-Fi and USB sticks. Tap a question below or type your own.",
        assistantDefault: "I can help with basic cybersecurity topics. Try asking about passwords, AI deepfakes, Telegram/WhatsApp protection, “safe accounts”, AnyDesk, SMS codes, .apk apps, Wi-Fi or USB sticks.",
        assistantPassword: "Use a unique, long password for every important account. A password manager can help, and two-factor authentication adds another layer of protection.",
        assistantPhishing: "Phishing messages often create urgency, request private information or include unexpected links. Verify the sender through an official channel.",
        assistantLinks: "Before opening a link, check the domain carefully. If a message is unexpected, navigate to the official website yourself instead of following its link.",
        assistant2fa: "Two-factor authentication adds a second verification step to your account. An authenticator app or security key can provide additional protection.",
        assistantUpdates: "Install updates from official sources. Updates often fix security problems and improve reliability.",
        assistantBackup: "Keep copies of important files in a separate, trusted location. Check that you can restore them.",
        assistantVirus: "Use reputable security software, install updates, and avoid unknown downloads. Be careful with unexpected attachments.",
        assistantSafe: "No basic checker can guarantee that a website or message is safe. Verify important requests independently.",
        assistantSms: "Never share an SMS code — not even with a “bank employee” or a “friend”. A bank never asks for it. Hang up and call the bank yourself.",
        assistantApk: "Install apps only from Google Play, App Store or the official website. .apk files from links in SMS or Telegram are often fake bank apps that steal codes.",
        assistantWifi: "On open Wi-Fi (cafés, stations) don’t log in to your bank or type passwords. Use mobile internet or a VPN.",
        assistantUsb: "A shortcut virus hides the folders on a USB stick and replaces them with shortcuts. Don’t open shortcuts on other people’s USB sticks; scan the stick with an antivirus.",
        assistantRelative: "If someone writes “it’s me, new number, I need money urgently”, call the person on their old number or ask something only they would know.",
        assistantMessenger: "To protect Telegram and WhatsApp, enable Two-Step Verification (Cloud Password / 6-digit PIN), hide your phone number, never share login codes or scan unknown QR codes, and regularly check Active Sessions / Linked Devices.",
        assistantPayment: "There is no such thing as a “safe” or “reserve” bank account, and banks never ask you to install AnyDesk, RustDesk or TeamViewer. Always verify incoming transfers inside your official bank app, never by SMS or screenshot.",
        assistantDeepfake: "AI can clone a voice from a 3-second audio clip. Set up a secret “family code word” with relatives, hang up, and call back on their known number if someone asks for urgent money.",

        event1: "Unusual login pattern (demo)",
        event2: "Suspicious link pattern (demo)",
        event3: "Software update reminder (demo)",
        event4: "Repeated access attempts (demo)",
        event5: "Unusual traffic pattern (demo)",
        event6: "Account protection notice (demo)",
        eventTime: "Illustrative event",

        quiz1: "What should you do with an unexpected message asking for your password?",
        quiz1a: "Reply with the password", quiz1b: "Verify through an official channel",
        quiz1c: "Forward it to everyone", quiz1d: "Ignore all security advice",
        quiz2: "What does HTTPS indicate?",
        quiz2a: "A secure connection to the site", quiz2b: "The site is always trustworthy",
        quiz2c: "The site has no ads", quiz2d: "The site is government-owned",
        quiz3: "What is two-factor authentication?",
        quiz3a: "Using two usernames", quiz3b: "A second verification step",
        quiz3c: "Changing your screen", quiz3d: "Using two browsers",
        quiz4: "What is a good password habit?",
        quiz4a: "Reusing one password everywhere", quiz4b: "Sharing passwords with friends",
        quiz4c: "Using unique long passwords", quiz4d: "Writing passwords in public",
        quiz5: "What should you do before opening an unexpected link?",
        quiz5a: "Check the sender and destination", quiz5b: "Open it immediately",
        quiz5c: "Send it to strangers", quiz5d: "Enter your account details",
        quiz6: "Someone calls, says they’re from your bank and asks for the SMS code. What do you do?",
        quiz6a: "Tell them the code — they’re the bank", quiz6b: "Hang up and call the bank yourself using the number on your card",
        quiz6c: "Tell them only half of the code", quiz6d: "Send your card details",
        quiz7: "You got a link to a “new bank app” — a file named bank.apk. What should you do?",
        quiz7a: "Download and install it", quiz7b: "Forward it to friends",
        quiz7c: "Don’t open it: install apps only from Google Play, App Store or the official website", quiz7d: "Install it and enter your password",
        quiz8: "Which address is most likely fake?",
        quiz8a: "https://accounts.google.com", quiz8b: "https://www.google.com",
        quiz8c: "https://g00gle-login.top", quiz8d: "https://mail.google.com",
        quiz9: "A message from an unknown number: “Mom, it’s me, new number, send money urgently”. What do you do?",
        quiz9a: "Send the money right away", quiz9b: "Call your child on the old number to check",
        quiz9c: "Send the SMS code", quiz9d: "Reply with your password",
        quiz10: "SPOT THE CATCH: Look at the SMS below. What is the main red flag?",
        quiz10Visual: "📩 Sender: +992 90 123-45-67\n«Dear client! Your Alif card is blocked. Confirm identity: https://аlif.tj/login»",
        quiz10a: "The message is polite", quiz10b: "Personal mobile sender + Cyrillic letter «а» in аlif.tj",
        quiz10c: "It uses HTTPS", quiz10d: "The word «client» is used",
        quiz11: "SPOT THE CATCH: A friend writes in Telegram: «Vote for my niece here: golosovanie-tj.top, enter phone and SMS code». What is happening?",
        quiz11Visual: "💬 Friend in Telegram:\n«Hi! Please vote for my niece in the contest: http://golosovanie-tj.top/vote — just enter your phone and SMS code!»",
        quiz11a: "A real children's contest", quiz11b: "Your friend's account was hacked to steal your Telegram via SMS code",
        quiz11c: "You will win a prize", quiz11d: "Entering SMS codes on voting sites is safe",
        answer1: "Verify unexpected requests through the official website or app.",
        answer2: "HTTPS encrypts the connection, but does not guarantee the site itself is trustworthy.",
        answer3: "It adds another verification step when signing in.",
        answer4: "Unique, long passwords reduce the impact of one account being compromised.",
        answer5: "Check the sender and domain. When unsure, visit the official site directly.",
        answer6: "A bank never asks for SMS codes. Call the bank yourself using its official number.",
        answer7: "Fake bank apps (.apk) steal passwords and codes. Install apps only from official stores.",
        answer8: "Digits instead of letters (o → 0), an extra word “login” and the odd “.top” zone are signs of a fake.",
        answer9: "Scammers pretend to be relatives. Always call back on the number you know.",
        answer10: "Banks don't send security alerts from regular phone numbers, and «а» in аlif.tj is a Cyrillic homoglyph!",
        answer11: "Fake voting sites steal your SMS login code to hijack your Telegram account. Never enter SMS codes on third-party sites!",
        clearConfirm: "Clear all local scan history?"
    },

    ru: {
        workspace: "РАБОЧАЯ ОБЛАСТЬ", dashboard: "Главная",
        scanner: "Умный сканер", radar: "Радар угроз",
        fortress: "Цифровая крепость", phishing: "Антифишинг",
        academy: "Киберакадемия", assistant: "Киберпомощник",
        systemOnline: "Система активна",
        themeLight: "Светлая",
        themeDark: "Тёмная", localMode: "Локальный офлайн-режим",
        securityOverview: "Обзор безопасности",
        protectedSession: "Защищённая локальная сессия",
        welcomeLabel: "ЦЕНТР КИБЕРБЕЗОПАСНОСТИ",
        welcomeTitle: "Твой цифровой мир под защитой.",
        welcomeText: "Изучай инструменты безопасности, проходи симулятор атак мошенников в реальном времени и получи сертификат Киберзащитника.",
        startScan: "Начать проверку →", securityMetrics: "Показатели безопасности",
        localStatistics: "Локальная статистика браузера", resetProgress: "Сбросить данные",
        resetConfirm: "Сбросить всю статистику, уровень, достижения, историю проверок, чек-листы и прогресс теста?",
        totalScans: "Всего проверок", urlChecks: "Ссылки, сообщения и платежи",
        suspiciousSignals: "Подозрительные сигналы",
        flaggedChecks: "Проверки с предупреждениями",
        academyProgress: "Прогресс академии",
        quizCompletion: "Лучший результат теста",
        securityTools: "Инструменты безопасности",
        availableModules: "Доступные модули",
        activityOverview: "Обзор активности",
        lastSevenDays: "Проверки за последние 7 дней", legendChecks: "Проверки", legendRisky: "С предупреждениями",
        chartEmpty: "Проверок пока нет — попробуй сканер",
        quickActions: "Быстрые действия",
        chooseTool: "Выбери инструмент", checkUrl: "Проверить ссылку",
        checkMessage: "Проверить сообщение", passwordCheck: "Проверить пароль",
        learnSecurity: "Изучать безопасность",
        recentActivity: "Последняя активность",
        recentActivityDescription: "Твои последние локальные проверки",
        actUrl: "Проверка ссылки", actMsg: "Проверка сообщения", actQuiz: "Тест пройден",

        scannerTitle: "Умный сканер",
        scannerSubtitle: "Анализ адреса сайта с помощью локальных проверок.",
        urlAnalysis: "Анализ безопасности URL",
        urlAnalysisText: "Введи адрес сайта, чтобы проверить подозрительные признаки.",
        urlPlaceholder: "https://example.com", analyze: "Проверить URL", examples: "Примеры:",
        scannerDisclaimer: "Инструмент использует локальные эвристики. Он не открывает сайты и не подтверждает их реальную безопасность.",
        scanHistory: "История проверок", clearHistory: "Очистить историю",
        openInScanner: "Открыть в Умном сканере →",

        radarTitle: "Радар угроз",
        radarSubtitle: "Угрозы из проверок ссылок, сообщений, мессенджеров и платежей.",
        radarActive: "СИСТЕМА АКТИВНА",
        globalRadar: "РАДАР УГРОЗ",
        demoMode: "ДЕМО-РЕЖИМ", radarLive: "ВАШИ ПРОВЕРКИ",
        critical: "Критический", high: "Высокий",
        medium: "Средний", low: "Низкий",
        radarDisclaimer: "Точки — это твои проверки с угрозами. Если их нет, показываются демонстрационные сигналы.",
        totalSignals: "Всего сигналов", criticalThreats: "Критические",
        highThreats: "Высокий риск", mediumThreats: "Средний риск",
        demoSignals: "Найдено угроз", criticalLevel: "Критический уровень",
        highLevel: "Высокий уровень", mediumLevel: "Средний уровень",
        detectedEvents: "Обнаруженные сигналы",
        radarNoteDemo: "В твоих проверках угроз пока нет — показаны демо-сигналы.",
        radarNoteLive: "Угрозы из твоих проверок, сначала новые",
        filterAll: "Все уровни", filterCritical: "Критический",
        filterHigh: "Высокий", filterMedium: "Средний", filterLow: "Низкий",
        eventLink: "Ссылка", eventMessage: "Сообщение", noEvents: "На этом уровне ничего нет.",

        fortressTitle: "Цифровая крепость",
        fortressSubtitle: "Изучи основы защиты аккаунтов.",
        passwordAnalyzer: "Оценка сложности пароля",
        passwordAnalyzerText: "Используй вымышленный пример, чтобы посмотреть, как работает оценка.",
        passwordPlaceholder: "Введи пример пароля",
        passwordEmpty: "Введи пример пароля для начала.",
        passwordDisclaimer: "Никогда не вводи здесь настоящий пароль. Это локальный учебный инструмент.",
        show: "Показать", hide: "Скрыть",
        genPassphrase: "✨ Сгенерировать надёжную фразу",
        copyBtn: "📋 Копировать", copiedBtn: "✓ Скопировано!",
        exportMemo: "↓ Скачать памятку (.txt)",
        exportReport: "📊 Отчёт безопасности (PNG)",
        qrUploadBtn: "📷 Сканировать QR-код с фото",
        qrNotSupported: "В этом браузере авто-распознавание QR недоступно — вставьте ссылку вручную.",
        qrNotFound: "QR-код на изображении не найден.",
        qrDecoded: "QR расшифрован: {data}",
        atkOnline: "Онлайн-подбор (100/сек)",
        atkGpu: "Видеокарта RTX (10 млрд/сек)",
        atkSuper: "Суперкомпьютер (1 трлн/сек)",
        securityChecklist: "Контрольный список безопасности",
        check1: "Я использую уникальные пароли для важных аккаунтов.",
        check2: "Я включаю двухфакторную аутентификацию.",
        check3: "Я устанавливаю обновления программ.",
        check4: "Я проверяю ссылки перед открытием.",
        check5: "Я создаю резервные копии важных файлов.",

        phishingTitle: "Антифишинг",
        phishingSubtitle: "Проверяет SMS, сообщения и ссылки на русском, таджикском, узбекском и английском.",
        messageAnalyzer: "Анализатор сообщений",
        messageAnalyzerText: "Вставь пример сообщения. Не добавляй личную информацию.",
        messagePlaceholder: "Вставь пример сообщения...",
        analyzeMessage: "Проверить сообщение",
        phishingDisclaimer: "Это простой анализатор шаблонов, а не гарантия безопасности или мошенничества.",
        exBlocked: "карта заблокирована", exRelative: "«Мама, новый номер»", exApk: "Поддельное приложение (.apk)", exNormal: "✓ Обычное сообщение",

        academyTitle: "Киберакадемия",
        academySubtitle: "Проверь свои знания кибербезопасности и получи именной сертификат CyberGuard X.",
        nextQuestion: "Следующий вопрос →", quizRestart: "Пройти ещё раз ↻",
        questionLabel: "ВОПРОС", pointsLabel: "БАЛЛОВ",

        assistantTitle: "Киберпомощник",
        assistantSubtitle: "Локальный помощник по изучению кибербезопасности.",
        assistantTag: "ОФЛАЙН-СПРАВКА",
        assistantOffline: "Локальная база знаний",
        chatPlaceholder: "Задай вопрос о кибербезопасности...",
        assistantDisclaimer: "Помощник использует небольшую локальную базу знаний. Это не подключённый ИИ-сервис.",
        qPassword: "Надёжный пароль?", qSms: "Банк просит код из SMS",
        qTelegram: "Защита Telegram / WhatsApp", qSafeAcc: "«Безопасный счёт» и AnyDesk",
        qDeepfake: "Дипфейк и клон голоса ИИ",
        qApk: "Приложение по ссылке (.apk)", qWifi: "Открытый Wi-Fi",

        footerText: "Учебная демонстрационная платформа кибербезопасности",
        noActivity: "Активности пока нет. Попробуй один из инструментов.",
        noHistory: "Проверок пока нет.",

        scanHigh: "Опасная ссылка",
        scanWarning: "Подозрительная ссылка",
        scanLow: "Явных признаков опасности нет",
        scanInvalid: "Введи корректный адрес сайта.",
        scanSignals: "Результаты анализа",
        recommendation: "Рекомендация",
        recommendationText: "Не открывай эту ссылку и не вводи пароли и коды. Зайди на официальный сайт сам.",
        recommendationSafe: "Простые проверки ничего явного не нашли, но это не доказывает безопасность сайта. Проверь адрес, прежде чем вводить пароль.",
        riskLabel: "риск",
        secureProtocol: "HTTPS: соединение зашифровано (но это ещё не значит, что сайт честный).",
        noHttps: "Адрес не использует HTTPS.",
        ipAddress: "Вместо названия сайта — IP-адрес.",
        unusualLength: "Адрес необычно длинный.",
        manySubdomains: "В адресе много поддоменов.",
        suspiciousWords: "Слова-приманки в адресе: {words}",
        unusualSymbols: "В адресе есть необычные символы или кодирование.",
        sigOfficial: "Официальный сайт: {brand}",
        sigAt: "В адресе есть «@» — настоящий сайт спрятан после него.",
        sigHomoglyph: "Буквы другого алфавита притворяются латинскими: {details}",
        sigMixedScript: "Смешаны разные алфавиты в одном домене — приём подделки IDN-адресов.",
        sigRedirect: "Скрытый редирект в параметре ссылки ведёт на другой сайт: {target}",
        sigPunycode: "Адрес закодирован (xn--) — частый приём для подделки известных сайтов.",
        sigLookalike: "Похоже на «{brand}», но это НЕ официальный сайт.",
        sigBrand: "В адресе есть «{token}», но сайт не принадлежит {brand}.",
        sigTld: "Доменная зона «.{tld}» часто используется мошенниками.",
        sigShortener: "Короткая ссылка прячет настоящий адрес.",
        sigHyphens: "Много дефисов в адресе.",
        sigFile: "Ссылка скачивает программу или архив ({ext}) — так распространяют поддельные приложения банков.",

        pw0: "Очень слабый пример пароля", pw1: "Слабый пример пароля", pw2: "Средний пример пароля",
        pw3: "Хороший пример пароля", pw4: "Сильный пример пароля",
        pwCrackTime: "Время взлома (офлайн-атака): {time}",
        pwInstant: "мгновенно", pwMillions: "миллионы лет",
        pwCommon: "Один из самых популярных паролей — его проверяют первым.",
        pwKeyboard: "Клавиатурный ряд: {p}",
        pwSequence: "Последовательность: {p}",
        pwRepeat: "Повтор символов: {p}",
        pwYear: "Год в пароле: {p}",
        pwWord: "Популярное слово: {p}",
        pwShort: "Короче 12 символов.",
        pwPattern: "Типичная схема «Слово + цифры + знак» — её подбирают первой.",
        pwGoodLength: "Длинный пароль — длина важнее всего!",
        pwOneClass: "Только один тип символов.",
        passwordTip: "Используй длинную уникальную фразу и включи двухфакторную аутентификацию.",

        messageEmpty: "Введи пример сообщения.",
        msgDanger: "Опасно — похоже на мошенничество",
        msgSuspect: "Подозрительно",
        msgSafe: "Признаков мошенничества не найдено",
        msgLang: "Язык сообщения: {lang}",
        msgFound: "Что найдено",
        msgLinks: "Ссылки в сообщении",
        msgYourText: "Твоё сообщение (опасные слова подсвечены)",
        adviceTitle: "Что делать",
        messageTip: "Ни одна проверка не даёт 100% гарантии. Проверяй неожиданные просьбы через официальный сайт или приложение.",
        lang_ru: "русский", lang_tj: "таджикский", lang_uz: "узбекский", lang_en: "английский",
        cat_block: "Пугают блокировкой карты или счёта",
        cat_prize: "Обещают выигрыш, приз или выплату",
        cat_secret: "Просят код из SMS, пароль или данные карты",
        cat_code: "Упоминают код",
        cat_urgency: "Торопят: «срочно», «только сегодня»",
        cat_money: "Просят перевести или оплатить деньги",
        cat_action: "Заставляют перейти по ссылке или установить программу",
        cat_impersonation: "Притворяются банком, службой безопасности или поддержкой",
        cat_relative: "Похоже на схему «родственник с нового номера»",
        combo_block_secret: "Классическая схема: «карта заблокирована — назовите код»",
        combo_impersonation_secret: "Классическая схема: «звонок из банка — назовите код»",
        combo_prize_money: "Схема: «вы выиграли — сначала оплатите комиссию»",
        combo_prize_action: "Схема: «заберите приз по ссылке»",
        combo_relative_money: "Схема: «родственник в беде — срочно переведи деньги»",
        safeHintOtp: "Похоже на обычное SMS с кодом: в нём предупреждают никому его не сообщать.",
        noFindings: "Подозрительных слов и ссылок не найдено.",

        quizCorrect: "Правильно! Отличная работа.",
        quizWrong: "Не совсем.",
        quizFinished: "Тест завершён! Твой результат:",

        welcomeAssistant: "Привет! Я могу объяснить темы паролей, фишинга, дипфейков голоса ИИ, защиты Telegram/WhatsApp, звонков «из банка», AnyDesk, кодов из SMS и флешек. Нажми вопрос ниже или напиши свой.",
        assistantDefault: "Я могу помочь с основами кибербезопасности. Спроси о паролях, дипфейках голоса, защите Telegram/WhatsApp, «безопасном счёте», AnyDesk, кодах из SMS, приложениях .apk или Wi-Fi.",
        assistantPassword: "Используй длинный уникальный пароль для каждого важного аккаунта. Менеджер паролей поможет, а двухфакторная аутентификация добавит ещё один уровень защиты.",
        assistantPhishing: "Фишинговые сообщения часто торопят, запрашивают личные данные или содержат неожиданные ссылки. Проверяй отправителя через официальный канал.",
        assistantLinks: "Перед открытием ссылки внимательно проверь домен. Если сообщение неожиданное, самостоятельно перейди на официальный сайт.",
        assistant2fa: "Двухфакторная аутентификация добавляет второй этап проверки при входе. Приложение-аутентификатор или ключ безопасности могут усилить защиту.",
        assistantUpdates: "Устанавливай обновления из официальных источников. Они часто исправляют проблемы безопасности.",
        assistantBackup: "Храни копии важных файлов в отдельном надёжном месте. Проверяй, что можешь восстановить их.",
        assistantVirus: "Используй надёжное защитное ПО, устанавливай обновления и избегай неизвестных загрузок и вложений.",
        assistantSafe: "Ни один простой анализатор не может гарантировать безопасность сайта или сообщения. Важные запросы нужно проверять независимо.",
        assistantSms: "Никому не сообщай код из SMS — даже «сотруднику банка» или «другу». Банк его никогда не спрашивает. Положи трубку и позвони в банк сам.",
        assistantApk: "Устанавливай приложения только из Google Play, App Store или с официального сайта. Файлы .apk из ссылок в SMS и Telegram часто оказываются поддельными приложениями банков, которые крадут коды.",
        assistantWifi: "В открытом Wi-Fi (кафе, вокзал) не заходи в банк и не вводи пароли. Используй мобильный интернет или VPN.",
        assistantUsb: "Вирус-ярлык прячет папки на флешке и подменяет их ярлыками. Не открывай ярлыки на чужих флешках и проверяй флешку антивирусом.",
        assistantRelative: "Если пишут «это я, новый номер, срочно нужны деньги» — позвони человеку на старый номер или спроси то, что знает только он.",
        assistantMessenger: "Чтобы защитить Telegram и WhatsApp: включи облачный пароль (двухшаговую проверку), скрой номер телефона, никому не пересылай коды входа, не сканируй чужие QR-коды и проверяй «Устройства» / «Связанные устройства».",
        assistantPayment: "Никаких «безопасных» или «резервных» счетов не существует, а банки никогда не просят ставить AnyDesk или RustDesk. Поступление денег всегда проверяй в самом приложении банка, а не по SMS или скриншоту.",
        assistantDeepfake: "ИИ способен подделать голос родного человека по 3-секундной записи из соцсетей. Придумайте с семьёй секретное «кодовое слово», положите трубку и перезвоните на обычный номер.",

        event1: "Необычный шаблон входа (демо)",
        event2: "Подозрительный шаблон ссылки (демо)",
        event3: "Напоминание об обновлении ПО (демо)",
        event4: "Повторные попытки доступа (демо)",
        event5: "Необычный шаблон трафика (демо)",
        event6: "Уведомление о защите аккаунта (демо)",
        eventTime: "Демонстрационное событие",

        quiz1: "Что делать, если неожиданное сообщение просит твой пароль?",
        quiz1a: "Ответить паролем", quiz1b: "Проверить через официальный канал",
        quiz1c: "Переслать всем", quiz1d: "Игнорировать советы по безопасности",
        quiz2: "Что означает HTTPS?",
        quiz2a: "Защищённое соединение с сайтом",
        quiz2b: "Сайт всегда заслуживает доверия",
        quiz2c: "На сайте нет рекламы", quiz2d: "Сайт принадлежит государству",
        quiz3: "Что такое двухфакторная аутентификация?",
        quiz3a: "Использование двух имён", quiz3b: "Второй этап проверки",
        quiz3c: "Изменение экрана", quiz3d: "Использование двух браузеров",
        quiz4: "Какая привычка полезна для паролей?",
        quiz4a: "Один пароль везде", quiz4b: "Делиться паролями с друзьями",
        quiz4c: "Использовать уникальные длинные пароли",
        quiz4d: "Публиковать пароли",
        quiz5: "Что делать перед открытием неожиданной ссылки?",
        quiz5a: "Проверить отправителя и адрес",
        quiz5b: "Открыть немедленно", quiz5c: "Отправить незнакомцам",
        quiz5d: "Ввести данные аккаунта",
        quiz6: "Тебе звонят, называют себя сотрудником банка и просят код из SMS. Что делать?",
        quiz6a: "Сказать код — они же из банка", quiz6b: "Положить трубку и самому позвонить в банк по номеру на карте",
        quiz6c: "Сказать только половину кода", quiz6d: "Отправить данные карты",
        quiz7: "Тебе прислали ссылку на «новое приложение банка» — файл bank.apk. Что делать?",
        quiz7a: "Скачать и установить", quiz7b: "Переслать друзьям",
        quiz7c: "Не открывать: ставить приложения только из Google Play, App Store или с официального сайта", quiz7d: "Установить и ввести пароль",
        quiz8: "Какой адрес, скорее всего, поддельный?",
        quiz8a: "https://accounts.google.com", quiz8b: "https://www.google.com",
        quiz8c: "https://g00gle-login.top", quiz8d: "https://mail.google.com",
        quiz9: "Сообщение с незнакомого номера: «Мама, это я, новый номер, срочно скинь деньги». Что делать?",
        quiz9a: "Сразу перевести деньги", quiz9b: "Позвонить ребёнку на старый номер и проверить",
        quiz9c: "Отправить код из SMS", quiz9d: "Ответить паролем",
        quiz10: "НАЙДИ ПОДВОХ: Посмотри на это SMS. В чём главная уловка мошенников?",
        quiz10Visual: "📩 Отправитель: +992 90 123-45-67\n«Уважаемый клиент! Ваша карта Алиф заблокирована. Подтвердите данные: https://аlif.tj/login»",
        quiz10a: "Вежливое обращение", quiz10b: "Обычный мобильный номер + кириллическая буква «а» в домене аlif.tj",
        quiz10c: "Наличие HTTPS", quiz10d: "Упоминание названия банка",
        quiz11: "НАЙДИ ПОДВОХ: Друг пишет в Telegram: «Проголосуй за племянницу: golosovanie-tj.top, введи номер и код из SMS». Что происходит?",
        quiz11Visual: "💬 Друг в Telegram:\n«Привет! Проголосуй за племянницу в конкурсе: http://golosovanie-tj.top/vote — введи телефон и код из SMS!»",
        quiz11a: "Настоящий детский конкурс", quiz11b: "Аккаунт друга взломали, чтобы украсть и твой Telegram через код из SMS",
        quiz11c: "За голосование дадут приз", quiz11d: "Вводить коды из SMS на сайтах голосований безопасно",
        answer1: "Проверяй неожиданные запросы через официальный сайт или приложение.",
        answer2: "HTTPS шифрует соединение, но не гарантирует надёжность самого сайта.",
        answer3: "Он добавляет ещё один этап проверки при входе.",
        answer4: "Уникальные длинные пароли уменьшают последствия взлома одного аккаунта.",
        answer5: "Проверь отправителя и домен. Если сомневаешься, перейди на официальный сайт самостоятельно.",
        answer6: "Банк никогда не просит код из SMS. Звони в банк сам по официальному номеру.",
        answer7: "Поддельные приложения банков (.apk) крадут пароли и коды. Устанавливай приложения только из официальных магазинов.",
        answer8: "Цифры вместо букв (o → 0), лишнее слово «login» и странная зона «.top» — признаки подделки.",
        answer9: "Мошенники притворяются родственниками. Всегда перезванивай на знакомый номер.",
        answer10: "Банки не рассылают предупреждения с обычных мобильных номеров, а первая буква «а» в аlif.tj — кириллическая!",
        answer11: "Поддельные сайты голосований выманивают код входа и угоняют аккаунт Telegram. Никогда не вводи коды из SMS на сторонних сайтах!",
        clearConfirm: "Очистить всю локальную историю проверок?"
    },

    tj: {
        workspace: "ФАЗОИ КОРӢ", dashboard: "Саҳифаи асосӣ",
        scanner: "Сканери зирак", radar: "Радари таҳдидҳо",
        fortress: "Қалъаи рақамӣ", phishing: "Зиддифишинг",
        academy: "Академияи киберӣ", assistant: "Ёрдамчии киберӣ",
        systemOnline: "Система фаъол аст",
        themeLight: "Равшан",
        themeDark: "Торик", localMode: "Реҷаи офлайни маҳаллӣ",
        securityOverview: "Шарҳи амният",
        protectedSession: "Сессияи маҳаллии ҳифзшуда",
        welcomeLabel: "МАРКАЗИ АМНИЯТИ КИБЕРӢ",
        welcomeTitle: "Ҷаҳони рақамии шумо дар ҳифз аст.",
        welcomeText: "Абзорҳои амниятро омӯзед, симулятори ҳамлаҳои қаллобонро гузаред ва сертификати Муҳофизи киберӣ гиред.",
        startScan: "Санҷишро оғоз кунед →", securityMetrics: "Нишондиҳандаҳои амният",
        localStatistics: "Омори маҳаллии браузер", resetProgress: "Тоза кардани омор",
        resetConfirm: "Тамоми омор, сатҳ, дастовардҳо, таърихи санҷишҳо ва натиҷаҳои тест тоза карда шаванд?",
        totalScans: "Ҳамаи санҷишҳо", urlChecks: "Истинодҳо, паёмҳо ва пардохтҳо",
        suspiciousSignals: "Аломатҳои шубҳанок",
        flaggedChecks: "Санҷишҳо бо огоҳӣ",
        academyProgress: "Пешравии академия",
        quizCompletion: "Беҳтарин натиҷаи тест",
        securityTools: "Абзорҳои амният",
        availableModules: "Модулҳои дастрас",
        activityOverview: "Шарҳи фаъолият",
        lastSevenDays: "Санҷишҳо дар 7 рӯзи охир", legendChecks: "Санҷишҳо", legendRisky: "Бо огоҳӣ",
        chartEmpty: "Ҳоло санҷиш нест — сканерро санҷед",
        quickActions: "Амалҳои зуд",
        chooseTool: "Абзорро интихоб кунед", checkUrl: "Санҷиши истинод",
        checkMessage: "Санҷиши паём", passwordCheck: "Санҷиши парол",
        learnSecurity: "Омӯзиши амният",
        recentActivity: "Фаъолияти охирин",
        recentActivityDescription: "Санҷишҳои охирини шумо",
        actUrl: "Санҷиши истинод", actMsg: "Санҷиши паём", actQuiz: "Тест супорида шуд",

        scannerTitle: "Сканери зирак",
        scannerSubtitle: "Таҳлили суроғаи сайт бо санҷишҳои маҳаллӣ.",
        urlAnalysis: "Таҳлили амнияти истинод",
        urlAnalysisText: "Суроғаи сайтро ворид кунед, то аломатҳои шубҳанокро санҷем.",
        urlPlaceholder: "https://example.com", analyze: "Санҷидан", examples: "Намунаҳо:",
        scannerDisclaimer: "Абзор санҷишҳои маҳаллиро истифода мебарад. Он сайтро намекушояд ва бехатарии воқеии онро кафолат намедиҳад.",
        scanHistory: "Таърихи санҷишҳо", clearHistory: "Тоза кардани таърих",
        openInScanner: "Дар Сканери зирак кушодан →",

        radarTitle: "Радари таҳдидҳо",
        radarSubtitle: "Таҳдидҳо аз санҷиши истинодҳо, паёмҳо, мессенҷерҳо ва пардохтҳо.",
        radarActive: "СИСТЕМА ФАЪОЛ",
        globalRadar: "РАДАРИ ТАҲДИДҲО",
        demoMode: "РЕҶАИ НАМОИШӢ", radarLive: "САНҶИШҲОИ ШУМО",
        critical: "Критикӣ", high: "Баланд",
        medium: "Миёна", low: "Паст",
        radarDisclaimer: "Нуқтаҳо — санҷишҳои шумо бо таҳдид. Агар набошанд, сигналҳои намоишӣ нишон дода мешаванд.",
        totalSignals: "Ҳамаи сигналҳо", criticalThreats: "Критикӣ",
        highThreats: "Хатари баланд", mediumThreats: "Хатари миёна",
        demoSignals: "Таҳдидҳои ёфтшуда", criticalLevel: "Сатҳи критикӣ",
        highLevel: "Сатҳи баланд", mediumLevel: "Сатҳи миёна",
        detectedEvents: "Сигналҳои ошкоршуда",
        radarNoteDemo: "Дар санҷишҳои шумо ҳоло таҳдид нест — сигналҳои намоишӣ нишон дода шудаанд.",
        radarNoteLive: "Таҳдидҳо аз санҷишҳои шумо, аввал навтаринҳо",
        filterAll: "Ҳамаи сатҳҳо", filterCritical: "Критикӣ",
        filterHigh: "Баланд", filterMedium: "Миёна", filterLow: "Паст",
        eventLink: "Истинод", eventMessage: "Паём", noEvents: "Дар ин сатҳ чизе нест.",

        fortressTitle: "Қалъаи рақамӣ",
        fortressSubtitle: "Асосҳои ҳифзи ҳисобҳоро омӯзед.",
        passwordAnalyzer: "Арзёбии мустаҳкамии парол",
        passwordAnalyzerText: "Барои дидани кори арзёбӣ пароли сохтаро истифода баред.",
        passwordPlaceholder: "Намунаи паролро ворид кунед",
        passwordEmpty: "Барои оғоз намунаи паролро ворид кунед.",
        passwordDisclaimer: "Ҳеҷ гоҳ пароли воқеии худро ин ҷо ворид накунед. Ин абзори таълимии маҳаллӣ аст.",
        show: "Нишон додан", hide: "Пинҳон кардан",
        genPassphrase: "✨ Сохтани ибораи мустаҳкам",
        copyBtn: "📋 Нусха", copiedBtn: "✓ Нусха шуд!",
        exportMemo: "↓ Зеркашии ёддошт (.txt)",
        exportReport: "📊 Ҳисоботи амният (PNG)",
        qrUploadBtn: "📷 Скан кардани QR-код аз акс",
        qrNotSupported: "Дар ин браузер шинохти QR дастрас нест — истинодро дастӣ гузоред.",
        qrNotFound: "Дар ин акс QR-код ёфт нашуд.",
        qrDecoded: "QR кушода шуд: {data}",
        atkOnline: "Ҳамлаи онлайн (100/сон)",
        atkGpu: "Видеокорти RTX (10 млрд/сон)",
        atkSuper: "Суперкомпютер (1 трлн/сон)",
        securityChecklist: "Рӯйхати санҷиши амният",
        check1: "Ман барои ҳисобҳои муҳим паролҳои гуногун истифода мебарам.",
        check2: "Ман тасдиқи дуқадамаро фаъол мекунам.",
        check3: "Ман барномаҳоро мунтазам нав мекунам.",
        check4: "Ман истинодҳоро пеш аз кушодан месанҷам.",
        check5: "Ман аз файлҳои муҳим нусхаи эҳтиётӣ нигоҳ медорам.",

        phishingTitle: "Зиддифишинг",
        phishingSubtitle: "SMS, паёмҳо ва истинодҳоро ба забонҳои русӣ, тоҷикӣ, ӯзбекӣ ва англисӣ месанҷад.",
        messageAnalyzer: "Таҳлили паём",
        messageAnalyzerText: "Намунаи паёмро гузоред. Маълумоти шахсӣ илова накунед.",
        messagePlaceholder: "Намунаи паёмро ин ҷо гузоред...",
        analyzeMessage: "Санҷидани паём",
        phishingDisclaimer: "Ин санҷиши оддии қолабҳост ва бехатарӣ ё фиребро 100% кафолат намедиҳад.",
        exBlocked: "корт баста шуд", exRelative: "«Модар, рақами нав»", exApk: "Барномаи қалбакӣ (.apk)", exNormal: "✓ Паёми оддӣ",

        academyTitle: "Академияи киберӣ",
        academySubtitle: "Дониши худро дар бораи амнияти киберӣ санҷед ва сертификати CyberGuard X гиред.",
        nextQuestion: "Саволи навбатӣ →", quizRestart: "Аз нав супоридан ↻",
        questionLabel: "САВОЛ", pointsLabel: "ХОЛ",

        assistantTitle: "Ёрдамчии киберӣ",
        assistantSubtitle: "Ёрдамчии маҳаллӣ барои омӯзиши амнияти киберӣ.",
        assistantTag: "МАЪЛУМОТНОМАИ ОФЛАЙН",
        assistantOffline: "Пойгоҳи донишҳои маҳаллӣ",
        chatPlaceholder: "Дар бораи амнияти киберӣ савол диҳед...",
        assistantDisclaimer: "Ёрдамчӣ пойгоҳи хурди донишҳои маҳаллиро истифода мебарад. Ин хизмати зеҳни сунъӣ нест.",
        qPassword: "Пароли мустаҳкам?", qSms: "Бонк рамзи SMS-ро мепурсад",
        qTelegram: "Ҳимояи Telegram / WhatsApp", qSafeAcc: "«Ҳисоби бехатар» ва AnyDesk",
        qDeepfake: "Дипфейк ва овози сунъии AI",
        qApk: "Барнома аз истинод (.apk)", qWifi: "Wi-Fi-и кушод",

        footerText: "Платформаи таълимии намоишӣ оид ба амнияти киберӣ",
        noActivity: "Ҳоло фаъолият нест. Яке аз абзорҳоро санҷед.",
        noHistory: "Ҳоло санҷиш нест.",

        scanHigh: "Истиноди хатарнок",
        scanWarning: "Истиноди шубҳанок",
        scanLow: "Аломатҳои возеҳи хатар ёфт нашуд",
        scanInvalid: "Суроғаи дурусти сайтро ворид кунед.",
        scanSignals: "Натиҷаҳои таҳлил",
        recommendation: "Тавсия",
        recommendationText: "Ин истинодро накушоед ва парол ё рамз ворид накунед. Худатон ба сайти расмӣ равед.",
        recommendationSafe: "Санҷишҳои оддӣ чизи возеҳе наёфтанд, вале ин бехатарии сайтро исбот намекунад. Пеш аз ворид кардани парол суроғаро санҷед.",
        riskLabel: "хатар",
        secureProtocol: "HTTPS: пайваст рамзгузорӣ шудааст (вале ин ҳанӯз маънои боэътимод будани сайтро надорад).",
        noHttps: "Суроға HTTPS-ро истифода намебарад.",
        ipAddress: "Ба ҷои номи сайт IP-суроға истифода шудааст.",
        unusualLength: "Суроға ғайриоддӣ дароз аст.",
        manySubdomains: "Дар суроға зердоменҳо бисёранд.",
        suspiciousWords: "Калимаҳои фиребанда дар суроға: {words}",
        unusualSymbols: "Дар суроға аломатҳои ғайриоддӣ ё рамзгузорӣ ҳаст.",
        sigOfficial: "Сайти расмӣ: {brand}",
        sigAt: "Дар суроға «@» ҳаст — сайти воқеӣ пас аз он пинҳон аст.",
        sigHomoglyph: "Ҳарфҳои алифбои дигар худро лотинӣ вонамуд мекунанд: {details}",
        sigMixedScript: "Дар як домен алифбоҳои гуногун омехта шудаанд — усули қалбакисозии IDN.",
        sigRedirect: "Гузариши пинҳонӣ дар параметри истинод ба сайти дигар мебарад: {target}",
        sigPunycode: "Суроға рамзгузорӣ шудааст (xn--) — бо ин усул сайтҳои машҳурро қалбакӣ месозанд.",
        sigLookalike: "Ба «{brand}» монанд аст, вале ин сайти расмӣ НЕСТ.",
        sigBrand: "Дар суроға «{token}» ҳаст, вале сайт ба {brand} тааллуқ надорад.",
        sigTld: "Минтақаи «.{tld}»-ро қаллобон зиёд истифода мебаранд.",
        sigShortener: "Истиноди кӯтоҳ суроғаи воқеиро пинҳон мекунад.",
        sigHyphens: "Дар суроға дефисҳо бисёранд.",
        sigFile: "Истинод барнома ё бойгониро зеркашӣ мекунад ({ext}) — барномаҳои қалбакии бонкҳо ҳамин тавр паҳн мешаванд.",

        pw0: "Намунаи пароли хеле суст", pw1: "Намунаи пароли суст", pw2: "Намунаи пароли миёна",
        pw3: "Намунаи пароли хуб", pw4: "Намунаи пароли мустаҳкам",
        pwCrackTime: "Вақти шикастан (ҳамлаи офлайн): {time}",
        pwInstant: "фавран", pwMillions: "миллионҳо сол",
        pwCommon: "Яке аз паролҳои маъмултарин — онро аввал месанҷанд.",
        pwKeyboard: "Қатори клавиатура: {p}",
        pwSequence: "Пайдарпайӣ: {p}",
        pwRepeat: "Аломатҳои такрорӣ: {p}",
        pwYear: "Сол дар парол: {p}",
        pwWord: "Калимаи маъмул: {p}",
        pwShort: "Аз 12 аломат кӯтоҳтар.",
        pwPattern: "Нақшаи маъмули «Калима + рақам + аломат» — онро аввал интихоб мекунанд.",
        pwGoodLength: "Пароли дароз — дарозӣ аз ҳама муҳимтар аст!",
        pwOneClass: "Танҳо як навъи аломат.",
        passwordTip: "Ибораи дароз ва беназирро истифода баред ва тасдиқи дуқадамаро фаъол кунед.",

        messageEmpty: "Намунаи паёмро ворид кунед.",
        msgDanger: "Хатарнок — ба фиреб монанд аст",
        msgSuspect: "Шубҳанок",
        msgSafe: "Аломати фиреб ёфт нашуд",
        msgLang: "Забони паём: {lang}",
        msgFound: "Чӣ ёфт шуд",
        msgLinks: "Истинодҳо дар паём",
        msgYourText: "Паёми шумо (калимаҳои хатарнок ҷудо карда шудаанд)",
        adviceTitle: "Чӣ бояд кард",
        messageTip: "Ягон санҷиш 100% кафолат намедиҳад. Дархостҳои ногаҳониро тавассути сайт ё барномаи расмӣ санҷед.",
        lang_ru: "русӣ", lang_tj: "тоҷикӣ", lang_uz: "ӯзбекӣ", lang_en: "англисӣ",
        cat_block: "Бо баста шудани корт ё ҳисоб метарсонанд",
        cat_prize: "Бурд, ҷоиза ё пардохт ваъда медиҳанд",
        cat_secret: "Рамзи SMS, парол ё маълумоти кортро мепурсанд",
        cat_code: "Рамз зикр шудааст",
        cat_urgency: "Шитоб мекунонанд: «фаврӣ», «танҳо имрӯз»",
        cat_money: "Интиқол ё пардохти пулро мехоҳанд",
        cat_action: "Ба истинод гузаштан ё насби барномаро талаб мекунанд",
        cat_impersonation: "Худро бонк, хизмати амният ё дастгирӣ вонамуд мекунанд",
        cat_relative: "Ба нақшаи «хешованд аз рақами нав» монанд аст",
        combo_block_secret: "Нақшаи маъмул: «корт баста шуд — рамзро гӯед»",
        combo_impersonation_secret: "Нақшаи маъмул: «занг аз бонк — рамзро гӯед»",
        combo_prize_money: "Нақша: «шумо бурдед — аввал комиссияро пардохт кунед»",
        combo_prize_action: "Нақша: «ҷоизаро тавассути истинод гиред»",
        combo_relative_money: "Нақша: «хешованд дар мушкилот — фавран пул фирист»",
        safeHintOtp: "Ба SMS-и оддӣ бо рамз монанд аст: дар он огоҳ мекунанд, ки рамзро ба касе нагӯед.",
        noFindings: "Калима ва истиноди шубҳанок ёфт нашуд.",

        quizCorrect: "Дуруст! Офарин.",
        quizWrong: "Не он қадар.",
        quizFinished: "Тест анҷом ёфт! Натиҷаи шумо:",

        welcomeAssistant: "Салом! Ман метавонам дар бораи паролҳо, фишинг, дипфейки овози AI, ҳимояи Telegram/WhatsApp, зангҳои «аз бонк», AnyDesk, рамзҳои SMS ва флешкаҳо фаҳмонам. Саволи зеринро пахш кунед ё худатон нависед.",
        assistantDefault: "Ман дар мавзӯъҳои асосии амнияти киберӣ кӯмак мекунам. Дар бораи парол, дипфейки овоз, ҳимояи Telegram/WhatsApp, «ҳисоби бехатар», AnyDesk, рамзи SMS ё барномаҳои .apk пурсед.",
        assistantPassword: "Барои ҳар ҳисоби муҳим пароли дароз ва беназир истифода баред. Менеҷери паролҳо ёрӣ медиҳад ва тасдиқи дуқадама боз як қабати ҳифз илова мекунад.",
        assistantPhishing: "Паёмҳои фишингӣ аксар вақт шитоб мекунонанд, маълумоти шахсӣ мепурсанд ё истиноди ногаҳонӣ доранд. Фиристандаро тавассути канали расмӣ санҷед.",
        assistantLinks: "Пеш аз кушодани истинод доменро бодиққат санҷед. Агар паём ногаҳонӣ бошад, худатон ба сайти расмӣ равед.",
        assistant2fa: "Тасдиқи дуқадама ҳангоми воридшавӣ қадами дуюми санҷишро илова мекунад. Барномаи аутентификатор ё калиди амниятӣ ҳифзро мустаҳкам мекунад.",
        assistantUpdates: "Навсозиҳоро аз манбаъҳои расмӣ насб кунед. Онҳо аксар вақт мушкилоти амниятиро ислоҳ мекунанд.",
        assistantBackup: "Нусхаи файлҳои муҳимро дар ҷои алоҳида ва боэътимод нигоҳ доред. Санҷед, ки онҳоро барқарор карда метавонед.",
        assistantVirus: "Барномаи ҳифзии боэътимодро истифода баред, навсозиҳоро насб кунед ва файлу замимаҳои ношиносро накушоед.",
        assistantSafe: "Ягон санҷиши оддӣ бехатарии сайт ё паёмро кафолат дода наметавонад. Дархостҳои муҳимро мустақилона санҷед.",
        assistantSms: "Рамзи SMS-ро ба ҳеҷ кас нагӯед — ҳатто ба «корманди бонк» ё «дӯст». Бонк онро ҳеҷ гоҳ намепурсад. Гӯширо гузоред ва худатон ба бонк занг занед.",
        assistantApk: "Барномаҳоро танҳо аз Google Play, App Store ё сайти расмӣ насб кунед. Файлҳои .apk аз истинодҳо дар SMS ва Telegram аксар вақт барномаҳои қалбакии бонкҳо мебошанд, ки рамзҳоро медузданд.",
        assistantWifi: "Дар Wi-Fi-и кушод (қаҳвахона, вокзал) ба бонк ворид нашавед ва парол ворид накунед. Интернети мобилӣ ё VPN-ро истифода баред.",
        assistantUsb: "Вируси миёнбур папкаҳоро дар флешка пинҳон карда, ба ҷояшон миёнбур мегузорад. Миёнбурҳоро дар флешкаҳои бегона накушоед ва флешкаро бо антивирус санҷед.",
        assistantRelative: "Агар нависанд «ин манам, рақами нав, фавран пул лозим» — ба рақами кӯҳнаи он шахс занг занед ё чизеро пурсед, ки танҳо ӯ медонад.",
        assistantMessenger: "Барои ҳифзи Telegram ва WhatsApp: пароли абрӣ (тасдиқи дуқадама)-ро фаъол кунед, рақами телефонро пинҳон созед, рамзҳои воридшавиро нафиристед, QR-кодҳои ношиносро скан накунед ва «Дастгоҳҳо»-ро санҷед.",
        assistantPayment: "Ягон «ҳисоби бехатар» ё «эҳтиётӣ» вуҷуд надорад ва бонкҳо ҳеҷ гоҳ насби AnyDesk ё RustDesk-ро талаб намекунанд. Воридшавии пулро танҳо дар барномаи бонк санҷед, на аз рӯи SMS ё скриншот.",
        assistantDeepfake: "AI метавонад овози наздиконро аз сабти 3-сониягӣ тақлид кунад. Бо оила «калимаи махфӣ» муайян кунед, гӯширо гузоред ва ба рақами шинос занг занед.",

        event1: "Қолаби ғайриоддии воридшавӣ (намоишӣ)",
        event2: "Қолаби шубҳаноки истинод (намоишӣ)",
        event3: "Ёдраскунӣ дар бораи навсозии барнома (намоишӣ)",
        event4: "Кӯшишҳои такрории дастрасӣ (намоишӣ)",
        event5: "Қолаби ғайриоддии трафик (намоишӣ)",
        event6: "Огоҳинома дар бораи ҳифзи ҳисоб (намоишӣ)",
        eventTime: "Ҳодисаи намоишӣ",

        quiz1: "Агар паёми ногаҳонӣ пароли шуморо пурсад, чӣ бояд кард?",
        quiz1a: "Паролро фиристодан", quiz1b: "Тавассути канали расмӣ санҷидан",
        quiz1c: "Ба ҳама фиристодан", quiz1d: "Маслиҳатҳои амниятро нодида гирифтан",
        quiz2: "HTTPS чӣ маъно дорад?",
        quiz2a: "Пайвасти ҳифзшуда бо сайт", quiz2b: "Сайт ҳамеша боэътимод аст",
        quiz2c: "Дар сайт реклама нест", quiz2d: "Сайт ба давлат тааллуқ дорад",
        quiz3: "Тасдиқи дуқадама чист?",
        quiz3a: "Истифодаи ду ном", quiz3b: "Қадами дуюми тасдиқ",
        quiz3c: "Иваз кардани экран", quiz3d: "Истифодаи ду браузер",
        quiz4: "Кадом одат барои паролҳо муфид аст?",
        quiz4a: "Як парол дар ҳама ҷо", quiz4b: "Паролро бо дӯстон тақсим кардан",
        quiz4c: "Паролҳои дароз ва беназир", quiz4d: "Паролҳоро нашр кардан",
        quiz5: "Пеш аз кушодани истиноди ногаҳонӣ чӣ бояд кард?",
        quiz5a: "Фиристанда ва суроғаро санҷидан", quiz5b: "Фавран кушодан",
        quiz5c: "Ба бегонагон фиристодан", quiz5d: "Маълумоти ҳисобро ворид кардан",
        quiz6: "Ба шумо занг зада, худро корманди бонк муаррифӣ мекунанд ва рамзи SMS-ро мепурсанд. Чӣ бояд кард?",
        quiz6a: "Рамзро гуфтан — онҳо аз бонканд", quiz6b: "Гӯширо гузошта, худам ба бонк бо рақами рӯи корт занг задан",
        quiz6c: "Танҳо нисфи рамзро гуфтан", quiz6d: "Маълумоти кортро фиристодан",
        quiz7: "Ба шумо истинод ба «барномаи нави бонк» — файли bank.apk фиристоданд. Чӣ бояд кард?",
        quiz7a: "Зеркашӣ ва насб кардан", quiz7b: "Ба дӯстон фиристодан",
        quiz7c: "Накушодан: барномаҳоро танҳо аз Google Play, App Store ё сайти расмӣ насб кардан", quiz7d: "Насб карда, паролро ворид кардан",
        quiz8: "Кадом суроға эҳтимолан қалбакӣ аст?",
        quiz8a: "https://accounts.google.com", quiz8b: "https://www.google.com",
        quiz8c: "https://g00gle-login.top", quiz8d: "https://mail.google.com",
        quiz9: "Паём аз рақами ношинос: «Модар, ин манам, рақами нав, фавран пул фирист». Чӣ бояд кард?",
        quiz9a: "Фавран пул фиристодан", quiz9b: "Ба рақами кӯҳнаи фарзанд занг зада, санҷидан",
        quiz9c: "Рамзи SMS-ро фиристодан", quiz9d: "Бо парол ҷавоб додан",
        quiz10: "ФИРЕБРО ЁБЕД: Ба ин паёми SMS нигаред. Аломати асосии қаллобӣ чист?",
        quiz10Visual: "📩 Фиристанда: +992 90 123-45-67\n«Муштарии мӯҳтарам! Корти Алиф-и шумо баста шуд. Тасдиқ кунед: https://аlif.tj/login»",
        quiz10a: "Муроҷиати хушмуомила", quiz10b: "Рақами оддии мобилӣ + ҳарфи кириллии «а» дар аlif.tj",
        quiz10c: "Будани HTTPS", quiz10d: "Зикри номи бонк",
        quiz11: "ФИРЕБРО ЁБЕД: Дӯст дар Telegram менависад: «Барои ҷиянам овоз деҳ: golosovanie-tj.top, рақам ва рамзи SMS-ро ворид кун». Чӣ мешавад?",
        quiz11Visual: "💬 Дӯст дар Telegram:\n«Салом! Лутфан барои ҷиянам овоз диҳед: http://golosovanie-tj.top/vote — рақам ва рамзи SMS-ро ворид кунед!»",
        quiz11a: "Озмуни воқеии кӯдакона", quiz11b: "Ҳисоби дӯстро рахна кардаанд, то Telegram-и шуморо низ тавассути рамзи SMS дузданд",
        quiz11c: "Барои овоздиҳӣ ҷоиза медиҳанд", quiz11d: "Ворид кардани рамзи SMS дар сомонаҳои овоздиҳӣ бехатар аст",
        answer1: "Дархостҳои ногаҳониро тавассути сайт ё барномаи расмӣ санҷед.",
        answer2: "HTTPS пайвастро рамзгузорӣ мекунад, вале боэътимодии худи сайтро кафолат намедиҳад.",
        answer3: "Он ҳангоми воридшавӣ қадами дигари тасдиқ илова мекунад.",
        answer4: "Паролҳои дароз ва беназир зарари рахна шудани як ҳисобро кам мекунанд.",
        answer5: "Фиристанда ва доменро санҷед. Агар шубҳа дошта бошед, худатон ба сайти расмӣ равед.",
        answer6: "Бонк ҳеҷ гоҳ рамзи SMS-ро намепурсад. Худатон ба рақами расмии бонк занг занед.",
        answer7: "Барномаҳои қалбакии бонкҳо (.apk) парол ва рамзҳоро медузданд. Барномаҳоро танҳо аз мағозаҳои расмӣ насб кунед.",
        answer8: "Рақам ба ҷои ҳарф (o → 0), калимаи иловагии «login» ва минтақаи аҷиби «.top» — аломатҳои қалбакӣ мебошанд.",
        answer9: "Қаллобон худро хешованд вонамуд мекунанд. Ҳамеша ба рақами шинос занг занед.",
        answer10: "Бонкҳо аз рақамҳои оддии мобилӣ огоҳӣ намефиристанд ва ҳарфи «а» дар аlif.tj кириллӣ аст!",
        answer11: "Сомонаҳои қалбакии овоздиҳӣ рамзи воридшавиро медузданд ва ҳисоби Telegram-ро мерабоянд. Ҳеҷ гоҳ рамзҳои SMS-ро дар сайтҳои бегона ворид накунед!",
        clearConfirm: "Тамоми таърихи маҳаллии санҷишҳо тоза карда шавад?"
    }
};

function t(key, params) {
    let text = (translations[language] && translations[language][key]) ?? translations.en[key] ?? key;
    if (params) {
        for (const name in params) text = text.split("{" + name + "}").join(String(params[name]));
    }
    return text;
}

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
}

function formatDate(ts) {
    const locale = language === "en" ? "en-GB" : "ru-RU";
    return new Date(ts).toLocaleString(locale, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
}

function maskDigits(text) {
    return text.replace(/\d[\d\s-]{3,}\d/g, "****");
}

/* ============================================================
   ЖУРНАЛ АКТИВНОСТИ
   ============================================================ */
function logActivity(kind, title, risk) {
    activityLog.unshift({ ts: Date.now(), kind, title: String(title).slice(0, 80), risk: Math.round(risk || 0) });
    activityLog = activityLog.slice(0, 300);
    store.set("cg_log", activityLog);
    window.dispatchEvent(new Event("cg:radar-update"));
    window.dispatchEvent(new CustomEvent("cg:xp-gain", { detail: { xp: risk >= 30 ? 25 : 15, kind } }));
}

function registerCheck(risk) {
    scanCount++;
    if (risk >= 30) threatCount++;
    store.set("cg_scan_count", scanCount);
    store.set("cg_threat_count", threatCount);
}

function riskColor(risk) {
    return risk >= 60 ? "var(--red)" : risk >= 30 ? "var(--orange)" : "var(--green)";
}

/* ============================================================
   ЯЗЫК И НАВИГАЦИЯ
   ============================================================ */
function updateLanguage() {
    document.documentElement.lang = language === "tj" ? "tg" : language;

    document.querySelectorAll("[data-i18n]").forEach(node => {
        node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(node => {
        node.placeholder = t(node.dataset.i18nPlaceholder);
    });
    document.querySelectorAll(".lang-switch button").forEach(btn => {
        const active = btn.dataset.lang === language;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    updatePageTitle();
    const activeId = document.querySelector(".page.active")?.id || "dashboardPage";
    refreshPageContent(activeId);
    window.dispatchEvent(new CustomEvent("cg:lang-change", { detail: language }));
}

function refreshPageContent(pageId) {
    if (pageId === "dashboardPage") updateDashboard();
    else if (pageId === "scannerPage") {
        renderHistory();
        if (lastScanRaw) analyzeURL(lastScanRaw, false);
    } else if (pageId === "radarPage") {
        if (typeof window.renderRadar === "function") window.renderRadar();
    } else if (pageId === "fortressPage") {
        updateChecklist();
        evaluatePassword();
        updatePasswordToggle();
    } else if (pageId === "phishingPage") {
        if (lastMessage) analyzeMessage(lastMessage, false);
    } else if (pageId === "academyPage") {
        updateQuiz();
    } else if (pageId === "assistantPage") {
        if ($("chatMessages").children.length <= 1) initializeAssistant();
    }
}

const pageTitles = {
    dashboardPage: ["securityOverview", "dashboard"],
    scannerPage: ["scannerTitle", "scanner"],
    radarPage: ["radarTitle", "radar"],
    fortressPage: ["fortressTitle", "fortress"],
    phishingPage: ["phishingTitle", "phishing"],
    academyPage: ["academyTitle", "academy"],
    assistantPage: ["assistantTitle", "assistant"]
};

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.toggle("active", page.id === pageId);
    });
    document.querySelectorAll(".nav-item").forEach(button => {
        const active = button.dataset.page === pageId;
        button.classList.toggle("active", active);
        if (active) button.setAttribute("aria-current", "page"); else button.removeAttribute("aria-current");
    });
    updatePageTitle();
    refreshPageContent(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function updatePageTitle() {
    const activePage = document.querySelector(".page.active");
    if (!activePage) return;
    const [titleKey, navKey] = pageTitles[activePage.id] || pageTitles.dashboardPage;
    $("pageTitle").textContent = t(titleKey);
    $("currentSection").textContent = t(navKey).toUpperCase();
    document.title = "CYBERGUARD X — " + t(titleKey);
}

document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => showPage(button.dataset.page));
});
document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => showPage(button.dataset.go));
});
document.querySelectorAll(".lang-switch button").forEach(button => {
    button.addEventListener("click", () => {
        language = button.dataset.lang;
        store.setString("cg_language", language);
        updateLanguage();
    });
});

/* ============================================================
   ГЛАВНАЯ: показатели, интерактивный график, сброс прогресса
   ============================================================ */
function updateDashboard() {
    $("scanCount").textContent = scanCount;
    $("threatCount").textContent = threatCount;
    $("academyProgress").textContent = Math.round((quizBest / questions.length) * 100) + "%";
    $("toolCount").textContent = String(document.querySelectorAll(".nav-item").length).padStart(2, "0");
    renderRecentActivity();
    drawChart();
}

$("resetAllProgress")?.addEventListener("click", () => {
    if (!confirm(t("resetConfirm"))) return;
    store.clearAll();
    scanHistory = [];
    scanCount = 0;
    threatCount = 0;
    quizScore = 0;
    quizBest = 0;
    activityLog = [];
    questionIndex = 0;
    sessionScore = 0;
    chosenAnswer = null;
    document.querySelectorAll(".security-check, #imChecklist input").forEach(c => { c.checked = false; });
    updateDashboard();
    window.dispatchEvent(new Event("cg:reset-all"));
});

const KIND_ICON = { url: "⌕", msg: "⚑", quiz: "▤" };
const KIND_LABEL = { url: "actUrl", msg: "actMsg", quiz: "actQuiz" };

function renderRecentActivity() {
    const container = $("recentActivity");
    container.replaceChildren();
    if (!activityLog.length) {
        container.append(el("p", "empty-state", t("noActivity")));
        return;
    }
    activityLog.slice(0, 5).forEach(item => {
        const row = el("div", "activity-item");
        const icon = el("div", "activity-icon", KIND_ICON[item.kind] || "✓");
        const info = el("div", "activity-info");
        info.append(el("strong", null, item.title));
        const meta = [t(KIND_LABEL[item.kind] || "actUrl"), formatDate(item.ts)].join(" • ");
        info.append(el("small", null, meta));
        row.append(icon, info);
        if (item.kind !== "quiz" && item.kind !== "trainer") {
            const badge = el("span", "risk-badge", item.risk + "%");
            badge.style.color = riskColor(item.risk);
            badge.style.borderColor = riskColor(item.risk);
            row.append(badge);
        }
        container.append(row);
    });
}

function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

let chartPointsCache = [];

function drawChart() {
    const canvas = $("activityChart");
    if (!canvas || !canvas.offsetParent) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.clientWidth || 500;
    const height = 200;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const days = [];
    const start = new Date(); start.setHours(0, 0, 0, 0);
    for (let i = 6; i >= 0; i--) {
        const d = new Date(start); d.setDate(start.getDate() - i);
        days.push({ from: d.getTime(), to: d.getTime() + 86400000, total: 0, risky: 0, label: d });
    }
    activityLog.forEach(item => {
        if (!["url", "msg", "im", "pay", "wl"].includes(item.kind)) return;
        const day = days.find(d => item.ts >= d.from && item.ts < d.to);
        if (!day) return;
        day.total++;
        if (item.risk >= 30) day.risky++;
    });

    const cyan = cssVar("--cyan"), red = cssVar("--red"), muted = cssVar("--muted"), border = cssVar("--border");
    const left = 34, right = width - 14, top = 14, bottom = 165;
    const max = Math.max(4, ...days.map(d => d.total));
    const step = Math.ceil(max / 4);
    const yMax = step * 4;

    ctx.font = "12px Inter, Arial, sans-serif";
    ctx.textAlign = "right";
    for (let i = 0; i <= 4; i++) {
        const y = bottom - (bottom - top) * i / 4;
        ctx.strokeStyle = border; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
        ctx.fillStyle = muted;
        ctx.fillText(String(step * i), left - 8, y + 4);
    }

    const x = i => left + (right - left) * i / 6;
    const y = v => bottom - (v / yMax) * (bottom - top);
    const locale = language === "en" ? "en-GB" : "ru-RU";

    const pts = days.map((d, i) => ({
        x: x(i),
        y: y(d.total),
        total: d.total,
        risky: d.risky,
        dateStr: d.label.toLocaleDateString(locale, { day: "2-digit", month: "2-digit" })
    }));
    chartPointsCache = pts;

    const gradient = ctx.createLinearGradient(0, top, 0, bottom);
    gradient.addColorStop(0, cyan + "55");
    gradient.addColorStop(1, cyan + "00");
    ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    ctx.lineTo(right, bottom); ctx.lineTo(left, bottom); ctx.closePath();
    ctx.fillStyle = gradient; ctx.fill();

    ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    ctx.strokeStyle = cyan; ctx.lineWidth = 2.5; ctx.stroke();
    pts.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2); ctx.fillStyle = cyan; ctx.fill(); });

    days.forEach((d, i) => {
        if (!d.risky) return;
        ctx.beginPath(); ctx.arc(x(i), y(d.risky), 5, 0, Math.PI * 2);
        ctx.fillStyle = red; ctx.fill();
    });

    ctx.textAlign = "center"; ctx.fillStyle = muted;
    pts.forEach(p => ctx.fillText(p.dateStr, p.x, 186));

    if (!days.some(d => d.total)) {
        ctx.fillStyle = muted; ctx.font = "14px Inter, Arial, sans-serif";
        ctx.fillText(t("chartEmpty"), (left + right) / 2, (top + bottom) / 2);
    }
}

$("activityChart")?.addEventListener("mousemove", e => {
    const tooltip = $("chartTooltip");
    if (!tooltip || !chartPointsCache.length) return;
    const rect = e.target.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const hit = chartPointsCache.find(p => Math.abs(p.x - mx) < 22);
    if (!hit) {
        tooltip.classList.add("hidden");
        return;
    }
    tooltip.textContent = `${hit.dateStr}: ${t("legendChecks")} — ${hit.total}, ${t("legendRisky")} — ${hit.risky}`;
    tooltip.style.left = Math.min(rect.width - 170, Math.max(8, hit.x - 60)) + "px";
    tooltip.style.top = Math.max(8, hit.y - 36) + "px";
    tooltip.classList.remove("hidden");
});
$("activityChart")?.addEventListener("mouseleave", () => $("chartTooltip")?.classList.add("hidden"));
window.addEventListener("resize", drawChart);

/* ============================================================
   УМНЫЙ СКАНЕР ССЫЛОК (+ Mixed-Script и Open-Redirect анализ)
   ============================================================ */
const OFFICIAL_DOMAINS = {
    "alif.tj": "Алиф", "dc.tj": "Душанбе Сити", "eskhata.com": "Эсхата",
    "amonatbonk.tj": "Амонатбонк", "tcell.tj": "Tcell", "megafon.tj": "МегаФон",
    "google.com": "Google", "gmail.com": "Gmail", "youtube.com": "YouTube",
    "telegram.org": "Telegram", "t.me": "Telegram", "whatsapp.com": "WhatsApp",
    "instagram.com": "Instagram", "facebook.com": "Facebook", "apple.com": "Apple",
    "microsoft.com": "Microsoft", "paypal.com": "PayPal",
    "steamcommunity.com": "Steam", "steampowered.com": "Steam"
};
const BRAND_TOKENS = {
    alif: "Алиф", eskhata: "Эсхата", amonatbonk: "Амонатбонк", amonat: "Амонатбонк",
    tcell: "Tcell", megafon: "МегаФон", google: "Google", gmail: "Gmail", youtube: "YouTube",
    telegram: "Telegram", whatsapp: "WhatsApp", instagram: "Instagram", facebook: "Facebook",
    apple: "Apple", microsoft: "Microsoft", paypal: "PayPal", steam: "Steam"
};
const SUSPICIOUS_TLDS = new Set(["xyz", "top", "click", "icu", "buzz", "monster", "rest", "cfd", "sbs", "gq", "ml",
    "tk", "cf", "ga", "zip", "mov", "lat", "cyou", "quest", "loan", "win", "bid"]);
const SHORTENERS = new Set(["bit.ly", "tinyurl.com", "cutt.ly", "t.ly", "is.gd", "goo.su", "clck.ru", "rb.gy",
    "shorturl.at", "tiny.cc", "ow.ly", "u.to", "vk.cc", "surl.li"]);
const URL_BAIT = ["login", "verify", "secure", "account", "update", "bonus", "prize", "gift", "free", "wallet",
    "confirm", "bank", "karta", "card", "pay", "auth", "support", "promo", "password"];
const DANGEROUS_EXT = [".apk", ".exe", ".scr", ".msi", ".bat", ".vbs", ".js", ".jar", ".zip", ".rar"];
const SECOND_LEVEL = new Set(["com.tj", "org.tj", "net.tj", "gov.tj", "co.uk", "com.ru", "org.ru", "co.uz"]);
const HOMOGLYPHS = { "а": "a", "е": "e", "о": "o", "р": "p", "с": "c", "у": "y", "х": "x", "і": "i", "ј": "j",
    "к": "k", "м": "m", "т": "t", "н": "h", "в": "b", "ԁ": "d", "ӏ": "l", "ɑ": "a", "ο": "o", "α": "a", "ν": "v" };
const REDIRECT_PARAMS = ["url", "q", "redirect", "redirect_uri", "next", "target", "dest", "destination", "goto", "return"];

function levenshtein(a, b) {
    if (a === b) return 0;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
        const cur = [i];
        for (let j = 1; j <= b.length; j++) {
            cur.push(Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)));
        }
        prev = cur;
    }
    return prev[b.length];
}

function normalizeLookalike(s) {
    s = s.toLowerCase().replace(/-/g, "");
    [["rn", "m"], ["vv", "w"], ["0", "o"], ["1", "l"], ["3", "e"], ["4", "a"], ["5", "s"], ["7", "t"], ["!", "i"], ["|", "l"]]
        .forEach(([a, b]) => { s = s.split(a).join(b); });
    return s;
}

function registeredDomain(host) {
    const parts = host.split(".");
    if (parts.length >= 3 && SECOND_LEVEL.has(parts.slice(-2).join("."))) return parts.slice(-3).join(".");
    return parts.slice(-2).join(".");
}

function officialFor(host) {
    for (const d in OFFICIAL_DOMAINS) {
        if (host === d || host.endsWith("." + d)) return OFFICIAL_DOMAINS[d];
    }
    return null;
}

function analyzeUrlCore(input) {
    const raw = String(input).trim().replace(/[.,;:!?)»"']+$/, "");
    if (!raw) return null;
    const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw);
    let url;
    try {
        url = new URL(hasScheme ? raw : "http://" + raw);
    } catch {
        return null;
    }
    if (!["http:", "https:"].includes(url.protocol)) return null;
    const host = url.hostname.toLowerCase().replace(/\.$/, "");
    if (!host.includes(".")) return null;

    const authority = raw.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").split(/[/?#]/)[0];
    const rawHost = authority.split("@").pop().split(":")[0].toLowerCase();

    const signals = [];
    let risk = 0, critical = false;
    const add = (level, key, params, points, isCritical) => {
        signals.push({ level, key, params });
        risk += points || 0;
        if (isCritical) critical = true;
    };

    if (authority.includes("@")) add("danger", "sigAt", null, 40, true);

    const hasLatin = /[a-z]/i.test(rawHost);
    const hasCyrOrGreek = /[а-яёқғҳҷӣӯα-ω]/i.test(rawHost);
    if (hasLatin && hasCyrOrGreek) {
        add("danger", "sigMixedScript", null, 45, true);
    }

    let checkHost = host;
    let homoglyph = false;
    let disguisedAs = null;
    if (/[^\x00-\x7f]/.test(rawHost)) {
        const swaps = [];
        const mapped = [...rawHost].map(ch => {
            if (HOMOGLYPHS[ch]) { swaps.push(ch + " → " + HOMOGLYPHS[ch]); return HOMOGLYPHS[ch]; }
            return ch;
        }).join("");
        if (swaps.length && !/[^\x00-\x7f]/.test(mapped)) {
            homoglyph = true;
            checkHost = mapped;
            add("danger", "sigHomoglyph", { details: [...new Set(swaps)].join(", ") }, 40, true);
            disguisedAs = officialFor(mapped);
            if (disguisedAs) add("danger", "sigLookalike", { brand: disguisedAs }, 50, true);
        } else {
            add("warn", "sigPunycode", null, 15);
        }
    } else if (host.includes("xn--")) {
        add("warn", "sigPunycode", null, 30);
    }

    let redirectTarget = null;
    for (const param of REDIRECT_PARAMS) {
        const val = url.searchParams.get(param);
        if (val && /^https?:\/\//i.test(val.trim())) {
            redirectTarget = val.trim();
            break;
        }
    }
    if (redirectTarget) {
        add("danger", "sigRedirect", { target: redirectTarget.slice(0, 60) }, 45, true);
    }

    const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
    if (isIp) add("danger", "ipAddress", null, 35);

    const official = isIp || homoglyph || redirectTarget ? null : officialFor(host);
    if (official) {
        add("good", "sigOfficial", { brand: official }, -30);
    } else if (!isIp) {
        const reg = registeredDomain(checkHost);
        const label = reg.split(".")[0];
        const tld = checkHost.split(".").pop();
        const norm = normalizeLookalike(label);

        if (!disguisedAs) {
            let lookalike = null;
            for (const d in OFFICIAL_DOMAINS) {
                const offLabel = d.split(".")[0];
                if (offLabel.length < 4) continue;
                const limit = offLabel.length <= 5 ? 1 : 2;
                if (levenshtein(label, offLabel) > 0 && levenshtein(norm, offLabel) <= limit) {
                    lookalike = OFFICIAL_DOMAINS[d];
                    break;
                }
            }
            if (lookalike) {
                add("danger", "sigLookalike", { brand: lookalike }, 50, true);
            } else {
                const normHost = normalizeLookalike(checkHost);
                for (const token in BRAND_TOKENS) {
                    if (normHost.includes(token)) {
                        add("danger", "sigBrand", { token, brand: BRAND_TOKENS[token] }, 45);
                        break;
                    }
                }
            }
        }
        if (SUSPICIOUS_TLDS.has(tld)) add("warn", "sigTld", { tld }, 25);
        if (SHORTENERS.has(checkHost) || SHORTENERS.has(reg)) add("warn", "sigShortener", null, 30);
        if (checkHost.split(".").length >= 4) add("warn", "manySubdomains", null, 15);
        if ((checkHost.match(/-/g) || []).length >= 3) add("warn", "sigHyphens", null, 10);
    }

    if (hasScheme && url.protocol === "http:") add("warn", "noHttps", null, 15);
    if (hasScheme && url.protocol === "https:") add("good", "secureProtocol", null, 0);
    if (raw.length > 100) add("warn", "unusualLength", null, 15);
    if (/%[0-9a-f]{2}/i.test(raw)) add("warn", "unusualSymbols", null, 15);

    const lowerPath = (checkHost + url.pathname + url.search).toLowerCase();
    const bait = URL_BAIT.filter(w => lowerPath.includes(w));
    if (bait.length && !official) add("warn", "suspiciousWords", { words: bait.slice(0, 4).join(", ") }, Math.min(25, 10 * bait.length));

    const ext = DANGEROUS_EXT.find(e => url.pathname.toLowerCase().endsWith(e));
    if (ext) add("danger", "sigFile", { ext }, 35, true);

    if (critical) risk = Math.max(risk, 65);
    risk = Math.max(0, Math.min(100, risk));
    return { raw, host: rawHost || host, risk, signals, official };
}

let lastScanRaw = null;

function analyzeURL(input, record = true) {
    const raw = input !== undefined ? input : $("urlInput").value;
    const result = $("scanResult");
    result.replaceChildren();
    result.classList.remove("hidden");

    const r = analyzeUrlCore(raw);
    if (!r) {
        result.append(el("p", "signal warning", t("scanInvalid")));
        lastScanRaw = null;
        return;
    }
    lastScanRaw = raw;
    renderUrlResult(result, r);

    if (record) {
        registerCheck(r.risk);
        scanHistory.unshift({ host: r.host, risk: r.risk, date: Date.now() });
        scanHistory = scanHistory.slice(0, 15);
        store.set("cg_history", scanHistory);
        logActivity("url", r.host, r.risk);
        renderHistory();
        updateDashboard();
    }
}

function signalIcon(level) {
    return level === "good" ? "✓ " : level === "danger" ? "⛔ " : "⚠ ";
}

function renderUrlResult(container, r) {
    const title = r.risk >= 60 ? t("scanHigh") : r.risk >= 30 ? t("scanWarning") : t("scanLow");

    const heading = el("div", "result-heading");
    const headingTitle = el("strong", "result-title", title);
    headingTitle.style.color = riskColor(r.risk);
    const score = el("span", "result-score", r.risk + "/100");
    score.style.color = riskColor(r.risk);
    heading.append(headingTitle, score);

    const bar = el("div", "risk-bar");
    const fill = el("div");
    fill.style.width = r.risk + "%";
    fill.style.background = riskColor(r.risk);
    bar.append(fill);

    const domain = el("p", "result-domain", r.host);

    const listTitle = el("h4", "result-subtitle", t("scanSignals"));
    const list = el("div", "signal-list");
    const signals = r.signals.length ? r.signals : [{ level: "good", key: "ordinaryDomainFallback" }];
    signals.forEach(signal => {
        const text = signal.key === "ordinaryDomainFallback" ? t("noFindings") : t(signal.key, signal.params);
        list.append(el("div", "signal " + (signal.level === "good" ? "good" : signal.level === "danger" ? "danger" : "warning"), signalIcon(signal.level) + text));
    });

    const rec = el("div", "signal recommendation " + (r.risk >= 30 ? "warning" : "good"));
    rec.append(el("strong", null, t("recommendation") + ": "), document.createTextNode(r.risk >= 30 ? t("recommendationText") : t("recommendationSafe")));

    container.append(heading, bar, domain, listTitle, list, rec);
}

$("scanButton").addEventListener("click", () => analyzeURL());
$("urlInput").addEventListener("keydown", event => {
    if (event.key === "Enter") analyzeURL();
});
document.querySelectorAll("[data-url]").forEach(chip => {
    chip.addEventListener("click", () => {
        $("urlInput").value = chip.dataset.url;
        analyzeURL();
        $("scanResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
});

function renderHistory() {
    const container = $("scanHistoryList");
    if (!container) return;
    container.replaceChildren();
    if (!scanHistory.length) {
        container.append(el("p", "empty-state", t("noHistory")));
        return;
    }
    scanHistory.forEach(item => {
        const row = el("div", "activity-item");
        row.append(el("div", "activity-icon", "⌕"));
        const info = el("div", "activity-info");
        info.append(el("strong", null, item.host));
        const date = typeof item.date === "number" ? formatDate(item.date) : String(item.date || "");
        info.append(el("small", null, date));
        const badge = el("span", "risk-badge", (item.risk || 0) + "/100");
        badge.style.color = riskColor(item.risk || 0);
        badge.style.borderColor = riskColor(item.risk || 0);
        row.append(info, badge);
        container.append(row);
    });
}

$("clearHistory").addEventListener("click", () => {
    if (!confirm(t("clearConfirm"))) return;
    scanHistory = [];
    store.set("cg_history", []);
    renderHistory();
});

/* ============================================================
   ЦИФРОВАЯ КРЕПОСТЬ: оценка пароля, генератор Diceware, экспорт памятки
   ============================================================ */
const COMMON_PASSWORDS = new Set([
    "123456", "123456789", "12345678", "12345", "1234567", "1234567890", "111111", "000000", "123123", "654321",
    "password", "password1", "password123", "passw0rd", "p@ssw0rd", "qwerty", "qwerty1", "qwerty12", "qwerty123",
    "qwertyuiop", "1q2w3e4r", "1q2w3e4r5t", "1qaz2wsx", "zaq12wsx", "qazwsx", "asdfgh", "asdfghjkl", "zxcvbnm",
    "abc123", "admin", "admin123", "welcome", "welcome1", "iloveyou", "monkey", "dragon", "football", "baseball",
    "letmein", "sunshine", "princess", "master", "login", "starwars", "shadow", "superman", "hello123", "123qwe",
    "trustno1", "whatever", "555555", "666666", "777777", "888888", "999999", "121212", "112233",
    "parol", "parol123", "salom", "salom123", "dushanbe", "khujand", "xujand", "hujand", "tajikistan", "tojikiston",
    "uzbekistan", "toshkent", "privet", "privet123", "пароль", "привет", "йцукен", "qwerty123!", "password1!"
]);
const KEYBOARD_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm", "1234567890", "1qaz2wsx3edc4rfv", "йцукенгшщзхъ", "фывапролджэ", "ячсмитьбю"];
const COMMON_WORDS = ["password", "passw", "parol", "пароль", "qwerty", "admin", "love", "dragon", "monkey", "welcome", "login",
    "master", "hello", "salom", "privet", "привет", "dushanbe", "khujand", "xujand", "hujand", "tajik", "tojik", "football",
    "school", "maktab", "iloveyou", "sunshine", "princess", "user", "test", "secret", "letmein"];

const DICEWARE_WORDS = {
    ru: ["Гром", "Кедр", "Парус", "Комета", "Янтарь", "Сокол", "Океан", "Компас", "Гранит", "Маяк", "Искра", "Тополь", "Рубин", "Шторм", "Облако", "Тигр"],
    tj: ["Баҳор", "Офтоб", "Ситора", "Кӯҳистон", "Дарё", "Шамол", "Лола", "Парвоз", "Уқоб", "Садаф", "Боғбон", "Чашма", "Меҳр", "Ниҳол", "Санг", "Барф"],
    en: ["Tiger", "Cedar", "Comet", "Harbor", "Amber", "Falcon", "Granite", "Beacon", "Spark", "Ocean", "Summit", "Canyon", "Silver", "Orbit", "Maple", "Storm"]
};

function generatePassphrase() {
    const bank = DICEWARE_WORDS[language] || DICEWARE_WORDS.en;
    const arr = new Uint32Array(4);
    crypto.getRandomValues(arr);
    const chosen = Array.from(arr, n => bank[n % bank.length]);
    const num = (arr[0] % 89) + 10;
    const sym = ["!", "#", "$", "%", "&", "*"][arr[1] % 6];
    return `${chosen[0]}-${chosen[1]}-${chosen[2]}-${chosen[3]}${num}${sym}`;
}

$("generatePassphrase")?.addEventListener("click", () => {
    const input = $("passwordInput");
    input.value = generatePassphrase();
    input.type = "text";
    updatePasswordToggle();
    evaluatePassword();
});

$("copyPassword")?.addEventListener("click", () => {
    const val = $("passwordInput").value;
    if (!val) return;
    navigator.clipboard?.writeText(val).then(() => {
        const btn = $("copyPassword");
        btn.textContent = t("copiedBtn");
        setTimeout(() => { btn.textContent = t("copyBtn"); }, 1500);
    });
});

function charPool(pw) {
    let pool = 0;
    if (/[a-z]/.test(pw)) pool += 26;
    if (/[A-Z]/.test(pw)) pool += 26;
    if (/\d/.test(pw)) pool += 10;
    if (/[а-яёқғҳҷӣӯ]/.test(pw)) pool += 39;
    if (/[А-ЯЁҚҒҲҶӢӮ]/.test(pw)) pool += 39;
    if (/\s/.test(pw)) pool += 1;
    if (/[^a-zA-Z\dа-яёА-ЯЁқғҳҷӣӯҚҒҲҶӢӮ\s]/.test(pw)) pool += 33;
    return Math.max(pool, 10);
}

function evaluatePasswordStrength(pw) {
    const len = pw.length;
    const lower = pw.toLowerCase();
    const bitsPerChar = Math.log2(charPool(pw));
    const covered = new Array(len).fill(false);
    const issues = [];
    let patternBits = 0;

    const cover = (start, length, bits) => {
        let fresh = 0;
        for (let i = start; i < start + length && i < len; i++) if (!covered[i]) { covered[i] = true; fresh++; }
        if (fresh) patternBits += bits;
        return fresh > 0;
    };

    if (COMMON_PASSWORDS.has(lower)) {
        issues.push({ key: "pwCommon" });
        cover(0, len, 10);
    }

    for (const row of KEYBOARD_ROWS) {
        for (const r of [row, [...row].reverse().join("")]) {
            for (let size = Math.min(r.length, len); size >= 4; size--) {
                for (let i = 0; i + size <= r.length; i++) {
                    const piece = r.slice(i, i + size);
                    const at = lower.indexOf(piece);
                    if (at >= 0 && cover(at, size, 6)) issues.push({ key: "pwKeyboard", params: { p: pw.substr(at, size) } });
                }
            }
        }
    }

    COMMON_WORDS.forEach(word => {
        const at = lower.indexOf(word);
        if (at >= 0 && cover(at, word.length, 8)) issues.push({ key: "pwWord", params: { p: pw.substr(at, word.length) } });
    });

    const yearMatch = pw.match(/(19[5-9]\d|20[0-3]\d)/);
    if (yearMatch && cover(yearMatch.index, 4, 7)) issues.push({ key: "pwYear", params: { p: yearMatch[0] } });

    const repeat = /(.)\1{2,}/u.exec(pw);
    if (repeat && cover(repeat.index, repeat[0].length, 4)) issues.push({ key: "pwRepeat", params: { p: repeat[0] } });

    for (let i = 0; i + 2 < len; i++) {
        const a = lower.charCodeAt(i), b = lower.charCodeAt(i + 1), c = lower.charCodeAt(i + 2);
        if ((b - a === 1 && c - b === 1) || (a - b === 1 && b - c === 1)) {
            let j = i + 2;
            while (j + 1 < len && lower.charCodeAt(j + 1) - lower.charCodeAt(j) === b - a) j++;
            if (cover(i, j - i + 1, 4)) issues.push({ key: "pwSequence", params: { p: pw.slice(i, j + 1) } });
            i = j;
        }
    }

    const freeChars = covered.filter(c => !c).length;
    let bits = freeChars * bitsPerChar + patternBits;

    if (/^[A-ZА-ЯЁ]?[a-zа-яё]{3,}\d{1,4}[^a-zA-Zа-яА-ЯёЁ\d]?$/.test(pw) && len < 14) {
        issues.push({ key: "pwPattern" });
        bits = Math.min(bits, 34);
    }

    const classes = [/[a-zа-яё]/, /[A-ZА-ЯЁ]/, /\d/, /[^a-zA-Zа-яА-ЯёЁ\d]/].filter(rx => rx.test(pw)).length;
    if (len < 12) issues.push({ key: "pwShort" });
    if (classes === 1 && len < 16) issues.push({ key: "pwOneClass" });
    if (len >= 16 && bits >= 60) issues.push({ key: "pwGoodLength", good: true });

    bits = Math.max(0, bits);
    const level = bits < 28 ? 0 : bits < 36 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4;
    const seconds = Math.pow(2, bits) / 2 / 1e10;
    return { bits, level, issues, seconds };
}

function formatDuration(seconds) {
    if (seconds < 1) return t("pwInstant");
    const units = [
        ["sec", 1], ["min", 60], ["hour", 3600], ["day", 86400], ["year", 31557600], ["century", 3155760000]
    ];
    if (seconds / 31557600 >= 1e6) return t("pwMillions");
    let unit = units[0];
    for (const u of units) if (seconds >= u[1]) unit = u;
    const n = Math.max(1, Math.round(seconds / unit[1]));
    const num = n.toLocaleString(language === "en" ? "en-GB" : "ru-RU");
    return "≈ " + num + " " + unitWord(unit[0], n);
}

function unitWord(unit, n) {
    if (language === "tj") {
        return { sec: "сония", min: "дақиқа", hour: "соат", day: "рӯз", year: "сол", century: "аср" }[unit];
    }
    if (language === "en") {
        const w = { sec: "second", min: "minute", hour: "hour", day: "day", year: "year", century: "century" }[unit];
        if (n === 1) return w;
        return unit === "century" ? "centuries" : w + "s";
    }
    const forms = {
        sec: ["секунда", "секунды", "секунд"], min: ["минута", "минуты", "минут"], hour: ["час", "часа", "часов"],
        day: ["день", "дня", "дней"], year: ["год", "года", "лет"], century: ["век", "века", "веков"]
    }[unit];
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return forms[0];
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return forms[1];
    return forms[2];
}

function evaluatePassword() {
    const value = $("passwordInput").value;
    const meter = $("passwordMeter");
    const issuesList = $("passwordIssues");
    const copyBtn = $("copyPassword");
    issuesList.replaceChildren();

    if (!value) {
        meter.style.width = "0";
        $("passwordFeedback").textContent = t("passwordEmpty");
        $("passwordFeedback").style.color = "";
        $("passwordTime").textContent = "";
        $("passwordAttackMatrix")?.classList.add("hidden");
        copyBtn?.classList.add("hidden");
        return;
    }

    copyBtn?.classList.remove("hidden");
    const r = evaluatePasswordStrength(value);
    const colors = ["var(--red)", "var(--red)", "var(--orange)", "var(--yellow)", "var(--green)"];
    meter.style.width = ((r.level + 1) * 20) + "%";
    meter.style.background = colors[r.level];
    $("passwordFeedback").textContent = t("pw" + r.level);
    $("passwordFeedback").style.color = colors[r.level];
    $("passwordTime").textContent = t("pwCrackTime", { time: formatDuration(r.seconds) });
    const matrix = $("passwordAttackMatrix");
    if (matrix) {
        matrix.replaceChildren();
        matrix.classList.remove("hidden");
        const scenarios = [
            { label: t("atkOnline"), sec: Math.pow(2, r.bits) / 2 / 100 },
            { label: t("atkGpu"), sec: r.seconds },
            { label: t("atkSuper"), sec: Math.pow(2, r.bits) / 2 / 1e12 }
        ];
        scenarios.forEach(s => {
            const cell = el("div", "atk-cell");
            cell.append(el("small", null, s.label), el("strong", null, formatDuration(s.sec)));
            matrix.append(cell);
        });
    }

    r.issues.forEach(issue => {
        issuesList.append(el("li", issue.good ? "good" : "warning", (issue.good ? "✓ " : "⚠ ") + t(issue.key, issue.params)));
    });
    if (r.level < 4) issuesList.append(el("li", "tip", "💡 " + t("passwordTip")));
}

$("passwordInput").addEventListener("input", evaluatePassword);

function updatePasswordToggle() {
    const hidden = $("passwordInput").type === "password";
    $("togglePassword").textContent = hidden ? t("show") : t("hide");
}
$("togglePassword").addEventListener("click", () => {
    const input = $("passwordInput");
    input.type = input.type === "password" ? "text" : "password";
    updatePasswordToggle();
    input.focus();
});

function updateChecklist() {
    const checks = [...document.querySelectorAll(".security-check")];
    const count = checks.filter(item => item.checked).length;
    $("checklistProgress").textContent = count + " / " + checks.length;
}
(function restoreChecklist() {
    const saved = asArray(store.get("cg_checklist", []));
    document.querySelectorAll(".security-check").forEach((check, i) => {
        check.checked = Boolean(saved[i]);
        check.addEventListener("change", () => {
            store.set("cg_checklist", [...document.querySelectorAll(".security-check")].map(c => c.checked));
            updateChecklist();
        });
    });
})();

$("exportChecklist")?.addEventListener("click", () => {
    const checks = [...document.querySelectorAll(".security-check")];
    const lines = [
        "CYBERGUARD X — " + t("securityChecklist"),
        "=".repeat(42),
        ""
    ];
    checks.forEach((c, i) => {
        lines.push(`${c.checked ? "[✓]" : "[ ]"} ${t("check" + (i + 1))}`);
    });
    lines.push("", t("assistantSms"), t("assistantMessenger"), t("assistantPayment"), t("assistantDeepfake"));
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "cyberguard-security-memo.txt";
    a.click();
    URL.revokeObjectURL(a.href);
});

/* ============================================================
   АНТИФИШИНГ: русский, таджикский, узбекский, английский
   ============================================================ */
const TEXT_RULES = {
    block: { weight: 30, words: [
        "заблокир", "блокировк", "приостановлен",
        "баста шуд", "басташуда", "масдуд",
        "bloklan", "to'xtatil", "блоклан", "тўхтатил"],
        en: ["suspended", "blocked", "locked", "deactivated"] },
    prize: { weight: 20, words: [
        "выиграл", "выигрыш", "приз", "подарок", "розыгрыш", "бонус", "компенсац", "выплат",
        "ғолиб", "мукофот", "тӯҳфа", "бурдед", "ҷоиза",
        "yutdingiz", "yutuq", "sovrin", "sovg'a", "sovga", "ютдингиз", "ютуқ", "совға", "соврин"],
        en: ["you won", "winner", "prize", "reward", "gift card", "lottery", "bonus"] },
    secret: { weight: 35, words: [
        "код из смс", "код из sms", "смс-код", "sms-код", "смс код", "sms код", "пин-код", "пинкод",
        "введите код", "сообщите код", "назовите код", "продиктуйте код", "отправьте код", "код из сообщения",
        "cvv", "cvc", "пароль", "данные карты", "номер карты", "срок действия карты",
        "рамзи sms", "рамзи смс", "коди sms", "коди смс", "рамзро", "парол", "рақами корт",
        "sms kod", "sms-kod", "smskod", "kodni kiriting", "kodni ayting", "kodni yuboring", "parol",
        "karta raqami", "смс кодни", "кодни киритинг", "кодни айтинг", "карта рақами"],
        en: ["sms code", "verification code", "one-time code", "otp", "pin", "password", "card number", "cvv"] },
    code: { weight: 10, words: ["код", "kod", "рамз"], en: ["code"] },
    urgency: { weight: 15, words: [
        "срочно", "немедленно", "в течение 24", "последний шанс", "только сегодня", "успейте", "иначе",
        "фаврӣ", "зудтар", "имрӯз", "фақат",
        "shoshiling", "tezda", "zudlik", "darhol", "bugunoq", "шошилинг", "тезда", "зудлик", "дарҳол"],
        en: ["urgent", "urgently", "immediately", "act now", "within 24", "last chance", "today only"] },
    money: { weight: 15, words: [
        "переведите", "переведи", "перевод", "скинь", "скиньте", "отправь деньги", "оплатите", "предоплат",
        "пополните", "комисси", "сомони",
        "пул ", "интиқол", "пардохт", "сомонӣ",
        "pul ", "o'tkaz", "to'lov", "ўтказ", "тўлов"],
        en: ["send money", "transfer", "payment required", "fee", "pay now", "wire"] },
    action: { weight: 15, words: [
        "перейдите", "по ссылке", "нажмите", "скачайте", "установите", "подтвердите", "авторизуйтесь", "войдите",
        "пахш кунед", "гузаред", "истинод", "тасдиқ", "зеркашӣ", "насб кунед",
        "bosing", "havola", "o'ting", "tasdiqlang", "yuklab", "o'rnating", "босинг", "ҳавола", "ўтинг", "тасдиқланг", "юклаб"],
        en: ["click", "follow the link", "download", "install", "verify your account", "confirm your identity", "log in"] },
    impersonation: { weight: 15, words: [
        "служба безопасности", "сотрудник банка", "техподдержка", "служба поддержки", "налоговая", "банк",
        "бонк", "хизмати амният", "кормандони бонк",
        "xavfsizlik xizmati", "хавфсизлик хизмати"],
        en: ["bank", "security service", "support team", "customer service"] },
    relative: { weight: 25, words: [
        "новый номер", "мой новый номер", "попал в беду", "попал в аварию", "нужны деньги",
        "рақами нав", "рақами навам", "yangi raqam", "янги рақам"],
        en: ["new number", "it's me", "i'm in trouble", "need money"] }
};
const COMBOS = [
    [["secret", "block"], 20, "combo_block_secret"],
    [["secret", "impersonation"], 20, "combo_impersonation_secret"],
    [["prize", "money"], 15, "combo_prize_money"],
    [["prize", "action"], 10, "combo_prize_action"],
    [["relative", "money"], 25, "combo_relative_money"]
];
const SAFE_HINTS = ["никому не сообщайте", "не сообщайте никому", "не сообщайте его", "никому не говорите",
    "ба ҳеҷ кас нагӯед", "ба касе нагӯед", "hech kimga aytmang", "ҳеч кимга айтманг",
    "do not share", "don't share", "never share"];
const VERDICT_LOCAL = {
    danger: { ru: "Опасно", tj: "Хатарнок", uz: "Xavfli", en: "Dangerous" },
    suspect: { ru: "Подозрительно", tj: "Шубҳанок", uz: "Shubhali", en: "Suspicious" },
    safe: { ru: "Признаков мошенничества не найдено", tj: "Аломати фиреб ёфт нашуд", uz: "Firibgarlik belgilari topilmadi", en: "No fraud signs found" }
};
const ADVICE = {
    ru: "Не переходи по ссылке и никому не сообщай код из SMS. Если пишут «из банка» — сам позвони в банк по номеру на обратной стороне карты.",
    tj: "Ба истинод нагузаред ва рамзи SMS-ро ба ҳеҷ кас нагӯед. Агар «аз бонк» нависанд — худатон ба бонк бо рақами пушти корт занг занед.",
    uz: "Havolaga o'tmang va SMS-kodni hech kimga aytmang. Agar «bankdan» yozishsa — o'zingiz bankka kartaning orqasidagi raqam orqali qo'ng'iroq qiling.",
    en: "Don’t open the link and never share an SMS code. If they say they’re “from the bank”, call the bank yourself using the number on the back of your card."
};

const escapeRx = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const RULE_REGEX = {};
for (const cat in TEXT_RULES) {
    RULE_REGEX[cat] = [
        ...TEXT_RULES[cat].words.map(w => ({ word: w.trim(), rx: new RegExp("(?<![\\p{L}\\p{N}'ʻ’])" + escapeRx(w.replace(/ё/g, "е")), "giu") })),
        ...TEXT_RULES[cat].en.map(w => ({ word: w, rx: new RegExp("(?<![\\p{L}\\p{N}])" + escapeRx(w) + "(?![\\p{L}])", "giu") }))
    ];
}
const MSG_URL_RX = /((?:https?:\/\/|www\.)[^\s<>"']+|(?<![\p{L}\p{N}@.])(?:[a-z0-9-]+\.)+[a-z]{2,10}(?:\/[^\s<>"']*)?)/giu;

function detectLanguage(text) {
    const s = text.toLowerCase();
    if (/[ҷӣӯ]/.test(s)) return "tj";
    if (s.includes("ў")) return "uz";
    const latin = (s.match(/[a-z]/g) || []).length;
    const cyr = (s.match(/[а-яёқғҳ]/g) || []).length;
    const words = s.split(/[^\p{L}'ʻ’]+/u);
    if (latin > cyr) {
        if (/[og]['ʻ’`]/.test(s) || words.some(w => ["siz", "sizning", "uchun", "bilan", "karta", "kartangiz", "hisob", "va", "hurmatli"].includes(w))) return "uz";
        return "en";
    }
    const tjHits = words.filter(w => ["шумо", "аст", "барои", "ки", "аз", "бо", "ин", "шуд", "кунед", "намоед",
        "фиристед", "гузаред", "корти", "рамзи", "бонки", "ҳисоби", "мо", "ба"].includes(w)).length;
    const uzHits = words.filter(w => ["сиз", "учун", "билан", "сизнинг", "картангиз", "ҳисобингиз", "қилинг",
        "юборинг", "бўлди", "кодни"].includes(w)).length;
    if (/[қғҳ]/.test(s) || tjHits >= 2 || uzHits >= 2) {
        return uzHits > tjHits ? "uz" : "tj";
    }
    return "ru";
}

// Невидимые символы (zero-width и мягкий перенос): мошенники вставляют их внутрь слов,
// чтобы «перейдите» или «alif» не совпадали с фильтрами. Убираем их перед проверкой.
const INVISIBLE_RX = /[\u00AD\u180E\u200B-\u200F\u2060-\u2064\uFEFF]/g;

function analyzeMessageCore(input) {
    const rawText = String(input).slice(0, 5000);
    const hiddenChars = (rawText.match(INVISIBLE_RX) || []).length;
    const text = hiddenChars ? rawText.replace(INVISIBLE_RX, "") : rawText;
    const urls = [];
    const urlRanges = [];
    const seen = new Set();
    for (const m of text.matchAll(MSG_URL_RX)) {
        const r = analyzeUrlCore(m[0]);
        if (!r) continue;
        urlRanges.push({ start: m.index, end: m.index + m[0].length, type: "url", risk: r.risk });
        if (!seen.has(r.raw.toLowerCase()) && urls.length < 10) { seen.add(r.raw.toLowerCase()); urls.push(r); }
    }
    let words = text;
    urlRanges.forEach(r => { words = words.slice(0, r.start) + " ".repeat(r.end - r.start) + words.slice(r.end); });
    words = words.replace(/ё/g, "е").replace(/Ё/g, "Е");
    const lang = detectLanguage(urlRanges.length && !words.trim() ? text : words);

    const found = {};
    const wordRanges = [];
    for (const cat in RULE_REGEX) {
        const hits = new Set();
        RULE_REGEX[cat].forEach(({ word, rx }) => {
            rx.lastIndex = 0;
            for (const m of words.matchAll(rx)) {
                hits.add(word);
                wordRanges.push({ start: m.index, end: m.index + m[0].trimEnd().length, type: "word", cat });
            }
        });
        if (hits.size) found[cat] = [...hits].slice(0, 5);
    }
    if (found.secret) delete found.code;

    let score = Object.keys(found).reduce((sum, cat) => sum + TEXT_RULES[cat].weight, 0);
    const lowerText = words.toLowerCase();
    const safeReasons = [];
    if (SAFE_HINTS.some(h => lowerText.includes(h)) && !found.block && !found.prize && !found.relative) {
        // Обычное SMS с кодом: слово «код/рамз» стоит внутри предупреждения «никому не сообщайте».
        // Если нет ссылок, денег и «сотрудников банка» — это не просьба назвать код.
        const plainOtp = found.secret && !urls.length && !found.money && !found.impersonation;
        score -= plainOtp ? TEXT_RULES.secret.weight : 15;
        safeReasons.push("safeHintOtp");
    }
    const combos = [];
    COMBOS.forEach(([cats, bonus, key]) => {
        if (cats.every(c => found[c])) { score += bonus; combos.push(key); }
    });
    if (hiddenChars) {
        // В обычной переписке невидимых символов внутри слов не бывает
        score += 25;
        combos.push("hiddenChars");
    }

    const urlScore = Math.max(0, ...urls.map(u => u.risk));
    score += urlScore;
    if (urls.length && urls.every(u => u.official)) score -= 15;
    if (urls.length && Object.keys(found).length && urlScore > 0) score += 10;
    score = Math.max(0, Math.min(100, score));
    const verdict = score >= 60 ? "danger" : score >= 30 ? "suspect" : "safe";

    const ranges = [...urlRanges, ...wordRanges.filter(r => r.cat !== "code" || found.code)];
    return { text, score, verdict, lang, found, combos, safeReasons, urls, ranges, hiddenChars };
}

let lastMessage = null;

function analyzeMessage(input, record = true) {
    const text = (input !== undefined ? input : $("messageInput").value).trim();
    const result = $("messageResult");
    result.replaceChildren();
    result.classList.remove("hidden");

    if (!text) {
        result.append(el("p", "signal warning", t("messageEmpty")));
        lastMessage = null;
        return;
    }
    lastMessage = text;
    const r = analyzeMessageCore(text);
    result.dataset.verdict = r.verdict;

    const heading = el("div", "result-heading");
    const titleText = r.verdict === "danger" ? "⛔ " + t("msgDanger") : r.verdict === "suspect" ? "⚠ " + t("msgSuspect") : "✓ " + t("msgSafe");
    const title = el("strong", "result-title", titleText);
    title.style.color = riskColor(r.score);
    const score = el("span", "result-score", r.score + "%");
    score.style.color = riskColor(r.score);
    heading.append(title, score);

    const bar = el("div", "risk-bar");
    const fill = el("div");
    fill.style.width = r.score + "%";
    fill.style.background = riskColor(r.score);
    bar.append(fill);

    const meta = el("p", "result-domain", t("msgLang", { lang: t("lang_" + r.lang) }));
    if (r.lang !== language) {
        const local = VERDICT_LOCAL[r.verdict][r.lang];
        if (local) meta.append(document.createTextNode(" • " + local));
    }

    result.append(heading, bar, meta);

    result.append(el("h4", "result-subtitle", t("msgYourText")));
    result.append(highlightMessage(r));

    result.append(el("h4", "result-subtitle", t("msgFound")));
    const list = el("div", "signal-list");
    r.combos.forEach(key => list.append(el("div", "signal danger", "🎯 " + t(key))));
    Object.keys(r.found).forEach(cat => {
        const row = el("div", "signal warning");
        row.append(document.createTextNode("⚠ " + t("cat_" + cat)));
        const tags = el("div", "word-tags");
        r.found[cat].forEach(w => tags.append(el("span", null, w)));
        row.append(tags);
        list.append(row);
    });
    r.safeReasons.forEach(key => list.append(el("div", "signal good", "✓ " + t(key))));
    if (!list.children.length && !r.urls.length) list.append(el("div", "signal good", "✓ " + t("noFindings")));
    result.append(list);

    if (r.urls.length) {
        result.append(el("h4", "result-subtitle", t("msgLinks")));
        r.urls.forEach(u => {
            const box = el("div", "url-card");
            renderUrlResult(box, u);
            box.querySelector(".recommendation")?.remove();
            const scanBtn = el("button", "text-button", t("openInScanner"));
            scanBtn.type = "button";
            scanBtn.style.marginTop = "8px";
            scanBtn.addEventListener("click", () => {
                $("urlInput").value = u.raw;
                showPage("scannerPage");
                analyzeURL(u.raw, false);
            });
            box.append(scanBtn);
            result.append(box);
        });
    }

    const advice = el("div", "advice");
    advice.append(el("strong", null, t("adviceTitle")));
    if (r.verdict === "safe") {
        advice.append(el("p", null, t("messageTip")));
    } else {
        advice.append(el("p", null, ADVICE[language]));
        if (r.lang !== language && ADVICE[r.lang]) advice.append(el("p", "muted", ADVICE[r.lang]));
    }
    result.append(advice);

    if (record) {
        registerCheck(r.score);
        logActivity("msg", maskDigits(text.replace(/\s+/g, " ")).slice(0, 60), r.score);
        updateDashboard();
    }
}

function highlightMessage(r) {
    const box = el("div", "message-preview");
    const ranges = r.ranges.slice().sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
    let pos = 0;
    ranges.forEach(range => {
        if (range.start < pos || range.end <= range.start) return;
        if (range.start > pos) box.append(document.createTextNode(r.text.slice(pos, range.start)));
        const mark = el("mark", range.type === "url" ? "hl-link" : "hl", r.text.slice(range.start, range.end));
        if (range.type === "url") mark.style.color = riskColor(range.risk);
        else mark.title = t("cat_" + range.cat);
        box.append(mark);
        pos = range.end;
    });
    if (pos < r.text.length) box.append(document.createTextNode(r.text.slice(pos)));
    return box;
}

const MESSAGE_EXAMPLES = [
    "Уважаемый клиент! Ваша карта заблокирована службой безопасности банка. Для разблокировки срочно перейдите по ссылке http://alif-bank-tj.xyz/login и введите код из SMS.",
    "Табрик! Шумо 5000 сомонӣ бурдед! Барои гирифтани ҷоиза фаврӣ ба истинод гузаред: bit.ly/tuhfa-tj ва пардохти хизматро интиқол диҳед.",
    "Hurmatli mijoz! Kartangiz bloklandi. Tezda havolaga o'ting va SMS kodni kiriting: https://a1if-tj.top/verify",
    "Мама, это мой новый номер. Попал в беду, срочно нужны деньги, переведи 2000 сомони на эту карту, потом всё объясню",
    "Скачайте новое приложение банка по ссылке: http://eskhata-online.com/update/eskhata.apk",
    "Привет! Завтра в 9:00 репетиция защиты проекта в кабинете информатики. Не опаздывай 🙂"
];

$("messageButton").addEventListener("click", () => analyzeMessage());
$("messageInput").addEventListener("keydown", event => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) analyzeMessage();
});
document.querySelectorAll("[data-msg]").forEach(chip => {
    chip.addEventListener("click", () => {
        $("messageInput").value = MESSAGE_EXAMPLES[Number(chip.dataset.msg)];
        analyzeMessage();
        $("messageResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
});

/* ============================================================
   КИБЕРАКАДЕМИЯ + СЕРТИФИКАТ
   ============================================================ */
const questions = [
    { q: "quiz1", answers: ["quiz1a", "quiz1b", "quiz1c", "quiz1d"], correct: 1, explanation: "answer1" },
    { q: "quiz2", answers: ["quiz2a", "quiz2b", "quiz2c", "quiz2d"], correct: 0, explanation: "answer2" },
    { q: "quiz3", answers: ["quiz3a", "quiz3b", "quiz3c", "quiz3d"], correct: 1, explanation: "answer3" },
    { q: "quiz4", answers: ["quiz4a", "quiz4b", "quiz4c", "quiz4d"], correct: 2, explanation: "answer4" },
    { q: "quiz5", answers: ["quiz5a", "quiz5b", "quiz5c", "quiz5d"], correct: 0, explanation: "answer5" },
    { q: "quiz6", answers: ["quiz6a", "quiz6b", "quiz6c", "quiz6d"], correct: 1, explanation: "answer6" },
    { q: "quiz7", answers: ["quiz7a", "quiz7b", "quiz7c", "quiz7d"], correct: 2, explanation: "answer7" },
    { q: "quiz8", answers: ["quiz8a", "quiz8b", "quiz8c", "quiz8d"], correct: 2, explanation: "answer8" },
    { q: "quiz9", answers: ["quiz9a", "quiz9b", "quiz9c", "quiz9d"], correct: 1, explanation: "answer9" },
    { q: "quiz10", visual: "quiz10Visual", answers: ["quiz10a", "quiz10b", "quiz10c", "quiz10d"], correct: 1, explanation: "answer10" },
    { q: "quiz11", visual: "quiz11Visual", answers: ["quiz11a", "quiz11b", "quiz11c", "quiz11d"], correct: 1, explanation: "answer11" }
];

let questionIndex = 0;
let chosenAnswer = null;
let sessionScore = 0;

function updateQuiz() {
    const total = questions.length;
    const finished = questionIndex >= total;
    $("quizScore").textContent = quizScore + " " + t("pointsLabel");
    $("quizNumber").textContent = t("questionLabel") + " " + Math.min(questionIndex + 1, total) + " / " + total;
    $("quizProgressBar").style.width = Math.min(100, ((finished ? total : questionIndex + 1) / total) * 100) + "%";

    const answers = $("quizAnswers");
    const next = $("nextQuestion");
    const visualBox = $("quizVisualBox");
    const certBox = $("certBox");
    answers.replaceChildren();
    visualBox?.classList.add("hidden");
    certBox?.classList.add("hidden");

    if (finished) {
        $("quizQuestion").textContent = t("quizFinished") + " " + sessionScore + " / " + total;
        $("quizFeedback").textContent = "";
        next.disabled = false;
        next.textContent = t("quizRestart");
        if (sessionScore >= Math.ceil(total * 0.7)) {
            certBox?.classList.remove("hidden");
        }
        return;
    }

    const question = questions[questionIndex];
    $("quizQuestion").textContent = t(question.q);

    if (question.visual && visualBox) {
        visualBox.textContent = t(question.visual);
        visualBox.classList.remove("hidden");
    }

    question.answers.forEach((answer, index) => {
        const button = el("button", "quiz-answer", t(answer));
        button.type = "button";
        if (chosenAnswer !== null) {
            button.disabled = true;
            if (index === question.correct) button.classList.add("correct");
            if (index === chosenAnswer && index !== question.correct) button.classList.add("wrong");
        }
        button.addEventListener("click", () => selectAnswer(index));
        answers.append(button);
    });

    if (chosenAnswer !== null) {
        const ok = chosenAnswer === question.correct;
        $("quizFeedback").textContent = (ok ? t("quizCorrect") : t("quizWrong")) + " " + t(question.explanation);
        $("quizFeedback").className = "quiz-feedback " + (ok ? "ok" : "bad");
    } else {
        $("quizFeedback").textContent = "";
        $("quizFeedback").className = "quiz-feedback";
    }
    next.disabled = chosenAnswer === null;
    next.textContent = t("nextQuestion");
}

function selectAnswer(index) {
    if (chosenAnswer !== null || questionIndex >= questions.length) return;
    chosenAnswer = index;
    if (index === questions[questionIndex].correct) {
        sessionScore++;
        quizScore++;
        store.set("cg_quiz_score", quizScore);
        window.dispatchEvent(new CustomEvent("cg:xp-gain", { detail: { xp: 20, kind: "quiz" } }));
    }
    updateQuiz();
}

$("nextQuestion").addEventListener("click", () => {
    if (questionIndex >= questions.length) {
        questionIndex = 0;
        sessionScore = 0;
        chosenAnswer = null;
        updateQuiz();
        return;
    }
    if (chosenAnswer === null) return;
    questionIndex++;
    chosenAnswer = null;
    if (questionIndex >= questions.length) {
        quizBest = Math.max(quizBest, sessionScore);
        store.set("cg_quiz_best", quizBest);
        logActivity("quiz", sessionScore + " / " + questions.length, 0);
        updateDashboard();
    }
    updateQuiz();
});

/* ============================================================
   КИБЕРПОМОЩНИК
   ============================================================ */
function addChatMessage(text, type) {
    const message = el("div", "chat-message " + type, text);
    $("chatMessages").append(message);
    $("chatMessages").scrollTop = $("chatMessages").scrollHeight;
}

const ASSISTANT_TOPICS = [
    [/deepfake|дипфейк|клон|голос|ии|ai|нейросет|овози сунъ/g, "assistantDeepfake"],
    [/telegram|whatsapp|imo|мессенджер|телеграм|ватсап|облачн|сеанс|qr|голосован|овоз|мессенҷер/g, "assistantMessenger"],
    [/безопасн\S*\s*счет|безопасн\S*\s*счёт|anydesk|rustdesk|teamviewer|перевод|оплат|чек|скриншот|ошибочн|пардохт|интиқол|safe\s*account|payment/g, "assistantPayment"],
    [/мам|мама|новый номер|родствен|модар|рақами нав|хешованд|mom|new number|relative|yangi raqam/g, "assistantRelative"],
    [/sms|смс|код|рамз|otp|one-time/g, "assistantSms"],
    [/apk|приложен|барнома|\bapp\b|application/g, "assistantApk"],
    [/wi-?fi|вай-?фай|вайфай/g, "assistantWifi"],
    [/флешк|usb|ярлык|миёнбур|shortcut/g, "assistantUsb"],
    [/password|парол/g, "assistantPassword"],
    [/phishing|фишинг|мошенн|фиреб|қаллоб|scam/g, "assistantPhishing"],
    [/link|ссылк|url|истинод/g, "assistantLinks"],
    [/2fa|two.factor|двухфактор|аутентификац|дуқадама/g, "assistant2fa"],
    [/update|обновлен|навсоз/g, "assistantUpdates"],
    [/backup|резервн|копи|нусха/g, "assistantBackup"],
    [/virus|malware|вирус|вредонос/g, "assistantVirus"],
    [/safe|безопас|защит|амният|бехатар|ҳифз/g, "assistantSafe"]
];

function assistantReply(input) {
    const text = input.toLowerCase();
    const scored = [];
    for (const [rx, key] of ASSISTANT_TOPICS) {
        rx.lastIndex = 0;
        const matches = text.match(rx);
        if (matches && matches.length) {
            scored.push({ key, count: matches.length });
        }
    }
    if (!scored.length) return t("assistantDefault");
    scored.sort((a, b) => b.count - a.count);
    return scored.slice(0, 2).map(s => t(s.key)).join("\n\n");
}

function sendChat(textArg) {
    const input = $("chatInput");
    const text = (textArg !== undefined ? textArg : input.value).trim();
    if (!text) return;
    addChatMessage(text, "user");
    input.value = "";
    setTimeout(() => addChatMessage(assistantReply(text), "bot"), 250);
}

$("chatButton").addEventListener("click", () => sendChat());
$("chatInput").addEventListener("keydown", event => {
    if (event.key === "Enter") sendChat();
});
document.querySelectorAll("[data-ask]").forEach(chip => {
    chip.addEventListener("click", () => sendChat(t(chip.dataset.ask)));
});

function initializeAssistant() {
    $("chatMessages").replaceChildren();
    addChatMessage(t("welcomeAssistant"), "bot");
}

function initialize() {
    initializeAssistant();
    updateLanguage();
}

initialize();


/* ============================================================
   ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (ТЁМНАЯ / СВЕТЛАЯ)
   ============================================================ */
let currentTheme = store.getString("cg_theme") === "light" ? "light" : "dark";

function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    if (currentTheme === "light") {
        document.documentElement.setAttribute("data-theme", "light");
    } else {
        document.documentElement.removeAttribute("data-theme");
    }
    store.setString("cg_theme", currentTheme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", currentTheme === "light" ? "#f1f5f9" : "#080b16");

    const icon = $("themeIcon");
    const label = $("themeLabel");
    if (icon) icon.textContent = currentTheme === "light" ? "🌙" : "☀️";
    if (label) {
        label.dataset.i18n = currentTheme === "light" ? "themeDark" : "themeLight";
        label.textContent = t(label.dataset.i18n);
    }

    // Перерисовываем график с новыми цветами CSS-переменных
    if (typeof drawChart === "function") drawChart();
}

$("themeToggle")?.addEventListener("click", () => {
    applyTheme(currentTheme === "light" ? "dark" : "light");
});

window.addEventListener("cg:lang-change", () => {
    const label = $("themeLabel");
    if (label) {
        label.dataset.i18n = currentTheme === "light" ? "themeDark" : "themeLight";
        label.textContent = t(label.dataset.i18n);
    }
});

applyTheme(currentTheme);

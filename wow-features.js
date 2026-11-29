"use strict";

/* =========================================================
   CYBERGUARD X — ULTIMATE WOW-FEATURES MODULE (v7.0)
   1. Live Social Engineering Simulator (5 сценариев + таймер давления)
   2. QR-Code Image Security Scanner (BarcodeDetector)
   3. Zero-Width Unicode Steganography Lab
   4. AI Deepfake & Voice Clone Detector
   5. Gamification (XP, Ranks, 6 Badges, Web Audio API FX)
   6. Canvas Certificate & Visual Security Report (PNG)
   ========================================================= */

(() => {
    if (typeof translations === "undefined" || typeof t !== "function") return;

    const WOW_DICT = {
        ru: {
            yourRank: "ВАШ КИБЕР-РАНГ",
            startSimBtn: "🎭 Симулятор мошенников →",
            qaSimulator: "Симулятор социальной инженерии",
            qaCryptoLab: "Стеганография и Дипфейк-лаборатория",
            simulator: "Симулятор атак",
            cryptoLab: "Стеганография и ИИ",

            achievementsTitle: "Достижения Киберзащитника",
            achievementsSub: "Выполняйте проверки, ловите мошенников и открывайте награды",
            badgeUnlocked: "ДОСТИЖЕНИЕ РАЗБЛОКИРОВАНО!",

            rank0: "Кибер-Кадет",
            rank1: "Аналитик Угроз",
            rank2: "Охотник за Фишингом",
            rank3: "Архитектор Киберзащиты",

            b_first_scan: "Первый скан",
            b_first_scan_d: "Проверить первую ссылку или сообщение",
            b_threat_hunter: "Охотник за угрозами",
            b_threat_hunter_d: "Обнаружить 3 опасных сигнала",
            b_sim_master: "Железные нервы",
            b_sim_master_d: "Победить мошенника в симуляторе",
            b_stego_agent: "Крипто-Агент",
            b_stego_agent_d: "Спрятать секретное сообщение в текст",
            b_fortress_pro: "Мастер паролей",
            b_fortress_pro_d: "Создать или проверить надёжный пароль",
            b_graduate: "Выпускник Академии",
            b_graduate_d: "Сдать экзамен Киберакадемии",

            simTitle: "Симулятор социальной инженерии",
            simSubtitle: "Интерактивная ролевая игра: сможете ли вы устоять перед психологическим давлением мошенника?",
            sim0Title: "«Звонок из службы безопасности»",
            sim0Desc: "Срочный звонок о подозрительном переводе и коде из SMS",
            sim1Title: "«Взломанный друг в Telegram»",
            sim1Desc: "Близкий друг просит проголосовать или занять 1500 сомони",
            sim2Title: "«Выигрыш смартфона и комиссия»",
            sim2Desc: "Вам обещают приз — нужно лишь оплатить доставку",
            sim3Title: "«Продление SIM-карты оператора»",
            sim3Desc: "Лже-оператор просит код из SMS, чтобы номер не заблокировали",
            sim4Title: "«Установка AnyDesk под видом поддержки»",
            sim4Desc: "Просят включить демонстрацию экрана для «настройки защиты»",
            simStressLow: "⏱ СТРЕСС: НИЗКИЙ",
            simStressMed: "⏱ СТРЕСС: СРЕДНИЙ",
            simStressHigh: "⏱ СТРЕСС: ВЫСОКИЙ",
            simSafety: "ЗАЩИТА",
            simRestart: "↻ Пройти сценарий заново",
            simNextScenario: "Следующий сценарий →",
            simWinTitle: "🏆 Отличная работа! Вы раскусили мошенника",
            simLoseTitle: "⛔ Вы попались на уловку мошенников",
            simTimeoutExplain: "Время вышло! Мошенники специально создают искусственную панику, чтобы вы не успели подумать. Всегда берите паузу и кладите трубку.",

            labTitle: "Лаборатория стеганографии и ИИ-дипфейков",
            labSubtitle: "Спрячьте невидимый водяной знак в обычном тексте и проверьте звонок на клонирование голоса ИИ.",
            stegoEncodeTitle: "🕵️ Спрятать секретный текст (Zero-Width стеганография)",
            stegoEncodeDesc: "Встройте невидимое сообщение внутрь обычной фразы. Визуально текст не изменится!",
            stegoCoverLabel: "Обычный текст (виден всем)",
            stegoSecretLabel: "Секретное сообщение (будет скрыто внутри)",
            stegoSecretPh: "Например: Код доступа 7749",
            stegoEncodeBtn: "Зашифровать в текст",
            stegoEncodedOk: "✓ Секрет успешно вшит! Скопируйте текст ниже и вставьте в любой мессенджер или в окно справа:",
            stegoDecodeTitle: "🔍 Найти и извлечь скрытый текст",
            stegoDecodeDesc: "Вставьте любой подозрительный текст, чтобы проверить, нет ли внутри невидимых символов.",
            stegoDecodePh: "Вставьте текст для сканирования...",
            stegoDecodeBtn: "Просканировать текст",
            stegoFound: "🔓 Обнаружено скрытое сообщение ({n} невидимых бит):",
            stegoNotFound: "✓ Скрытых невидимых символов не обнаружено.",

            dfTitle: "🎭 Детектор ИИ-дипфейков и клонирования голоса",
            dfDesc: "Мошенники используют нейросети, чтобы подделать голос родных по 3-секундной записи. Отметьте признаки:",
            dfBtn: "Оценить риск дипфейка",
            dfFlag0: "Голос звучит как у родственника, но интонация монотонная или «металлическая»",
            dfFlag0_h: "Нейросети часто сглаживают живые эмоции и дыхание между фразами.",
            dfFlag1: "Звонят по видеосвязи, но изображение размытое, тёмное или связь «обрывается» через 5 секунд",
            dfFlag1_h: "Классический приём, чтобы вы не успели заметить артефакты генерации лица.",
            dfFlag2: "Человек срочно просит деньги или код и отказывается ответить на личный вопрос из детства",
            dfFlag2_h: "ИИ не знает семейных секретов и кодовых слов.",
            dfFlag3: "Звонок поступил с незнакомого номера или нового аккаунта в мессенджере",
            dfFlag3_h: "Подмена голоса всегда сочетается с чужим номером.",
            dfDanger: "Высокая вероятность ИИ-подделки!",
            dfSuspect: "Подозрительные признаки подмены голоса/видео",
            dfSafe: "Явных признаков дипфейка не отмечено",
            dfAdvice: "Немедленно положите трубку и перезвоните родственнику по его старому, проверенному номеру. Задайте семейное кодовое слово.",

            certTitle: "🎓 Поздравляем! Скачайте именной сертификат Киберзащитника",
            certNamePh: "Введите ваше имя и фамилию...",
            certBtn: "🏆 Скачать сертификат (PNG)"
        },

        tj: {
            yourRank: "РУТБАИ КИБЕРИИ ШУМО",
            startSimBtn: "🎭 Симулятори қаллобон →",
            qaSimulator: "Симулятори муҳандисии иҷтимоӣ",
            qaCryptoLab: "Стеганография ва лабораторияи AI",
            simulator: "Симулятори ҳамла",
            cryptoLab: "Стеганография ва AI",

            achievementsTitle: "Дастовардҳои Муҳофизи киберӣ",
            achievementsSub: "Санҷишҳоро иҷро кунед, қаллобонро ошкор созед ва мукофот гиред",
            badgeUnlocked: "ДАСТОВАРДИ НАВ КУШОДА ШУД!",

            rank0: "Кадети Киберӣ",
            rank1: "Таҳлилгари Таҳдидҳо",
            rank2: "Шикорчии Фишинг",
            rank3: "Меъмори Амнияти Киберӣ",

            b_first_scan: "Аввалин санҷиш",
            b_first_scan_d: "Аввалин истинод ё паёмро санҷед",
            b_threat_hunter: "Шикорчии таҳдидҳо",
            b_threat_hunter_d: "3 аломати хатарнокро ошкор кунед",
            b_sim_master: "Асабҳои оҳанин",
            b_sim_master_d: "Дар симулятор қаллобро мағлуб кунед",
            b_stego_agent: "Агенти Крипто",
            b_stego_agent_d: "Паёми махфиро дар матн пинҳон кунед",
            b_fortress_pro: "Устоди паролҳо",
            b_fortress_pro_d: "Пароли мустаҳкам созед ё санҷед",
            b_graduate: "Хатмкардаи Академия",
            b_graduate_d: "Имтиҳони Академияи кибериро супоред",

            simTitle: "Симулятори муҳандисии иҷтимоӣ",
            simSubtitle: "Бозии интерактивӣ: оё шумо метавонед ба фишори равонии қаллоб тоб оваред?",
            sim0Title: "«Занг аз хадамоти амният»",
            sim0Desc: "Занги фаврӣ дар бораи интиқоли шубҳанок ва рамзи SMS",
            sim1Title: "«Ҳисоби рахнашудаи дӯст дар Telegram»",
            sim1Desc: "Дӯсти наздик хоҳиш мекунад, ки овоз диҳед ё 1500 сомонӣ қарз диҳед",
            sim2Title: "«Бурди смартфон ва комиссия»",
            sim2Desc: "Ба шумо ҷоиза ваъда медиҳанд — танҳо ҳаққи расониданро пардохт кунед",
            sim3Title: "«Тамдиди мӯҳлати SIM-корт»",
            sim3Desc: "Оператори қалбакӣ рамзи SMS-ро мепурсад, то рақам баста нашавад",
            sim4Title: "«Насби AnyDesk ҳамчун дастгирӣ»",
            sim4Desc: "Мепурсанд, ки намоиши экранро барои «танзими ҳифз» фаъол кунед",
            simStressLow: "⏱ ФИШОР: ПАСТ",
            simStressMed: "⏱ ФИШОР: МИЁНА",
            simStressHigh: "⏱ ФИШОР: БАЛАНД",
            simSafety: "ҲИМОЯ",
            simRestart: "↻ Аз нав гузаштан",
            simNextScenario: "Сенарияи навбатӣ →",
            simWinTitle: "🏆 Офарин! Шумо қаллобро фош кардед",
            simLoseTitle: "⛔ Шумо ба доми қаллобон афтодед",
            simTimeoutExplain: "Вақт тамом шуд! Қаллобон махсус шитоб мекунонанд, то шумо фикр карда натавонед. Ҳамеша таваққуф кунед ва гӯширо гузоред.",

            labTitle: "Лабораторияи стеганография ва дипфейкҳои AI",
            labSubtitle: "Нишонаи ноаёнро дар матни оддӣ пинҳон кунед ва зангро барои тақлиди овози AI санҷед.",
            stegoEncodeTitle: "🕵️ Пинҳон кардани матни махфӣ (Zero-Width)",
            stegoEncodeDesc: "Паёми ноаёнро дар дохили ҷумлаи оддӣ ҷойгир кунед. Матн аз берун тағйир намеёбад!",
            stegoCoverLabel: "Матни оддӣ (ба ҳама намоён)",
            stegoSecretLabel: "Паёми махфӣ (дар дохил пинҳон мешавад)",
            stegoSecretPh: "Масалан: Рамзи махфӣ 7749",
            stegoEncodeBtn: "Ба матн пинҳон кардан",
            stegoEncodedOk: "✓ Сир бомуваффақият пинҳон шуд! Матни зеринро нусхабардорӣ кунед:",
            stegoDecodeTitle: "🔍 Ёфтан ва баровардани матни пинҳонӣ",
            stegoDecodeDesc: "Ҳар гуна матни шубҳанокро гузоред, то аломатҳои ноаёнро санҷед.",
            stegoDecodePh: "Матнро барои санҷиш гузоред...",
            stegoDecodeBtn: "Санҷиши матн",
            stegoFound: "🔓 Паёми пинҳонӣ ёфт шуд ({n} бити ноаён):",
            stegoNotFound: "✓ Аломатҳои ноаёни пинҳонӣ ёфт нашуданд.",

            dfTitle: "🎭 Детектори дипфейкҳои AI ва тақлиди овоз",
            dfDesc: "Қаллобон шабакаҳои нейрониро истифода мебаранд, то овози наздиконро тақлид кунанд. Аломатҳоро қайд кунед:",
            dfBtn: "Арзёбии эҳтимолияти дипфейк",
            dfFlag0: "Овоз ба хешованд монанд аст, вале оҳанг якранг ё «металлӣ» мебошад",
            dfFlag0_h: "Шабакаҳои нейронӣ аксар вақт эҳсосоти зинда ва нафаскаширо ҳамвор мекунанд.",
            dfFlag1: "Занги видеоӣ мекунанд, вале тасвир хира, торик аст ё пас аз 5 сония қатъ мешавад",
            dfFlag1_h: "Усули маъмул, то шумо камбудиҳои тасвири сунъиро набинед.",
            dfFlag2: "Шахс фавран пул ё рамз мепурсад ва ба саволи шахсии оилавӣ ҷавоб намедиҳад",
            dfFlag2_h: "AI асрори оилавӣ ва калимаҳои махфиро намедонад.",
            dfFlag3: "Занг аз рақами ношинос ё ҳисоби нави мессенҷер омад",
            dfFlag3_h: "Тақлиди овоз ҳамеша бо рақами бегона истифода мешавад.",
            dfDanger: "Эҳтимолияти баланди қалбакии AI!",
            dfSuspect: "Аломатҳои шубҳаноки ивазкунии овоз/видео",
            dfSafe: "Аломатҳои равшани дипфейк қайд нашудаанд",
            dfAdvice: "Фавран гӯширо гузоред ва ба рақами кӯҳнаи хешовандатон занг занед. Калимаи махфии оилавиро пурсед.",

            certTitle: "🎓 Табрик! Сертификати номии Муҳофизи кибериро зеркашӣ кунед",
            certNamePh: "Ном ва насаби худро ворид кунед...",
            certBtn: "🏆 Зеркашии сертификат (PNG)"
        },

        en: {
            yourRank: "YOUR CYBER RANK",
            startSimBtn: "🎭 Try Scam Simulator →",
            qaSimulator: "Live Social Engineering Simulator",
            qaCryptoLab: "Steganography & Deepfake Lab",
            simulator: "Scam Simulator",
            cryptoLab: "Stego & Deepfake Lab",

            achievementsTitle: "Cyber Defender Achievements",
            achievementsSub: "Complete checks, spot traps and unlock badges",
            badgeUnlocked: "ACHIEVEMENT UNLOCKED!",

            rank0: "Cyber Cadet",
            rank1: "Threat Analyst",
            rank2: "Phishing Hunter",
            rank3: "Chief Security Architect",

            b_first_scan: "First Scan",
            b_first_scan_d: "Check your first link or message",
            b_threat_hunter: "Threat Hunter",
            b_threat_hunter_d: "Detect 3 dangerous signals",
            b_sim_master: "Nerves of Steel",
            b_sim_master_d: "Defeat a scammer in the simulator",
            b_stego_agent: "Crypto Agent",
            b_stego_agent_d: "Hide a secret message inside plain text",
            b_fortress_pro: "Password Master",
            b_fortress_pro_d: "Generate or verify a strong password",
            b_graduate: "Academy Graduate",
            b_graduate_d: "Pass the Cyber Academy exam",

            simTitle: "Live Social Engineering Simulator",
            simSubtitle: "Interactive roleplay: can you resist psychological pressure from a real scammer?",
            sim0Title: "“Bank Security Call”",
            sim0Desc: "Urgent call about a suspicious transfer & SMS code",
            sim1Title: "“Hacked Friend in Telegram”",
            sim1Desc: "A close friend asks to vote or lend 1500 TJS urgently",
            sim2Title: "“Fake Prize & Commission”",
            sim2Desc: "You won a smartphone — just pay a small delivery fee",
            sim3Title: "“SIM Card Expiration”",
            sim3Desc: "Fake mobile operator asks for SMS code to extend SIM",
            sim4Title: "“Install AnyDesk Support”",
            sim4Desc: "Scammer asks for remote screen access to “fix” your account",
            simStressLow: "⏱ STRESS: LOW",
            simStressMed: "⏱ STRESS: MEDIUM",
            simStressHigh: "⏱ STRESS: HIGH",
            simSafety: "SAFETY",
            simRestart: "↻ Replay scenario",
            simNextScenario: "Next scenario →",
            simWinTitle: "🏆 Great job! You outsmarted the scammer",
            simLoseTitle: "⛔ You fell into the scammer's trap",
            simTimeoutExplain: "Time is up! Scammers create artificial urgency so you don't have time to think. Always pause and hang up.",

            labTitle: "Steganography & Deepfake Lab",
            labSubtitle: "Hide secret watermarks in plain text using invisible Zero-Width Unicode characters & check AI Deepfake red flags.",
            stegoEncodeTitle: "🕵️ Hide Secret Text (Zero-Width Steganography)",
            stegoEncodeDesc: "Embed an invisible message inside normal cover text. Visually it looks completely ordinary!",
            stegoCoverLabel: "Cover text (visible to everyone)",
            stegoSecretLabel: "Secret message (hidden inside)",
            stegoSecretPh: "e.g., Access Code 7749",
            stegoEncodeBtn: "Encrypt into Text",
            stegoEncodedOk: "✓ Secret embedded! Copy the text below and paste it into any messenger or the scanner on the right:",
            stegoDecodeTitle: "🔍 Detect & Extract Hidden Watermark",
            stegoDecodeDesc: "Paste any suspicious text to check if invisible Zero-Width characters are hiding inside it.",
            stegoDecodePh: "Paste text to scan for hidden characters...",
            stegoDecodeBtn: "Scan for Hidden Data",
            stegoFound: "🔓 Hidden message extracted ({n} invisible bits):",
            stegoNotFound: "✓ No hidden invisible characters detected.",

            dfTitle: "🎭 AI Deepfake & Voice Clone Detector Checklist",
            dfDesc: "Scammers now use AI to clone voices of relatives or bosses in 3 seconds. Tick signs you notice in a call or video:",
            dfBtn: "Evaluate Deepfake Probability",
            dfFlag0: "Voice sounds like a relative, but intonation is flat or slightly metallic",
            dfFlag0_h: "AI models often smooth out natural breathing and emotional micro-pauses.",
            dfFlag1: "Video call is blurry, dark, or disconnects after 5 seconds",
            dfFlag1_h: "A classic trick so you don't spot face-swapping visual glitches.",
            dfFlag2: "Urgent request for money/codes while avoiding a personal childhood question",
            dfFlag2_h: "AI doesn't know family secrets or safe code words.",
            dfFlag3: "Call comes from an unknown phone number or a brand-new messenger account",
            dfFlag3_h: "Voice cloning is always paired with an unfamiliar number.",
            dfDanger: "High probability of AI Deepfake!",
            dfSuspect: "Suspicious voice/video spoofing signs",
            dfSafe: "No obvious deepfake signs ticked",
            dfAdvice: "Hang up immediately and call your relative back on their known phone number. Ask for your family safe word.",

            certTitle: "🎓 Congratulations! Download your Cyber Defender Certificate",
            certNamePh: "Enter your full name...",
            certBtn: "🏆 Download Certificate (PNG)"
        }
    };

    Object.keys(WOW_DICT).forEach(lang => {
        translations[lang] = Object.assign(translations[lang] || {}, WOW_DICT[lang]);
    });

    pageTitles.simulatorPage = ["simTitle", "simulator"];
    pageTitles.cryptoLabPage = ["labTitle", "cryptoLab"];

    /* ---------------------------------------------------------
       WEB AUDIO API — СИНТЕЗАТОР ЗВУКОВЫХ ЭФФЕКТОВ
       --------------------------------------------------------- */
    let soundEnabled = store.get("cg_sound", true);
    let audioCtx = null;

    function playTone(freq, duration = 0.12, type = "sine", delay = 0) {
        if (!soundEnabled) return;
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === "suspended") audioCtx.resume();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
            gain.gain.setValueAtTime(0.06, audioCtx.currentTime + delay);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(audioCtx.currentTime + delay);
            osc.stop(audioCtx.currentTime + delay + duration);
        } catch { /* аудио заблокировано */ }
    }

    const sfx = {
        click: () => playTone(620, 0.05, "sine"),
        tick: () => playTone(880, 0.03, "sine"),
        alert: () => { playTone(260, 0.16, "sawtooth", 0); playTone(190, 0.22, "sawtooth", 0.15); },
        win: () => { playTone(523, 0.1, "triangle", 0); playTone(659, 0.1, "triangle", 0.1); playTone(784, 0.2, "triangle", 0.2); },
        badge: () => { playTone(587, 0.1, "sine", 0); playTone(880, 0.25, "sine", 0.11); }
    };

    const soundBtn = $("soundToggle");
    if (soundBtn) {
        soundBtn.textContent = soundEnabled ? "🔊" : "🔇";
        soundBtn.addEventListener("click", () => {
            soundEnabled = !soundEnabled;
            store.set("cg_sound", soundEnabled);
            soundBtn.textContent = soundEnabled ? "🔊" : "🔇";
            if (soundEnabled) sfx.click();
        });
    }

    /* ---------------------------------------------------------
       ГЕЙМИФИКАЦИЯ: XP, РАНГИ И ДОСТИЖЕНИЯ (BADGES)
       --------------------------------------------------------- */
    let userXp = asNumber(store.get("cg_xp", 0));
    let unlockedBadges = new Set(asArray(store.get("cg_badges", [])));

    const BADGES = [
        { id: "first_scan", icon: "⌕", name: "b_first_scan", desc: "b_first_scan_d" },
        { id: "threat_hunter", icon: "🎯", name: "b_threat_hunter", desc: "b_threat_hunter_d" },
        { id: "sim_master", icon: "🎭", name: "b_sim_master", desc: "b_sim_master_d" },
        { id: "stego_agent", icon: "🕵️", name: "b_stego_agent", desc: "b_stego_agent_d" },
        { id: "fortress_pro", icon: "🔐", name: "b_fortress_pro", desc: "b_fortress_pro_d" },
        { id: "graduate", icon: "🎓", name: "b_graduate", desc: "b_graduate_d" }
    ];

    function unlockBadge(id) {
        if (unlockedBadges.has(id)) return;
        const badge = BADGES.find(b => b.id === id);
        if (!badge) return;
        unlockedBadges.add(id);
        store.set("cg_badges", [...unlockedBadges]);
        sfx.badge();
        renderBadges();
        updateRankUI();

        const toast = $("achievementToast");
        if (toast) {
            $("toastIcon").textContent = badge.icon;
            $("toastTitle").textContent = t(badge.name);
            toast.classList.remove("hidden");
            clearTimeout(toast._timer);
            toast._timer = setTimeout(() => toast.classList.add("hidden"), 4000);
        }
    }

    function addXp(amount) {
        userXp += amount;
        store.set("cg_xp", userXp);
        updateRankUI();
    }

    function updateRankUI() {
        const ranks = [
            { min: 0, max: 100, key: "rank0", icon: "🛡️" },
            { min: 100, max: 250, key: "rank1", icon: "🔍" },
            { min: 250, max: 500, key: "rank2", icon: "⚡" },
            { min: 500, max: 1000, key: "rank3", icon: "👑" }
        ];
        let current = ranks[0];
        for (const r of ranks) if (userXp >= r.min) current = r;
        const pct = Math.min(100, Math.round(((userXp - current.min) / Math.max(1, current.max - current.min)) * 100));

        if ($("rankIcon")) $("rankIcon").textContent = current.icon;
        if ($("rankTitle")) $("rankTitle").textContent = t(current.key);
        if ($("rankProgressFill")) $("rankProgressFill").style.width = (current.key === "rank3" ? 100 : pct) + "%";
        if ($("rankXp")) $("rankXp").textContent = userXp + " XP";
        if ($("badgeCount")) $("badgeCount").textContent = `${unlockedBadges.size} / ${BADGES.length} 🏅`;
    }

    function renderBadges() {
        const grid = $("badgesGrid");
        if (!grid) return;
        grid.replaceChildren();
        BADGES.forEach(b => {
            const unlocked = unlockedBadges.has(b.id);
            const card = el("div", "badge-item" + (unlocked ? " unlocked" : ""));
            const icon = el("div", "badge-icon", b.icon);
            const info = el("div", "badge-info");
            info.append(el("strong", null, t(b.name)), el("small", null, t(b.desc)));
            card.append(icon, info);
            grid.append(card);
        });
    }

    window.addEventListener("cg:xp-gain", e => {
        const xp = e.detail?.xp || 15;
        addXp(xp);
        if (scanCount >= 1) unlockBadge("first_scan");
        if (threatCount >= 3) unlockBadge("threat_hunter");
        if (quizBest >= Math.ceil(questions.length * 0.7)) unlockBadge("graduate");
    });

    // Опыт за действие даём один раз — иначе ранг «накручивался» повторными кликами
    function rewardOnce(badgeId, xp) {
        if (!unlockedBadges.has(badgeId)) addXp(xp);
        unlockBadge(badgeId);
    }

    $("generatePassphrase")?.addEventListener("click", () => {
        rewardOnce("fortress_pro", 15);
        sfx.win();
    });

    /* ---------------------------------------------------------
       1. LIVE SOCIAL ENGINEERING SIMULATOR (5 СЦЕНАРИЕВ + ТАЙМЕР)
       --------------------------------------------------------- */
    const SIM_SCENARIOS = [
        {
            caller: { ru: "+992 90 000-11-22 · Служба безопасности банка", tj: "+992 90 000-11-22 · Хадамоти амнияти бонк", en: "+992 90 000-11-22 · Bank Security Dept" },
            steps: [
                {
                    bot: {
                        ru: "Здравствуйте! Это старший специалист службы безопасности банка. Прямо сейчас с вашей карты пытаются списать 4 500 сомони в Душанбе! Вы подтверждаете перевод?",
                        tj: "Салом! Ман мутахассиси калони хадамоти амнияти бонк ҳастам. Ҳозир аз корти шумо 4 500 сомонӣ мегиранд! Шумо интиқолро тасдиқ мекунед?",
                        en: "Hello! Senior Bank Security Officer here. Someone is trying to withdraw 4,500 TJS from your card right now! Do you authorize this transfer?"
                    },
                    options: [
                        { text: { ru: "Нет! Срочно отмените, что мне делать?!", tj: "Не! Фавран бекор кунед, чӣ кор кунам?!", en: "No! Cancel it immediately, what do I do?!" }, next: 1, stress: 1, delta: -10 },
                        { text: { ru: "Я сам сейчас перезвоню в банк по номеру на карте.", tj: "Ман худам ҳозир ба бонк бо рақами рӯи корт занг мезанам.", en: "I will hang up and call my bank using the number on my card." }, win: true, delta: 0, explain: { ru: "Идеально! Настоящий банк никогда не звонит с обычных мобильных номеров.", tj: "Олиҷаноб! Бонки воқеӣ ҳеҷ гоҳ аз рақами оддии мобилӣ занг намезанад.", en: "Perfect! Real banks never call from personal mobile numbers." } }
                    ]
                },
                {
                    bot: {
                        ru: "Чтобы заблокировать перевод, я отправил вам 6-значный SMS-код отмены. Быстрее продиктуйте его, иначе деньги уйдут через 15 секунд!",
                        tj: "Барои бастани интиқол ман ба шумо рамзи 6-рақамаи SMS фиристодам. Зудтар гӯед, вагарна пул пас аз 15 сония меравад!",
                        en: "To block the transfer, I sent you a 6-digit cancellation SMS code. Read it to me quickly before the money leaves in 15 seconds!"
                    },
                    options: [
                        { text: { ru: "Диктую код: 849-201...", tj: "Рамзро мегӯям: 849-201...", en: "Here is the code: 849-201..." }, lose: true, delta: -90, explain: { ru: "Этот код подтверждал вход в ваш онлайн-банк! Мошенники получили полный доступ к счёту.", tj: "Ин рамз воридшавиро ба бонки онлайн тасдиқ мекард! Қаллобон ба ҳисоб дастрасӣ ёфтанд.", en: "That code authorized login to your online banking! Scammers just took over your account." } },
                        { text: { ru: "Никому не диктую коды из SMS. Кладу трубку!", tj: "Рамзи SMS-ро ба ҳеҷ кас намегӯям. Гӯширо мегузорам!", en: "I never share SMS codes with anyone. Hanging up!" }, win: true, delta: 10, explain: { ru: "Вы выдержали давление и не отдали код из SMS!", tj: "Шумо ба фишор тоб овардед ва рамзи SMS-ро надодед!", en: "You resisted the pressure and kept your SMS code safe!" } }
                    ]
                }
            ]
        },
        {
            caller: { ru: "Telegram · Далер (Друг)", tj: "Telegram · Далер (Дӯст)", en: "Telegram · Daler (Friend)" },
            steps: [
                {
                    bot: {
                        ru: "Салом! Слушай, выручай срочно! У меня карту заблокировали, скинь 1 500 сомони на карту брата до вечера, очень надо 🙏",
                        tj: "Салом! Гӯш кун, фавран ёрӣ деҳ! Кортам баста шуд, 1 500 сомонӣ ба корти бародарам то бегоҳ парто, хеле зарур аст 🙏",
                        en: "Hi! Listen, urgent help needed! My card got blocked, please send 1,500 TJS to my brother's card until tonight 🙏"
                    },
                    options: [
                        { text: { ru: "Без проблем, скидывай номер карты брата!", tj: "Бе мушкилӣ, рақами корти бародаратро фирист!", en: "No problem, send your brother's card number!" }, lose: true, delta: -100, explain: { ru: "Аккаунт Далера взломали! Перевод денег на карту третьего лица невозможно вернуть.", tj: "Ҳисоби Далерро рахна кардаанд! Интиқоли пул ба корти шахси сеюмро баргардонидан ғайриимкон аст.", en: "Daler's account was hacked! Transfers to a third party's card cannot be reversed." } },
                        { text: { ru: "Позвоню тебе сейчас по обычной связи, проверим.", tj: "Ҳозир ба рақами оддиат занг мезанам, месанҷем.", en: "Let me call your regular phone number right now to verify." }, win: true, delta: 0, explain: { ru: "Правильно! Звонок голосом мгновенно раскрывает взлом аккаунта друга.", tj: "Дуруст! Занги овозӣ фавран рахна шудани ҳисоби дӯстро ошкор мекунад.", en: "Spot on! A voice call immediately exposes a hacked friend's account." } }
                    ]
                }
            ]
        },
        {
            caller: { ru: "Instagram · @official_prize_tj", tj: "Instagram · @official_prize_tj", en: "Instagram · @official_prize_tj" },
            steps: [
                {
                    bot: {
                        ru: "🎉 ПОЗДРАВЛЯЕМ! Ваш профиль выиграл iPhone 16 Pro Max в розыгрыше! Чтобы курьер выехал сегодня, оплатите только госпошлину и доставку — 95 сомони по ссылке: http://prize-dostavka.top/pay",
                        tj: "🎉 ТАБРИК! Профили шумо iPhone 16 Pro Max бурд кард! Барои он ки курйер имрӯз биёяд, танҳо 95 сомонӣ ҳаққи расониданро дар ин ҷо пардохт кунед: http://prize-dostavka.top/pay",
                        en: "🎉 CONGRATS! Your profile won an iPhone 16 Pro Max! Pay just 95 TJS customs & delivery fee here so the courier leaves today: http://prize-dostavka.top/pay"
                    },
                    options: [
                        { text: { ru: "Круто! Оплачиваю 95 сомони по ссылке.", tj: "Зӯр! 95 сомониро тавассути истинод пардохт мекунам.", en: "Awesome! Paying 95 TJS via the link." }, lose: true, delta: -100, explain: { ru: "Фишинговый сайт (.top) украл данные вашей карты и списал все средства!", tj: "Сомонаи фишингӣ (.top) маълумоти корти шуморо дуздид ва тамоми маблағро гирифт!", en: "The phishing site (.top) stole your card details and drained your balance!" } },
                        { text: { ru: "Настоящие призы не требуют предоплаты на странных сайтах (.top). Блокирую!", tj: "Ҷоизаҳои воқеӣ пешпардохт дар сайтҳои шубҳанок (.top)-ро талаб намекунанд. Банд мекунам!", en: "Real prizes never require prepayment on shady (.top) domains. Blocking!" }, win: true, delta: 0, explain: { ru: "Отличная бдительность! Предоплата за «бесплатный приз» — 100% мошенничество.", tj: "Ҳушёрии аъло! Пешпардохт барои «ҷоизаи ройгон» — 100% қаллобӣ аст.", en: "Great vigilance! Paying a fee for a 'free prize' is always a scam." } }
                    ]
                }
            ]
        },
        {
            caller: { ru: "+992 93 555-88-99 · Оператор сотовой связи", tj: "+992 93 555-88-99 · Оператори алоқаи мобилӣ", en: "+992 93 555-88-99 · Mobile Carrier Support" },
            steps: [
                {
                    bot: {
                        ru: "Добрый день! Сегодня истекает срок действия вашей SIM-карты, через 2 часа номер будет заблокирован. Чтобы продлить договор бесплатно на 5 лет, назовите код из SMS от Госуслуг / мессенджера.",
                        tj: "Рӯз ба хайр! Имрӯз мӯҳлати SIM-корти шумо ба охир мерасад ва пас аз 2 соат рақам баста мешавад. Барои тамдиди ройгон рамзи SMS-ро гӯед.",
                        en: "Good day! Your SIM card expires today and will be blocked in 2 hours. To extend your contract for free for 5 years, tell me the SMS verification code."
                    },
                    options: [
                        { text: { ru: "Ой, не надо блокировать! Сейчас скажу код из SMS...", tj: "Оҳ, набандед! Ҳозир рамзи SMS-ро мегӯям...", en: "Oh, don't block it! Let me read the SMS code..." }, lose: true, delta: -100, explain: { ru: "У SIM-карт нет «срока годности»! Мошенники выманивали код для входа в ваш банковский аккаунт или Telegram.", tj: "SIM-кортҳо «мӯҳлати истифода» надоранд! Қаллобон рамзро барои даромадан ба бонк ё Telegram мепурсиданд.", en: "SIM cards do not expire like that! Scammers were stealing the code to hijack your bank or Telegram." } },
                        { text: { ru: "SIM-карты не продлевают по телефону через SMS-коды. Я сам зайду в офис оператора!", tj: "SIM-кортро тавассути телефон бо рамзи SMS тамдид намекунанд. Худам ба идораи оператор меравам!", en: "SIM cards are never extended by phone via SMS codes. I will visit the carrier's office!" }, win: true, delta: 0, explain: { ru: "Блестяще! Это одна из самых популярных схем 2025–2026 годов.", tj: "Офарин! Ин яке аз нақшаҳои маъмултарини солҳои 2025–2026 мебошад.", en: "Brilliant! That's one of the top phone scams of 2025–2026." } }
                    ]
                }
            ]
        },
        {
            caller: { ru: "Техподдержка · Удалённая защита счёта", tj: "Дастгирии техникӣ · Ҳифзи фосилавии ҳисоб", en: "Tech Support · Remote Account Shield" },
            steps: [
                {
                    bot: {
                        ru: "На вашем телефоне обнаружен банковский вирус! Срочно скачайте программу AnyDesk или RustDesk из Google Play и продиктуйте 9 цифр с экрана, чтобы наш робот очистил телефон.",
                        tj: "Дар телефони шумо вируси бонкӣ ёфт шуд! Фавран барномаи AnyDesk ё RustDesk-ро насб кунед ва 9 рақами экранро гӯед, то роботи мо телефонро тоза кунад.",
                        en: "A banking virus was detected on your phone! Immediately install AnyDesk or RustDesk from Google Play and read the 9 digits on screen so our robot can clean your device."
                    },
                    options: [
                        { text: { ru: "Установил AnyDesk, диктую 9 цифр: 412 889 003...", tj: "AnyDesk-ро насб кардам, 9 рақамро мегӯям: 412 889 003...", en: "Installed AnyDesk, here are the 9 digits: 412 889 003..." }, lose: true, delta: -100, explain: { ru: "AnyDesk — это программа удалённого доступа! Мошенник увидел ваш экран и сам перевёл все деньги из банковского приложения.", tj: "AnyDesk — барномаи дастрасии фосилавӣ аст! Қаллоб экрани шуморо дид ва худаш тамоми пулро интиқол дод.", en: "AnyDesk gives full remote screen control! The scammer watched your screen and drained your banking app." } },
                        { text: { ru: "Настоящая техподдержка никогда не просит ставить AnyDesk и давать доступ к экрану!", tj: "Дастгирии воқеӣ ҳеҷ гоҳ насби AnyDesk ва дастрасӣ ба экранро талаб намекунад!", en: "Real support never asks you to install AnyDesk or share screen control!" }, win: true, delta: 0, explain: { ru: "Абсолютно верно! Никогда не устанавливайте программы удалённого доступа по просьбе звонящих.", tj: "Комилан дуруст! Ҳеҷ гоҳ барномаҳои дастрасии фосилавиро бо хоҳиши зангзанандагон насб накунед.", en: "Spot on! Never install remote-access apps at a caller's request." } }
                    ]
                }
            ]
        }
    ];

    let simIdx = 0;
    let simStep = 0;
    let simSafety = 100;
    let simHistory = [];
    let simFinished = null; // { won, explanation }
    let timerEnabled = true;
    let timerLeft = 20;
    let timerInterval = null;

    function stopSimTimer() {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function startSimTimer() {
        stopSimTimer();
        const btn = $("simTimerToggle");
        if (!timerEnabled || simFinished) {
            if (btn) btn.textContent = "⏱ OFF";
            return;
        }
        // Таймер идёт, только пока открыт симулятор. Иначе он тикал бы на других
        // страницах и «проваливал» сценарий, который пользователь даже не видел.
        if (!$("simulatorPage")?.classList.contains("active")) {
            if (btn) {
                btn.textContent = "⏱ 20s";
                btn.classList.remove("danger-timer");
            }
            return;
        }
        timerLeft = 20;
        if (btn) {
            btn.textContent = `⏱ ${timerLeft}s`;
            btn.classList.remove("danger-timer");
        }
        timerInterval = setInterval(() => {
            timerLeft--;
            if (btn) {
                btn.textContent = `⏱ ${timerLeft}s`;
                if (timerLeft <= 5) {
                    btn.classList.add("danger-timer");
                    sfx.tick();
                }
            }
            if (timerLeft <= 0) {
                stopSimTimer();
                simSafety = 0;
                $("simScoreLabel").textContent = `${t("simSafety")}: 0%`;
                finishSimulation(false, {
                    ru: translations.ru.simTimeoutExplain,
                    tj: translations.tj.simTimeoutExplain,
                    en: translations.en.simTimeoutExplain
                });
            }
        }, 1000);
    }

    $("simTimerToggle")?.addEventListener("click", () => {
        timerEnabled = !timerEnabled;
        if (timerEnabled && !simFinished) startSimTimer();
        else {
            stopSimTimer();
            $("simTimerToggle").textContent = "⏱ OFF";
            $("simTimerToggle").classList.remove("danger-timer");
        }
    });

    // Открыли симулятор — запускаем таймер текущего шага; ушли на другую страницу — останавливаем
    const previousShowPage = window.showPage;
    window.showPage = function (pageId, ...rest) {
        const result = previousShowPage.call(this, pageId, ...rest);
        if (pageId === "simulatorPage") {
            if (!simFinished && !timerInterval) startSimTimer();
        } else {
            stopSimTimer();
        }
        return result;
    };

    function startSimulation(idx = 0) {
        simIdx = idx;
        simStep = 0;
        simSafety = 100;
        simHistory = [];
        simFinished = null;
        document.querySelectorAll(".sim-card").forEach((c, i) => c.classList.toggle("active", i === idx));
        const debrief = $("simDebrief");
        if (debrief) debrief.classList.add("hidden");
        renderSimView();
        startSimTimer();
    }

    function renderSimView() {
        const sc = SIM_SCENARIOS[simIdx];
        if (!sc) return;
        $("simCallerName").textContent = sc.caller[language] || sc.caller.ru;
        $("simScoreLabel").textContent = `${t("simSafety")}: ${simSafety}%`;
        $("simStressLabel").textContent = simStep === 0 ? t("simStressLow") : t("simStressHigh");

        const feed = $("simChatFeed");
        const choices = $("simChoices");
        feed.replaceChildren();
        choices.replaceChildren();

        // Восстанавливаем историю диалога на текущем языке
        simHistory.forEach(item => {
            feed.append(el("div", "chat-message bot sim-scammer-msg", item.bot[language] || item.bot.ru));
            if (item.user) {
                feed.append(el("div", "chat-message user", item.user[language] || item.user.ru));
            }
        });

        if (simFinished) {
            renderSimDebrief(simFinished.won, simFinished.explanation[language] || simFinished.explanation.ru || simFinished.explanation);
            return;
        }

        const step = sc.steps[simStep];
        feed.append(el("div", "chat-message bot sim-scammer-msg", step.bot[language] || step.bot.ru));
        feed.scrollTop = feed.scrollHeight;

        step.options.forEach(opt => {
            const btn = el("button", "quiz-answer sim-choice-btn", opt.text[language] || opt.text.ru);
            btn.type = "button";
            btn.addEventListener("click", () => {
                sfx.click();
                simHistory.push({ bot: step.bot, user: opt.text });
                simSafety = Math.max(0, Math.min(100, simSafety + (opt.delta || 0)));
                $("simScoreLabel").textContent = `${t("simSafety")}: ${simSafety}%`;

                if (opt.win) {
                    stopSimTimer();
                    simFinished = { won: true, explanation: opt.explain };
                    renderSimView();
                    sfx.win();
                    rewardSimWin();
                } else if (opt.lose) {
                    stopSimTimer();
                    simFinished = { won: false, explanation: opt.explain };
                    renderSimView();
                    sfx.alert();
                } else {
                    simStep = opt.next;
                    renderSimView();
                    startSimTimer();
                }
            });
            choices.append(btn);
        });
    }

    // Победа в сценарии даёт опыт один раз за каждый сценарий
    const simWins = new Set(asArray(store.get("cg_sim_wins", [])));
    function rewardSimWin() {
        if (!simWins.has(simIdx)) {
            simWins.add(simIdx);
            store.set("cg_sim_wins", [...simWins]);
            addXp(40);
        }
        unlockBadge("sim_master");
    }

    // explanation — объект { ru, tj, en }, чтобы итог переводился при смене языка
    function finishSimulation(won, explanation) {
        stopSimTimer();
        simFinished = { won, explanation };
        renderSimView();
        if (won) {
            sfx.win();
            rewardSimWin();
        } else {
            sfx.alert();
        }
    }

    function renderSimDebrief(won, explanation) {
        const debrief = $("simDebrief");
        debrief.replaceChildren();
        debrief.classList.remove("hidden");
        debrief.dataset.verdict = won ? "safe" : "danger";

        const title = el("strong", "result-title", won ? t("simWinTitle") : t("simLoseTitle"));
        title.style.color = won ? "var(--green)" : "var(--red)";
        const desc = el("p", "signal " + (won ? "good" : "danger"), explanation);
        desc.style.marginTop = "12px";

        const btnRow = el("div", "button-row");
        btnRow.style.marginTop = "14px";
        const retry = el("button", "chip", t("simRestart"));
        retry.addEventListener("click", () => startSimulation(simIdx));
        const nextBtn = el("button", "primary-button", t("simNextScenario"));
        nextBtn.addEventListener("click", () => startSimulation((simIdx + 1) % SIM_SCENARIOS.length));
        btnRow.append(retry, nextBtn);

        debrief.append(title, desc, btnRow);
    }

    document.querySelectorAll(".sim-card").forEach(card => {
        card.addEventListener("click", () => startSimulation(Number(card.dataset.sim)));
    });

    /* ---------------------------------------------------------
       2. QR-CODE IMAGE SECURITY SCANNER (BarcodeDetector)
       --------------------------------------------------------- */
    $("qrFileInput")?.addEventListener("change", async e => {
        const file = e.target.files?.[0];
        const status = $("qrStatusText");
        if (!file) return;

        if (!("BarcodeDetector" in window)) {
            if (status) status.textContent = t("qrNotSupported");
            return;
        }
        try {
            const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
            const bitmap = await createImageBitmap(file);
            const barcodes = await detector.detect(bitmap);
            if (!barcodes.length) {
                if (status) status.textContent = t("qrNotFound");
                sfx.alert();
                return;
            }
            const rawValue = barcodes[0].rawValue;
            if (status) status.textContent = t("qrDecoded", { data: rawValue.slice(0, 50) });
            $("urlInput").value = rawValue;
            analyzeURL(rawValue, true);
            $("scanResult")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
            sfx.win();
        } catch {
            if (status) status.textContent = t("qrNotFound");
        } finally {
            e.target.value = "";
        }
    });

    /* ---------------------------------------------------------
       3. ZERO-WIDTH UNICODE STEGANOGRAPHY LAB
       --------------------------------------------------------- */
    const ZW_ZERO = "\u200B";
    const ZW_ONE  = "\u200C";
    const ZW_MARK = "\u200D";

    function encodeStego(cover, secret) {
        const bytes = new TextEncoder().encode(secret);
        let bits = "";
        for (const b of bytes) bits += b.toString(2).padStart(8, "0");
        const hidden = ZW_MARK + [...bits].map(bit => bit === "1" ? ZW_ONE : ZW_ZERO).join("") + ZW_MARK;
        if (!cover) return hidden;
        return cover[0] + hidden + cover.slice(1);
    }

    function decodeStego(text) {
        const start = text.indexOf(ZW_MARK);
        const end = text.lastIndexOf(ZW_MARK);
        if (start === -1 || end <= start) return null;
        const payload = text.slice(start + 1, end);
        let bits = "";
        for (const ch of payload) {
            if (ch === ZW_ONE) bits += "1";
            else if (ch === ZW_ZERO) bits += "0";
        }
        if (bits.length < 8) return null;
        const bytes = [];
        for (let i = 0; i + 8 <= bits.length; i += 8) {
            bytes.push(parseInt(bits.slice(i, i + 8), 2));
        }
        try {
            return { secret: new TextDecoder().decode(new Uint8Array(bytes)), bitCount: bits.length };
        } catch {
            return null;
        }
    }

    let lastStegoOutput = "";

    $("stegoEncodeBtn")?.addEventListener("click", () => {
        const cover = $("stegoCover").value.trim() || "Hello!";
        const secret = $("stegoSecret").value.trim();
        const box = $("stegoEncodedBox");
        if (!secret) return;
        lastStegoOutput = encodeStego(cover, secret);
        box.replaceChildren();
        box.classList.remove("hidden");
        box.append(el("p", "signal good", t("stegoEncodedOk")));
        const preview = el("div", "message-preview", lastStegoOutput);
        preview.style.marginTop = "10px";
        box.append(preview);
        $("stegoCopyBtn")?.classList.remove("hidden");
        sfx.win();
        rewardOnce("stego_agent", 25);
    });

    $("stegoCopyBtn")?.addEventListener("click", () => {
        if (!lastStegoOutput) return;
        navigator.clipboard?.writeText(lastStegoOutput).then(() => {
            const btn = $("stegoCopyBtn");
            btn.textContent = t("copiedBtn");
            setTimeout(() => { btn.textContent = t("copyBtn"); }, 1500);
        });
    });

    $("stegoDecodeBtn")?.addEventListener("click", () => {
        const text = $("stegoDecodeInput").value;
        const box = $("stegoDecodedBox");
        box.replaceChildren();
        box.classList.remove("hidden");
        const found = decodeStego(text);
        if (!found) {
            box.append(el("p", "signal good", t("stegoNotFound")));
            return;
        }
        sfx.alert();
        box.append(el("p", "signal danger", t("stegoFound", { n: found.bitCount })));
        const out = el("div", "message-preview", found.secret);
        out.style.marginTop = "10px";
        out.style.color = "var(--cyan)";
        box.append(out);
    });

    /* ---------------------------------------------------------
       4. AI DEEPFAKE & VOICE CLONE DETECTOR
       --------------------------------------------------------- */
    const DF_ITEMS = [
        { key: "dfFlag0", weight: 30 },
        { key: "dfFlag1", weight: 30 },
        { key: "dfFlag2", weight: 35 },
        { key: "dfFlag3", weight: 20 }
    ];

    function buildDeepfakeChecklist() {
        const root = $("dfFlags");
        if (!root) return;
        root.replaceChildren();
        DF_ITEMS.forEach(item => {
            const label = el("label", "rich-item");
            const input = el("input");
            input.type = "checkbox";
            input.dataset.dfWeight = item.weight;
            const text = el("span", "rich-text");
            const title = el("strong", null, t(item.key));
            title.dataset.i18n = item.key;
            const hint = el("small", null, t(item.key + "_h"));
            hint.dataset.i18n = item.key + "_h";
            text.append(title, hint);
            label.append(input, text);
            root.append(label);
        });
    }

    $("dfAnalyzeBtn")?.addEventListener("click", () => {
        const checked = [...document.querySelectorAll("#dfFlags input:checked")];
        const score = Math.min(100, checked.reduce((s, el) => s + Number(el.dataset.dfWeight || 0), 0));
        const box = $("dfResult");
        box.replaceChildren();
        box.classList.remove("hidden");
        const verdict = score >= 60 ? "danger" : score >= 30 ? "suspect" : "safe";
        box.dataset.verdict = verdict;

        const heading = el("div", "result-heading");
        const title = el("strong", "result-title", t(verdict === "danger" ? "dfDanger" : verdict === "suspect" ? "dfSuspect" : "dfSafe"));
        title.style.color = riskColor(score);
        const sc = el("span", "result-score", score + "%");
        sc.style.color = riskColor(score);
        heading.append(title, sc);

        const bar = el("div", "risk-bar");
        const fill = el("div");
        fill.style.width = score + "%";
        fill.style.background = riskColor(score);
        bar.append(fill);

        const advice = el("div", "advice");
        advice.append(el("strong", null, t("adviceTitle")), el("p", null, t("dfAdvice")));

        box.append(heading, bar, advice);
        if (score >= 30) sfx.alert(); else sfx.click();
    });

    /* ---------------------------------------------------------
       5. ГЕНЕРАТОР ИМЕННОГО СЕРТИФИКАТА И ОТЧЁТА БЕЗОПАСНОСТИ (PNG)
       --------------------------------------------------------- */
    // Тексты сертификата на языке интерфейса. Сертификат учебный — честно пишем,
    // что он выдан локально на этом устройстве, без «официальных» формулировок.
    const CERT_TEXT = {
        ru: {
            org: "CYBERGUARD X · УЧЕБНАЯ ПЛАТФОРМА ЦИФРОВОЙ ЗАЩИТЫ",
            title: "СЕРТИФИКАТ",
            given: "ВЫДАН",
            name: "КИБЕРЗАЩИТНИКУ",
            reason: "за прохождение учебного курса по кибербезопасности и защите от мошенников",
            quiz: "Тест Киберакадемии: {q} из {n}",
            trainer: "Тренажёр «Распознай мошенника»: {b} из {n}",
            rank: "Ранг: {rank}  •  {xp} XP",
            footer: "Дата: {date}  •  № {id}  •  учебный сертификат, создан на этом устройстве"
        },
        tj: {
            org: "CYBERGUARD X · ПЛАТФОРМАИ ТАЪЛИМИИ ҲИМОЯИ РАҚАМӢ",
            title: "СЕРТИФИКАТ",
            given: "ДОДА ШУД БА",
            name: "МУҲОФИЗИ КИБЕРӢ",
            reason: "барои гузаштани курси таълимии амнияти киберӣ ва ҳимоя аз қаллобон",
            quiz: "Тести Академияи киберӣ: {q} аз {n}",
            trainer: "Машқи «Қаллобро шинос»: {b} аз {n}",
            rank: "Рутба: {rank}  •  {xp} XP",
            footer: "Сана: {date}  •  № {id}  •  сертификати таълимӣ, дар ҳамин дастгоҳ сохта шуд"
        },
        en: {
            org: "CYBERGUARD X · DIGITAL DEFENSE LEARNING PLATFORM",
            title: "CERTIFICATE",
            given: "AWARDED TO",
            name: "CYBER DEFENDER",
            reason: "for completing the cybersecurity and anti-fraud learning course",
            quiz: "Cyber Academy test: {q} of {n}",
            trainer: "Scam Trainer: {b} of {n}",
            rank: "Rank: {rank}  •  {xp} XP",
            footer: "Date: {date}  •  No. {id}  •  learning certificate created on this device"
        }
    };
    const certT = (key, params) => {
        let s = (CERT_TEXT[language] || CERT_TEXT.ru)[key];
        for (const p in params || {}) s = s.split("{" + p + "}").join(String(params[p]));
        return s;
    };

    $("downloadCertBtn")?.addEventListener("click", () => {
        const userName = ($("certUserName").value.trim() || certT("name")).toUpperCase();
        const trainerLine = window.cgTrainer
            ? "   •   " + certT("trainer", { b: window.cgTrainer.best(), n: window.cgTrainer.total })
            : "";
        const canvas = document.createElement("canvas");
        canvas.width = 1200;
        canvas.height = 800;
        const ctx = canvas.getContext("2d");

        const grad = ctx.createLinearGradient(0, 0, 1200, 800);
        grad.addColorStop(0, "#080b16");
        grad.addColorStop(1, "#122138");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1200, 800);

        ctx.strokeStyle = "#24d9ee";
        ctx.lineWidth = 6;
        ctx.strokeRect(36, 36, 1128, 728);
        ctx.strokeStyle = "#9b72ff";
        ctx.lineWidth = 2;
        ctx.strokeRect(52, 52, 1096, 696);

        ctx.textAlign = "center";
        ctx.fillStyle = "#24d9ee";
        ctx.font = "bold 24px Inter, Arial, sans-serif";
        ctx.fillText(certT("org"), 600, 130);

        ctx.fillStyle = "#edf3ff";
        ctx.font = "900 64px Inter, Arial, sans-serif";
        ctx.fillText(certT("title"), 600, 225);

        ctx.fillStyle = "#8f9db5";
        ctx.font = "22px Inter, Arial, sans-serif";
        ctx.fillText(certT("given"), 600, 300);

        ctx.fillStyle = "#24d9ee";
        ctx.font = "900 48px Inter, Arial, sans-serif";
        ctx.fillText(userName.slice(0, 34), 600, 380);

        ctx.fillStyle = "#edf3ff";
        ctx.font = "22px Inter, Arial, sans-serif";
        ctx.fillText(certT("reason"), 600, 450);

        ctx.fillStyle = "#c3cde0";
        ctx.font = "20px Inter, Arial, sans-serif";
        ctx.fillText(certT("quiz", { q: quizBest, n: questions.length }) + trainerLine, 600, 500);

        ctx.fillStyle = "#30d69a";
        ctx.font = "bold 20px Inter, Arial, sans-serif";
        ctx.fillText(certT("rank", { rank: $("rankTitle")?.textContent || certT("name"), xp: userXp }), 600, 550);

        const locale = language === "en" ? "en-GB" : "ru-RU";
        ctx.fillStyle = "#8f9db5";
        ctx.font = "17px Inter, Arial, sans-serif";
        ctx.fillText(certT("footer", { date: new Date().toLocaleDateString(locale), id: "CGX-" + Date.now().toString(36).toUpperCase() }), 600, 690);

        const a = document.createElement("a");
        a.href = canvas.toDataURL("image/png");
        a.download = "CyberGuardX-Certificate.png";
        a.click();
        sfx.win();
    });

    // Отчёт — на языке интерфейса (раньше был только на английском и называл
    // найденные подозрительные сигналы «заблокированными угрозами», что неверно)
    const REPORT_TEXT = {
        ru: {
            title: "CYBERGUARD X · ЛИЧНЫЙ ОТЧЁТ О ЦИФРОВОЙ БЕЗОПАСНОСТИ",
            generated: "Создан: {date}  |  Ранг: {rank} ({xp} XP)",
            checks: "ВСЕГО ПРОВЕРОК", signals: "СИГНАЛЫ РИСКА", checklist: "ЧЕК-ЛИСТ", academy: "ЛУЧШИЙ ТЕСТ",
            hygiene: "ЧЕК-ЛИСТ ЦИФРОВОЙ ГИГИЕНЫ:",
            rule: "ГЛАВНОЕ ПРАВИЛО: никому не сообщайте коды из SMS и не ставьте AnyDesk по просьбе звонящих.",
            footer: "CYBERGUARD X © 2026 · отчёт создан на этом устройстве, без интернета"
        },
        tj: {
            title: "CYBERGUARD X · ҲИСОБОТИ ШАХСИИ АМНИЯТИ РАҚАМӢ",
            generated: "Сохта шуд: {date}  |  Рутба: {rank} ({xp} XP)",
            checks: "ҲАМАИ САНҶИШҲО", signals: "СИГНАЛҲОИ ХАТАР", checklist: "РӮЙХАТИ САНҶИШ", academy: "БЕҲТАРИН ТЕСТ",
            hygiene: "РӮЙХАТИ ГИГИЕНАИ РАҚАМӢ:",
            rule: "ҚОИДАИ АСОСӢ: рамзи SMS-ро ба касе нагӯед ва бо хоҳиши зангзанандагон AnyDesk насб накунед.",
            footer: "CYBERGUARD X © 2026 · ҳисобот дар ҳамин дастгоҳ, бе интернет сохта шуд"
        },
        en: {
            title: "CYBERGUARD X · PERSONAL DIGITAL SECURITY REPORT",
            generated: "Created: {date}  |  Rank: {rank} ({xp} XP)",
            checks: "TOTAL CHECKS", signals: "RISK SIGNALS", checklist: "CHECKLIST", academy: "BEST TEST",
            hygiene: "DIGITAL HYGIENE CHECKLIST:",
            rule: "GOLDEN RULE: never share SMS codes or install AnyDesk at a caller's request.",
            footer: "CYBERGUARD X © 2026 · report created on this device, offline"
        }
    };
    const repT = (key, params) => {
        let s = (REPORT_TEXT[language] || REPORT_TEXT.ru)[key];
        for (const p in params || {}) s = s.split("{" + p + "}").join(String(params[p]));
        return s;
    };

    $("exportVisualReport")?.addEventListener("click", () => {
        const canvas = document.createElement("canvas");
        canvas.width = 1000;
        canvas.height = 680;
        const ctx = canvas.getContext("2d");

        ctx.fillStyle = "#080b16";
        ctx.fillRect(0, 0, 1000, 680);
        ctx.strokeStyle = "#24d9ee";
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 24, 952, 632);

        ctx.fillStyle = "#24d9ee";
        ctx.font = "bold 20px Inter, Arial, sans-serif";
        ctx.fillText(repT("title"), 54, 72);

        ctx.fillStyle = "#8f9db5";
        ctx.font = "15px Inter, Arial, sans-serif";
        const locale = language === "en" ? "en-GB" : "ru-RU";
        ctx.fillText(repT("generated", { date: new Date().toLocaleString(locale), rank: $("rankTitle")?.textContent || "", xp: userXp }), 54, 102);

        const checks = [...document.querySelectorAll(".security-check")];
        const done = checks.filter(c => c.checked).length;

        const stats = [
            { label: repT("checks"), val: String(scanCount), color: "#24d9ee" },
            { label: repT("signals"), val: String(threatCount), color: "#ff5575" },
            { label: repT("checklist"), val: `${done} / ${checks.length}`, color: "#30d69a" },
            { label: repT("academy"), val: `${Math.round((quizBest / questions.length) * 100)}%`, color: "#9b72ff" }
        ];

        stats.forEach((st, i) => {
            const x = 54 + i * 228;
            ctx.fillStyle = "#101626";
            ctx.fillRect(x, 130, 212, 100);
            ctx.strokeStyle = "#222e43";
            ctx.strokeRect(x, 130, 212, 100);
            ctx.fillStyle = "#8f9db5";
            ctx.font = "bold 12px Inter, Arial, sans-serif";
            ctx.fillText(st.label, x + 16, 160);
            ctx.fillStyle = st.color;
            ctx.font = "900 32px Inter, Arial, sans-serif";
            ctx.fillText(st.val, x + 16, 206);
        });

        ctx.fillStyle = "#edf3ff";
        ctx.font = "bold 18px Inter, Arial, sans-serif";
        ctx.fillText(repT("hygiene"), 54, 276);

        checks.forEach((c, i) => {
            const y = 312 + i * 36;
            ctx.fillStyle = c.checked ? "#30d69a" : "#ff9b55";
            ctx.font = "16px Inter, Arial, sans-serif";
            ctx.fillText(`${c.checked ? "[✓]" : "[ ! ]"}  ${t("check" + (i + 1))}`, 54, y);
        });

        ctx.fillStyle = "#24d9ee";
        ctx.font = "bold 15px Inter, Arial, sans-serif";
        ctx.fillText(repT("rule"), 54, 545);

        ctx.fillStyle = "#6f7d94";
        ctx.font = "13px Inter, Arial, sans-serif";
        ctx.fillText(repT("footer"), 54, 620);

        const a = document.createElement("a");
        a.href = canvas.toDataURL("image/png");
        a.download = "CyberGuardX-Security-Report.png";
        a.click();
        sfx.win();
    });

    /* ---------------------------------------------------------
       ИНИЦИАЛИЗАЦИЯ И ПОДПИСКИ
       --------------------------------------------------------- */
    buildDeepfakeChecklist();
    startSimulation(0);
    renderBadges();
    updateRankUI();

    window.addEventListener("cg:lang-change", () => {
        renderBadges();
        updateRankUI();
        renderSimView();
    });

    window.addEventListener("cg:reset-all", () => {
        userXp = 0;
        unlockedBadges.clear();
        simWins.clear();
        renderBadges();
        updateRankUI();
        startSimulation(0);
    });

    window.updateLanguage();
})();

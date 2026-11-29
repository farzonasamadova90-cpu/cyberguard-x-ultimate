"use strict";

/* =========================================================
   CYBERGUARD X — WI-FI & BLUETOOTH SHIELD (v9.0)
   Полная локализация (RU / TJ / EN) + проверка имени/IP/параметров
   для Wi-Fi и имени/MAC/параметров для Bluetooth.
   ========================================================= */

(() => {
    if (typeof translations === "undefined" || typeof t !== "function") return;

    const WL_DICT = {
        ru: {
            wirelessShield: "Wi-Fi и Bluetooth",
            qaWireless: "Защита Wi-Fi и Bluetooth",
            wlTitle: "Защита Wi-Fi и Bluetooth",
            wlSubtitle: "Проверяйте имя сети Wi-Fi, IP-адрес или шлюз и параметры Bluetooth — система оценит уровень риска.",

            wlWifiCheckTitle: "📶 Проверка сети Wi-Fi по имени, IP и параметрам",
            wlWifiCheckDesc: "Введите имя сети (SSID) или IP-адрес / шлюз и укажите параметры подключения, чтобы узнать, насколько это безопасно.",
            wlWifiNameLabel: "Имя сети Wi-Fi (SSID) или адрес",
            wlWifiNamePh: "Например: Free_Airport_WiFi или 192.168.1.1",
            wlWifiIpLabel: "IP-адрес / шлюз / MAC (необязательно)",
            wlWifiIpPh: "Например: 10.0.0.1 или 172.16.44.9",
            wlWifiSecLabel: "Тип защиты и страница входа",
            wlSecWpa3: "WPA3 / WPA2 — защищённая сеть с паролем",
            wlSecOpen: "Открытая сеть без пароля (Free Wi-Fi)",
            wlSecCaptive: "Страница входа просит логин, пароль, почту или код из SMS",
            wlSecWep: "Устаревшее шифрование WEP / открытый режим",
            wlWifiCloneCtx: "Название копирует банк, кафе, отель или госучреждение",
            wlWifiNoVpnCtx: "Планируется вход в банк или ввод паролей без VPN",
            wlWifiBtn: "Проверить Wi-Fi",
            wlWifiEmpty: "Введите имя сети Wi-Fi или IP-адрес для проверки.",

            wlBtCheckTitle: "🔵 Проверка Bluetooth по имени, адресу и параметрам",
            wlBtCheckDesc: "Введите имя устройства Bluetooth или MAC/ID и выберите режим подключения или видимости.",
            wlBtNameLabel: "Имя устройства Bluetooth или MAC / ID",
            wlBtNamePh: "Например: Unknown_iPhone или AA:BB:CC:11:22:33",
            wlBtModeLabel: "Режим подключения / видимости",
            wlBtKnownPair: "Знакомый наушник или автомагнитола из настроек",
            wlBtUnsolicitedPair: "Неожиданный запрос сопряжения или PIN-кода",
            wlBtFileTransfer: "Незнакомый отправитель присылает файл / AirDrop",
            wlBtDiscoverable: "Устройство открыто «Для всех» в людном месте",
            wlBtStrangerCtx: "Незнакомое имя устройства или подозрительный адрес/ID",
            wlBtPublicCtx: "Происходит в транспорте, кафе, ТЦ или другом людном месте",
            wlBtBtn: "Проверить Bluetooth",
            wlBtEmpty: "Введите имя устройства Bluetooth или MAC-адрес для проверки.",

            wlVerdictDanger: "Опасный сигнал — высокий риск",
            wlVerdictSuspect: "Подозрительно — проверьте перед действием",
            wlVerdictSafe: "Явных признаков угрозы не найдено",

            wlSigOpenWifi: "Сеть открыта — трафик в ней не зашифрован, возможен перехват данных.",
            wlSigCaptiveWifi: "В публичных сетях страницы входа с запросом паролей/кодов часто используют для фишинга.",
            wlSigWepWifi: "Устаревшее шифрование легко взломать.",
            wlSigBaitName: "В названии обнаружены слова-приманки («free», «guest», «public», «login», «bonus»).",
            wlSigBrandClone: "Название похоже на бренд/организацию — возможна поддельная точка «Evil Twin».",
            wlSigNoVpn: "Вход в банк или ввод паролей в чужой сети без VPN повышает риск перехвата.",
            wlSigPrivateIp: "Указан локальный/служебный адрес ({ip}) — проверьте, совпадает ли он с настоящим шлюзом роутера.",
            wlSigPublicIp: "Указан внешний IP-адрес ({ip}) вместо локального адреса точки доступа.",
            wlSigWpa3Good: "Используется современная защита WPA3/WPA2.",
            wlSigSafeName: "В названии нет слов-приманок и имитации чужих брендов.",

            wlSigUnsolicitedPair: "Неожиданный запрос сопряжения — возможен спам или попытка навязать подключение.",
            wlSigFileTransfer: "Приём файлов от незнакомцев по Bluetooth/AirDrop несёт риск нежелательного или вредоносного содержимого.",
            wlSigDiscoverable: "Открытая видимость в людном месте делает устройство заметным для посторонних.",
            wlSigBtBaitName: "В имени устройства есть слова-приманки («unknown», «free», «hack», «scanner», «debug»).",
            wlSigBtMac: "Указан адрес/идентификатор устройства: {mac}.",
            wlSigBtPublic: "В людных местах безопаснее отключать Bluetooth или скрывать видимость.",
            wlSigBtKnownGood: "Знакомое устройство и штатный режим подключения.",

            wlRadarTitle: "📡 Радар ближайших сетей Wi-Fi и устройств Bluetooth (Тренажёр)",
            wlRadarDesc: "Нажмите на точку Wi-Fi или устройство Bluetooth, чтобы увидеть сигналы риска и выбрать действие.",
            wlCheckTitle: "🛡️ Чек-лист защиты Wi-Fi и Bluetooth",
            wlCheckDesc: "Отметьте правила, которые вы применяете в кафе, аэропортах и общественных местах:",
            wlEvalBtn: "Оценить защиту беспроводных сетей",
            wlConnectBtn: "Подключиться / Принять",
            wlBlockBtn: "Не подключаться / Отключить",
            wlSafeChoice: "✓ Безопасное решение! Вы не подставили аккаунты и данные под перехват.",
            wlRiskChoice: "⛔ Опасный выбор! В открытой сети или при приёме неизвестных запросов возможен перехват данных.",
            wlScoreHigh: "Надёжная беспроводная защита",
            wlScoreMid: "Базовая защита — есть уязвимости",
            wlScoreLow: "Высокий риск перехвата в публичных сетях",

            b0Name: "Free_Airport_WiFi_Open", b0Type: "Wi-Fi · Без пароля",
            b0Sig: "Открытая сеть без шифрования (OWE/WPA3 отсутствуют), требует «вход через соцсети».",
            b1Name: "Alif_Coffee_Guest", b1Type: "Wi-Fi · Подозрительный клон",
            b1Sig: "Дублирует название заведения, но уровень сигнала резко прыгает и просит ввести логин/пароль почты.",
            b2Name: "Home_Fiber_5G_WPA3", b2Type: "Wi-Fi · WPA3-Personal",
            b2Sig: "Защищённая домашняя сеть с современным шифрованием WPA3 и надёжным паролем.",
            b3Name: "Unknown_iPhone_AirDrop", b3Type: "Bluetooth / AirDrop · Посторонний",
            b3Sig: "Неизвестный отправитель в радиусе 5 метров пытается передать файл или запрос сопряжения.",
            b4Name: "BLE_Beacon_Scanner_#409", b4Type: "Bluetooth · Открытый режим",
            b4Sig: "Устройство постоянно вещает в режиме обнаружения в людном месте.",

            wlc0: "Не вхожу в онлайн-банк и не ввожу пароли через открытый публичный Wi-Fi",
            wlc0_h: "В незащищённой сети злоумышленник может перехватывать незашифрованный трафик (MitM).",
            wlc1: "Использую проверенный VPN при работе в общественных точках доступа",
            wlc1_h: "VPN шифрует туннель между устройством и сервером даже в открытой сети.",
            wlc2: "Отключаю Bluetooth, когда не использую наушники или другие аксессуары",
            wlc2_h: "Выключенный радиомодуль закрывает атаки по близости и нежелательные запросы.",
            wlc3: "Принимаю файлы по Bluetooth / AirDrop только «От контактов» или «Выключено»",
            wlc3_h: "Режим «Для всех» в людных местах приводит к спаму и риску вредоносных файлов."
        },

        tj: {
            wirelessShield: "Wi-Fi ва Bluetooth",
            qaWireless: "Ҳимояи Wi-Fi ва Bluetooth",
            wlTitle: "Ҳимояи Wi-Fi ва Bluetooth",
            wlSubtitle: "Номи шабакаи Wi-Fi, суроғаи IP ё шлюз ва танзимоти Bluetooth-ро санҷед — система сатҳи хатарро муайян мекунад.",

            wlWifiCheckTitle: "📶 Санҷиши шабакаи Wi-Fi аз рӯи ном, IP ва параметрҳо",
            wlWifiCheckDesc: "Номи шабака (SSID) ё суроғаи IP / шлюзро ворид кунед ва параметрҳои пайвастшавиро қайд намоед.",
            wlWifiNameLabel: "Номи шабакаи Wi-Fi (SSID) ё суроға",
            wlWifiNamePh: "Масалан: Free_Airport_WiFi ё 192.168.1.1",
            wlWifiIpLabel: "Суроғаи IP / шлюз / MAC (ихтиёрӣ)",
            wlWifiIpPh: "Масалан: 10.0.0.1 ё 172.16.44.9",
            wlWifiSecLabel: "Навъи ҳифз ва саҳифаи воридшавӣ",
            wlSecWpa3: "WPA3 / WPA2 — шабакаи ҳифзшуда бо парол",
            wlSecOpen: "Шабакаи кушод бе парол (Free Wi-Fi)",
            wlSecCaptive: "Саҳифаи воридшавӣ логин, парол, почта ё рамзи SMS мепурсад",
            wlSecWep: "Рамзгузории кӯҳнаи WEP / реҷаи кушод",
            wlWifiCloneCtx: "Ном ба бонк, қаҳвахона, меҳмонхона ё идораи давлатӣ монанд аст",
            wlWifiNoVpnCtx: "Ба бонки онлайн даромадан ё ворид кардани парол бе VPN",
            wlWifiBtn: "Санҷиши Wi-Fi",
            wlWifiEmpty: "Барои санҷиш номи шабакаи Wi-Fi ё суроғаи IP-ро ворид кунед.",

            wlBtCheckTitle: "🔵 Санҷиши Bluetooth аз рӯи ном, суроға ва параметрҳо",
            wlBtCheckDesc: "Номи дастгоҳи Bluetooth ё MAC/ID-ро ворид кунед ва реҷаи пайвастшавӣ ё намоён буданро интихоб намоед.",
            wlBtNameLabel: "Номи дастгоҳи Bluetooth ё MAC / ID",
            wlBtNamePh: "Масалан: Unknown_iPhone ё AA:BB:CC:11:22:33",
            wlBtModeLabel: "Реҷаи пайвастшавӣ / намоён будан",
            wlBtKnownPair: "Гӯшмонак ё дастгоҳи шинос аз танзимот",
            wlBtUnsolicitedPair: "Дархости ногаҳонии пайвастшавӣ ё PIN-рамз",
            wlBtFileTransfer: "Фиристандаи ношинос файл / AirDrop мефиристад",
            wlBtDiscoverable: "Дастгоҳ дар ҷои серодам «Барои ҳама» кушода аст",
            wlBtStrangerCtx: "Номи ношиноси дастгоҳ ё суроға/ID-и шубҳанок",
            wlBtPublicCtx: "Дар нақлиёт, қаҳвахона, маркази савдо ё ҷои серодам рӯй медиҳад",
            wlBtBtn: "Санҷиши Bluetooth",
            wlBtEmpty: "Барои санҷиш номи дастгоҳи Bluetooth ё суроғаи MAC-ро ворид кунед.",

            wlVerdictDanger: "Аломати хатарнок — хатари баланд",
            wlVerdictSuspect: "Шубҳанок — пеш аз амал санҷед",
            wlVerdictSafe: "Аломатҳои равшани хатар ёфт нашуд",

            wlSigOpenWifi: "Шабака кушод аст — маълумот рамзгузорӣ нашудааст, хатари гӯш кардан вуҷуд дорад.",
            wlSigCaptiveWifi: "Дар шабакаҳои ҷамъиятӣ саҳифаҳои пурсандаи парол ё рамз аксар вақт барои фишинг истифода мешаванд.",
            wlSigWepWifi: "Рамзгузории кӯҳна ба осонӣ шикаста мешавад.",
            wlSigBaitName: "Дар ном калимаҳои фиребанда («free», «guest», «public», «login», «bonus») ҳастанд.",
            wlSigBrandClone: "Ном ба бренд ё ташкилот монанд аст — эҳтимоли нусхаи қалбакии «Evil Twin» ҳаст.",
            wlSigNoVpn: "Ворид шудан ба бонк ё навиштани парол дар шабакаи бегона бе VPN хатарнок аст.",
            wlSigPrivateIp: "Суроғаи дохилии {ip} нишон дода шудааст — мувофиқати онро бо шлюзи аслӣ санҷед.",
            wlSigPublicIp: "Ба ҷои суроғаи маҳаллии роутер суроғаи берунии {ip} оварда шудааст.",
            wlSigWpa3Good: "Ҳифзи муосири WPA3/WPA2 истифода мешавад.",
            wlSigSafeName: "Дар ном калимаҳои фиребанда ва тақлиди брендҳо дида намешавад.",

            wlSigUnsolicitedPair: "Дархости ногаҳонии пайвастшавӣ — эҳтимоли спам ё пайвасткунии маҷбурӣ.",
            wlSigFileTransfer: "Қабули файл аз ношиносон тавассути Bluetooth/AirDrop хатари файлҳои номатлуб дорад.",
            wlSigDiscoverable: "Намоён будани кушод дар ҷои серодам дастгоҳро барои бегонагон ошкор мекунад.",
            wlSigBtBaitName: "Дар номи дастгоҳ калимаҳои шубҳанок («unknown», «free», «hack», «scanner», «debug») ҳастанд.",
            wlSigBtMac: "Суроға ё идентификатори дастгоҳ: {mac}.",
            wlSigBtPublic: "Дар ҷойҳои серодам Bluetooth-ро хомӯш кардан ё намоён буданро бастан беҳтар аст.",
            wlSigBtKnownGood: "Дастгоҳи шинос ва реҷаи муқаррарии пайвастшавӣ.",

            wlRadarTitle: "📡 Радари шабакаҳои Wi-Fi ва дастгоҳҳои Bluetooth (Тренажёр)",
            wlRadarDesc: "Нуқтаи Wi-Fi ё дастгоҳи Bluetooth-ро пахш кунед, то хатарро санҷед ва қарори бехатар қабул намоед.",
            wlCheckTitle: "🛡️ Рӯйхати санҷиши ҳимояи Wi-Fi ва Bluetooth",
            wlCheckDesc: "Қоидаҳоеро, ки дар қаҳвахона, фурудгоҳ ва ҷойҳои ҷамъиятӣ риоя мекунед, қайд кунед:",
            wlEvalBtn: "Арзёбии ҳимояи бесим",
            wlConnectBtn: "Пайваст шудан / Қабул",
            wlBlockBtn: "Пайваст нашудан / Хомӯш кардан",
            wlSafeChoice: "✓ Қарори бехатар! Шумо маълумотро аз хатари гӯш кардан нигоҳ доштед.",
            wlRiskChoice: "⛔ Интихоби хатарнок! Дар шабакаи кушод хатари дуздидани маълумот вуҷуд дорад.",
            wlScoreHigh: "Ҳимояи устувори бесим",
            wlScoreMid: "Ҳимояи миёна — камбудиҳо ҳастанд",
            wlScoreLow: "Хатари баланди гӯш кардан дар шабакаҳои кушод",

            b0Name: "Free_Airport_WiFi_Open", b0Type: "Wi-Fi · Бе парол",
            b0Sig: "Шабакаи кушод бе рамзгузории қавӣ, «воридшавӣ тавассути шабакаҳои иҷтимоӣ»-ро мепурсад.",
            b1Name: "Alif_Coffee_Guest", b1Type: "Wi-Fi · Нусхаи шубҳанок",
            b1Sig: "Номи маконро такрор мекунад, вале пароли почта ё аккаунтро мепурсад.",
            b2Name: "Home_Fiber_5G_WPA3", b2Type: "Wi-Fi · WPA3-Personal",
            b2Sig: "Шабакаи хонагии ҳифзшуда бо рамзгузории муосири WPA3.",
            b3Name: "Unknown_iPhone_AirDrop", b3Type: "Bluetooth / AirDrop · Бегона",
            b3Sig: "Фиристандаи ношинос дар масофаи наздик файл ё пайвастшавӣ мефиристад.",
            b4Name: "BLE_Beacon_Scanner_#409", b4Type: "Bluetooth · Реҷаи кушод",
            b4Sig: "Дастгоҳ дар ҷои серодам доимо худро намоён нишон медиҳад.",

            wlc0: "Дар Wi-Fi-и кушод ба бонки онлайн ворид намешавам ва парол намедиҳам",
            wlc0_h: "Дар шабакаи кушод ҳамлагар метавонад маълумотро назорат кунад.",
            wlc1: "Ҳангоми истифодаи Wi-Fi-и ҷамъиятӣ VPN-и боэътимод истифода мебарам",
            wlc1_h: "VPN пайвастро дар шабакаҳои кушод рамзгузорӣ мекунад.",
            wlc2: "Вақте гӯшмонак ё дастгоҳро истифода намебарам, Bluetooth-ро хомӯш мекунам",
            wlc2_h: "Хомӯш будани Bluetooth ҳамлаҳои наздикро пешгирӣ мекунад.",
            wlc3: "Файлҳоро тавассути Bluetooth / AirDrop танҳо аз «Контактҳо» ё «Хомӯш» мегузорам",
            wlc3_h: "Реҷаи «Барои ҳама» дар ҷойҳои ҷамъиятӣ спам ва файлҳои хатарнок меорад."
        },

        en: {
            wirelessShield: "Wi-Fi & Bluetooth",
            qaWireless: "Wi-Fi & Bluetooth Shield",
            wlTitle: "Wi-Fi & Bluetooth Shield",
            wlSubtitle: "Check Wi-Fi names, IP addresses, and Bluetooth device names/addresses to detect potential risks.",

            wlWifiCheckTitle: "📶 Wi-Fi Name, IP & Settings Checker",
            wlWifiCheckDesc: "Enter a Wi-Fi name (SSID) or IP/gateway and select connection parameters to check for risk signals.",
            wlWifiNameLabel: "Wi-Fi name (SSID) or address",
            wlWifiNamePh: "e.g. Free_Airport_WiFi or 192.168.1.1",
            wlWifiIpLabel: "IP address / Gateway / MAC (optional)",
            wlWifiIpPh: "e.g. 10.0.0.1 or 172.16.44.9",
            wlWifiSecLabel: "Encryption / Portal type",
            wlSecWpa3: "WPA3 / WPA2 — password-protected network",
            wlSecOpen: "Open network without password (Free Wi-Fi)",
            wlSecCaptive: "Login page asks for username, password, email, or SMS code",
            wlSecWep: "Outdated WEP / weak security mode",
            wlWifiCloneCtx: "Name mimics a bank, café, hotel, or public venue",
            wlWifiNoVpnCtx: "Planning to access banking or passwords without a VPN",
            wlWifiBtn: "Check Wi-Fi",
            wlWifiEmpty: "Enter a Wi-Fi name or IP address to run the check.",

            wlBtCheckTitle: "🔵 Bluetooth Name, Address & Mode Checker",
            wlBtCheckDesc: "Enter a Bluetooth device name or MAC/ID and choose pairing or visibility details.",
            wlBtNameLabel: "Bluetooth device name or MAC / ID",
            wlBtNamePh: "e.g. Unknown_iPhone or AA:BB:CC:11:22:33",
            wlBtModeLabel: "Pairing / Visibility mode",
            wlBtKnownPair: "Known headset or car unit already paired",
            wlBtUnsolicitedPair: "Unexpected pairing or PIN request",
            wlBtFileTransfer: "Unknown sender sending a file / AirDrop",
            wlBtDiscoverable: "Discoverable (“Everyone”) in a public area",
            wlBtStrangerCtx: "Unfamiliar device name or suspicious address/ID",
            wlBtPublicCtx: "Happening in transit, a café, mall, or crowd",
            wlBtBtn: "Check Bluetooth",
            wlBtEmpty: "Enter a Bluetooth device name or MAC address to run the check.",

            wlVerdictDanger: "High-risk signals detected",
            wlVerdictSuspect: "Suspicious — verify before connecting",
            wlVerdictSafe: "No obvious risk signals found",

            wlSigOpenWifi: "Open network — traffic is unencrypted and exposed to interception.",
            wlSigCaptiveWifi: "Public captive portals requesting passwords or codes are a common phishing lure.",
            wlSigWepWifi: "Outdated encryption is weak and easy to compromise.",
            wlSigBaitName: "Bait words found in name («free», «guest», «public», «login», «bonus»).",
            wlSigBrandClone: "Name resembles a brand or venue — possible «Evil Twin» hotspot.",
            wlSigNoVpn: "Accessing banking or credentials on shared Wi-Fi without VPN increases risk.",
            wlSigPrivateIp: "Local/gateway address ({ip}) provided — verify it matches the legitimate router gateway.",
            wlSigPublicIp: "External IP address ({ip}) provided instead of a local gateway address.",
            wlSigWpa3Good: "Modern WPA3/WPA2 protection selected.",
            wlSigSafeName: "No bait words or brand spoofing detected in the name.",

            wlSigUnsolicitedPair: "Unexpected pairing prompt — may be spam or an unwanted connection attempt.",
            wlSigFileTransfer: "Receiving files from strangers via Bluetooth/AirDrop carries unwanted or harmful file risk.",
            wlSigDiscoverable: "Staying discoverable in a public area increases proximity exposure.",
            wlSigBtBaitName: "Risky keywords in device name («unknown», «free», «hack», «scanner», «debug»).",
            wlSigBtMac: "Device address / ID checked: {mac}.",
            wlSigBtPublic: "In crowded places, turning Bluetooth off or hiding visibility is safer.",
            wlSigBtKnownGood: "Known device and standard connection mode.",

            wlRadarTitle: "📡 Nearby Signal & Beacon Radar (Simulator)",
            wlRadarDesc: "Select a beacon or device to inspect signals and choose whether to connect or block.",
            wlCheckTitle: "🛡️ Wi-Fi & Bluetooth Safety Checklist",
            wlCheckDesc: "Tick the habits you follow on public networks and mobile devices:",
            wlEvalBtn: "Calculate Wireless Defense Score",
            wlConnectBtn: "Connect / Accept",
            wlBlockBtn: "Do Not Connect / Block",
            wlSafeChoice: "✓ Safe choice! You avoided exposing credentials or accepting untrusted requests.",
            wlRiskChoice: "⛔ Risky choice! Open hotspots or untrusted proximity prompts can expose data.",
            wlScoreHigh: "Strong wireless defense",
            wlScoreMid: "Moderate defense — room to improve",
            wlScoreLow: "High risk on public wireless networks",

            b0Name: "Free_Airport_WiFi_Open", b0Type: "Wi-Fi · Unencrypted",
            b0Sig: "Open network without strong encryption, prompting for social login.",
            b1Name: "Alif_Coffee_Guest", b1Type: "Wi-Fi · Suspected Evil Twin",
            b1Sig: "Mimics a venue name while asking for email/account credentials.",
            b2Name: "Home_Fiber_5G_WPA3", b2Type: "Wi-Fi · WPA3-Personal",
            b2Sig: "Protected home network using modern WPA3 encryption.",
            b3Name: "Unknown_iPhone_AirDrop", b3Type: "Bluetooth / AirDrop · Unknown",
            b3Sig: "An unknown sender nearby requests a file transfer or pairing.",
            b4Name: "BLE_Beacon_Scanner_#409", b4Type: "Bluetooth · Discoverable",
            b4Sig: "Device remains discoverable in a crowded area.",

            wlc0: "I do not log into banking or enter passwords on open public Wi-Fi",
            wlc0_h: "Unencrypted public hotspots can expose unencrypted traffic.",
            wlc1: "I use a trusted VPN on public Wi-Fi networks",
            wlc1_h: "A VPN encrypts traffic even on shared hotspots.",
            wlc2: "I turn Bluetooth off when not using accessories",
            wlc2_h: "Disabling Bluetooth reduces proximity exposure and unwanted prompts.",
            wlc3: "I set AirDrop / Bluetooth sharing to Contacts Only or Off",
            wlc3_h: "“Everyone” mode in public spaces invites spam and unwanted files."
        }
    };

    Object.keys(WL_DICT).forEach(lang => {
        translations[lang] = Object.assign(translations[lang] || {}, WL_DICT[lang]);
    });

    pageTitles.wirelessPage = ["wlTitle", "wirelessShield"];

    // Свой тип записи в журнале: раньше проверки Wi-Fi/Bluetooth попадали
    // в «Последнюю активность» и на радар как «Проверка ссылки».
    Object.assign(translations.ru, { actWl: "Проверка Wi-Fi / Bluetooth" });
    Object.assign(translations.tj, { actWl: "Санҷиши Wi-Fi / Bluetooth" });
    Object.assign(translations.en, { actWl: "Wi-Fi / Bluetooth check" });
    KIND_ICON.wl = "📶";
    KIND_LABEL.wl = "actWl";

    const IP_RX = /\b(?:\d{1,3}\.){3}\d{1,3}\b/;
    const MAC_RX = /\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/i;
    // Границы слов — любые не-буквы: в именах сетей слова разделяют «_», «-» и цифрами
    // (Free_Airport_WiFi). Обычное \b здесь не работает: «_» считается частью слова.
    const word = list => new RegExp("(?<![a-z])(?:" + list + ")(?![a-z])", "i");
    const WIFI_BAIT_RX = new RegExp(word("free|guest|public|open|airport|hotel|login|auth|portal|bonus").source + "|бесплатн|гост", "i");
    const BRAND_CLONE_RX = word("alif|eskhata|amonat|humo|bank|bonk|google|apple|starbucks|airport|metro|tcell|megafon|babilon");
    const BT_BAIT_RX = new RegExp(word("unknown|free|hack|flipper|scanner|debug|test|airdrop|drop|beacon|keylog\\w*|spy|tracker").source + "|неизвест|безымян", "i");

    function isPrivateIp(ip) {
        return /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip);
    }

    function renderWirelessVerdictBox(box, score, signals) {
        box.replaceChildren();
        box.classList.remove("hidden");
        const clamped = Math.max(0, Math.min(100, Math.round(score)));
        const verdict = clamped >= 60 ? "danger" : clamped >= 30 ? "suspect" : "safe";
        box.dataset.verdict = verdict;

        const heading = el("div", "result-heading");
        const icon = verdict === "danger" ? "⛔ " : verdict === "suspect" ? "⚠ " : "✓ ";
        const titleKey = verdict === "danger" ? "wlVerdictDanger" : verdict === "suspect" ? "wlVerdictSuspect" : "wlVerdictSafe";
        const title = el("strong", "result-title", icon + t(titleKey));
        title.style.color = riskColor(clamped);
        const sc = el("span", "result-score", clamped + "%");
        sc.style.color = riskColor(clamped);
        heading.append(title, sc);

        const bar = el("div", "risk-bar");
        const fill = el("div");
        fill.style.width = clamped + "%";
        fill.style.background = riskColor(clamped);
        bar.append(fill);

        const list = el("div", "signal-list");
        list.style.marginTop = "14px";
        signals.forEach(s => {
            const prefix = s.level === "danger" ? "⛔ " : s.level === "good" ? "✓ " : "⚠ ";
            list.append(el("div", "signal " + s.level, prefix + s.text));
        });

        box.append(heading, bar, list);
        return clamped;
    }

    function analyzeWifiCustom(record = true) {
        const box = $("wifiResultBox");
        const nameVal = ($("wifiSsidInput")?.value || "").trim();
        const ipVal = ($("wifiIpInput")?.value || "").trim();
        const sec = $("wifiSecSelect")?.value || "wpa3";
        const isClone = !!$("wifiCtxClone")?.checked;
        const noVpn = !!$("wifiCtxNoVpn")?.checked;

        if (!nameVal && !ipVal) {
            box.replaceChildren(el("p", "signal warning", t("wlWifiEmpty")));
            box.classList.remove("hidden");
            return;
        }

        const combined = `${nameVal} ${ipVal}`.trim();
        const signals = [];
        let score = 0;

        if (sec === "open") {
            score += 35;
            signals.push({ level: "warning", text: t("wlSigOpenWifi") });
        } else if (sec === "captive") {
            score += 45;
            signals.push({ level: "danger", text: t("wlSigCaptiveWifi") });
        } else if (sec === "wep") {
            score += 40;
            signals.push({ level: "danger", text: t("wlSigWepWifi") });
        } else {
            signals.push({ level: "good", text: t("wlSigWpa3Good") });
        }

        if (WIFI_BAIT_RX.test(combined)) {
            score += 20;
            signals.push({ level: "warning", text: t("wlSigBaitName") });
        }
        if (isClone || BRAND_CLONE_RX.test(nameVal)) {
            score += 25;
            signals.push({ level: "danger", text: t("wlSigBrandClone") });
        }
        if (noVpn) {
            score += 20;
            signals.push({ level: "warning", text: t("wlSigNoVpn") });
        }

        const ipMatch = combined.match(IP_RX);
        if (ipMatch) {
            const ip = ipMatch[0];
            if (isPrivateIp(ip)) {
                score += 10;
                signals.push({ level: "warning", text: t("wlSigPrivateIp", { ip }) });
            } else {
                score += 25;
                signals.push({ level: "danger", text: t("wlSigPublicIp", { ip }) });
            }
        }

        if (score === 0) {
            signals.push({ level: "good", text: t("wlSigSafeName") });
        }

        const finalScore = renderWirelessVerdictBox(box, score, signals);
        if (record) {
            registerCheck(finalScore);
            logActivity("wl", `Wi-Fi: ${nameVal || ipVal}`, finalScore);
            updateDashboard();
        }
    }

    function analyzeBtCustom(record = true) {
        const box = $("btResultBox");
        const nameVal = ($("btNameInput")?.value || "").trim();
        const mode = $("btModeSelect")?.value || "known_pair";
        const isStranger = !!$("btCtxStranger")?.checked;
        const isPublic = !!$("btCtxPublic")?.checked;

        if (!nameVal) {
            box.replaceChildren(el("p", "signal warning", t("wlBtEmpty")));
            box.classList.remove("hidden");
            return;
        }

        const signals = [];
        let score = 0;

        if (mode === "unsolicited_pair") {
            score += 45;
            signals.push({ level: "danger", text: t("wlSigUnsolicitedPair") });
        } else if (mode === "file_airdrop") {
            score += 50;
            signals.push({ level: "danger", text: t("wlSigFileTransfer") });
        } else if (mode === "open_discoverable") {
            score += 25;
            signals.push({ level: "warning", text: t("wlSigDiscoverable") });
        } else {
            signals.push({ level: "good", text: t("wlSigBtKnownGood") });
        }

        if (isStranger || BT_BAIT_RX.test(nameVal)) {
            score += 25;
            signals.push({ level: "warning", text: t("wlSigBtBaitName") });
        }
        if (isPublic) {
            score += 15;
            signals.push({ level: "warning", text: t("wlSigBtPublic") });
        }

        const macMatch = nameVal.match(MAC_RX);
        if (macMatch) {
            signals.push({ level: "warning", text: t("wlSigBtMac", { mac: macMatch[0] }) });
        }

        if (score === 0) {
            signals.push({ level: "good", text: t("wlSigSafeName") });
        }

        const finalScore = renderWirelessVerdictBox(box, score, signals);
        if (record) {
            registerCheck(finalScore);
            logActivity("wl", `Bluetooth: ${nameVal}`, finalScore);
            updateDashboard();
        }
    }

    $("wifiAnalyzeBtn")?.addEventListener("click", () => analyzeWifiCustom(true));
    $("btAnalyzeBtn")?.addEventListener("click", () => analyzeBtCustom(true));

    const WIFI_EXAMPLES = [
        { name: "Free_Airport_WiFi", ip: "10.10.0.1", sec: "open", clone: false, novpn: true },
        { name: "Alif_Bank_Guest_WiFi", ip: "172.20.1.5", sec: "captive", clone: true, novpn: true },
        { name: "Home_Router_WPA3", ip: "192.168.1.1", sec: "wpa3", clone: false, novpn: false }
    ];

    document.querySelectorAll("[data-wifi-ex]").forEach(btn => {
        btn.addEventListener("click", () => {
            const ex = WIFI_EXAMPLES[Number(btn.dataset.wifiEx)];
            if (!ex) return;
            $("wifiSsidInput").value = ex.name;
            $("wifiIpInput").value = ex.ip;
            $("wifiSecSelect").value = ex.sec;
            $("wifiCtxClone").checked = ex.clone;
            $("wifiCtxNoVpn").checked = ex.novpn;
            analyzeWifiCustom(true);
        });
    });

    const BT_EXAMPLES = [
        { name: "Unknown_iPhone_AirDrop", mode: "file_airdrop", stranger: true, pub: true },
        { name: "Keylogger_BLE_#88", mode: "unsolicited_pair", stranger: true, pub: true },
        { name: "Sony_WH1000_XM5", mode: "known_pair", stranger: false, pub: false }
    ];

    document.querySelectorAll("[data-bt-ex]").forEach(btn => {
        btn.addEventListener("click", () => {
            const ex = BT_EXAMPLES[Number(btn.dataset.btEx)];
            if (!ex) return;
            $("btNameInput").value = ex.name;
            $("btModeSelect").value = ex.mode;
            $("btCtxStranger").checked = ex.stranger;
            $("btCtxPublic").checked = ex.pub;
            analyzeBtCustom(true);
        });
    });

    const BEACONS = [
        { id: "b0", nameKey: "b0Name", typeKey: "b0Type", sigKey: "b0Sig", risky: true, danger: true },
        { id: "b1", nameKey: "b1Name", typeKey: "b1Type", sigKey: "b1Sig", risky: true, danger: true },
        { id: "b2", nameKey: "b2Name", typeKey: "b2Type", sigKey: "b2Sig", risky: false, danger: false },
        { id: "b3", nameKey: "b3Name", typeKey: "b3Type", sigKey: "b3Sig", risky: true, danger: true },
        { id: "b4", nameKey: "b4Name", typeKey: "b4Type", sigKey: "b4Sig", risky: true, danger: false }
    ];

    let selectedBeaconId = BEACONS[0].id;
    const decidedBeacons = new Set();

    function renderBeacons() {
        const list = $("wlBeaconList");
        if (!list) return;
        list.replaceChildren();
        BEACONS.forEach(b => {
            const card = el("button", "wl-beacon-card" + (b.id === selectedBeaconId ? " active" : ""));
            card.type = "button";
            const dot = el("span", "event-indicator " + (b.danger ? "critical" : b.risky ? "medium" : "low"));
            const info = el("span", "event-info");
            info.append(el("strong", null, t(b.nameKey)), el("small", null, t(b.typeKey)));
            card.append(dot, info);
            card.addEventListener("click", () => {
                selectedBeaconId = b.id;
                renderBeacons();
                inspectBeacon(b);
            });
            list.append(card);
        });
        const current = BEACONS.find(x => x.id === selectedBeaconId) || BEACONS[0];
        inspectBeacon(current);
    }

    function inspectBeacon(b) {
        const box = $("wlBeaconInspector");
        if (!box) return;
        box.replaceChildren();
        box.classList.remove("hidden");

        box.append(el("strong", "result-title", t(b.nameKey)));
        const sig = el("p", "signal " + (b.danger ? "danger" : b.risky ? "warning" : "good"), t(b.sigKey));
        sig.style.marginTop = "10px";
        box.append(sig);

        const row = el("div", "button-row");
        row.style.marginTop = "12px";
        const btnConnect = el("button", "chip", t("wlConnectBtn"));
        btnConnect.type = "button";
        const btnBlock = el("button", "primary-button", t("wlBlockBtn"));
        btnBlock.type = "button";

        const feedback = el("p", "signal hidden");
        feedback.style.marginTop = "10px";

        const evaluateChoice = (choseBlock) => {
            const isSafeAction = b.risky ? choseBlock : !choseBlock;
            feedback.className = "signal " + (isSafeAction ? "good" : "danger");
            feedback.textContent = t(isSafeAction ? "wlSafeChoice" : "wlRiskChoice");
            feedback.classList.remove("hidden");
            // В журнал и счётчики идёт только первое решение по каждой точке.
            // Раньше каждый повторный клик добавлял «проверку», «угрозу» и опыт (XP).
            // Опыт даётся только за верное решение (logActivity начисляет XP).
            if (decidedBeacons.has(b.id)) return;
            decidedBeacons.add(b.id);
            if (!isSafeAction) return;
            registerCheck(0);
            logActivity("wl", t(b.nameKey), 0);
            updateDashboard();
        };

        btnConnect.addEventListener("click", () => evaluateChoice(false));
        btnBlock.addEventListener("click", () => evaluateChoice(true));
        row.append(btnBlock, btnConnect);
        box.append(row, feedback);
    }

    const WL_CHECKS = ["wlc0", "wlc1", "wlc2", "wlc3"];

    // Отметки чек-листа сохраняются в браузере, как и остальные чек-листы сайта
    function buildWirelessChecklist() {
        const root = $("wlChecklist");
        if (!root) return;
        const saved = asArray(store.get("cg_wl_checks", []));
        root.replaceChildren();
        WL_CHECKS.forEach((key, idx) => {
            const label = el("label", "rich-item");
            const input = el("input");
            input.type = "checkbox";
            input.id = "wlCheckItem_" + idx;
            input.checked = !!saved[idx];
            input.addEventListener("change", () => {
                store.set("cg_wl_checks", WL_CHECKS.map((_, i) => !!$("wlCheckItem_" + i)?.checked));
            });
            const text = el("span", "rich-text");
            text.append(el("strong", null, t(key)), el("small", null, t(key + "_h")));
            label.append(input, text);
            root.append(label);
        });
    }

    $("wlScoreBtn")?.addEventListener("click", () => renderWirelessScore());

    function renderWirelessScore() {
        const total = WL_CHECKS.length;
        const checked = WL_CHECKS.filter((_, i) => $("wlCheckItem_" + i)?.checked).length;
        const pct = Math.round((checked / total) * 100);
        const box = $("wlScoreBox");
        box.replaceChildren();
        box.classList.remove("hidden");
        const verdict = pct >= 75 ? "safe" : pct >= 50 ? "suspect" : "danger";
        box.dataset.verdict = verdict;

        const heading = el("div", "result-heading");
        const title = el("strong", "result-title", t(pct >= 75 ? "wlScoreHigh" : pct >= 50 ? "wlScoreMid" : "wlScoreLow"));
        title.style.color = riskColor(100 - pct);
        const scoreEl = el("span", "result-score", `${checked}/${total} (${pct}%)`);
        scoreEl.style.color = riskColor(100 - pct);
        heading.append(title, scoreEl);

        const bar = el("div", "risk-bar");
        const fill = el("div");
        fill.style.width = pct + "%";
        fill.style.background = riskColor(100 - pct);
        bar.append(fill);

        box.append(heading, bar);
    }

    buildWirelessChecklist();
    renderBeacons();

    window.addEventListener("cg:lang-change", () => {
        buildWirelessChecklist();
        renderBeacons();
        if (!$("wifiResultBox")?.classList.contains("hidden")) analyzeWifiCustom(false);
        if (!$("btResultBox")?.classList.contains("hidden")) analyzeBtCustom(false);
        if (!$("wlScoreBox")?.classList.contains("hidden")) renderWirelessScore();
    });

    window.addEventListener("cg:reset-all", () => {
        decidedBeacons.clear();
        buildWirelessChecklist();
        $("wlScoreBox")?.classList.add("hidden");
    });

    // Модуль загружается после первого перевода страницы — переводим ещё раз,
    // иначе при открытии сайта раздел Wi-Fi/Bluetooth был без перевода.
    window.updateLanguage();
})();

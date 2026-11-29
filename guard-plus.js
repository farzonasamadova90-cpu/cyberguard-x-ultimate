"use strict";

/* =========================================================
   CYBERGUARD X — ЗАЩИТА В МЕССЕНДЖЕРАХ и ПРОВЕРКА ПЛАТЕЖЕЙ
   Работает локально, как и весь сайт: ничего не отправляет
   в интернет. Подключается после app.js.
   ========================================================= */

(() => {
    if (typeof translations === "undefined" || typeof t !== "function") return;

    const DICT = {
        ru: {
            messenger: "Защита в мессенджерах", payment: "Проверка платежей",
            qaMessenger: "Проверить сообщение из мессенджера", qaPayment: "Проверить перевод перед оплатой",
            actIm: "Проверка мессенджера", actPay: "Проверка платежа",
            urlChecks: "Ссылки, сообщения и платежи",
            radarSubtitle: "Угрозы из проверок ссылок, сообщений, мессенджеров и платежей.",

            imTitle: "Защита в мессенджерах",
            imSubtitle: "Проверь сообщение из чата и защити аккаунты Telegram, WhatsApp и imo.",
            imAnalyzer: "Проверка сообщения из чата",
            imAnalyzerText: "Вставь сообщение, которое пришло в мессенджере. Не добавляй личные данные.",
            imAppLabel: "Мессенджер", imAppOther: "Другой",
            imPlaceholder: "Вставь сюда сообщение из чата...",
            imCtxUnknown: "Пишет незнакомый аккаунт или номер",
            imCtxFriend: "Знакомый, но пишет необычно (аккаунт могли взломать)",
            imCtxFile: "Прислали файл или приложение",
            imAnalyze: "Проверить сообщение",
            imEx0: "«Пришли код»", imEx1: "TJ · Голосование", imEx2: "Подарок Premium",
            imEx3: "Работа на дому", imEx4: "Файл .pdf.exe", imEx5: "✓ Обычное сообщение",
            imDisclaimer: "Это локальная проверка по признакам. Она не подключается к мессенджерам и не читает твои чаты.",
            imEmpty: "Вставь текст сообщения для проверки.",
            imSettings: "Настройки защиты аккаунта",
            imSettingsText: "Отметь, что уже включено. Названия пунктов меню могут немного отличаться в разных версиях.",
            imTabAny: "imo и другие",
            imHackedTitle: "Если аккаунт уже угнали",
            imHacked1: "Войди в аккаунт заново по своему номеру: новый код закроет вход взломщику, если он не успел поставить пароль.",
            imHacked2: "Сразу заверши все чужие сеансы и устройства и включи облачный пароль или двухшаговую проверку.",
            imHacked3: "Предупреди друзей и семью по телефону или в другом мессенджере: с твоего аккаунта могут просить деньги.",
            imHacked4: "Если войти не получается — напиши в поддержку из приложения: в Telegram — Настройки → Задать вопрос; в WhatsApp — через форму поддержки на официальном сайте.",
            imHacked5: "Если на SIM-карте пропала связь — сразу звони оператору: SIM могли перевыпустить. Проверь и банковские приложения.",

            imSigLoginCode: "Просят прислать код. Код входа в мессенджер — это ключ от аккаунта: с ним аккаунт угонят и начнут писать твоим друзьям.",
            imSigQr: "Просят отсканировать QR-код. Так к твоему аккаунту можно подключить чужой компьютер (WhatsApp Web, Telegram Desktop).",
            imSigVote: "«Проголосуй за меня» — частая схема угона: на сайте «голосования» просят номер телефона и код из SMS.",
            imSigPremium: "Обещают бесплатный Premium, звёзды или подарки. Настоящие подарки приходят внутри приложения — без ссылок и кодов.",
            imSigJob: "Лёгкий заработок, лайки за деньги или инвестиции: сначала платят немного, потом просят «вложиться».",
            imSigModApp: "Предлагают «модифицированный» мессенджер (GB WhatsApp и подобные). Такие версии могут красть переписку и аккаунт.",
            imSigSecret: "Просят никому не говорить или удалить переписку.",
            imSigFile: "Опасный файл: {file}. Такие файлы (.apk, .exe, двойное расширение) устанавливают вирусы.",
            imSigFakeSupport: "Аккаунт {name} похож на «поддержку» или банк. Настоящая поддержка не пишет первой и не просит коды.",
            imSigUnknown: "Пишет незнакомый аккаунт.",
            imSigFriend: "Знакомый пишет необычно — его аккаунт могли взломать.",
            imSigFriendCombo: "Знакомый «просит» деньги или код — классическая схема со взломанным аккаунтом. Позвони ему голосом.",
            imSigFileAttached: "Прислали файл. Не открывай .apk, .exe и архивы от незнакомых, даже если название безобидное.",
            imAdviceDanger: "Не отправляй код, не переходи по ссылкам и не открывай файлы. Если пишет знакомый — позвони ему по обычному номеру. Пожалуйся на аккаунт и заблокируй его.",
            imAdviceSafe: "Опасных признаков не найдено. Всё равно никому не сообщай коды из SMS.",
            imTipTitle: "Как защитить аккаунт",
            imAppTip_telegram: "Защити Telegram: Настройки → Конфиденциальность → Облачный пароль. Без него одного кода из SMS достаточно, чтобы войти в аккаунт.",
            imAppTip_whatsapp: "Защити WhatsApp: Настройки → Аккаунт → Двухшаговая проверка. И проверь «Связанные устройства».",
            imAppTip_imo: "Защити imo: никому не сообщай код из SMS, скачивай приложение только из Google Play или App Store и проверь список устройств в настройках.",
            imAppTip_other: "Включи двухэтапную проверку во всех мессенджерах, где она есть, и регулярно проверяй список подключённых устройств.",

            imTg1: "Облачный пароль (двухэтапная аутентификация)", imTg1p: "Настройки → Конфиденциальность → Облачный пароль",
            imTg2: "Номер телефона скрыт", imTg2p: "Конфиденциальность → Номер телефона → «Никто»; найти по номеру — «Мои контакты»",
            imTg3: "Проверены активные сеансы", imTg3p: "Настройки → Устройства → завершить незнакомые сеансы",
            imTg4: "В группы добавляют только контакты", imTg4p: "Конфиденциальность → Группы и каналы → «Мои контакты»",
            imTg5: "Код-пароль на приложение", imTg5p: "Конфиденциальность → Код-пароль",
            imTg6: "Звонить могут только контакты", imTg6p: "Конфиденциальность → Звонки → «Мои контакты»",
            imWa1: "Двухшаговая проверка (PIN из 6 цифр)", imWa1p: "Настройки → Аккаунт → Двухшаговая проверка → Включить",
            imWa2: "Проверены связанные устройства", imWa2p: "Настройки → Связанные устройства → выйти с незнакомых",
            imWa3: "В группы добавляют только контакты", imWa3p: "Настройки → Конфиденциальность → Группы → «Мои контакты»",
            imWa4: "Незнакомые номера заглушены", imWa4p: "Настройки → Конфиденциальность → Звонки → «Заглушать неизвестные номера»",
            imWa5: "Фото и сведения видят только контакты", imWa5p: "Настройки → Конфиденциальность → Фото профиля и Сведения → «Мои контакты»",
            imWa6: "Блокировка приложения", imWa6p: "Настройки → Конфиденциальность → Блокировка приложения (на iPhone — Блокировка экрана)",
            imAny1: "Мессенджеры установлены только из Google Play, App Store или AppGallery", imAny1p: "Не ставь «моды» вроде GB WhatsApp и приложения по ссылкам",
            imAny2: "Двухэтапная проверка включена везде, где она есть", imAny2p: "imo, Viber, Instagram, Signal — ищи в настройках «Конфиденциальность» или «Безопасность»",
            imAny3: "Я никому не сообщаю коды из SMS", imAny3p: "Даже «другу», «поддержке» или «оператору»",
            imAny4: "Раз в месяц проверяю подключённые устройства", imAny4p: "Выходи из устройств и браузеров, которые не узнаёшь",
            imAny5: "Не открываю .apk, .exe и архивы с паролем от незнакомых", imAny5p: "Даже если файл называется «фото» или «документ»",
            imAny6: "На телефоне есть блокировка экрана и обновления", imAny6p: "Обновления закрывают дыры, через которые взламывают приложения",

            payTitle: "Проверка платежей",
            paySubtitle: "Проверь перевод до того, как отправить деньги, и проверь SMS о поступлении денег.",
            payTag: "ДАННЫЕ КАРТЫ НЕ НУЖНЫ",
            payBeforeTitle: "Перед тем как отправить деньги",
            payBeforeText: "Отметь всё, что похоже на твою ситуацию. Никогда не вводи здесь номер карты, PIN, CVV или код из SMS.",
            payAmount: "Сумма, сомони", payLinkLabel: "Ссылка на оплату, если её прислали",
            payAnalyze: "Оценить риск перевода", payReset: "Сбросить",
            payEx0: "Звонок «из банка»", payEx1: "Предоплата в Instagram", payEx2: "Друг просит в Telegram",
            payEmpty: "Отметь хотя бы один пункт, укажи сумму или вставь ссылку на оплату.",
            payFlag_callerBank: "Звонили или писали «из банка», полиции или службы безопасности",
            payFlag_callerBank_h: "Настоящий банк не просит переводить деньги, чтобы их «защитить». Положи трубку и сам позвони по номеру на карте.",
            payFlag_safeAccount: "Просят перевести деньги на «безопасный», «резервный» или «новый» счёт",
            payFlag_safeAccount_h: "Безопасных счетов не существует — это всегда счёт мошенника.",
            payFlag_askCode: "Просят назвать код из SMS, CVV или PIN",
            payFlag_askCode_h: "Код из SMS подтверждает операцию. Кто знает код — тот и распоряжается твоими деньгами.",
            payFlag_remoteApp: "Просят установить AnyDesk, RustDesk, TeamViewer или показать экран",
            payFlag_remoteApp_h: "Через такие программы мошенник видит экран и сам делает переводы.",
            payFlag_investment: "Предлагают инвестиции, криптовалюту или «удвоение» денег",
            payFlag_investment_h: "Гарантированной высокой прибыли не бывает. Сначала дают «заработать» немного, потом забирают всё.",
            payFlag_feeFirst: "Обещают выигрыш, кредит или работу, но сначала просят оплатить «комиссию»",
            payFlag_feeFirst_h: "Настоящий выигрыш или кредит не требует предоплаты на карту частного лица.",
            payFlag_mistaken: "Говорят, что «по ошибке» перевели тебе деньги, и просят вернуть",
            payFlag_mistaken_h: "Часто денег на самом деле нет — или их потом вернут через банк, а твой перевод пропадёт. Возврат — только через банк.",
            payFlag_otherRecipient: "Деньги просят отправить не тому, кто просит (карта «друга», «бухгалтера», «курьера»)",
            payFlag_otherRecipient_h: "Если получатель — другой человек, проверить, кому уходят деньги, невозможно.",
            payFlag_prepay: "Предоплата незнакомому продавцу из объявления, Instagram или Telegram",
            payFlag_prepay_h: "Самая частая схема с «товарами»: после оплаты продавец пропадает. Безопаснее оплата при получении.",
            payFlag_linkPay: "Ссылку на оплату прислали в сообщении",
            payFlag_linkPay_h: "Поддельная страница оплаты крадёт данные карты. Оплачивай в приложении банка или на сайте, который открыл сам.",
            payFlag_messageOnly: "Просьба пришла только сообщением, голосом человек её не подтвердил",
            payFlag_messageOnly_h: "Аккаунт знакомого могли взломать. Позвони ему по старому номеру.",
            payFlag_urgent: "Торопят и просят никому не говорить",
            payFlag_urgent_h: "Спешка нужна, чтобы ты не успел подумать и посоветоваться.",
            payDanger: "Высокий риск — не переводи деньги", paySuspect: "Есть тревожные признаки — сначала проверь",
            paySafe: "Явных признаков мошенничества нет",
            payAmountLine: "Сумма: {amount} сомони",
            payFound: "Что настораживает", payNoFlags: "Ты не отметил тревожных признаков.",
            payLinkHeader: "Ссылка на оплату",
            payLinkInvalid: "Не удалось разобрать ссылку — проверь, что она скопирована полностью.",
            payAdviceDanger: "Остановись. Ничего не переводи и никому не сообщай коды. Положи трубку и сам позвони в свой банк по номеру на обратной стороне карты.",
            payAdviceSuspect: "Не торопись. Позвони человеку голосом по знакомому номеру, проверь продавца и отзывы, оплачивай только в приложении банка.",
            payAdviceSafe: "Перед подтверждением сверь имя получателя, которое показывает приложение банка. Если имя не совпадает — отмени перевод.",
            payLogTitle: "Перевод {amount} TJS · признаков: {n}",
            payLogNoAmount: "Проверка перевода · признаков: {n}",

            smsTitle: "Проверка сообщения о поступлении денег",
            smsText: "Тебе говорят, что отправили деньги, и показывают SMS или чек? Вставь текст и укажи, откуда он пришёл.",
            smsSenderLabel: "Откуда пришло",
            smsSenderBank: "SMS от имени банка (Alif, Eskhata…)",
            smsSenderPhone: "SMS с обычного номера",
            smsSenderMessenger: "Сообщение в мессенджере",
            smsSenderScreenshot: "Скриншот или фото чека",
            smsPlaceholder: "Вставь сюда текст сообщения...",
            smsAnalyze: "Проверить сообщение",
            smsEx0: "«Платёж ждёт подтверждения»", smsEx1: "«Ошибся, верни»", smsEx2: "✓ Обычное SMS банка",
            smsEmpty: "Вставь текст сообщения для проверки.",
            smsSig_phone: "SMS пришло с обычного номера. Банки присылают уведомления от имени банка (например, Alif или Eskhata), а не с личного номера.",
            smsSig_messenger: "Сообщение о деньгах пришло в мессенджере. Банк не сообщает о поступлениях через чужие аккаунты.",
            smsSig_screenshot: "Скриншот или фото чека легко подделать за минуту. Это не доказательство оплаты.",
            smsSigNoDetails: "В уведомлении о зачислении не указаны ни последние цифры карты, ни остаток баланса — так часто выглядят поддельные SMS.",
            smsSigLink: "В сообщении есть ссылка. Чтобы получить деньги, никуда переходить не нужно.",
            smsSigReturn: "Просят вернуть «ошибочный» или «лишний» перевод. Это частая схема — возврат делается только через банк.",
            smsSigConfirm: "Просят что-то подтвердить или ввести, чтобы получить деньги. Для зачисления ничего делать не нужно.",
            smsSigHold: "Пишут, что платёж «ожидает», «заморожен» или «на удержании» — так заставляют сделать лишние действия.",
            smsSigCallback: "Просят позвонить по номеру из сообщения. Звони только по номеру с карты или с официального сайта банка.",
            smsSigSecret: "Просят код, пароль или данные карты.",
            smsSigUrgent: "Торопят.",
            smsDanger: "Похоже на поддельное уведомление", smsSuspect: "Есть подозрительные признаки",
            smsSafe: "Похоже на обычное уведомление",
            smsAdviceDanger: "Не верь SMS и скриншотам. Сам открой приложение банка и проверь баланс. Ничего не возвращай и не подтверждай, пока деньги не видны в приложении.",
            smsAdviceSafe: "Всё равно проверь поступление в приложении банка — только оно показывает настоящий баланс.",
            payDisclaimer: "Оценка делается по локальным правилам и не подключается к банкам. Пришли ли деньги на самом деле, показывает только приложение твоего банка.",

            payRulesTitle: "Золотые правила безопасных платежей",
            payRule1: "Банк никогда не просит код из SMS, CVV, PIN и перевод на «безопасный счёт».",
            payRule2: "Получил деньги? Проверь баланс в приложении банка, а не по SMS или скриншоту.",
            payRule3: "«Ошибочный» перевод возвращай только через свой банк.",
            payRule4: "Перед переводом знакомому позвони ему голосом по старому номеру.",
            payRule5: "Не устанавливай AnyDesk, RustDesk и другие программы по просьбе «сотрудника».",
            payRule6: "Уже перевёл мошеннику? Сразу звони в свой банк по номеру на карте — чем раньше, тем больше шанс остановить перевод."
        },

        tj: {
            messenger: "Ҳимоя дар мессенҷерҳо", payment: "Санҷиши пардохтҳо",
            qaMessenger: "Санҷиши паём аз мессенҷер", qaPayment: "Санҷиши интиқол пеш аз пардохт",
            actIm: "Санҷиши мессенҷер", actPay: "Санҷиши пардохт",
            urlChecks: "Истинодҳо, паёмҳо ва пардохтҳо",
            radarSubtitle: "Таҳдидҳо аз санҷиши истинодҳо, паёмҳо, мессенҷерҳо ва пардохтҳо.",

            imTitle: "Ҳимоя дар мессенҷерҳо",
            imSubtitle: "Паёми чатро санҷед ва ҳисобҳои Telegram, WhatsApp ва imo-ро ҳифз кунед.",
            imAnalyzer: "Санҷиши паём аз чат",
            imAnalyzerText: "Паёмеро, ки дар мессенҷер гирифтед, гузоред. Маълумоти шахсиро илова накунед.",
            imAppLabel: "Мессенҷер", imAppOther: "Дигар",
            imPlaceholder: "Паёмро аз чат ин ҷо гузоред...",
            imCtxUnknown: "Ҳисоб ё рақами ношинос менависад",
            imCtxFriend: "Шинос, вале ғайриодӣ менависад (ҳисобашро шояд рахна карда бошанд)",
            imCtxFile: "Файл ё барнома фиристоданд",
            imAnalyze: "Санҷидани паём",
            imEx0: "«Рамзро фирист»", imEx1: "TJ · Овоздиҳӣ", imEx2: "Тӯҳфаи Premium",
            imEx3: "Кор дар хона", imEx4: "Файли .pdf.exe", imEx5: "✓ Паёми оддӣ",
            imDisclaimer: "Ин санҷиши маҳаллӣ аз рӯи аломатҳост. Ба мессенҷерҳо пайваст намешавад ва чатҳои шуморо намехонад.",
            imEmpty: "Барои санҷиш матни паёмро гузоред.",
            imSettings: "Танзимоти ҳимояи ҳисоб",
            imSettingsText: "Он чиро, ки аллакай фаъол аст, қайд кунед. Номи бандҳои меню дар версияҳои гуногун каме фарқ мекунад.",
            imTabAny: "imo ва дигарон",
            imHackedTitle: "Агар ҳисобро аллакай рабуда бошанд",
            imHacked1: "Бо рақами худ аз нав ворид шавед: рамзи нав воридшавии рахнагарро мебандад, агар ӯ парол нагузошта бошад.",
            imHacked2: "Фавран ҳамаи сеансҳо ва дастгоҳҳои бегонаро қатъ кунед ва пароли абрӣ ё тасдиқи дуқадамаро фаъол созед.",
            imHacked3: "Дӯстон ва оилаатонро бо телефон ё дар мессенҷери дигар огоҳ кунед: аз ҳисоби шумо метавонанд пул пурсанд.",
            imHacked4: "Агар ворид шуда натавонед — аз дохили барнома ба дастгирӣ нависед: дар Telegram — Танзимот → Задать вопрос; дар WhatsApp — тавассути шакли дастгирӣ дар сомонаи расмӣ.",
            imHacked5: "Агар SIM-корт пайвастро гум кард — фавран ба оператор занг занед: шояд SIM-и шуморо аз нав баровардаанд. Барномаҳои бонкиро низ санҷед.",

            imSigLoginCode: "Рамзро мепурсанд. Рамзи воридшавӣ ба мессенҷер — калиди ҳисоб аст: бо он ҳисобро мерабоянд ва ба дӯстонатон менависанд.",
            imSigQr: "Мепурсанд, ки QR-кодро скан кунед. Ҳамин тавр ба ҳисоби шумо компютери бегонаро пайваст кардан мумкин аст (WhatsApp Web, Telegram Desktop).",
            imSigVote: "«Ба ман овоз деҳ» — нақшаи маъмули рабудан: дар сомонаи «овоздиҳӣ» рақами телефон ва рамзи SMS-ро мепурсанд.",
            imSigPremium: "Premium, ситораҳо ё тӯҳфаҳои ройгон ваъда медиҳанд. Тӯҳфаҳои воқеӣ дар дохили барнома меоянд — бе истинод ва рамз.",
            imSigJob: "Даромади осон, лайк барои пул ё сармоягузорӣ: аввал каме медиҳанд, баъд мепурсанд, ки «маблағ гузоред».",
            imSigModApp: "Мессенҷери «тағйирдодашуда» (GB WhatsApp ва монанди он) пешниҳод мекунанд. Чунин версияҳо метавонанд мукотиба ва ҳисобро дузданд.",
            imSigSecret: "Мепурсанд, ки ба касе нагӯед ё мукотибаро нест кунед.",
            imSigFile: "Файли хатарнок: {file}. Чунин файлҳо (.apk, .exe, тамдиди дукарата) вирус насб мекунанд.",
            imSigFakeSupport: "Ҳисоби {name} ба «дастгирӣ» ё бонк монанд аст. Дастгирии воқеӣ аввал наменависад ва рамз намепурсад.",
            imSigUnknown: "Ҳисоби ношинос менависад.",
            imSigFriend: "Шинос ғайриодӣ менависад — шояд ҳисобашро рахна карда бошанд.",
            imSigFriendCombo: "Шинос пул ё рамз «мепурсад» — нақшаи классикӣ бо ҳисоби рахнашуда. Ба ӯ овозан занг занед.",
            imSigFileAttached: "Файл фиристоданд. Файлҳои .apk, .exe ва бойгониҳоро аз ношиносон накушоед, ҳатто агар номашон безарар бошад.",
            imAdviceDanger: "Рамзро нафиристед, ба истинодҳо нагузаред ва файлҳоро накушоед. Агар шинос нависад — ба рақами оддиаш занг занед. Аз ҳисоб шикоят кунед ва онро банд кунед.",
            imAdviceSafe: "Аломати хатарнок ёфт нашуд. Ба ҳар ҳол рамзҳои SMS-ро ба ҳеҷ кас нагӯед.",
            imTipTitle: "Чӣ тавр ҳисобро ҳифз кардан",
            imAppTip_telegram: "Telegram-ро ҳифз кунед: Танзимот (Настройки) → Махфият (Конфиденциальность) → Облачный пароль. Бе он як рамзи SMS барои воридшавӣ кифоя аст.",
            imAppTip_whatsapp: "WhatsApp-ро ҳифз кунед: Танзимот → Аккаунт → Двухшаговая проверка. «Связанные устройства»-ро низ санҷед.",
            imAppTip_imo: "imo-ро ҳифз кунед: рамзи SMS-ро ба касе нагӯед, барномаро танҳо аз Google Play ё App Store зеркашӣ кунед ва рӯйхати дастгоҳҳоро дар танзимот санҷед.",
            imAppTip_other: "Дар ҳамаи мессенҷерҳое, ки ин имкон доранд, тасдиқи дуқадамаро фаъол кунед ва рӯйхати дастгоҳҳои пайвастшударо мунтазам санҷед.",

            imTg1: "Пароли абрӣ (тасдиқи дуқадама)", imTg1p: "Танзимот → Конфиденциальность → Облачный пароль",
            imTg2: "Рақами телефон пинҳон аст", imTg2p: "Конфиденциальность → Номер телефона → «Никто»; ҷустуҷӯ аз рӯи рақам — «Мои контакты»",
            imTg3: "Сеансҳои фаъол санҷида шуданд", imTg3p: "Танзимот → Устройства → сеансҳои ношиносро қатъ кунед",
            imTg4: "Ба гурӯҳҳо танҳо контактҳо илова мекунанд", imTg4p: "Конфиденциальность → Группы и каналы → «Мои контакты»",
            imTg5: "Рамзи қулф барои барнома", imTg5p: "Конфиденциальность → Код-пароль",
            imTg6: "Танҳо контактҳо занг зада метавонанд", imTg6p: "Конфиденциальность → Звонки → «Мои контакты»",
            imWa1: "Тасдиқи дуқадама (PIN аз 6 рақам)", imWa1p: "Танзимот → Аккаунт → Двухшаговая проверка → Включить",
            imWa2: "Дастгоҳҳои пайвастшуда санҷида шуданд", imWa2p: "Танзимот → Связанные устройства → аз дастгоҳҳои ношинос бароед",
            imWa3: "Ба гурӯҳҳо танҳо контактҳо илова мекунанд", imWa3p: "Танзимот → Конфиденциальность → Группы → «Мои контакты»",
            imWa4: "Рақамҳои ношинос хомӯш карда шудаанд", imWa4p: "Танзимот → Конфиденциальность → Звонки → «Заглушать неизвестные номера»",
            imWa5: "Акс ва маълумотро танҳо контактҳо мебинанд", imWa5p: "Танзимот → Конфиденциальность → Фото профиля ва Сведения → «Мои контакты»",
            imWa6: "Қулфи барнома", imWa6p: "Танзимот → Конфиденциальность → Блокировка приложения (дар iPhone — Блокировка экрана)",
            imAny1: "Мессенҷерҳо танҳо аз Google Play, App Store ё AppGallery насб шудаанд", imAny1p: "«Мод»-ҳо монанди GB WhatsApp ва барномаҳоро аз истинодҳо насб накунед",
            imAny2: "Тасдиқи дуқадама дар ҳама ҷое, ки ҳаст, фаъол аст", imAny2p: "imo, Viber, Instagram, Signal — дар танзимот «Махфият» ё «Амният»-ро ҷӯед",
            imAny3: "Ман рамзҳои SMS-ро ба ҳеҷ кас намегӯям", imAny3p: "Ҳатто ба «дӯст», «дастгирӣ» ё «оператор»",
            imAny4: "Ҳар моҳ дастгоҳҳои пайвастшударо месанҷам", imAny4p: "Аз дастгоҳҳо ва браузерҳое, ки намешиносед, бароед",
            imAny5: "Файлҳои .apk, .exe ва бойгониҳои паролдорро аз ношиносон намекушоям", imAny5p: "Ҳатто агар номи файл «акс» ё «ҳуҷҷат» бошад",
            imAny6: "Дар телефон қулфи экран ва навсозиҳо ҳаст", imAny6p: "Навсозиҳо камбудиҳоеро мебанданд, ки тавассути онҳо барномаҳоро рахна мекунанд",

            payTitle: "Санҷиши пардохтҳо",
            paySubtitle: "Интиқолро пеш аз фиристодани пул санҷед ва SMS дар бораи воридшавии пулро тафтиш кунед.",
            payTag: "МАЪЛУМОТИ КОРТ ЛОЗИМ НЕСТ",
            payBeforeTitle: "Пеш аз фиристодани пул",
            payBeforeText: "Ҳар он чиро, ки ба вазъияти шумо монанд аст, қайд кунед. Ин ҷо ҳеҷ гоҳ рақами корт, PIN, CVV ё рамзи SMS ворид накунед.",
            payAmount: "Маблағ, сомонӣ", payLinkLabel: "Истиноди пардохт, агар фиристода бошанд",
            payAnalyze: "Арзёбии хатари интиқол", payReset: "Тоза кардан",
            payEx0: "Занг «аз бонк»", payEx1: "Пешпардохт дар Instagram", payEx2: "Дӯст дар Telegram мепурсад",
            payEmpty: "Ақаллан як бандро қайд кунед, маблағро нависед ё истиноди пардохтро гузоред.",
            payFlag_callerBank: "«Аз бонк», милиса ё хадамоти амният занг заданд ё навиштанд",
            payFlag_callerBank_h: "Бонки воқеӣ намепурсад, ки пулро барои «ҳифз» интиқол диҳед. Гӯширо гузоред ва худатон бо рақами рӯи корт занг занед.",
            payFlag_safeAccount: "Мепурсанд, ки пулро ба ҳисоби «бехатар», «эҳтиётӣ» ё «нав» интиқол диҳед",
            payFlag_safeAccount_h: "Ҳисоби бехатар вуҷуд надорад — ин ҳамеша ҳисоби қаллоб аст.",
            payFlag_askCode: "Рамзи SMS, CVV ё PIN-ро мепурсанд",
            payFlag_askCode_h: "Рамзи SMS амалиётро тасдиқ мекунад. Ҳар кӣ рамзро донад, ихтиёрдори пули шумост.",
            payFlag_remoteApp: "Мепурсанд, ки AnyDesk, RustDesk, TeamViewer насб кунед ё экранро нишон диҳед",
            payFlag_remoteApp_h: "Тавассути ин барномаҳо қаллоб экранро мебинад ва худаш интиқол мекунад.",
            payFlag_investment: "Сармоягузорӣ, криптовалюта ё «дучанд кардани» пулро пешниҳод мекунанд",
            payFlag_investment_h: "Фоидаи баланди кафолатнок намешавад. Аввал каме «даромад» медиҳанд, баъд ҳамаашро мегиранд.",
            payFlag_feeFirst: "Бурд, қарз ё кор ваъда медиҳанд, вале аввал «комиссия» мепурсанд",
            payFlag_feeFirst_h: "Бурд ё қарзи воқеӣ пешпардохт ба корти шахси воқеӣ талаб намекунад.",
            payFlag_mistaken: "Мегӯянд, ки ба шумо «хато» пул фиристоданд ва бозпас мепурсанд",
            payFlag_mistaken_h: "Аксар вақт пул умуман нест — ё баъд онро тавассути бонк бармегардонанд ва интиқоли шумо гум мешавад. Бозгашт танҳо тавассути бонк.",
            payFlag_otherRecipient: "Пулро на ба худи пурсанда, балки ба каси дигар фиристодан лозим (корти «дӯст», «муҳосиб», «курйер»)",
            payFlag_otherRecipient_h: "Агар гиранда шахси дигар бошад, санҷидани он ки пул ба кӣ меравад, ғайриимкон аст.",
            payFlag_prepay: "Пешпардохт ба фурӯшандаи ношинос аз эълон, Instagram ё Telegram",
            payFlag_prepay_h: "Нақшаи маъмултарин бо «мол»: пас аз пардохт фурӯшанда нопадид мешавад. Пардохт ҳангоми гирифтан бехатартар аст.",
            payFlag_linkPay: "Истиноди пардохтро дар паём фиристоданд",
            payFlag_linkPay_h: "Саҳифаи қалбакии пардохт маълумоти кортро медуздад. Дар барномаи бонк ё сомонае пардохт кунед, ки худатон кушодед.",
            payFlag_messageOnly: "Хоҳиш танҳо бо паём омад, шахс онро овозан тасдиқ накард",
            payFlag_messageOnly_h: "Ҳисоби шиносро шояд рахна карда бошанд. Ба рақами кӯҳнааш занг занед.",
            payFlag_urgent: "Шитоб мекунонанд ва мепурсанд, ки ба касе нагӯед",
            payFlag_urgent_h: "Шитоб лозим аст, то шумо фикр ва маслиҳат карда натавонед.",
            payDanger: "Хатари баланд — пул интиқол надиҳед", paySuspect: "Аломатҳои ташвишовар ҳаст — аввал санҷед",
            paySafe: "Аломати равшани фиреб нест",
            payAmountLine: "Маблағ: {amount} сомонӣ",
            payFound: "Чӣ ташвишовар аст", payNoFlags: "Шумо аломати ташвишоварро қайд накардед.",
            payLinkHeader: "Истиноди пардохт",
            payLinkInvalid: "Истинодро таҳлил карда нашуд — санҷед, ки он пурра нусхабардорӣ шудааст.",
            payAdviceDanger: "Бас кунед. Ҳеҷ чиз интиқол надиҳед ва рамзҳоро ба касе нагӯед. Гӯширо гузоред ва худатон ба бонки худ бо рақами пушти корт занг занед.",
            payAdviceSuspect: "Шитоб накунед. Ба шахс бо рақами шинос овозан занг занед, фурӯшанда ва шарҳҳоро санҷед, танҳо дар барномаи бонк пардохт кунед.",
            payAdviceSafe: "Пеш аз тасдиқ номи гирандаро, ки барномаи бонк нишон медиҳад, санҷед. Агар ном мувофиқ набошад — интиқолро бекор кунед.",
            payLogTitle: "Интиқоли {amount} TJS · аломатҳо: {n}",
            payLogNoAmount: "Санҷиши интиқол · аломатҳо: {n}",

            smsTitle: "Санҷиши паём дар бораи воридшавии пул",
            smsText: "Мегӯянд, ки ба шумо пул фиристоданд ва SMS ё чек нишон медиҳанд? Матнро гузоред ва нишон диҳед, ки аз куҷо омад.",
            smsSenderLabel: "Аз куҷо омад",
            smsSenderBank: "SMS аз номи бонк (Alif, Eskhata…)",
            smsSenderPhone: "SMS аз рақами оддӣ",
            smsSenderMessenger: "Паём дар мессенҷер",
            smsSenderScreenshot: "Скриншот ё акси чек",
            smsPlaceholder: "Матни паёмро ин ҷо гузоред...",
            smsAnalyze: "Санҷидани паём",
            smsEx0: "«Пардохт тасдиқро интизор аст»", smsEx1: "«Хато фиристодам, баргардон»", smsEx2: "✓ SMS-и оддии бонк",
            smsEmpty: "Барои санҷиш матни паёмро гузоред.",
            smsSig_phone: "SMS аз рақами оддӣ омад. Бонкҳо огоҳиномаро аз номи бонк (масалан, Alif ё Eskhata) мефиристанд, на аз рақами шахсӣ.",
            smsSig_messenger: "Паём дар бораи пул дар мессенҷер омад. Бонк дар бораи воридшавӣ тавассути ҳисобҳои бегона хабар намедиҳад.",
            smsSig_screenshot: "Скриншот ё акси чекро дар як дақиқа қалбакӣ кардан мумкин аст. Ин далели пардохт нест.",
            smsSigNoDetails: "Дар паёми воридшавӣ на рақамҳои охирини корт ва на бақияи тавозун нишон дода шудааст — SMS-ҳои қалбакӣ аксар вақт ҳамин гунаанд.",
            smsSigLink: "Дар паём истинод ҳаст. Барои гирифтани пул ба ҳеҷ ҷо гузаштан лозим нест.",
            smsSigReturn: "Мепурсанд, ки интиқоли «хато» ё «зиёдатӣ»-ро баргардонед. Ин нақшаи маъмул аст — бозгашт танҳо тавассути бонк.",
            smsSigConfirm: "Мепурсанд, ки барои гирифтани пул чизеро тасдиқ ё ворид кунед. Барои воридшавии пул ҳеҷ кор кардан лозим нест.",
            smsSigHold: "Менависанд, ки пардохт «интизор», «ях карда шуда» ё «нигоҳ дошта шуда» аст — ҳамин тавр шуморо ба амалҳои зиёдатӣ водор мекунанд.",
            smsSigCallback: "Мепурсанд, ки ба рақами дар паём буда занг занед. Танҳо ба рақами рӯи корт ё сомонаи расмии бонк занг занед.",
            smsSigSecret: "Рамз, парол ё маълумоти кортро мепурсанд.",
            smsSigUrgent: "Шитоб мекунонанд.",
            smsDanger: "Ба огоҳиномаи қалбакӣ монанд аст", smsSuspect: "Аломатҳои шубҳанок ҳаст",
            smsSafe: "Ба огоҳиномаи оддӣ монанд аст",
            smsAdviceDanger: "Ба SMS ва скриншотҳо бовар накунед. Худатон барномаи бонкро кушоед ва тавозунро санҷед. То пул дар барнома намоён нашавад, ҳеҷ чизро барнагардонед ва тасдиқ накунед.",
            smsAdviceSafe: "Ба ҳар ҳол воридшавиро дар барномаи бонк санҷед — танҳо он тавозуни воқеиро нишон медиҳад.",
            payDisclaimer: "Арзёбӣ бо қоидаҳои маҳаллӣ сурат мегирад ва ба бонкҳо пайваст намешавад. Оё пул воқеан омад — танҳо барномаи бонки шумо нишон медиҳад.",

            payRulesTitle: "Қоидаҳои тиллоии пардохти бехатар",
            payRule1: "Бонк ҳеҷ гоҳ рамзи SMS, CVV, PIN ва интиқол ба «ҳисоби бехатар»-ро намепурсад.",
            payRule2: "Пул гирифтед? Тавозунро дар барномаи бонк санҷед, на аз рӯи SMS ё скриншот.",
            payRule3: "Интиқоли «хато»-ро танҳо тавассути бонки худ баргардонед.",
            payRule4: "Пеш аз интиқол ба шинос ба ӯ бо рақами кӯҳна овозан занг занед.",
            payRule5: "AnyDesk, RustDesk ва барномаҳои дигарро бо хоҳиши «корманд» насб накунед.",
            payRule6: "Аллакай ба қаллоб интиқол додед? Фавран ба бонки худ бо рақами рӯи корт занг занед — ҳар қадар барвақттар, ҳамон қадар имкони боздоштани интиқол зиёдтар."
        },

        en: {
            messenger: "Messenger Shield", payment: "Payment Check",
            qaMessenger: "Check a messenger chat", qaPayment: "Check a transfer before paying",
            actIm: "Messenger check", actPay: "Payment check",
            urlChecks: "Links, messages and payments checked",
            radarSubtitle: "Threats found in your link, message, messenger and payment checks.",

            imTitle: "Messenger Shield",
            imSubtitle: "Check chat messages and secure your Telegram, WhatsApp and imo accounts.",
            imAnalyzer: "Chat message check",
            imAnalyzerText: "Paste a message you received in a messenger. Do not include private information.",
            imAppLabel: "Messenger", imAppOther: "Other",
            imPlaceholder: "Paste a message from the chat...",
            imCtxUnknown: "An unknown account or number is writing",
            imCtxFriend: "Someone I know, but writing unusually (account may be hacked)",
            imCtxFile: "A file or app was attached",
            imAnalyze: "Check message",
            imEx0: "“Send me the code”", imEx1: "TJ · Voting", imEx2: "Premium gift",
            imEx3: "Work from home", imEx4: "File .pdf.exe", imEx5: "✓ Normal message",
            imDisclaimer: "This is a local pattern checker. It does not connect to messengers and does not read your chats.",
            imEmpty: "Paste a message to check.",
            imSettings: "Account protection settings",
            imSettingsText: "Tick what is already turned on. Menu names may differ slightly between app versions.",
            imTabAny: "imo and others",
            imHackedTitle: "If the account was already hijacked",
            imHacked1: "Log in again with your number: a new code locks the attacker out if they have not set a password yet.",
            imHacked2: "Immediately end all unknown sessions and devices, and turn on a cloud password or two-step verification.",
            imHacked3: "Warn friends and family by phone or in another messenger: someone may ask them for money from your account.",
            imHacked4: "If you cannot log in, contact support from inside the app: Telegram — Settings → Ask a Question; WhatsApp — the support form on the official website.",
            imHacked5: "If your SIM card suddenly lost service, call your mobile operator: your SIM may have been reissued. Check your banking apps too.",

            imSigLoginCode: "They ask for a code. A messenger login code is the key to your account: with it they take over the account and message your friends.",
            imSigQr: "They ask you to scan a QR code. This can link someone else’s computer to your account (WhatsApp Web, Telegram Desktop).",
            imSigVote: "“Vote for me” is a common takeover scheme: the “voting” site asks for your phone number and SMS code.",
            imSigPremium: "Free Premium, stars or gifts are promised. Real gifts arrive inside the app — no links or codes needed.",
            imSigJob: "Easy money, paid likes or investments: they pay a little first, then ask you to “invest”.",
            imSigModApp: "A “modded” messenger is offered (GB WhatsApp and similar). Such versions can steal chats and the account.",
            imSigSecret: "They ask you to keep it secret or delete the chat.",
            imSigFile: "Dangerous file: {file}. Files like these (.apk, .exe, double extension) install malware.",
            imSigFakeSupport: "The account {name} looks like “support” or a bank. Real support never writes first and never asks for codes.",
            imSigUnknown: "An unknown account is writing.",
            imSigFriend: "Someone you know is writing unusually — their account may be hacked.",
            imSigFriendCombo: "A friend “asks” for money or a code — the classic hacked-account scheme. Call them by voice.",
            imSigFileAttached: "A file was sent. Do not open .apk, .exe or archives from strangers, even if the name looks harmless.",
            imAdviceDanger: "Do not send the code, open links or files. If it is someone you know, call their usual number. Report and block the account.",
            imAdviceSafe: "No dangerous signs found. Still, never share SMS codes with anyone.",
            imTipTitle: "How to protect the account",
            imAppTip_telegram: "Protect Telegram: Settings → Privacy and Security → Two-Step Verification. Without it, one SMS code is enough to log in.",
            imAppTip_whatsapp: "Protect WhatsApp: Settings → Account → Two-step verification. Also check “Linked devices”.",
            imAppTip_imo: "Protect imo: never share the SMS code, install the app only from Google Play or the App Store, and check the device list in settings.",
            imAppTip_other: "Turn on two-step verification in every messenger that has it, and check the list of linked devices regularly.",

            imTg1: "Cloud password (two-step verification)", imTg1p: "Settings → Privacy and Security → Two-Step Verification",
            imTg2: "Phone number hidden", imTg2p: "Privacy → Phone Number → “Nobody”; who can find me by number — “My Contacts”",
            imTg3: "Active sessions checked", imTg3p: "Settings → Devices → terminate unknown sessions",
            imTg4: "Only contacts can add me to groups", imTg4p: "Privacy → Groups & Channels → “My Contacts”",
            imTg5: "App passcode", imTg5p: "Privacy → Passcode Lock",
            imTg6: "Only contacts can call me", imTg6p: "Privacy → Calls → “My Contacts”",
            imWa1: "Two-step verification (6-digit PIN)", imWa1p: "Settings → Account → Two-step verification → Turn on",
            imWa2: "Linked devices checked", imWa2p: "Settings → Linked devices → log out of unknown ones",
            imWa3: "Only contacts can add me to groups", imWa3p: "Settings → Privacy → Groups → “My contacts”",
            imWa4: "Unknown callers silenced", imWa4p: "Settings → Privacy → Calls → “Silence unknown callers”",
            imWa5: "Only contacts see photo and About", imWa5p: "Settings → Privacy → Profile photo and About → “My contacts”",
            imWa6: "App lock", imWa6p: "Settings → Privacy → App lock (on iPhone — Screen lock)",
            imAny1: "Messengers installed only from Google Play, App Store or AppGallery", imAny1p: "No “mods” like GB WhatsApp and no apps from links",
            imAny2: "Two-step verification turned on wherever it exists", imAny2p: "imo, Viber, Instagram, Signal — look under “Privacy” or “Security”",
            imAny3: "I never share SMS codes", imAny3p: "Not even with a “friend”, “support” or an “operator”",
            imAny4: "I check linked devices once a month", imAny4p: "Log out of devices and browsers you do not recognise",
            imAny5: "I do not open .apk, .exe or password-protected archives from strangers", imAny5p: "Even if the file is called “photo” or “document”",
            imAny6: "My phone has a screen lock and updates", imAny6p: "Updates close the holes used to hack apps",

            payTitle: "Payment Check",
            paySubtitle: "Check a transfer before you send money, and check an SMS about incoming money.",
            payTag: "NO CARD DATA NEEDED",
            payBeforeTitle: "Before you send money",
            payBeforeText: "Tick everything that matches your situation. Never enter card numbers, PIN, CVV or SMS codes here.",
            payAmount: "Amount, TJS", payLinkLabel: "Payment link, if you were sent one",
            payAnalyze: "Assess transfer risk", payReset: "Reset",
            payEx0: "A call “from the bank”", payEx1: "Prepayment on Instagram", payEx2: "A friend asks on Telegram",
            payEmpty: "Tick at least one item, enter an amount or paste a payment link.",
            payFlag_callerBank: "Someone called or wrote “from the bank”, police or a security service",
            payFlag_callerBank_h: "A real bank never asks you to move money to “protect” it. Hang up and call the number on your card yourself.",
            payFlag_safeAccount: "They ask you to move money to a “safe”, “reserve” or “new” account",
            payFlag_safeAccount_h: "There is no such thing as a safe account — it is always the scammer’s account.",
            payFlag_askCode: "They ask for an SMS code, CVV or PIN",
            payFlag_askCode_h: "The SMS code approves the operation. Whoever knows the code controls your money.",
            payFlag_remoteApp: "They ask you to install AnyDesk, RustDesk, TeamViewer or share your screen",
            payFlag_remoteApp_h: "With these apps the scammer sees your screen and makes transfers themselves.",
            payFlag_investment: "Investments, crypto or “doubling” your money are offered",
            payFlag_investment_h: "Guaranteed high profit does not exist. They let you “earn” a little first, then take everything.",
            payFlag_feeFirst: "A prize, loan or job is promised, but a “fee” must be paid first",
            payFlag_feeFirst_h: "A real prize or loan never requires a prepayment to a private person’s card.",
            payFlag_mistaken: "They say they sent you money “by mistake” and ask for it back",
            payFlag_mistaken_h: "Often there is no money at all — or it is later reversed through the bank and your transfer is lost. Returns go only through the bank.",
            payFlag_otherRecipient: "The money must go to someone other than the person asking (a “friend’s”, “accountant’s” or “courier’s” card)",
            payFlag_otherRecipient_h: "If the recipient is a different person, you cannot verify where the money goes.",
            payFlag_prepay: "Prepayment to an unknown seller from an ad, Instagram or Telegram",
            payFlag_prepay_h: "The most common “goods” scheme: after payment the seller disappears. Cash on delivery is safer.",
            payFlag_linkPay: "The payment link was sent in a message",
            payFlag_linkPay_h: "A fake payment page steals card data. Pay in your bank app or on a site you opened yourself.",
            payFlag_messageOnly: "The request came only by message; the person did not confirm it by voice",
            payFlag_messageOnly_h: "Your contact’s account may be hacked. Call them on their old number.",
            payFlag_urgent: "They rush you and ask you not to tell anyone",
            payFlag_urgent_h: "Urgency is there so you don’t have time to think or ask for advice.",
            payDanger: "High risk — do not send the money", paySuspect: "Warning signs — check first",
            paySafe: "No obvious signs of fraud",
            payAmountLine: "Amount: {amount} TJS",
            payFound: "What looks wrong", payNoFlags: "You did not tick any warning signs.",
            payLinkHeader: "Payment link",
            payLinkInvalid: "Could not read the link — make sure it was copied in full.",
            payAdviceDanger: "Stop. Do not transfer anything and do not share any codes. Hang up and call your bank yourself using the number on the back of your card.",
            payAdviceSuspect: "Take your time. Call the person by voice on a known number, check the seller and reviews, and pay only inside your bank app.",
            payAdviceSafe: "Before confirming, check the recipient name shown by your bank app. If the name does not match, cancel the transfer.",
            payLogTitle: "Transfer {amount} TJS · signs: {n}",
            payLogNoAmount: "Transfer check · signs: {n}",

            smsTitle: "Check an incoming payment message",
            smsText: "Someone says they sent you money and shows an SMS or receipt? Paste the text and say where it came from.",
            smsSenderLabel: "Where did it come from",
            smsSenderBank: "SMS from the bank’s name (Alif, Eskhata…)",
            smsSenderPhone: "SMS from an ordinary number",
            smsSenderMessenger: "Messenger message",
            smsSenderScreenshot: "Screenshot or photo of a receipt",
            smsPlaceholder: "Paste the message text...",
            smsAnalyze: "Check message",
            smsEx0: "“Payment awaits confirmation”", smsEx1: "“Sent by mistake, return it”", smsEx2: "✓ Normal bank SMS",
            smsEmpty: "Paste a message to check.",
            smsSig_phone: "The SMS came from an ordinary number. Banks send notifications under the bank’s name (e.g. Alif or Eskhata), not from a personal number.",
            smsSig_messenger: "The money message came via a messenger. Banks do not report incoming payments through other people’s accounts.",
            smsSig_screenshot: "A screenshot or receipt photo can be faked in a minute. It is not proof of payment.",
            smsSigNoDetails: "The deposit message shows neither masked card digits nor account balance — a common sign of fake SMS.",
            smsSigLink: "The message contains a link. You never need to open a link to receive money.",
            smsSigReturn: "They ask you to return a “mistaken” or “extra” transfer. This is a common scheme — returns go only through the bank.",
            smsSigConfirm: "They ask you to confirm or enter something to receive the money. Nothing is needed for money to arrive.",
            smsSigHold: "It says the payment is “pending”, “frozen” or “on hold” — a trick to make you take extra steps.",
            smsSigCallback: "They ask you to call a number from the message. Call only the number on your card or the bank’s official website.",
            smsSigSecret: "A code, password or card details are requested.",
            smsSigUrgent: "They rush you.",
            smsDanger: "Looks like a fake notification", smsSuspect: "Some suspicious signs",
            smsSafe: "Looks like a normal notification",
            smsAdviceDanger: "Do not trust SMS or screenshots. Open your bank app yourself and check the balance. Do not return or confirm anything until the money is visible in the app.",
            smsAdviceSafe: "Still, check the incoming payment in your bank app — only it shows your real balance.",
            payDisclaimer: "The assessment uses local rules and does not connect to banks. Only your bank app shows whether money has really arrived.",

            payRulesTitle: "Golden rules of safe payments",
            payRule1: "A bank never asks for SMS codes, CVV, PIN or a transfer to a “safe account”.",
            payRule2: "Received money? Check the balance in your bank app, not by SMS or screenshot.",
            payRule3: "Return a “mistaken” transfer only through your own bank.",
            payRule4: "Before sending money to someone you know, call them by voice on their old number.",
            payRule5: "Never install AnyDesk, RustDesk or similar apps at an “employee’s” request.",
            payRule6: "Already paid a scammer? Call your bank immediately using the number on your card — the sooner, the better the chance to stop the transfer."
        }
    };

    Object.keys(DICT).forEach(lang => {
        translations[lang] = Object.assign(translations[lang] || {}, DICT[lang]);
    });

    pageTitles.messengerPage = ["imTitle", "messenger"];
    pageTitles.paymentPage = ["payTitle", "payment"];
    KIND_ICON.im = "✉";
    KIND_ICON.pay = "¤";
    KIND_LABEL.im = "actIm";
    KIND_LABEL.pay = "actPay";

    const norm = s => String(s).toLowerCase().replace(/ё/g, "е");
    const clamp = n => Math.max(0, Math.min(100, Math.round(n)));
    const fmtAmount = n => Math.round(n).toLocaleString("ru-RU").replace(/\s/g, " ");
    const verdictOf = score => score >= 60 ? "danger" : score >= 30 ? "suspect" : "safe";

    function startResult(box, score, titles) {
        box.replaceChildren();
        box.classList.remove("hidden");
        const verdict = verdictOf(score);
        box.dataset.verdict = verdict;

        const heading = el("div", "result-heading");
        const icon = verdict === "danger" ? "⛔ " : verdict === "suspect" ? "⚠ " : "✓ ";
        const title = el("strong", "result-title", icon + t(titles[verdict]));
        title.style.color = riskColor(score);
        const value = el("span", "result-score", score + "%");
        value.style.color = riskColor(score);
        heading.append(title, value);

        const bar = el("div", "risk-bar");
        const fill = el("div");
        fill.style.width = score + "%";
        fill.style.background = riskColor(score);
        bar.append(fill);

        box.append(heading, bar);
        return verdict;
    }

    function showNotice(box, key) {
        box.replaceChildren(el("p", "signal warning", t(key)));
        box.classList.remove("hidden");
        delete box.dataset.verdict;
    }

    function signalRow(level, text) {
        const icon = level === "danger" ? "⛔ " : level === "good" ? "✓ " : "⚠ ";
        return el("div", "signal " + level, icon + text);
    }

    function appendUrlCards(box, urls, titleKey) {
        if (!urls.length) return;
        box.append(el("h4", "result-subtitle", t(titleKey)));
        urls.forEach(u => {
            const card = el("div", "url-card");
            renderUrlResult(card, u);
            card.querySelector(".recommendation")?.remove();
            const scanBtn = el("button", "text-button", t("openInScanner"));
            scanBtn.type = "button";
            scanBtn.style.marginTop = "8px";
            scanBtn.addEventListener("click", () => {
                $("urlInput").value = u.raw;
                showPage("scannerPage");
                analyzeURL(u.raw, false);
            });
            card.append(scanBtn);
            box.append(card);
        });
    }

    function appendAdvice(box, titleKey, paragraphs) {
        const advice = el("div", "advice");
        advice.append(el("strong", null, t(titleKey)));
        paragraphs.forEach(p => advice.append(el("p", null, p)));
        box.append(advice);
    }

    function afterCheck(kind, title, score) {
        registerCheck(score);
        logActivity(kind, title, score);
        updateDashboard();
    }

    /* =========================================================
       1. ЗАЩИТА В МЕССЕНДЖЕРАХ
       ========================================================= */
    const IM_RULES = [
        { key: "imSigLoginCode", weight: 40, level: "danger",
            rx: /код\s*(для\s*)?входа|код\s*подтвержден|код\s*из\s*(смс|sms|телеграм|telegram|ватсап|whatsapp|сообщени)|(пришли|пришлите|скинь|скиньте|отправь|отправьте|продиктуй|продиктуйте|скажи|скажите|перешли|перешлите)\s*(мне\s*)?(этот\s*|тот\s*)?код|(по\s*ошибке|случайно|ошибочно)\s*(отправил|отправила|прислал|прислала|пришел|пришло)|(6|шести)[-\s]?значн|рамзи?\s*(воридшав|тасдиқ)|(рамз|код)(и\s*\S+)?ро\s*(фирист|гӯ|равон|нависед)|kodni\s*(yubor|ayt)|кодни\s*(юбор|айт)|login\s*code|verification\s*code|send\s*(me\s*)?(the|that|this)\s*code|code\s*by\s*mistake|6-digit/u },
        { key: "imSigQr", weight: 25, level: "warning",
            rx: /\bqr\b|qr-код|кьюар|отсканир|сканируй|скан\s*кунед|skanerla|scan\s*(the|this)/u },
        { key: "imSigVote", weight: 25, level: "warning",
            rx: /проголосу|голосовани|голос\s*за|отдай\s*голос|овоз\s*(диҳ|деҳ|бидиҳ|бидеҳ)|овоздиҳ|ovoz\s*ber|овоз\s*бер|vote\s*for|voting/u },
        { key: "imSigPremium", weight: 20, level: "warning",
            rx: /premium|премиум|звезд|telegram\s*stars|nft/u },
        { key: "imSigJob", weight: 20, level: "warning",
            rx: /заработ|подработ|доход\s*от|пассивн\S*\s*доход|работа\s*на\s*дому|лайк\S*\s*за|за\s*лайк|инвестиц|крипт|удвои|даромад|кор\s*дар\s*хона|сармоягузор|daromad|ish\s*taklif|investitsiya|passive\s*income|work\s*from\s*home|crypto|investment|earn\s*money/u },
        { key: "imSigModApp", weight: 30, level: "danger",
            rx: /gb\s*-?\s*whatsapp|whatsapp\s*(plus|gold|pink|aero)|fm\s*whatsapp|yo\s*whatsapp|telegram\s*mod/u },
        { key: "imSigSecret", weight: 10, level: "warning",
            rx: /никому\s*не\s*(говори|рассказывай)|удали\s*(эту\s*)?переписку|ба\s*касе\s*нагӯ|hech\s*kimga\s*aytma|don'?t\s*tell\s*anyone|delete\s*(this\s*)?chat/u }
    ];

    const FILE_RX = /[\p{L}\p{N}_-]+\.(?:pdf|jpe?g|png|docx?|xlsx?|mp4)\.(?:exe|scr|apk|bat|cmd|js|vbs)(?![\p{L}\p{N}])|[\p{L}\p{N}_-]+\.(?:apk|xapk|exe|scr|bat|cmd|msi|vbs|jar|lnk)(?![\p{L}\p{N}])/giu;
    const HANDLE_RX = /(?:^|[^\p{L}\p{N}_])@([a-z0-9_]{4,32})|t\.me\/([a-z0-9_]{4,32})/giu;
    const BRAND_RX = /support|help|admin|official|service|security|telegram|whatsapp|bank|bonk|alif|eskhata|dcbank|dushanbe_?city|humo|amonat|spitamen|arvand|imon|tcell|megafon|babilon|zet/i;

    const IM_EXAMPLES = [
        { app: "telegram", friend: true,
            text: "Привет! Я случайно отправил тебе код из SMS, перешли его мне, пожалуйста, очень срочно 🙏" },
        { app: "whatsapp", friend: true,
            text: "Салом! Лутфан барои ҷиянам овоз диҳед, ин ҷо: http://golosovanie-tj.top/vote — рақам ва рамзи SMS-ро ворид кунед" },
        { app: "telegram", unknown: true,
            text: "Поздравляем! Вам подарен Telegram Premium на 12 месяцев. Активируйте подарок: t.me/premium_gift_support_bot" },
        { app: "telegram", unknown: true,
            text: "Работа на дому! Ставь лайки за 50 сомони в день, выплаты каждый день. Пиши менеджеру @hr_alif_support" },
        { app: "imo", unknown: true, file: true,
            text: "Документ для тебя: Фото_с_выпускного.pdf.exe — открой срочно, там ты" },
        { app: "whatsapp",
            text: "Салом, бача! Пагоҳ соати 10 футбол дорем, биё 🙂" }
    ];

    let lastIm = false;

    function analyzeIm(record = true) {
        const box = $("imResult");
        const text = $("imInput").value.trim().slice(0, 5000);
        const app = $("imApp").value;
        const ctx = { unknown: $("imCtxUnknown").checked, friend: $("imCtxFriend").checked, file: $("imCtxFile").checked };

        if (!text) {
            showNotice(box, "imEmpty");
            lastIm = false;
            return;
        }
        lastIm = true;

        const base = analyzeMessageCore(text);
        const low = norm(text);
        const own = [];
        let score = base.score;
        const add = (level, key, params, points) => { own.push({ level, key, params }); score += points; };

        IM_RULES.forEach(rule => { if (rule.rx.test(low)) add(rule.level, rule.key, null, rule.weight); });

        const files = [...new Set([...text.matchAll(FILE_RX)].map(m => m[0]))].slice(0, 3);
        if (files.length) add("danger", "imSigFile", { file: files.join(", ") }, 35);

        const handles = new Set();
        for (const m of text.matchAll(HANDLE_RX)) {
            const name = m[1] || m[2];
            if (name && BRAND_RX.test(name)) handles.add("@" + name);
        }
        if (handles.size) add("warning", "imSigFakeSupport", { name: [...handles].slice(0, 3).join(", ") }, 25);

        if (ctx.unknown) add("warning", "imSigUnknown", null, 10);
        if (ctx.friend) {
            add("warning", "imSigFriend", null, 15);
            const asksCode = own.some(s => s.key === "imSigLoginCode") || base.found.secret;
            if (asksCode || base.found.money || base.found.relative) {
                own.unshift({ level: "danger", key: "imSigFriendCombo" });
                score += 15;
            }
        }
        if (ctx.file && !files.length) add("warning", "imSigFileAttached", null, 10);

        score = clamp(score);
        const verdict = startResult(box, score, { danger: "msgDanger", suspect: "msgSuspect", safe: "msgSafe" });

        box.append(el("h4", "result-subtitle", t("msgYourText")));
        box.append(highlightMessage(base));

        box.append(el("h4", "result-subtitle", t("msgFound")));
        const list = el("div", "signal-list");
        own.forEach(s => list.append(signalRow(s.level, t(s.key, s.params))));
        base.combos.forEach(key => list.append(el("div", "signal danger", "🎯 " + t(key))));
        Object.keys(base.found).forEach(cat => {
            const row = el("div", "signal warning");
            row.append(document.createTextNode("⚠ " + t("cat_" + cat)));
            const tags = el("div", "word-tags");
            base.found[cat].forEach(w => tags.append(el("span", null, w)));
            row.append(tags);
            list.append(row);
        });
        base.safeReasons.forEach(key => list.append(signalRow("good", t(key))));
        if (!list.children.length && !base.urls.length) list.append(signalRow("good", t("noFindings")));
        box.append(list);

        appendUrlCards(box, base.urls, "msgLinks");
        appendAdvice(box, "adviceTitle", [t(verdict === "safe" ? "imAdviceSafe" : "imAdviceDanger")]);
        appendAdvice(box, "imTipTitle", [t("imAppTip_" + app)]);

        if (record) {
            const appName = $("imApp").selectedOptions[0]?.textContent || app;
            afterCheck("im", appName + " · " + maskDigits(text.replace(/\s+/g, " ")).slice(0, 60), score);
        }
    }

    $("imButton").addEventListener("click", () => analyzeIm());
    $("imInput").addEventListener("keydown", event => {
        if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) analyzeIm();
    });
    document.querySelectorAll("[data-im]").forEach(chip => {
        chip.addEventListener("click", () => {
            const ex = IM_EXAMPLES[Number(chip.dataset.im)];
            if (!ex) return;
            $("imInput").value = ex.text;
            $("imApp").value = ex.app;
            $("imCtxUnknown").checked = !!ex.unknown;
            $("imCtxFriend").checked = !!ex.friend;
            $("imCtxFile").checked = !!ex.file;
            selectImTab(ex.app === "telegram" || ex.app === "whatsapp" ? ex.app : "any");
            analyzeIm();
            $("imResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    });

    /* --- Чек-лист настроек по мессенджерам --- */
    const IM_CHECKS = {
        telegram: ["imTg1", "imTg2", "imTg3", "imTg4", "imTg5", "imTg6"],
        whatsapp: ["imWa1", "imWa2", "imWa3", "imWa4", "imWa5", "imWa6"],
        any: ["imAny1", "imAny2", "imAny3", "imAny4", "imAny5", "imAny6"]
    };
    const savedChecks = store.get("cg_im_checks", {});
    let imTab = "telegram";

    function buildImChecklist() {
        const root = $("imChecklist");
        root.replaceChildren();
        Object.keys(IM_CHECKS).forEach(tab => {
            const group = el("div", "rich-group");
            group.dataset.group = tab;
            const saved = Array.isArray(savedChecks[tab]) ? savedChecks[tab] : [];
            IM_CHECKS[tab].forEach((key, i) => {
                const label = el("label", "rich-item");
                const input = el("input");
                input.type = "checkbox";
                input.checked = !!saved[i];
                input.addEventListener("change", saveImChecks);
                const text = el("span", "rich-text");
                const title = el("strong", null, t(key));
                title.dataset.i18n = key;
                const path = el("small", null, t(key + "p"));
                path.dataset.i18n = key + "p";
                text.append(title, path);
                label.append(input, text);
                group.append(label);
            });
            root.append(group);
        });
    }

    function saveImChecks() {
        const state = {};
        document.querySelectorAll("#imChecklist .rich-group").forEach(group => {
            state[group.dataset.group] = [...group.querySelectorAll("input")].map(i => i.checked);
        });
        store.set("cg_im_checks", state);
        updateImProgress();
    }

    function updateImProgress() {
        const group = document.querySelector(`#imChecklist .rich-group[data-group="${imTab}"]`);
        if (group) {
            const inputs = [...group.querySelectorAll("input")];
            const done = inputs.filter(i => i.checked).length;
            $("imProgress").textContent = done + " / " + inputs.length;
            $("imProgress").classList.toggle("cyan-tag", done === inputs.length);
        }
        const allInputs = [...document.querySelectorAll("#imChecklist input")];
        const totalDone = allInputs.filter(i => i.checked).length;
        if ($("imTotalProgress")) {
            $("imTotalProgress").textContent = totalDone + " / " + allInputs.length;
            $("imTotalProgress").classList.toggle("cyan-tag", totalDone === allInputs.length);
        }
    }

    function selectImTab(tab) {
        imTab = IM_CHECKS[tab] ? tab : "telegram";
        document.querySelectorAll("[data-im-tab]").forEach(btn => {
            const active = btn.dataset.imTab === imTab;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-selected", active ? "true" : "false");
        });
        document.querySelectorAll("#imChecklist .rich-group").forEach(group => {
            group.classList.toggle("hidden", group.dataset.group !== imTab);
        });
        updateImProgress();
    }

    document.querySelectorAll("[data-im-tab]").forEach(btn => {
        btn.addEventListener("click", () => selectImTab(btn.dataset.imTab));
    });
    $("imApp").addEventListener("change", () => {
        const app = $("imApp").value;
        selectImTab(app === "telegram" || app === "whatsapp" ? app : "any");
    });

    /* =========================================================
       2. ПРОВЕРКА ПЛАТЕЖЕЙ
       ========================================================= */
    const PAY_FLAGS = [
        { id: "callerBank", weight: 35, critical: true },
        { id: "safeAccount", weight: 45, critical: true },
        { id: "askCode", weight: 45, critical: true },
        { id: "remoteApp", weight: 40, critical: true },
        { id: "investment", weight: 30 },
        { id: "feeFirst", weight: 30 },
        { id: "mistaken", weight: 30 },
        { id: "otherRecipient", weight: 20 },
        { id: "prepay", weight: 20 },
        { id: "linkPay", weight: 20 },
        { id: "messageOnly", weight: 15 },
        { id: "urgent", weight: 15 }
    ];

    const PAY_CASES = [
        { amount: 8000, flags: ["callerBank", "safeAccount", "askCode", "urgent"] },
        { amount: 1200, link: "http://alif-pay-tj.shop/oplata", flags: ["prepay", "linkPay", "messageOnly"] },
        { amount: 2000, flags: ["messageOnly", "urgent", "otherRecipient"] }
    ];

    function buildPayFlags() {
        const root = $("payFlags");
        root.replaceChildren();
        PAY_FLAGS.forEach(flag => {
            const label = el("label", "rich-item" + (flag.critical ? " critical-item" : ""));
            const input = el("input");
            input.type = "checkbox";
            input.dataset.flag = flag.id;
            const text = el("span", "rich-text");
            const title = el("strong", null, t("payFlag_" + flag.id));
            title.dataset.i18n = "payFlag_" + flag.id;
            const hint = el("small", null, t("payFlag_" + flag.id + "_h"));
            hint.dataset.i18n = "payFlag_" + flag.id + "_h";
            text.append(title, hint);
            label.append(input, text);
            root.append(label);
        });
    }

    let lastPay = false;

    function analyzePay(record = true) {
        const box = $("payResult");
        const chosen = PAY_FLAGS.filter(f => $("payFlags").querySelector(`[data-flag="${f.id}"]`)?.checked);
        const amount = Math.max(0, Number($("payAmount").value) || 0);
        const link = $("payLink").value.trim();

        if (!chosen.length && !amount && !link) {
            showNotice(box, "payEmpty");
            lastPay = false;
            return;
        }
        lastPay = true;

        const has = id => chosen.some(f => f.id === id);
        let score = chosen.reduce((sum, f) => sum + f.weight, 0);
        if (chosen.some(f => f.critical)) score = Math.max(score, 75);
        if (has("callerBank") && (has("safeAccount") || has("askCode") || has("remoteApp"))) score = 100;

        const url = link ? analyzeUrlCore(link) : null;
        if (url) score += Math.round(url.risk * 0.6);
        if (score > 0 && amount >= 10000) score += 10;
        else if (score > 0 && amount >= 3000) score += 5;
        score = clamp(score);

        const verdict = startResult(box, score, { danger: "payDanger", suspect: "paySuspect", safe: "paySafe" });
        if (amount) box.append(el("p", "result-domain", t("payAmountLine", { amount: fmtAmount(amount) })));

        box.append(el("h4", "result-subtitle", t("payFound")));
        const list = el("div", "signal-list");
        chosen.forEach(f => {
            const row = el("div", "signal " + (f.critical ? "danger" : "warning"));
            row.append(el("strong", null, (f.critical ? "⛔ " : "⚠ ") + t("payFlag_" + f.id)));
            row.append(el("span", "signal-hint", t("payFlag_" + f.id + "_h")));
            list.append(row);
        });
        if (!chosen.length) list.append(signalRow("good", t("payNoFlags")));
        if (link && !url) list.append(signalRow("warning", t("payLinkInvalid")));
        box.append(list);

        if (url) appendUrlCards(box, [url], "payLinkHeader");

        const adviceKey = verdict === "danger" ? "payAdviceDanger" : verdict === "suspect" ? "payAdviceSuspect" : "payAdviceSafe";
        const paragraphs = [t(adviceKey)];
        if (verdict !== "safe") paragraphs.push(t("payAdviceSafe"));
        appendAdvice(box, "adviceTitle", paragraphs);

        if (record) {
            const title = amount
                ? t("payLogTitle", { amount: fmtAmount(amount), n: chosen.length })
                : t("payLogNoAmount", { n: chosen.length });
            afterCheck("pay", title, score);
        }
    }

    function resetPay() {
        $("payFlags").querySelectorAll("input").forEach(i => { i.checked = false; });
        $("payAmount").value = "";
        $("payLink").value = "";
        $("payResult").replaceChildren();
        $("payResult").classList.add("hidden");
        lastPay = false;
    }

    $("payButton").addEventListener("click", () => analyzePay());
    $("payReset").addEventListener("click", resetPay);
    document.querySelectorAll("[data-pay-case]").forEach(chip => {
        chip.addEventListener("click", () => {
            const c = PAY_CASES[Number(chip.dataset.payCase)];
            if (!c) return;
            resetPay();
            $("payAmount").value = c.amount || "";
            $("payLink").value = c.link || "";
            c.flags.forEach(id => {
                const input = $("payFlags").querySelector(`[data-flag="${id}"]`);
                if (input) input.checked = true;
            });
            analyzePay();
            $("payResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    });

    /* --- Проверка SMS / чека о поступлении денег --- */
    const SMS_RULES = [
        { key: "smsSigReturn", weight: 35,
            rx: /верни|вернит|вернуть|возврат|ошибочн|по\s*ошибке|лишн|излишн|баргардон|хато|қайтар|xato|qaytar|return|refund|by\s*mistake|wrongly\s*sent/u },
        { key: "smsSigConfirm", weight: 35,
            rx: /для\s*получения|чтобы\s*получить|подтвердите\s*(получение|платеж|перевод|зачислени)|подтвердить\s*(получение|зачислени)|барои\s*гирифтан|қабулро\s*тасдиқ|olish\s*uchun|to\s*receive|confirm\s*(the\s*)?(receipt|payment|transfer)|claim/u },
        { key: "smsSigHold", weight: 20,
            rx: /ожида|заморож|удержан|в\s*обработке|холд|интизор|мунтазир|ях\s*карда|kutil|pending|on\s*hold|frozen|awaiting/u }
    ];
    const CALL_RX = /позвон|звони|перезвон|занг\s*зан|qo'ng'iroq|\bcall\b/u;
    const PHONE_RX = /\+?\d[\d\s()-]{7,}\d/;
    const DEPOSIT_RX = /зачислен|пополнени|переведено|поступил|ворид\s*шуд|пур\s*шуд|to'ldirildi|credited|received/u;
    const BANK_META_RX = /\*\d{4}|баланс|остаток|тавозун|balans|balance/u;

    const SMS_EXAMPLES = [
        { sender: "phone", text: "Вам зачислено 1500 TJS. Отправитель: Алиев Ф. Платёж ожидает подтверждения — перейдите http://alif-tj.online/confirm" },
        { sender: "messenger", text: "Брат, я по ошибке перевёл тебе 800 сомони, вот чек. Верни, пожалуйста, на эту карту, она мамина. Срочно!" },
        { sender: "bank", text: "Пополнение карты *1234 на 350.00 TJS. Баланс: 1020.50 TJS" }
    ];

    let lastSms = false;

    function analyzeSms(record = true) {
        const box = $("smsResult");
        const text = $("smsInput").value.trim().slice(0, 3000);
        const sender = $("smsSender").value;

        if (!text) {
            showNotice(box, "smsEmpty");
            lastSms = false;
            return;
        }
        lastSms = true;

        const base = analyzeMessageCore(text);
        const low = norm(text);
        const signals = [];
        let score = 0;
        const add = (level, key, points) => { signals.push({ level, key }); score += points; };

        if (sender === "phone") add("danger", "smsSig_phone", 35);
        if (sender === "messenger") add("warning", "smsSig_messenger", 30);
        if (sender === "screenshot") add("warning", "smsSig_screenshot", 30);

        // Если пишут о зачислении денег, но нет ни маски карты (*1234), ни остатка баланса
        if (DEPOSIT_RX.test(low) && !BANK_META_RX.test(low)) {
            add("warning", "smsSigNoDetails", 20);
        }

        SMS_RULES.forEach(rule => { if (rule.rx.test(low)) add(rule.key === "smsSigHold" ? "warning" : "danger", rule.key, rule.weight); });
        if (CALL_RX.test(low) && PHONE_RX.test(text)) add("warning", "smsSigCallback", 20);
        if (base.found.secret) add("danger", "smsSigSecret", 30);
        if (base.found.urgency) add("warning", "smsSigUrgent", 10);
        if (base.urls.length) {
            add("danger", "smsSigLink", 25);
            score += Math.round(Math.max(...base.urls.map(u => u.risk)) * 0.5);
        }

        score = clamp(score);
        const verdict = startResult(box, score, { danger: "smsDanger", suspect: "smsSuspect", safe: "smsSafe" });

        box.append(el("h4", "result-subtitle", t("msgYourText")));
        box.append(highlightMessage(base));

        box.append(el("h4", "result-subtitle", t("msgFound")));
        const list = el("div", "signal-list");
        signals.forEach(s => list.append(signalRow(s.level, t(s.key))));
        if (!signals.length) list.append(signalRow("good", t("noFindings")));
        box.append(list);

        appendUrlCards(box, base.urls, "msgLinks");
        appendAdvice(box, "adviceTitle", [t(verdict === "safe" ? "smsAdviceSafe" : "smsAdviceDanger")]);

        if (record) afterCheck("pay", "SMS · " + maskDigits(text.replace(/\s+/g, " ")).slice(0, 60), score);
    }

    $("smsButton").addEventListener("click", () => analyzeSms());
    $("smsInput").addEventListener("keydown", event => {
        if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) analyzeSms();
    });
    document.querySelectorAll("[data-sms]").forEach(chip => {
        chip.addEventListener("click", () => {
            const ex = SMS_EXAMPLES[Number(chip.dataset.sms)];
            if (!ex) return;
            $("smsInput").value = ex.text;
            $("smsSender").value = ex.sender;
            analyzeSms();
            $("smsResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    });

    /* ---------------------------------------------------------
       ЗАПУСК И ПОДПИСКА НА СОБЫТИЯ ПРИЛОЖЕНИЯ
       --------------------------------------------------------- */
    buildImChecklist();
    buildPayFlags();
    selectImTab("telegram");

    window.addEventListener("cg:lang-change", () => {
        updateImProgress();
        if (lastIm) analyzeIm(false);
        if (lastPay) analyzePay(false);
        if (lastSms) analyzeSms(false);
    });

    window.addEventListener("cg:reset-all", () => {
        updateImProgress();
    });

    window.updateLanguage();
})();

"use strict";

/* =========================================================
   CYBERGUARD X — ТРЕНАЖЁР «РАСПОЗНАЙ МОШЕННИКА»
   На экране «телефона» приходят сообщения из SMS, Telegram,
   WhatsApp, imo и Instagram. Пользователь решает: мошенник
   или безопасно. После ответа движок сайта подсвечивает
   опасные слова и ссылки, а справа показываются «улики».
   ========================================================= */

(() => {
    if (typeof translations === "undefined") return;

    const DICT = {
        ru: {
            trainer: "Тренажёр", actTrainer: "Тренажёр",
            trTitle: "Тренажёр «Распознай мошенника»",
            trSubtitle: "На телефон приходят сообщения. Реши: мошенник или безопасно?",
            trBest: "РЕКОРД {n} / {total}",
            trRoundLabel: "Раунд", trScoreLabel: "Очки", trStreakLabel: "Серия",
            trIntroTitle: "Готов проверить себя?",
            trIntroText: "Тебе придут {total} сообщений — как в жизни: SMS от «банка», просьбы друзей, магазины, школьные чаты. Часть из них — мошенники, часть — обычные сообщения.",
            trIntroHint: "Не торопись: читай, кто пишет, что просят и есть ли ссылка.",
            trStart: "Начать тренировку",
            trScam: "🚩 Мошенник", trSafe: "✓ Безопасно",
            trNext: "Дальше →", trFinish: "Результат →",
            trCorrect: "Верно!", trWrong: "Ошибка!",
            trWasScam: "Это мошенничество.", trWasSafe: "Это безопасное сообщение.",
            trClues: "Улики", trWhySafe: "Почему это безопасно",
            trWaiting: "Прочитай сообщение и выбери ответ на телефоне.",
            trResultTitle: "{score} из {total}",
            trRestart: "Пройти ещё раз",
            trRank1: "Кибер-детектив", trRank1d: "Отлично! Мошенникам тебя не обмануть. Расскажи об этих приёмах родным.",
            trRank2: "Внимательный пользователь", trRank2d: "Хороший результат. Посмотри улики в тех сообщениях, где ошибся.",
            trRank3: "Есть над чем поработать", trRank3d: "Мошенники давят на страх и спешку. Пройди тренажёр ещё раз и загляни в «Киберакадемию».",
            trRank4: "Новичок", trRank4d: "Не страшно — для этого и нужен тренажёр. Главное правило: никому не сообщай коды и не спеши переводить деньги.",
            trNewBest: "Новый рекорд!",
            trToday: "Сегодня", trTyping: "печатает…"
        },
        tj: {
            trainer: "Машқ", actTrainer: "Машқ",
            trTitle: "Машқи «Қаллобро шинос»",
            trSubtitle: "Ба телефон паёмҳо меоянд. Ҳал кунед: қаллоб ё бехатар?",
            trBest: "РЕКОРД {n} / {total}",
            trRoundLabel: "Давр", trScoreLabel: "Хол", trStreakLabel: "Пайдарпай",
            trIntroTitle: "Барои санҷиши худ тайёред?",
            trIntroText: "Ба шумо {total} паём меояд — мисли ҳаёт: SMS аз «бонк», хоҳиши дӯстон, мағозаҳо, чатҳои мактаб. Баъзеашон қаллобанд, баъзеашон паёмҳои оддӣ.",
            trIntroHint: "Шитоб накунед: бинед, кӣ менависад, чӣ мепурсад ва истинод ҳаст ё не.",
            trStart: "Оғози машқ",
            trScam: "🚩 Қаллоб", trSafe: "✓ Бехатар",
            trNext: "Минбаъд →", trFinish: "Натиҷа →",
            trCorrect: "Дуруст!", trWrong: "Хато!",
            trWasScam: "Ин фиреб аст.", trWasSafe: "Ин паёми бехатар аст.",
            trClues: "Далелҳо", trWhySafe: "Чаро ин бехатар аст",
            trWaiting: "Паёмро хонед ва ҷавобро дар телефон интихоб кунед.",
            trResultTitle: "{score} аз {total}",
            trRestart: "Боз як бор",
            trRank1: "Детективи киберӣ", trRank1d: "Аъло! Қаллобон шуморо фиреб дода наметавонанд. Дар бораи ин усулҳо ба наздиконатон нақл кунед.",
            trRank2: "Корбари бодиққат", trRank2d: "Натиҷаи хуб. Далелҳоро дар паёмҳое, ки хато кардед, бинед.",
            trRank3: "Ҷои кор ҳаст", trRank3d: "Қаллобон ба тарс ва шитоб фишор меоранд. Машқро боз гузаред ва ба «Академияи киберӣ» нигаред.",
            trRank4: "Навкор", trRank4d: "Ҳеҷ гап не — машқ барои ҳамин аст. Қоидаи асосӣ: рамзҳоро ба касе нагӯед ва барои интиқоли пул шитоб накунед.",
            trNewBest: "Рекорди нав!",
            trToday: "Имрӯз", trTyping: "менависад…"
        },
        en: {
            trainer: "Scam Trainer", actTrainer: "Scam Trainer",
            trTitle: "Scam Trainer",
            trSubtitle: "Messages arrive on the phone. Decide: scammer or safe?",
            trBest: "BEST {n} / {total}",
            trRoundLabel: "Round", trScoreLabel: "Score", trStreakLabel: "Streak",
            trIntroTitle: "Ready to test yourself?",
            trIntroText: "You will receive {total} messages — just like in real life: SMS “from the bank”, requests from friends, shops, school chats. Some are scams, some are normal.",
            trIntroHint: "Take your time: look at who is writing, what they ask for and whether there is a link.",
            trStart: "Start training",
            trScam: "🚩 Scam", trSafe: "✓ Safe",
            trNext: "Next →", trFinish: "Result →",
            trCorrect: "Correct!", trWrong: "Wrong!",
            trWasScam: "This is a scam.", trWasSafe: "This is a safe message.",
            trClues: "Clues", trWhySafe: "Why it is safe",
            trWaiting: "Read the message and choose an answer on the phone.",
            trResultTitle: "{score} of {total}",
            trRestart: "Play again",
            trRank1: "Cyber detective", trRank1d: "Excellent! Scammers can’t fool you. Tell your family about these tricks.",
            trRank2: "Careful user", trRank2d: "Good result. Look at the clues in the messages you got wrong.",
            trRank3: "Room to improve", trRank3d: "Scammers push on fear and urgency. Try the trainer again and visit the Cyber Academy.",
            trRank4: "Beginner", trRank4d: "That’s fine — this is what the trainer is for. Main rule: never share codes and never rush to send money.",
            trNewBest: "New record!",
            trToday: "Today", trTyping: "typing…"
        }
    };
    Object.keys(DICT).forEach(lang => {
        translations[lang] = Object.assign(translations[lang] || {}, DICT[lang]);
    });
    if (typeof KIND_ICON !== "undefined") {
        KIND_ICON.trainer = "☎";
        KIND_LABEL.trainer = "actTrainer";
    }
    if (typeof pageTitles !== "undefined") pageTitles.trainerPage = ["trTitle", "trainer"];

    const CHANNELS = {
        sms: { label: { ru: "Сообщения", tj: "Паёмҳо", en: "Messages" }, icon: "✉" },
        telegram: { label: "Telegram", icon: "✈" },
        whatsapp: { label: "WhatsApp", icon: "✆" },
        imo: { label: "imo", icon: "◉" },
        instagram: { label: "Instagram", icon: "◎" }
    };

    /* ---------------------------------------------------------
       СЦЕНАРИИ: scam — мошенничество или нет
       --------------------------------------------------------- */
    const SCENARIOS = [
        {
            channel: "sms", scam: true, time: "09:14",
            from: "+992 93 512 •• ••",
            text: {
                ru: "Уважаемый клиент! Ваша карта заблокирована из-за подозрительной операции. Для разблокировки срочно перейдите: alif-bank.top/unblock",
                tj: "Мизоҷи муҳтарам! Корти шумо бо сабаби амалиёти шубҳанок баста шуд. Барои кушодан фавран гузаред: alif-bank.top/unblock",
                en: "Dear customer! Your card has been blocked due to a suspicious operation. To unblock it, urgently go to: alif-bank.top/unblock"
            },
            clues: {
                ru: ["Пишет обычный номер, а не «Alif»", "Пугают блокировкой карты и торопят", "Ссылка не на alif.tj, а на alif-bank.top"],
                tj: ["Аз рақами оддӣ менависад, на аз «Alif»", "Бо бастани корт метарсонанд ва шитоб мекунонанд", "Истинод на ба alif.tj, балки ба alif-bank.top"],
                en: ["Sent from an ordinary number, not “Alif”", "They scare you with a blocked card and rush you", "The link is not alif.tj but alif-bank.top"]
            }
        },
        {
            channel: "sms", scam: false, time: "09:20",
            from: "Alif",
            text: {
                ru: "Код для входа в Alif Mobi: 4821. Никому не сообщайте этот код, даже сотрудникам банка.",
                tj: "Рамзи воридшавӣ ба Alif Mobi: 4821. Ин рамзро ба ҳеҷ кас нагӯед, ҳатто ба кормандони бонк.",
                en: "Your Alif Mobi login code: 4821. Do not share this code with anyone, even bank employees."
            },
            clues: {
                ru: ["Пришло от имени банка, а не с номера", "Нет ссылок и просьб", "Банк сам предупреждает: код никому не сообщать", "Безопасно, если ты сам сейчас входишь в приложение"],
                tj: ["Аз номи бонк омад, на аз рақам", "Истинод ва хоҳиш нест", "Бонк худаш огоҳ мекунад: рамзро ба касе нагӯед", "Бехатар аст, агар худатон ҳоло ба барнома ворид шуда истода бошед"],
                en: ["Sent under the bank’s name, not from a number", "No links and no requests", "The bank itself warns: never share the code", "Safe if you are logging into the app yourself right now"]
            }
        },
        {
            channel: "telegram", scam: true, time: "13:02",
            from: { ru: "Дилшод", tj: "Дилшод", en: "Dilshod" },
            sub: { ru: "в сети", tj: "дар шабака", en: "online" },
            text: {
                ru: "Привет! Срочно нужно 500 сомони до вечера 🙏 Скинь на эту карту, она мамина. Позвонить не могу, микрофон сломался",
                tj: "Салом! То бегоҳ фавран 500 сомонӣ лозим 🙏 Ба ин корт гузарон, корти модарам. Занг зада наметавонам, микрофон вайрон шуд",
                en: "Hi! I urgently need 500 somoni by tonight 🙏 Send it to this card, it’s my mom’s. I can’t call, my mic is broken"
            },
            clues: {
                ru: ["Срочная просьба о деньгах", "Карта чужая — «мамина»", "Отказывается говорить голосом: аккаунт друга, скорее всего, взломан"],
                tj: ["Хоҳиши фаврии пул", "Корт бегона аст — «аз модарам»", "Аз гуфтугӯи овозӣ саркашӣ мекунад: эҳтимол ҳисоби дӯст рахна шудааст"],
                en: ["Urgent request for money", "Someone else’s card — “mom’s”", "Refuses to talk by voice: the friend’s account is probably hacked"]
            }
        },
        {
            channel: "telegram", scam: true, time: "15:47",
            from: "Telegram Support",
            sub: { ru: "бот", tj: "бот", en: "bot" },
            text: {
                ru: "⚠️ На ваш аккаунт поступили жалобы. Он будет удалён через 24 часа. Чтобы сохранить аккаунт, подтвердите номер и введите код по ссылке: telegram-verify.site",
                tj: "⚠️ Аз ҳисоби шумо шикоятҳо омаданд. Он баъди 24 соат нест карда мешавад. Барои нигоҳ доштан рақамро тасдиқ кунед ва рамзро тавассути истинод ворид кунед: telegram-verify.site",
                en: "⚠️ Your account has received complaints. It will be deleted in 24 hours. To keep it, confirm your number and enter the code at: telegram-verify.site"
            },
            clues: {
                ru: ["Настоящий Telegram не пишет с угрозами удаления", "Просят ввести код — это угон аккаунта", "Сайт не telegram.org", "Давят сроком: «24 часа»"],
                tj: ["Telegram-и воқеӣ бо таҳдиди нест кардан наменависад", "Рамзро мепурсанд — ин рабудани ҳисоб аст", "Сомона telegram.org нест", "Бо мӯҳлат фишор меоранд: «24 соат»"],
                en: ["The real Telegram does not threaten to delete accounts", "They ask for the code — that is an account takeover", "The site is not telegram.org", "Time pressure: “24 hours”"]
            }
        },
        {
            channel: "whatsapp", scam: false, time: "17:30",
            from: { ru: "Мама ❤️", tj: "Модар ❤️", en: "Mom ❤️" },
            sub: { ru: "в сети", tj: "дар шабака", en: "online" },
            text: {
                ru: "Купи хлеб по дороге домой и не забудь зарядку, она на кухне 🙂",
                tj: "Дар роҳи хона нон хар ва заряткаро фаромӯш накун, дар ошхона аст 🙂",
                en: "Buy bread on the way home and don’t forget the charger, it’s in the kitchen 🙂"
            },
            clues: {
                ru: ["Обычная бытовая просьба", "Нет денег, кодов и ссылок", "Привычный тон и стиль"],
                tj: ["Хоҳиши оддии рӯзгор", "Пул, рамз ва истинод нест", "Оҳанг ва услуби шинос"],
                en: ["An ordinary everyday request", "No money, codes or links", "The usual tone and style"]
            }
        },
        {
            channel: "sms", scam: true, time: "11:05",
            from: { ru: "Служба безопасности", tj: "Хадамоти амният", en: "Security Service" },
            text: {
                ru: "Зафиксирован подозрительный перевод с вашей карты. Чтобы защитить средства, переведите их на резервный счёт. Наш сотрудник позвонит вам через 5 минут.",
                tj: "Интиқоли шубҳанок аз корти шумо қайд шуд. Барои ҳифзи маблағ онро ба ҳисоби эҳтиётӣ интиқол диҳед. Корманди мо баъди 5 дақиқа ба шумо занг мезанад.",
                en: "A suspicious transfer from your card was detected. To protect your funds, move them to a reserve account. Our employee will call you in 5 minutes."
            },
            clues: {
                ru: ["«Резервных» и «безопасных» счетов не существует", "Банк не просит переводить деньги, чтобы их спасти", "Звонок «сотрудника» — продолжение схемы"],
                tj: ["Ҳисобҳои «эҳтиётӣ» ва «бехатар» вуҷуд надоранд", "Бонк намепурсад, ки барои наҷот пулро интиқол диҳед", "Занги «корманд» — идомаи нақша"],
                en: ["“Reserve” and “safe” accounts do not exist", "A bank never asks you to move money to save it", "The “employee” call is part of the scheme"]
            }
        },
        {
            channel: "instagram", scam: true, time: "19:12",
            from: "phone_store_tj",
            sub: { ru: "Магазин", tj: "Мағоза", en: "Shop" },
            text: {
                ru: "iPhone 15 Pro всего за 3000 сомони! 🔥 Акция только сегодня. Предоплата 50% на карту, доставка завтра. Пишите в директ!",
                tj: "iPhone 15 Pro ҳамагӣ 3000 сомонӣ! 🔥 Аксия танҳо имрӯз. Пешпардохти 50% ба корт, расондан пагоҳ. Ба директ нависед!",
                en: "iPhone 15 Pro for only 3000 somoni! 🔥 Today only. 50% prepayment to a card, delivery tomorrow. DM us!"
            },
            clues: {
                ru: ["Цена в несколько раз ниже рыночной", "Предоплата на личную карту", "«Только сегодня» — давление временем"],
                tj: ["Нарх аз нархи бозор чанд маротиба паст аст", "Пешпардохт ба корти шахсӣ", "«Танҳо имрӯз» — фишори вақт"],
                en: ["The price is several times below market", "Prepayment to a personal card", "“Today only” — time pressure"]
            }
        },
        {
            channel: "sms", scam: false, time: "12:41",
            from: "Eskhata",
            text: {
                ru: "Пополнение карты *4417 на 250.00 TJS. Баланс: 812.40 TJS",
                tj: "Пуркунии корти *4417 ба маблағи 250.00 TJS. Тавозун: 812.40 TJS",
                en: "Card *4417 topped up by 250.00 TJS. Balance: 812.40 TJS"
            },
            clues: {
                ru: ["Отправитель — имя банка", "Нет ссылок, просьб и спешки", "Всё равно проверяй баланс в приложении банка"],
                tj: ["Фиристанда — номи бонк", "Истинод, хоҳиш ва шитоб нест", "Ба ҳар ҳол тавозунро дар барномаи бонк санҷед"],
                en: ["The sender is the bank’s name", "No links, requests or urgency", "Still, check the balance in your bank app"]
            }
        },
        {
            channel: "imo", scam: true, time: "20:03",
            from: "+998 90 ••• •• ••",
            text: {
                ru: "Поздравляем! Вы выиграли 3000 сомони в розыгрыше! Чтобы получить приз, оплатите комиссию 50 сомони на эту карту.",
                tj: "Табрик! Шумо дар қуръакашӣ 3000 сомонӣ бурдед! Барои гирифтани ҷоиза комиссияи 50 сомониро ба ин корт пардохт кунед.",
                en: "Congratulations! You won 3000 somoni in a prize draw! To get the prize, pay a 50 somoni fee to this card."
            },
            clues: {
                ru: ["Ты не участвовал ни в каком розыгрыше", "За «выигрыш» просят заплатить", "Пишет незнакомый иностранный номер"],
                tj: ["Шумо дар ягон қуръакашӣ иштирок накардаед", "Барои «бурд» пул мепурсанд", "Рақами ношиноси хориҷӣ менависад"],
                en: ["You did not enter any prize draw", "They ask you to pay for a “prize”", "An unknown foreign number is writing"]
            }
        },
        {
            channel: "whatsapp", scam: true, time: "21:18",
            from: { ru: "Класс 9 «Б»", tj: "Синфи 9 «Б»", en: "Class 9B" },
            sub: { ru: "Нигора", tj: "Нигора", en: "Nigora" },
            text: {
                ru: "Ребята, проголосуйте, пожалуйста, за мою сестру в конкурсе 🙏 Там надо ввести номер телефона и код из SMS: golos-konkurs.top",
                tj: "Бачаҳо, лутфан ба хоҳарам дар озмун овоз диҳед 🙏 Он ҷо рақами телефон ва рамзи SMS-ро ворид кардан лозим: golos-konkurs.top",
                en: "Guys, please vote for my sister in the contest 🙏 You need to enter your phone number and the SMS code: golos-konkurs.top"
            },
            clues: {
                ru: ["Для «голосования» не нужен код из SMS", "Код из SMS — это вход в твой аккаунт", "Подозрительная доменная зона .top", "Аккаунт одноклассницы, похоже, уже взломали"],
                tj: ["Барои «овоздиҳӣ» рамзи SMS лозим нест", "Рамзи SMS — ин воридшавӣ ба ҳисоби шумост", "Минтақаи шубҳаноки .top", "Ба назар мерасад, ки ҳисоби ҳамсинфро аллакай рахна кардаанд"],
                en: ["“Voting” never needs an SMS code", "The SMS code is the login to your account", "Suspicious .top domain", "The classmate’s account seems to be hacked already"]
            }
        },
        {
            channel: "telegram", scam: false, time: "16:00",
            from: { ru: "Школа №5 · Объявления", tj: "Мактаби №5 · Эълонҳо", en: "School No. 5 · News" },
            sub: { ru: "канал", tj: "канал", en: "channel" },
            text: {
                ru: "Уважаемые родители! Завтра в 18:00 состоится родительское собрание в актовом зале. Ждём вас.",
                tj: "Волидайни муҳтарам! Пагоҳ соати 18:00 дар толори маҷлисҳо ҷаласаи волидайн мегузарад. Шуморо интизорем.",
                en: "Dear parents! Tomorrow at 18:00 there will be a parents’ meeting in the assembly hall. We look forward to seeing you."
            },
            clues: {
                ru: ["Обычное объявление", "Нет денег, кодов и ссылок", "Ничего не нужно делать срочно"],
                tj: ["Эълони оддӣ", "Пул, рамз ва истинод нест", "Ҳеҷ чизро фавран кардан лозим нест"],
                en: ["An ordinary announcement", "No money, codes or links", "Nothing needs to be done urgently"]
            }
        },
        {
            channel: "sms", scam: true, time: "22:37",
            from: "+992 90 ••• •• ••",
            text: {
                ru: "Здравствуйте, я по ошибке перевёл вам 700 сомони. Верните, пожалуйста, на карту 4276 •••• •••• 1188, иначе обращусь в милицию.",
                tj: "Салом, ман хато ба шумо 700 сомонӣ фиристодам. Лутфан ба корти 4276 •••• •••• 1188 баргардонед, вагарна ба милиса муроҷиат мекунам.",
                en: "Hello, I sent you 700 somoni by mistake. Please return it to card 4276 •••• •••• 1188, or I will go to the police."
            },
            clues: {
                ru: ["Вернуть просят на другую карту", "Пугают милицией", "Сначала проверь баланс в приложении — денег может и не быть", "Возврат делается только через банк"],
                tj: ["Баргардонданро ба корти дигар мепурсанд", "Бо милиса метарсонанд", "Аввал тавозунро дар барнома санҷед — шояд пул умуман набошад", "Бозгашт танҳо тавассути бонк сурат мегирад"],
                en: ["They ask you to return it to a different card", "They threaten you with the police", "Check your balance in the app first — the money may not exist", "Returns are made only through the bank"]
            }
        }
    ];

    const loc = value => (value && typeof value === "object" && !Array.isArray(value)) ? (value[language] || value.ru || value.en) : value;

    /* ---------------------------------------------------------
       СОСТОЯНИЕ
       --------------------------------------------------------- */
    const state = { phase: "intro", order: [], index: 0, score: 0, streak: 0, answer: null, results: [], newBest: false };
    let best = Math.min(SCENARIOS.length, asNumber(store.get("cg_trainer_best", 0)));

    function shuffle(list) {
        const a = list.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function start() {
        state.phase = "play";
        state.order = shuffle(SCENARIOS.map((_, i) => i));
        state.index = 0;
        state.score = 0;
        state.streak = 0;
        state.answer = null;
        state.results = [];
        state.newBest = false;
        render(true);
    }

    function answer(saysScam) {
        if (state.phase !== "play" || state.answer !== null) return;
        const scenario = SCENARIOS[state.order[state.index]];
        const ok = saysScam === scenario.scam;
        state.answer = { saysScam, ok };
        state.results.push(ok);
        if (ok) { state.score++; state.streak++; } else { state.streak = 0; }
        render(false);
    }

    function next() {
        if (state.answer === null) return;
        state.index++;
        state.answer = null;
        if (state.index >= state.order.length) finish();
        else render(true);
    }

    function finish() {
        state.phase = "done";
        const total = SCENARIOS.length;
        if (state.score > best) {
            best = state.score;
            state.newBest = true;
            store.set("cg_trainer_best", best);
        }
        logActivity("trainer", state.score + " / " + total, 0);
        window.dispatchEvent(new CustomEvent("cg:xp-gain", { detail: { xp: state.score * 5, kind: "trainer" } }));
        if (typeof updateDashboard === "function") updateDashboard();
        render(false);
        if (state.score >= total - 1) confetti();
    }

    /* ---------------------------------------------------------
       ОТРИСОВКА
       --------------------------------------------------------- */
    function setPhoneHeader(channel, from, sub, avatarText) {
        const phone = $("trPhone");
        phone.className = "phone ch-" + channel;
        $("trFrom").textContent = from;
        $("trSub").textContent = sub || "";
        $("trAvatar").textContent = avatarText;
        const ch = CHANNELS[channel] || CHANNELS.sms;
        $("trChannel").textContent = ch.icon + " " + loc(ch.label);
    }

    function avatarOf(name) {
        if (/^\s*\+?\d/.test(name)) return "#";
        const clean = String(name).replace(/[^\p{L}\p{N}]/gu, "");
        return (clean[0] || "?").toUpperCase();
    }

    function stats() {
        const total = SCENARIOS.length;
        const round = state.phase === "play" ? state.index + 1 : state.phase === "done" ? total : 0;
        $("trRound").textContent = round + " / " + total;
        $("trScore").textContent = state.score;
        $("trStreak").textContent = state.streak >= 2 ? state.streak + " 🔥" : String(state.streak);
        $("trBestTag").textContent = t("trBest", { n: best, total });
    }

    function button(className, text, onClick) {
        const b = el("button", className, text);
        b.type = "button";
        b.addEventListener("click", onClick);
        return b;
    }

    function renderIntro() {
        setPhoneHeader("sms", "CYBERGUARD X", t("trToday"), "X");
        const chat = $("trChat");
        chat.replaceChildren();
        const card = el("div", "phone-intro");
        card.append(el("div", "phone-intro-icon", "🕵️"), el("strong", null, t("trIntroTitle")),
            el("p", null, t("trIntroText", { total: SCENARIOS.length })));
        chat.append(card);
        $("trActions").replaceChildren(button("phone-btn primary", t("trStart"), start));

        const fb = $("trFeedback");
        fb.className = "panel trainer-feedback";
        fb.replaceChildren(el("h3", null, t("trTitle")), el("p", "muted", t("trIntroHint")));
    }

    function bubbleFor(scenario, highlight) {
        const text = loc(scenario.text);
        const bubble = el("div", "bubble in");
        if (highlight && scenario.scam && typeof analyzeMessageCore === "function") {
            const preview = highlightMessage(analyzeMessageCore(text));
            bubble.append(...preview.childNodes);
        } else {
            bubble.append(document.createTextNode(text));
        }
        bubble.append(el("span", "bubble-time", scenario.time));
        return bubble;
    }

    function renderRound(animate) {
        const scenario = SCENARIOS[state.order[state.index]];
        const from = loc(scenario.from);
        setPhoneHeader(scenario.channel, from, loc(scenario.sub) || (scenario.channel === "sms" ? "SMS" : ""), avatarOf(from));

        const chat = $("trChat");
        chat.replaceChildren(el("div", "chat-day", t("trToday")));
        const bubble = bubbleFor(scenario, state.answer !== null);
        if (state.answer !== null) bubble.classList.add(scenario.scam ? "flagged" : "cleared");

        if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const typing = el("div", "bubble in typing");
            typing.append(el("i"), el("i"), el("i"));
            chat.append(typing);
            const current = state.index;
            setTimeout(() => {
                if (state.index !== current || state.phase !== "play") return;
                typing.replaceWith(bubble);
            }, 650);
        } else {
            chat.append(bubble);
        }

        const actions = $("trActions");
        if (state.answer === null) {
            actions.replaceChildren(
                button("phone-btn scam", t("trScam"), () => answer(true)),
                button("phone-btn safe", t("trSafe"), () => answer(false))
            );
        } else {
            const last = state.index === state.order.length - 1;
            actions.replaceChildren(button("phone-btn primary", t(last ? "trFinish" : "trNext"), next));
        }

        const fb = $("trFeedback");
        if (state.answer === null) {
            fb.className = "panel trainer-feedback";
            fb.replaceChildren(el("p", "muted", t("trWaiting")));
            renderDots(fb);
            return;
        }
        const ok = state.answer.ok;
        fb.className = "panel trainer-feedback " + (ok ? "is-ok" : "is-bad");
        const head = el("div", "tr-verdict");
        head.append(el("strong", null, (ok ? "✓ " : "✗ ") + t(ok ? "trCorrect" : "trWrong")),
            el("span", null, t(scenario.scam ? "trWasScam" : "trWasSafe")));
        fb.replaceChildren(head);
        fb.append(el("h4", "result-subtitle", t(scenario.scam ? "trClues" : "trWhySafe")));
        const list = el("ul", "tr-clues " + (scenario.scam ? "scam" : "safe"));
        (loc(scenario.clues) || []).forEach(c => list.append(el("li", null, c)));
        fb.append(list);
        renderDots(fb);
    }

    // Полоска с результатами раундов: зелёные и красные точки
    function renderDots(container) {
        const dots = el("div", "tr-dots");
        for (let i = 0; i < SCENARIOS.length; i++) {
            const r = state.results[i];
            dots.append(el("span", r === undefined ? (i === state.index && state.phase === "play" ? "now" : "") : r ? "ok" : "bad"));
        }
        container.append(dots);
    }

    function rank(score, total) {
        const share = score / total;
        if (share >= 0.9) return ["trRank1", "🏆"];
        if (share >= 0.7) return ["trRank2", "🛡️"];
        if (share >= 0.5) return ["trRank3", "📚"];
        return ["trRank4", "🌱"];
    }

    function renderDone() {
        const total = SCENARIOS.length;
        const [rankKey, emoji] = rank(state.score, total);
        setPhoneHeader("sms", "CYBERGUARD X", t("trToday"), "X");
        const chat = $("trChat");
        const card = el("div", "phone-intro result");
        card.append(el("div", "phone-intro-icon", emoji),
            el("span", "tr-big", t("trResultTitle", { score: state.score, total })),
            el("strong", null, t(rankKey)));
        if (state.newBest) card.append(el("span", "tr-badge", "★ " + t("trNewBest")));
        chat.replaceChildren(card);
        $("trActions").replaceChildren(button("phone-btn primary", t("trRestart"), start));

        const fb = $("trFeedback");
        fb.className = "panel trainer-feedback is-final";
        fb.replaceChildren(el("h3", null, emoji + " " + t(rankKey)), el("p", null, t(rankKey + "d")));
        renderDots(fb);
    }

    function render(animate) {
        stats();
        if (state.phase === "intro") renderIntro();
        else if (state.phase === "play") renderRound(animate);
        else renderDone();
    }

    /* Конфетти при отличном результате (без библиотек) */
    function confetti() {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const layer = $("trConfetti");
        const colors = ["#24d9ee", "#9b72ff", "#30d69a", "#f5cc5b", "#ff9b55", "#ff5575"];
        for (let i = 0; i < 90; i++) {
            const piece = el("span", "confetti");
            piece.style.left = Math.random() * 100 + "%";
            piece.style.background = colors[i % colors.length];
            piece.style.animationDelay = (Math.random() * 0.6) + "s";
            piece.style.animationDuration = (1.8 + Math.random() * 1.6) + "s";
            piece.style.transform = "rotate(" + Math.floor(Math.random() * 360) + "deg)";
            layer.append(piece);
        }
        setTimeout(() => layer.replaceChildren(), 4000);
    }

    // Клавиши: ← мошенник, → безопасно, Enter — дальше
    document.addEventListener("keydown", event => {
        if (!$("trainerPage").classList.contains("active")) return;
        if (/input|textarea|select/i.test(document.activeElement?.tagName || "")) return;
        if (state.phase === "play" && state.answer === null) {
            if (event.key === "ArrowLeft") answer(true);
            if (event.key === "ArrowRight") answer(false);
        } else if (event.key === "Enter" && state.phase === "play") {
            event.preventDefault();
            next();
        }
    });

    // Часы в строке состояния телефона
    function tick() {
        const d = new Date();
        $("trClock").textContent = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    }
    tick();
    setInterval(tick, 30000);

    window.cgTrainer = { total: SCENARIOS.length, best: () => best };

    // Смена языка и сброс прогресса (события из app.js)
    window.addEventListener("cg:lang-change", () => render(false));
    window.addEventListener("cg:reset-all", () => {
        best = 0;
        Object.assign(state, { phase: "intro", order: [], index: 0, score: 0, streak: 0, answer: null, results: [], newBest: false });
        render(false);
    });
    // Переводим страницу с учётом новых текстов тренажёра (они добавлены после первого перевода)
    window.updateLanguage();
})();

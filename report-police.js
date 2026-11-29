"use strict";

/* =========================================================
   CYBERGUARD X — «ПОЖАЛОВАТЬСЯ В МИЛИЦИЮ»
   Когда проверка находит угрозу (риск 30% и выше), под результатом
   появляется кнопка. Она открывает окно с готовым заявлением:
   отправитель, время, канал, текст сообщения, ссылки и найденные
   признаки обмана. Заявление можно скопировать, скачать (.txt)
   или сразу позвонить 102.
   Сайт работает без интернета и НИЧЕГО сам в милицию не отправляет —
   он только помогает правильно и быстро составить заявление.
   Введённые имя и телефон нигде не сохраняются.
   ========================================================= */

(() => {
    if (typeof translations === "undefined" || typeof t !== "function") return;

    const DICT = {
        ru: {
            rpButton: "🚔 Пожаловаться в милицию",
            rpTitle: "Заявление о мошенничестве",
            rpIntro: "Мы подготовили текст заявления по этой проверке. Проверь данные, допиши, что знаешь, и отнеси в милицию или прочитай по телефону.",
            rpChannel: "Откуда пришло", rpSender: "Отправитель: номер, @имя или ссылка",
            rpSenderPh: "Например: +992 90 123 45 67 или @alif_support",
            rpWhen: "Когда пришло", rpLost: "Я уже перевёл(а) деньги", rpAmount: "Сумма, сомони",
            rpName: "Ваше ФИО (необязательно)", rpPhone: "Ваш телефон для связи (необязательно)",
            rpPrivacy: "Имя и телефон остаются только в этом окне и нигде не сохраняются.",
            rpPreview: "Текст заявления",
            rpCopy: "📋 Скопировать", rpDownload: "⬇ Скачать .txt", rpCall: "📞 Позвонить 102", rpClose: "Закрыть",
            rpCopied: "Текст заявления скопирован",
            rpCopyFailed: "Не удалось скопировать — выдели текст и скопируй вручную",
            rpStepsTitle: "Что делать сейчас",
            rpStep1: "Если уже перевёл(а) деньги — сначала сразу позвони в свой банк по номеру на обратной стороне карты и попроси заблокировать или оспорить перевод. Чем раньше, тем больше шанс.",
            rpStep2: "Не удаляй переписку и SMS. Сделай скриншоты так, чтобы были видны номер или имя отправителя и дата.",
            rpStep3: "Подай заявление: позвони 102 или приди в ближайший отдел милиции с телефоном, скриншотами и этим текстом.",
            rpStep4: "Пожалуйся на отправителя в самом мессенджере (кнопка «Пожаловаться») и заблокируй его, чтобы он не написал твоим близким.",
            rpNote: "Сайт работает без интернета и сам ничего не отправляет в милицию — он только помогает составить заявление.",
            rpCh_sms: "SMS", rpCh_call: "Телефонный звонок", rpCh_telegram: "Telegram", rpCh_whatsapp: "WhatsApp",
            rpCh_imo: "imo", rpCh_instagram: "Instagram", rpCh_site: "Сайт / ссылка", rpCh_other: "Другое",
            rpDocTitle: "ЗАЯВЛЕНИЕ О МОШЕННИЧЕСТВЕ",
            rpDocTo: "В отдел милиции ______________________________",
            rpDocFrom: "От: {name}",
            rpDocPhone: "Телефон для связи: {phone}",
            rpDocBody: "{when} я получил(а) подозрительное обращение ({channel}). Отправитель / номер: {sender}.",
            rpDocText: "Текст сообщения:",
            rpDocLinks: "Ссылки в сообщении: {links}",
            rpDocSigns: "Признаки мошенничества (по проверке CYBERGUARD X, риск {score}%):",
            rpDocLost: "Я перевёл(а) мошенникам {amount} сомони.",
            rpDocNotLost: "Деньги я не переводил(а).",
            rpDocAsk: "Прошу провести проверку, установить личность отправителя и принять меры. Скриншоты переписки прилагаю.",
            rpDocSign: "Дата: ____________      Подпись: ____________",
            rpBlank: "____________________",
            rpUnknown: "неизвестен (номер/имя не указаны)"
        },
        tj: {
            rpButton: "🚔 Шикоят ба милитсия",
            rpTitle: "Ариза дар бораи қаллобӣ",
            rpIntro: "Мо матни аризаро аз рӯи ин санҷиш омода кардем. Маълумотро санҷед, он чиро медонед илова кунед ва ба милитсия баред ё тавассути телефон хонед.",
            rpChannel: "Аз куҷо омад", rpSender: "Фиристанда: рақам, @ном ё истинод",
            rpSenderPh: "Масалан: +992 90 123 45 67 ё @alif_support",
            rpWhen: "Кай омад", rpLost: "Ман аллакай пул интиқол додам", rpAmount: "Маблағ, сомонӣ",
            rpName: "Ному насаби шумо (ихтиёрӣ)", rpPhone: "Телефони шумо барои тамос (ихтиёрӣ)",
            rpPrivacy: "Ном ва телефон танҳо дар ҳамин равзана мемонанд ва ҳеҷ ҷо нигоҳ дошта намешаванд.",
            rpPreview: "Матни ариза",
            rpCopy: "📋 Нусха бардоштан", rpDownload: "⬇ Зеркашии .txt", rpCall: "📞 Занг ба 102", rpClose: "Пӯшидан",
            rpCopied: "Матни ариза нусхабардорӣ шуд",
            rpCopyFailed: "Нусхабардорӣ нашуд — матнро ҷудо карда, дастӣ нусха кунед",
            rpStepsTitle: "Ҳозир чӣ кор бояд кард",
            rpStep1: "Агар аллакай пул интиқол дода бошед — аввал фавран ба бонки худ бо рақами пушти корт занг занед ва хоҳиш кунед, ки интиқолро боздоранд. Ҳар қадар барвақттар, ҳамон қадар имкон зиёдтар.",
            rpStep2: "Мукотиба ва SMS-ро нест накунед. Скриншот гиред, то рақам ё номи фиристанда ва сана намоён бошанд.",
            rpStep3: "Ариза диҳед: ба 102 занг занед ё бо телефон, скриншотҳо ва ҳамин матн ба наздиктарин шӯъбаи милитсия равед.",
            rpStep4: "Дар худи мессенҷер аз фиристанда шикоят кунед (тугмаи «Шикоят») ва ӯро банд кунед, то ба наздикони шумо нанависад.",
            rpNote: "Сомона бе интернет кор мекунад ва худаш ба милитсия чизе намефиристад — танҳо дар тартиб додани ариза кӯмак мекунад.",
            rpCh_sms: "SMS", rpCh_call: "Занги телефонӣ", rpCh_telegram: "Telegram", rpCh_whatsapp: "WhatsApp",
            rpCh_imo: "imo", rpCh_instagram: "Instagram", rpCh_site: "Сомона / истинод", rpCh_other: "Дигар",
            rpDocTitle: "АРИЗА ДАР БОРАИ ҚАЛЛОБӢ",
            rpDocTo: "Ба шӯъбаи милитсия ______________________________",
            rpDocFrom: "Аз: {name}",
            rpDocPhone: "Телефон барои тамос: {phone}",
            rpDocBody: "{when} ман муроҷиати шубҳанок гирифтам ({channel}). Фиристанда / рақам: {sender}.",
            rpDocText: "Матни паём:",
            rpDocLinks: "Истинодҳо дар паём: {links}",
            rpDocSigns: "Аломатҳои қаллобӣ (аз рӯи санҷиши CYBERGUARD X, хатар {score}%):",
            rpDocLost: "Ман ба қаллобон {amount} сомонӣ интиқол додам.",
            rpDocNotLost: "Ман пул интиқол надодам.",
            rpDocAsk: "Хоҳиш мекунам, ки санҷиш гузаронида, шахсияти фиристандаро муайян намоед ва чора андешед. Скриншотҳои мукотибаро замима мекунам.",
            rpDocSign: "Сана: ____________      Имзо: ____________",
            rpBlank: "____________________",
            rpUnknown: "номаълум (рақам/ном нишон дода нашудааст)"
        },
        en: {
            rpButton: "🚔 Report to the police",
            rpTitle: "Fraud report",
            rpIntro: "We prepared a report based on this check. Review it, add what you know, and take it to the police or read it out over the phone.",
            rpChannel: "Where it came from", rpSender: "Sender: number, @name or link",
            rpSenderPh: "e.g. +992 90 123 45 67 or @alif_support",
            rpWhen: "When it arrived", rpLost: "I have already sent money", rpAmount: "Amount, TJS",
            rpName: "Your full name (optional)", rpPhone: "Your contact phone (optional)",
            rpPrivacy: "Your name and phone stay only in this window and are not saved anywhere.",
            rpPreview: "Report text",
            rpCopy: "📋 Copy", rpDownload: "⬇ Download .txt", rpCall: "📞 Call 102", rpClose: "Close",
            rpCopied: "Report text copied",
            rpCopyFailed: "Could not copy — select the text and copy it manually",
            rpStepsTitle: "What to do now",
            rpStep1: "If you already sent money, first call your bank using the number on the back of your card and ask them to block or dispute the transfer. The sooner, the better.",
            rpStep2: "Do not delete the chat or SMS. Take screenshots showing the sender’s number or name and the date.",
            rpStep3: "File a report: call 102 or go to the nearest police station with your phone, screenshots and this text.",
            rpStep4: "Report the sender inside the messenger (the “Report” button) and block them so they can’t write to your family.",
            rpNote: "The site works offline and sends nothing to the police itself — it only helps you prepare the report.",
            rpCh_sms: "SMS", rpCh_call: "Phone call", rpCh_telegram: "Telegram", rpCh_whatsapp: "WhatsApp",
            rpCh_imo: "imo", rpCh_instagram: "Instagram", rpCh_site: "Website / link", rpCh_other: "Other",
            rpDocTitle: "FRAUD REPORT",
            rpDocTo: "To the police station ______________________________",
            rpDocFrom: "From: {name}",
            rpDocPhone: "Contact phone: {phone}",
            rpDocBody: "On {when} I received a suspicious contact ({channel}). Sender / number: {sender}.",
            rpDocText: "Message text:",
            rpDocLinks: "Links in the message: {links}",
            rpDocSigns: "Signs of fraud (CYBERGUARD X check, risk {score}%):",
            rpDocLost: "I sent {amount} TJS to the scammers.",
            rpDocNotLost: "I did not send any money.",
            rpDocAsk: "I ask you to investigate, identify the sender and take action. Screenshots of the conversation are attached.",
            rpDocSign: "Date: ____________      Signature: ____________",
            rpBlank: "____________________",
            rpUnknown: "unknown (number/name not provided)",
        }
    };
    Object.keys(DICT).forEach(lang => {
        translations[lang] = Object.assign(translations[lang] || {}, DICT[lang]);
    });

    const CHANNELS = ["sms", "call", "telegram", "whatsapp", "imo", "instagram", "site", "other"];

    /* ---------------------------------------------------------
       ОТКУДА БРАТЬ ДАННЫЕ ДЛЯ ЗАЯВЛЕНИЯ В КАЖДОМ РАЗДЕЛЕ
       --------------------------------------------------------- */
    const SOURCES = {
        messageResult: { text: () => $("messageInput")?.value || "", channel: () => "sms" },
        imResult: {
            text: () => $("imInput")?.value || "",
            channel: () => ({ telegram: "telegram", whatsapp: "whatsapp", imo: "imo" }[$("imApp")?.value] || "other")
        },
        smsResult: {
            text: () => $("smsInput")?.value || "",
            channel: () => ({ bank: "sms", phone: "sms" }[$("smsSender")?.value] || "other")
        },
        // Для платежа «текста сообщения» нет — обстоятельства попадают в заявление
        // как признаки мошенничества (отмеченные пункты), без повтора
        payResult: {
            text: () => "",
            links: () => ($("payLink")?.value || "").trim(),
            channel: () => "call"
        },
        scanResult: { text: () => $("urlInput")?.value || "", channel: () => "site" }
    };

    const PHONE_RX = /\+?\d{3}[\s-]?\(?\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}\b|\+\d[\d\s()-]{8,}\d/;
    const HANDLE_RX = /@[A-Za-z0-9_]{4,32}/;

    // Найденные проверкой признаки: строки с предупреждениями из блока результата
    function signalsFrom(box) {
        return [...box.querySelectorAll(".signal.danger:not(.recommendation), .signal.warning:not(.recommendation)")]
            .filter(s => !s.closest(".url-card"))
            .map(s => {
                // Убираем список найденных слов (.word-tags) — иначе он склеивается с текстом признака
                const copy = s.cloneNode(true);
                copy.querySelectorAll(".word-tags, .signal-hint").forEach(n => n.remove());
                return copy.textContent.replace(/^[⛔⚠🎯✓\s]+/u, "").replace(/\s+/g, " ").trim();
            })
            .filter(Boolean)
            .slice(0, 8);
    }

    function riskOf(box) {
        return parseInt(box.querySelector(".result-score")?.textContent || "0", 10) || 0;
    }

    /* ---------------------------------------------------------
       КНОПКА ПОД РЕЗУЛЬТАТОМ
       --------------------------------------------------------- */
    function syncButton(boxId) {
        const box = $(boxId);
        if (!box) return;
        const existing = box.querySelector(".report-police-btn");
        const isThreat = !box.classList.contains("hidden") && box.querySelector(".result-score") && riskOf(box) >= 30;
        if (!isThreat) {
            existing?.remove();
            return;
        }
        if (existing) {
            existing.textContent = t("rpButton");
            return;
        }
        const btn = el("button", "report-police-btn", t("rpButton"));
        btn.type = "button";
        btn.addEventListener("click", () => openReport(boxId));
        box.append(btn);
    }

    Object.keys(SOURCES).forEach(boxId => {
        const box = $(boxId);
        if (!box) return;
        new MutationObserver(() => syncButton(boxId)).observe(box, { childList: true });
    });

    /* ---------------------------------------------------------
       ОКНО С ЗАЯВЛЕНИЕМ
       --------------------------------------------------------- */
    let dialog = null;
    let current = null; // { text, links, signals, score }
    const fields = {};

    function field(labelKey, input) {
        const wrap = el("label", "rp-field");
        const caption = el("span", "field-label", t(labelKey));
        caption.dataset.rpKey = labelKey;
        wrap.append(caption, input);
        return wrap;
    }

    function buildDialog() {
        dialog = el("dialog", "rp-dialog");
        dialog.setAttribute("aria-labelledby", "rpTitle");

        const head = el("div", "rp-head");
        const title = el("h3", null, "");
        title.id = "rpTitle";
        title.dataset.rpKey = "rpTitle";
        const close = el("button", "rp-x", "✕");
        close.type = "button";
        close.setAttribute("aria-label", "Close");
        close.addEventListener("click", closeReport);
        head.append(title, close);

        const intro = el("p", "muted");
        intro.dataset.rpKey = "rpIntro";

        fields.channel = el("select");
        fields.sender = el("input");
        fields.sender.type = "text";
        fields.sender.autocomplete = "off";
        fields.when = el("input");
        fields.when.type = "datetime-local";
        fields.lost = el("input");
        fields.lost.type = "checkbox";
        fields.amount = el("input");
        fields.amount.type = "number";
        fields.amount.min = "0";
        fields.amount.inputMode = "numeric";
        fields.name = el("input");
        fields.name.type = "text";
        fields.name.autocomplete = "name";
        fields.phone = el("input");
        fields.phone.type = "tel";
        fields.phone.autocomplete = "tel";

        const grid = el("div", "rp-grid");
        const lostRow = el("label", "rp-check");
        const lostText = el("span");
        lostText.dataset.rpKey = "rpLost";
        lostRow.append(fields.lost, lostText);
        const amountField = field("rpAmount", fields.amount);
        amountField.classList.add("rp-amount");
        grid.append(
            field("rpChannel", fields.channel), field("rpSender", fields.sender),
            field("rpWhen", fields.when), lostRow, amountField,
            field("rpName", fields.name), field("rpPhone", fields.phone)
        );
        const privacy = el("p", "rp-small");
        privacy.dataset.rpKey = "rpPrivacy";

        const previewTitle = el("h4", "result-subtitle");
        previewTitle.dataset.rpKey = "rpPreview";
        fields.preview = el("textarea", "rp-preview");
        fields.preview.rows = 12;
        fields.preview.spellcheck = false;

        const actions = el("div", "rp-actions");
        const copy = el("button", "primary-button");
        copy.type = "button";
        copy.dataset.rpKey = "rpCopy";
        copy.addEventListener("click", copyReport);
        const download = el("button", "secondary-button");
        download.type = "button";
        download.dataset.rpKey = "rpDownload";
        download.addEventListener("click", downloadReport);
        const call = el("a", "secondary-button rp-call");
        call.href = "tel:102";
        call.dataset.rpKey = "rpCall";
        actions.append(copy, download, call);

        const status = el("p", "rp-status");
        status.setAttribute("role", "status");
        fields.status = status;

        const stepsTitle = el("h4", "result-subtitle");
        stepsTitle.dataset.rpKey = "rpStepsTitle";
        const steps = el("ol", "steps-list rp-steps");
        ["rpStep1", "rpStep2", "rpStep3", "rpStep4"].forEach(key => {
            const li = el("li");
            li.dataset.rpKey = key;
            steps.append(li);
        });
        const note = el("p", "disclaimer");
        note.dataset.rpKey = "rpNote";

        const body = el("div", "rp-body");
        body.append(intro, grid, privacy, previewTitle, fields.preview, actions, status, stepsTitle, steps, note);
        dialog.append(head, body);
        document.body.append(dialog);

        // Любое изменение полей сразу обновляет текст заявления
        ["channel", "sender", "when", "lost", "amount", "name", "phone"].forEach(k => {
            fields[k].addEventListener("input", renderPreview);
            fields[k].addEventListener("change", renderPreview);
        });
        dialog.addEventListener("click", e => { if (e.target === dialog) closeReport(); });
        dialog.addEventListener("close", () => { current = null; });
    }

    function translateDialog() {
        dialog.querySelectorAll("[data-rp-key]").forEach(node => { node.textContent = t(node.dataset.rpKey); });
        fields.sender.placeholder = t("rpSenderPh");
        const selected = fields.channel.value;
        fields.channel.replaceChildren(...CHANNELS.map(ch => {
            const o = el("option", null, t("rpCh_" + ch));
            o.value = ch;
            return o;
        }));
        if (selected) fields.channel.value = selected;
    }

    function localNow() {
        const d = new Date();
        d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
        return d.toISOString().slice(0, 16);
    }

    function openReport(boxId) {
        if (!dialog) buildDialog();
        const src = SOURCES[boxId];
        const box = $(boxId);
        const text = src.text().trim();
        let links = src.links ? src.links() : "";
        if (!links && text && typeof analyzeMessageCore === "function") {
            links = analyzeMessageCore(text).urls.map(u => u.raw).join(", ");
        }
        current = { text, links, signals: signalsFrom(box), score: riskOf(box) };

        translateDialog();
        fields.channel.value = src.channel();
        fields.sender.value = (text.match(PHONE_RX) || text.match(HANDLE_RX) || [""])[0].trim();
        fields.when.value = localNow();
        fields.lost.checked = false;
        fields.amount.value = "";
        fields.status.textContent = "";
        renderPreview();

        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
    }

    function closeReport() {
        if (!dialog) return;
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
        current = null;
    }

    function formatWhen(value) {
        const d = value ? new Date(value) : new Date();
        const locale = language === "en" ? "en-GB" : "ru-RU";
        return d.toLocaleString(locale, { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    }

    function buildStatement() {
        const tt = (key, params) => t(key, params);
        const blank = t("rpBlank");
        const lines = [
            tt("rpDocTitle"), "",
            tt("rpDocTo"),
            tt("rpDocFrom", { name: fields.name.value.trim() || blank }),
            tt("rpDocPhone", { phone: fields.phone.value.trim() || blank }), "",
            tt("rpDocBody", {
                when: formatWhen(fields.when.value),
                channel: t("rpCh_" + fields.channel.value),
                sender: fields.sender.value.trim() || t("rpUnknown")
            })
        ];
        if (current.text) lines.push("", tt("rpDocText"), "«" + current.text + "»");
        if (current.links) lines.push("", tt("rpDocLinks", { links: current.links }));
        if (current.signals.length) {
            lines.push("", tt("rpDocSigns", { score: current.score }));
            current.signals.forEach(s => lines.push("— " + s));
        }
        const amount = Math.max(0, Number(fields.amount.value) || 0);
        lines.push("", fields.lost.checked
            ? tt("rpDocLost", { amount: amount ? Math.round(amount).toLocaleString("ru-RU").replace(/\s/g, " ") : "______" })
            : tt("rpDocNotLost"));
        lines.push("", tt("rpDocAsk"), "", tt("rpDocSign"));
        return lines.join("\n");
    }

    function renderPreview() {
        if (!current) return;
        dialog.querySelector(".rp-amount").classList.toggle("hidden", !fields.lost.checked);
        fields.preview.value = buildStatement();
    }

    async function copyReport() {
        const text = fields.preview.value;
        try {
            await navigator.clipboard.writeText(text);
            fields.status.textContent = "✓ " + t("rpCopied");
        } catch {
            fields.preview.focus();
            fields.preview.select();
            let ok = false;
            try { ok = document.execCommand("copy"); } catch { ok = false; }
            fields.status.textContent = ok ? "✓ " + t("rpCopied") : t("rpCopyFailed");
        }
    }

    function downloadReport() {
        // \r\n — чтобы файл правильно открывался в Блокноте Windows
        const blob = new Blob([String.fromCharCode(0xFEFF) + fields.preview.value.replace(/\n/g, "\r\n")], { type: "text/plain;charset=utf-8" });
        const link = el("a");
        link.href = URL.createObjectURL(blob);
        link.download = { ru: "zayavlenie-moshennichestvo.txt", tj: "ariza-qalloby.txt", en: "fraud-report.txt" }[language] || "fraud-report.txt";
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }

    window.addEventListener("cg:lang-change", () => {
        Object.keys(SOURCES).forEach(syncButton);
        if (dialog && current) {
            translateDialog();
            renderPreview();
        }
    });
})();

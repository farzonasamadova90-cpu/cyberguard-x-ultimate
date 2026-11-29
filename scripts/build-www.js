"use strict";

/* Собирает папку www/ только с файлами сайта — её Capacitor кладёт в Android-приложение.
   Запуск: npm run build  (или: node scripts/build-www.js)
   Без этого Capacitor копировал бы весь проект целиком, вместе с node_modules и android/. */

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const out = path.join(root, "www");

const FILES = [
    "index.html", "style.css", "manifest.json", "sw.js",
    "app.js", "guard-plus.js", "radar-v4.js", "wow-features.js",
    "wireless-lab.js", "trainer.js", "quality-lab.js", "report-police.js"
];
const FOLDERS = ["icons", "fonts"];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const file of FILES) {
    const from = path.join(root, file);
    if (!fs.existsSync(from)) {
        console.error("Нет файла: " + file);
        process.exit(1);
    }
    fs.copyFileSync(from, path.join(out, file));
}
for (const folder of FOLDERS) {
    fs.cpSync(path.join(root, folder), path.join(out, folder), { recursive: true });
}

console.log("Готово: www/ (" + FILES.length + " файлов + " + FOLDERS.join(", ") + ")");

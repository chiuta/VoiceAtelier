// VoiceAtelier — căutare în limbi: fără diacritice, toate cuvintele în orice ordine, o singură redesenare după pauza de tastare.
// Rulare: node tests/search.test.mjs   (Playwright; rețea blocată)
import {launch, check, summary} from "./_lib.mjs";
const {browser, page: p, st} = await launch({w: 1200, h: 900});
await p.waitForSelector("#langSearch", {state: "attached"});
await p.evaluate(() => { switchTab("languages"); });
await p.fill("#langSearch", "romana"); await p.waitForTimeout(300);
const txt1 = await p.evaluate(() => document.getElementById("langCount").textContent);
check("«romana» (fără diacritice) găsește limba română", /^\d+/.test(txt1) && !/^0\b/.test(txt1) && (await p.evaluate(() => /Romanian|română|romana/i.test(document.getElementById("langGrid").textContent))), txt1);
await p.fill("#langSearch", "ZZZZ nu exista"); await p.waitForTimeout(300);
check("fără potriviri: stare goală", await p.evaluate(() => !!document.querySelector("#langGrid .empty-state")));
await p.fill("#langSearch", "ROMANIAN ro-ro"); await p.waitForTimeout(300);
check("cuvinte multiple (orice ordine, majuscule)", await p.evaluate(() => document.querySelectorAll("#langGrid .lang-grid > *").length) >= 1);
await p.fill("#langSearch", "ro-ro romanian fr"); await p.waitForTimeout(300);
check("un cuvânt fără potrivire exclude rezultatul", await p.evaluate(() => !!document.querySelector("#langGrid .empty-state")));
await p.fill("#langSearch", "ceha"); await p.waitForTimeout(300);
check("«ceha» găsește „cehă” (nume localizat, diacritice ignorate)", await p.evaluate(() => !document.querySelector("#langGrid .empty-state")));
await p.fill("#langSearch", "");
await p.waitForTimeout(300);
await p.evaluate(() => { window.__r = 0; const o = window.renderLangGrid; window.renderLangGrid = function () { window.__r++; return o.apply(this, arguments); }; const i = document.getElementById("langSearch"); for (const v of ["g", "ge", "ger", "germ", "germa", "german"]) { i.value = v; i.dispatchEvent(new Event("input", {bubbles: true})); } });
await p.waitForTimeout(400);
const renders = await p.evaluate(() => window.__r);
check("6 apăsări rapide: o singură redesenare (debounce)", renders === 1, renders);
check("rezultatul final corespunde ultimului text", await p.evaluate(() => !document.querySelector("#langGrid .empty-state")));
check("0 erori / 0 rețea", st.errs.length === 0 && st.net.length === 0, st);
await browser.close(); summary();

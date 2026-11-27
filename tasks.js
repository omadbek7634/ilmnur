/* ILMNUR — daftar masalalari (yozib ishlanadi).
   type: "text" (so'z/ibora), "num" (raqam), "set" (mahsulotlar ro'yxati, tartibi muhim emas)
   accept — aniq to'g'ri variantlar; kw — ichida bo'lsa to'g'ri hisoblanadigan kalit so'zlar;
   wrong — { "xato javob": "nima uchun xato" }; generic — boshqa xato javoblar uchun izoh.
   Javoblar normallashtiriladi: kichik harf, bo'shliq, tinish belgilari, apostrof va pastki indekslar (₂) e'tiborga olinmaydi. */
window.ILMNUR.tasks = [
  { id: "t1", title: "Noma'lum eritmani lakmus bilan aniqlash",
    statement: "Noma'lum eritmaga ko'k lakmus qog'ozi botirildi — u qizil rangga o'tdi. Qizil lakmus esa rangini o'zgartirmadi. Eritma turini aniqlang.",
    steps: [
      { prompt: "1-qadam. Ko'k lakmusning qizarishi qaysi muhitga xos? (kislotali / ishqoriy / neytral)", c: "lakmus", type: "text",
        accept: ["kislotali", "kislota", "kislotalimuhit"], show: "kislotali",
        wrong: { "ishqoriy": "Ishqorda ko'k lakmus o'zgarmaydi — qizil lakmus ko'karadi.", "ishqor": "Ishqorda ko'k lakmus o'zgarmaydi — qizil lakmus ko'karadi.", "neytral": "Neytral eritmada ikkala lakmus ham o'zgarmaydi." },
        generic: "5.1-jadvalga qarang: ko'k lakmus qaysi eritmada qizaradi?" },
      { prompt: "2-qadam. Kislotali eritmada qizil lakmus qanday o'zgaradi?", c: "lakmus", type: "text",
        accept: ["o'zgarmaydi", "rangio'zgarmaydi"], kw: ["o'zgarmay"], show: "o'zgarmaydi",
        wrong: { "ko'k": "Qizil lakmus ishqorda ko'karadi. Kislotada o'zgarmaydi.", "qizar": "Kislotada ko'k lakmus qizaradi; qizil lakmus esa o'zgarmaydi." },
        generic: "Jadvalning «Kislota» qatoriga qarang: qizil lakmus o'zgaradimi?" },
      { prompt: "3-qadam. Shu eritmaning pH qiymati 7 ga nisbatan qanday? (kichik / katta / teng)", c: "ph_shkala", type: "text",
        accept: ["kichik", "7dankichik", "<7", "ph<7"], kw: ["kichik", "<7"], show: "7 dan kichik",
        wrong: { "katta": "pH 7 dan katta bo'lsa, eritma ishqoriy bo'ladi.", "teng": "pH = 7 neytral eritmaga xos.", ">7": "pH 7 dan katta — ishqoriy eritma." },
        generic: "Kislotali eritmalarda pH qiymati 7 dan kichik bo'ladi." }
    ], answer: "Eritma kislotali (pH < 7)." },

  { id: "t2", title: "Kislotaligini pH bo'yicha solishtirish",
    statement: "A eritmaning pH qiymati 2, D eritmaniki 4. A eritma D eritmadan necha marta kislotaliroq?",
    steps: [
      { prompt: "1-qadam. Qaysi eritma kislotaliroq? (A yoki D)", c: "ph_shkala", type: "text",
        accept: ["a", "aeritma", "a(ph2)", "ph2"], show: "A",
        wrong: { "d": "Kislotalik kuchli bo'lsa, pH kichik bo'ladi. pH 2 < 4.", "deritma": "Kislotalik kuchli bo'lsa, pH kichik bo'ladi.", "ph4": "Kislotalik kuchli bo'lsa, pH kichik bo'ladi." },
        generic: "pH qancha kichik bo'lsa, eritma shuncha kislotali." },
      { prompt: "2-qadam. pH qiymatlari orasidagi farq nechaga teng?", c: "ph_log", type: "num", answer: 2, generic: "4 − 2 ni hisoblang." },
      { prompt: "3-qadam. Har 1 pH birligi farqi 10 marta farqni bildiradi. 2 birlik farq necha marta?", c: "ph_log", type: "num", answer: 100,
        wrong: { 2: "Siz farqni (2) yozdingiz. Shkala logarifmik: 1 birlik = 10 marta, 2 birlik = 10 × 10.",
                 20: "10 × 2 emas. Har bir birlik uchun 10 ga ko'paytiriladi: 10 × 10 = 100.",
                 10: "10 marta — 1 birlik farqda. Bu yerda farq 2 birlik." },
        generic: "Har bir birlik uchun 10 ga ko'paytiring: 2 birlik uchun 10 × 10." }
    ], answer: "A eritma D eritmadan 100 marta kislotaliroq." },

  { id: "t3", title: "Neytrallanish: xlorid kislota + natriy gidroksid",
    statement: "Xlorid kislota eritmasiga natriy gidroksid eritmasi tomchilab qo'shiladi: HCl + NaOH → ?",
    steps: [
      { prompt: "1-qadam. Reagentlar qaysi sinflarga kiradi? (kislota va …)", c: "asos", type: "text",
        accept: ["kislotavaishqor", "kislotaishqor", "ishqorvakislota"], kw: ["ishqor"], show: "kislota va ishqor",
        wrong: { "metall": "NaOH metall emas, ishqor (asos).", "karbonat": "NaOH karbonat emas, ishqor (asos)." },
        generic: "NaOH — natriy gidroksid. Tarkibida metall va OH bor, suvda yaxshi eriydi — bu qaysi modda?" },
      { prompt: "2-qadam. Mahsulotlarni yozing (formula yoki nom bilan, + belgisi bilan ajrating)", c: "neytrallanish", type: "set",
        sets: [["nacl", "h2o"], ["natriyxlorid", "suv"], ["tuz", "suv"], ["natriyxlorid(tuz)", "suv"]], show: "NaCl + H₂O (natriy xlorid va suv)",
        wrong: { "nacl+h2": "Vodorod gazi neytrallanishda emas, kislota + metall reaksiyasida hosil bo'ladi.", "nacl+co2": "CO₂ kislota + karbonat reaksiyasida hosil bo'ladi." },
        generic: "Kislota + ishqor → tuz + suv. Tuz — natriy xlorid (NaCl)." },
      { prompt: "3-qadam. Boshlang'ich pH = 1. To'liq neytrallanganda pH nechaga teng?", c: "neytrallanish", type: "num", answer: 7,
        wrong: { 14: "14 — eng kuchli ishqoriy muhit. To'liq neytrallanganda eritma neytral bo'ladi.",
                 1: "pH 1 — boshlang'ich kislotali muhit; ishqor qo'shilgach pH ortadi.",
                 0: "pH ishqor qo'shilganda kamaymaydi, ortadi." },
        generic: "Neytral eritmaning pH qiymati nechaga teng?" },
      { prompt: "4-qadam. Neytral nuqtadan keyin ham ishqor qo'shilsa, eritma qanday bo'ladi?", c: "neytrallanish", type: "text",
        accept: ["ishqoriy", "ishqorli"], kw: ["ishqoriy"], show: "ishqoriy (pH > 7)",
        wrong: { "kislotali": "Kislota allaqachon neytrallangan; ortiqcha ishqor eritmani ishqoriy qiladi.", "neytral": "Ortiqcha ishqor eritmani ishqoriy qiladi." },
        generic: "Ortiqcha ishqor eritmani qanday qiladi?" }
    ], answer: "HCl + NaOH → NaCl + H₂O; pH 1 dan 7 gacha ortadi, ortiqcha ishqor → pH > 7." },

  { id: "t4", title: "Nitrat kislota va kalsiy karbonat",
    statement: "Suyultirilgan nitrat kislota kalsiy karbonat bilan reaksiyaga kirishdi: 2HNO₃ + CaCO₃ → Ca(NO₃)₂ + H₂O + ?  Gaz ajraldi.",
    steps: [
      { prompt: "1-qadam. Ajralgan gaz qaysi? (formula yoki nom)", c: "kislota_reaksiya", type: "text",
        accept: ["co2", "uglerodioksid", "uglerod(iv)oksid", "karbonatangidrid", "uglerodioksidgazi"], show: "CO₂ (uglerod dioksid)",
        wrong: { "h2": "Vodorod kislota + metall reaksiyasida hosil bo'ladi.", "vodorod": "Vodorod kislota + metall reaksiyasida hosil bo'ladi.", "o2": "Kislorod hosil bo'lmaydi." },
        generic: "Kislota + karbonat → tuz + suv + uglerod dioksid." },
      { prompt: "2-qadam. Bu gazni qaysi eritma yordamida aniqlaysiz?", c: "kislota_reaksiya", type: "text",
        accept: ["ohaklisuv", "kalsiygidroksid", "ca(oh)2"], kw: ["ohak", "ca(oh)2", "kalsiygidroksid"], show: "ohakli suv (kalsiy gidroksid eritmasi)",
        wrong: { "paq": "«Paq» etib yonish — vodorodni aniqlash usuli.", "chop": "Yondirilgan cho'p vodorodni aniqlash uchun ishlatiladi.", "indikator": "Indikator gazni emas, muhitni ko'rsatadi." },
        generic: "CO₂ qaysi eritmani loyqalantiradi?" },
      { prompt: "3-qadam. Natijada nima kuzatiladi?", c: "kislota_reaksiya", type: "text",
        accept: ["loyqalanadi"], kw: ["loyqa", "cho'kma", "chokma"], show: "eritma loyqalanadi, oq cho'kma hosil bo'ladi",
        wrong: { "paq": "«Paq» etish vodorodga xos." },
        generic: "CO₂ ohakli suvdan o'tkazilganda eritma qanday o'zgaradi?" }
    ], answer: "2HNO₃ + CaCO₃ → Ca(NO₃)₂ + H₂O + CO₂↑. CO₂ ohakli suvni loyqalantiradi (oq cho'kma)." },

  { id: "t5", title: "Kislota va metall: xlorid kislota + rux",
    statement: "Suyultirilgan xlorid kislotaga rux solindi: HCl + Zn → ?",
    steps: [
      { prompt: "1-qadam. Mahsulotlarni yozing (tuz va gaz; + bilan ajrating)", c: "kislota_reaksiya", type: "set",
        sets: [["zncl2", "h2"], ["ruxxlorid", "vodorod"], ["ruxxlorid", "h2"], ["zncl2", "vodorod"]], show: "ZnCl₂ + H₂ (rux xlorid va vodorod)",
        wrong: { "zncl2+h2o": "Suv kislota + ishqor reaksiyasida hosil bo'ladi.", "zncl2+co2": "CO₂ kislota + karbonat reaksiyasida hosil bo'ladi." },
        generic: "Kislota + metall → tuz + vodorod." },
      { prompt: "2-qadam. Vodorod gazini qanday aniqlash mumkin?", c: "kislota_reaksiya", type: "text",
        accept: ["yondirilganchopyaqinlashtirilsa"], kw: ["chop", "paq"], show: "yondirilgan cho'p yaqinlashtirilganda «paq» etadi",
        wrong: { "ohakli": "Ohakli suv CO₂ ni aniqlash uchun ishlatiladi.", "indikator": "Indikator gazni emas, muhitni ko'rsatadi." },
        generic: "Vodorod yondirilgan cho'p yaqinlashtirilganda qanday ovoz beradi?" }
    ], answer: "2HCl + Zn → ZnCl₂ + H₂↑. Vodorod yondirilgan cho'pda «paq» etadi." },

  { id: "t6", title: "pH 3 va pH 6 eritmalarni solishtirish",
    statement: "A eritmaning pH qiymati 3, B eritmaniki 6. Ularni solishtiring.",
    steps: [
      { prompt: "1-qadam. pH qiymatlari orasidagi farqni yozing.", c: "ph_log", type: "num", answer: 3, generic: "6 − 3 ni hisoblang." },
      { prompt: "2-qadam. A eritma B eritmadan necha marta kislotaliroq?", c: "ph_log", type: "num", answer: 1000,
        wrong: { 3: "Farqni (3) yozdingiz. Har bir birlik uchun 10 ga ko'paytiring: 10 × 10 × 10.",
                 30: "10 × 3 emas. 10 × 10 × 10 ni hisoblang.", 100: "100 — 2 birlik farqda. Bu yerda farq 3 birlik.", 10: "10 — 1 birlik farqda. Bu yerda 3 birlik." },
        generic: "3 birlik farq = 10 × 10 × 10." },
      { prompt: "3-qadam. Qaysi eritma kislotaliroq? (A yoki B)", c: "ph_shkala", type: "text",
        accept: ["a", "aeritma", "ph3"], show: "A",
        wrong: { "b": "pH qancha kichik bo'lsa, kislotalik shuncha kuchli. B ning pH i katta.", "beritma": "pH qancha kichik bo'lsa, kislotalik shuncha kuchli.", "ph6": "pH qancha kichik bo'lsa, kislotalik shuncha kuchli." },
        generic: "pH qiymati kichik bo'lgan eritma kislotaliroq." }
    ], answer: "A eritma B dan 1000 marta kislotaliroq (3 birlik farq = 10×10×10)." }
];

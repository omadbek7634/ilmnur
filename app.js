/* ILMNUR — kitob ko'rinishidagi interaktiv muhit. Serversiz va AI'siz: hamma narsa oldindan yozilgan kontent asosida ishlaydi. */
(function () {
  "use strict";
  const D = window.ILMNUR, M = window.ILMNUR_MARKS || {};
  const KEY = "ilmnur.kimyo7.v2";
  const SECTIONS = [[76, "5.1", "Kislotalar"], [80, "5.2", "Asoslar"], [83, "5.3", "Indikatorlar"], [85, "5.4", "pH ko'rsatkichi"], [88, "5.5", "Neytrallanish reaksiyasi"]];

  /* ---------- yordamchilar ---------- */
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in (attrs || {})) {
      const v = attrs[k];
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, "");
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    kids.flat(2).forEach(c => { if (c == null || c === false) return; e.append(c.nodeType ? c : document.createTextNode(c)); });
    return e;
  }
  const $ = id => document.getElementById(id);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pageOf = cid => (M[cid] && M[cid].page) || D.byId[cid].page;
  const lab = p => (p >= 110 ? p + 2 : p); // PDF faylda kitobning 110–111-betlari yo'q
  D.concepts.sort((a, b) => pageOf(a.id) - pageOf(b.id));
  D.tasks.forEach(t => { if (!t.ch) t.ch = 5; });
  D.tasks.sort((a, b) => a.ch - b.ch);
  const chTitle = n => { const c = D.chapters.find(x => x.n === n); return c ? `${n}-bob. ${c.title}` : n + "-bob"; };
  const chaps = () => D.chapters.filter(c => D.concepts.some(k => k.ch === c.n));

  const ICON = {
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 7h6"/></svg>',
    ques: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M5 20V11M12 20V4M19 20v-6"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11l3 3v13H5zM8 10h8M8 14h8"/></svg>'
  };
  const ico = n => h("span", { html: ICON[n], style: "display:contents" });

  /* ---------- saqlash ---------- */
  let mem = null;
  function load() {
    try { const r = localStorage.getItem(KEY); if (r) return Object.assign({ name: "", hist: {}, seen: {}, errors: [], scratch: {}, hintSeen: false, total: 0, right: 0 }, JSON.parse(r)); } catch (e) {}
    return mem || { name: "", hist: {}, seen: {}, errors: [], scratch: {}, hintSeen: false, total: 0, right: 0 };
  }
  let S = load();
  function save() { mem = S; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} cloudSave(); }

  /* ---- Telegram Mini App: foydalanuvchi ismi va natijalarni Telegram bulutida saqlash ---- */
  const TG = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData ? window.Telegram.WebApp : null;
  let cloudT = null;
  function cloudSave() {
    if (!TG || !TG.CloudStorage) return;
    clearTimeout(cloudT);
    cloudT = setTimeout(() => {
      try {
        const by = {};
        Object.keys(S.hist).forEach(id => { const c = D.byId[id]; if (c) (by[c.ch] || (by[c.ch] = {}))[id] = S.hist[id]; });
        Object.keys(by).forEach(ch => TG.CloudStorage.setItem("h" + ch, JSON.stringify(by[ch])));
        TG.CloudStorage.setItem("m", JSON.stringify({ n: S.name, t: S.total, r: S.right }));
      } catch (e) {}
    }, 1500);
  }
  function cloudLoad(done) {
    if (!TG || !TG.CloudStorage) return;
    TG.CloudStorage.getItems(["h1", "h2", "h3", "h4", "h5", "h6", "m"], (err, v) => {
      if (err || !v) return;
      let changed = false;
      try {
        if (v.m) { const m = JSON.parse(v.m); if (!S.name && m.n) { S.name = m.n; changed = true; } if ((m.t || 0) > S.total) { S.total = m.t; S.right = m.r; changed = true; } }
        ["h1", "h2", "h3", "h4", "h5", "h6"].forEach(k => { if (!v[k]) return; const o = JSON.parse(v[k]); Object.keys(o).forEach(id => { if (D.byId[id] && (!S.hist[id] || S.hist[id].length < o[id].length)) { S.hist[id] = o[id]; changed = true; } }); });
      } catch (e) {}
      if (changed) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} done && done(); }
    });
  }
  function record(cid, ok, qid, extra, noCount) {
    const a = S.hist[cid] || (S.hist[cid] = []);
    a.push(ok ? 1 : 0); if (a.length > 8) a.shift();
    if (qid) S.seen[qid] = (S.seen[qid] || 0) + 1;
    if (!noCount) { S.total++; if (ok) S.right++; }
    if (!ok && !noCount) { S.errors.push(Object.assign({ c: cid, q: qid || null, t: Date.now() }, extra || {})); if (S.errors.length > 300) S.errors.shift(); }
    save();
  }
  function mastery(cid) { const a = S.hist[cid]; return a && a.length ? a.reduce((x, y) => x + y, 0) / a.length : null; }
  function level(cid) {
    const m = mastery(cid); if (m === null) return 0;
    if (m >= 0.8 && S.hist[cid].length >= 3) return 3;
    return m >= 0.5 ? 2 : 1;
  }
  const LVL = ["Yangi", "Zaif", "O'rganilmoqda", "Mustahkam"];

  /* ---------- holat ---------- */
  const st = { page: D.book.firstPage, cid: null, mark: null, sheet: null, back: null, quiz: null, task: null, run: null, teacher: [], dock: false, draw: {}, handTab: "text" };

  /* ================= KITOB ================= */
  function renderBook() {
    const img = $("pageimg"), want = `pages/p${st.page}.jpg`;
    if (!img.getAttribute("src") || img.getAttribute("src") !== want) img.setAttribute("src", want);
    img.alt = `Darslik, ${lab(st.page)}-bet`;
    $("pno").textContent = `${lab(st.page)}-bet`;
    $("prev").disabled = st.page <= D.book.firstPage;
    $("next").disabled = st.page >= D.book.lastPage;
    const ov = $("overlay"); ov.innerHTML = "";
    // marker
    let first = null;
    const m = st.mark && M[st.mark];
    if (m && m.page === st.page) {
      // marker atrofini qoraytirish: faqat belgilangan joy yorug' qoladi
      let holes;
      if (m.kind === "hl") {
        const x0 = Math.min(...m.rects.map(r => r[0])), y0 = Math.min(...m.rects.map(r => r[1]));
        const x1 = Math.max(...m.rects.map(r => r[0] + r[2])), y1 = Math.max(...m.rects.map(r => r[1] + r[3]));
        holes = [[x0 - 1.2, y0 - 0.9, x1 - x0 + 2.4, y1 - y0 + 1.8]];
      } else holes = m.rects.map(r => [r[0] - 0.6, r[1] - 0.5, r[2] + 1.2, r[3] + 1]);
      ov.insertAdjacentHTML("beforeend", `<svg class="dim" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><mask id="spot"><rect width="100" height="100" fill="#fff"/>${holes.map(r => `<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="1" ry="0.7" fill="#000"/>`).join("")}</mask></defs><rect width="100" height="100" fill="rgba(25,18,6,.3)" mask="url(#spot)"/></svg>`);
      m.rects.forEach(r => {
        const pos = `left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%`;
        ov.append(h("div", { class: "hw" + (m.kind === "hl" ? "" : " hwb"), style: pos }));
        const el = h("div", { class: m.kind === "hl" ? "hl" : "hbox", style: pos });
        ov.append(el); if (!first) first = el;
      });
    }
    // har sahifada bitta tushuntirish tugmasi (doim bir joyda)
    const pc = pageConcepts(st.page);
    if (pc.list.length) {
      const lv = Math.min(...pc.list.map(c => level(c.id) || 0));
      ov.append(h("button", { class: `lamp l${lv}${st.cid && pc.list.some(c => c.id === st.cid) && $("panel").classList.contains("show") ? " on" : ""}`, "aria-label": "Tushuntirish: shu sahifa mavzulari", onclick: () => openConcept(pc.list[0].id, true) },
        ico("bulb"), h("span", { class: "tip" }, pc.fb ? "Oldingi mavzu tushuntirishi" : `Tushuntirish (${pc.list.length} mavzu)`)));
    }
    if (first) setTimeout(() => first.scrollIntoView({ block: "center", behavior: "smooth" }), document.body.classList.contains("pshow") ? 380 : 60);
    renderSticky();
  }

  /* ---- stol ustidagi "Eslab ko'ring" yopishqoq qog'ozi: faol eslash ---- */
  /* "Esingizdami?" — faol eslash kartasi (stol ustida va menyudan ochiladi) */
  function recallPool() {
    if (st.recallAll) return D.questions;
    const here = D.concepts.filter(c => pageOf(c.id) === st.page);
    let pool = here.length ? D.questions.filter(q => here.some(c => c.id === q.c)) : [];
    if (!pool.length) { const prev = D.concepts.filter(c => pageOf(c.id) <= st.page).pop(); pool = prev ? D.questions.filter(q => q.c === prev.id) : D.questions; }
    return pool;
  }
  function noteCard(rerender) {
    const key = st.recallAll ? "all" : st.page;
    if (st.sKey !== key) { st.sKey = key; st.sIdx = Math.floor(Math.random() * 500); st.sShow = false; }
    const pool = recallPool(), q = pool[st.sIdx % pool.length], right = q.options.find(o => o.ok);
    if (q._rk !== st.sIdx) { q._ro = shuffle(q.options); q._rk = st.sIdx; }
    const strong = D.concepts.filter(c => level(c.id) === 3).length, n = D.concepts.length;
    const rate = ok => { record(q.c, ok, q.id); st.sIdx++; st.sShow = false; renderBook(); rerender(); };
    return h("div", { class: "note" },
      h("h4", null, "✎ Esingizdami?"), h("p", { class: "q" }, q.text), q.img ? h("img", { class: "qimg", src: q.img, alt: "Savol rasmi" }) : null,
      h("ul", { class: "nopts" }, q._ro.map((o, i) => h("li", { class: st.sShow && o.ok ? "ok" : "" }, h("b", null, "ABCD"[i] + ") "), o.t, st.sShow && o.ok ? " ✔" : ""))),
      st.sShow ? h("div", { class: "a" }, h("b", null, "To'g'ri javob: "), right.t, q.expl ? h("div", { style: "margin-top:4px" }, q.expl) : null) : null,
      st.sShow ? h("div", null, h("span", { class: "small" }, "O'zingiz qanday javob berdingiz?"), h("br"),
        h("button", { onclick: () => rate(true) }, "✔ Bildim"), h("button", { class: "g", onclick: () => rate(false) }, "✘ Bilmadim"))
      : h("div", null, h("button", { onclick: () => { st.sShow = true; rerender(); } }, "Javobni ko'rish"),
        h("button", { class: "g", onclick: () => { st.sIdx++; st.sShow = false; rerender(); } }, "Boshqa savol")),
      h("div", { class: "scope" }, h("button", { class: st.recallAll ? "" : "on", onclick: () => { st.recallAll = false; rerender(); } }, "Shu sahifa"), h("button", { class: st.recallAll ? "on" : "", onclick: () => { st.recallAll = true; rerender(); } }, "Butun kitob")),
      h("div", { class: "pg" }, `Kitob: ${strong} / ${n} mavzu mustahkam`, h("div", { class: "bar" }, h("i", { style: `width:${strong / n * 100}%` }))));
  }
  function renderSticky() { const el = $("sticky"); el.innerHTML = ""; el.append(noteCard(renderSticky)); }
  function sRecall(sh) {
    sh.append(...head("Esingizdami?", h("span", null, "Bilimingizni ", h("em", null, "mustahkamlang")), "Savolga avval o'zingiz javob bering, so'ng javobni ko'ring va «Bildim» yoki «Bilmadim» ni tanlang — natija bilimingizga qo'shiladi."),
      h("div", { class: "recallwrap" }, noteCard(() => renderSheet(false))));
  }
  function pageConcepts(p) {
    let list = D.concepts.filter(c => pageOf(c.id) === p);
    if (list.length) return { list, fb: false };
    for (let k = p - 1; k >= D.book.firstPage; k--) { list = D.concepts.filter(c => pageOf(c.id) === k); if (list.length) return { list, fb: true }; }
    return { list: [], fb: false };
  }
  function turn(d) {
    const p = Math.max(D.book.firstPage, Math.min(D.book.lastPage, st.page + d)); if (p === st.page) return;
    st.page = p; st.mark = null; st.cid = null; closePanel(); hideBanner(); st.back = null; renderBook(); window.scrollTo({ top: 0 });
  }
  function goPage(p) { st.page = p; st.mark = null; st.cid = null; closePanel(); hideBanner(); closeSheet(); renderBook(); window.scrollTo({ top: 0 }); }

  /* ---- tushuntirish paneli ---- */
  function openConcept(cid, stay) {
    st.cid = cid; st.mark = cid; if (!stay) st.page = pageOf(cid); hideBanner();
    renderPanel(); $("panel").classList.add("show"); document.body.classList.add("pshow"); renderBook();
  }
  function hidePanel() { $("panel").classList.remove("show", "big"); document.body.classList.remove("pshow"); }
  function closePanel() {
    const was = $("panel").classList.contains("show"); hidePanel(); st.cid = null;
    if (was && !$("banner").classList.contains("show")) st.mark = null;
    renderBook();
  }
  function renderPanel() {
    const c = D.byId[st.cid], p = $("panel"); if (!c) return; p.innerHTML = "";
    const L = level(c.id), nq = D.questions.filter(q => q.c === c.id).length, pc = pageConcepts(st.page);
    const big = p.classList.contains("big");
    p.append(
      h("div", { class: "phead" }, h("div", { class: "psec" }, `${c.section} · ${lab(pageOf(c.id))}-bet`), h("h3", null, c.title),
        h("button", { class: "exp", "aria-label": "Kattalashtirish", onclick: () => { p.classList.toggle("big"); renderPanel(); } }, big ? "⤡" : "⤢"),
        h("button", { class: "xbtn", "aria-label": "Yopish", onclick: closePanel }, ico("close"))),
      h("div", { class: "pbody" },
        pc.list.length > 1 || pc.fb ? h("div", { class: "chips" }, pc.fb ? h("span", { class: "chipnote" }, "Oldingi sahifa mavzulari:") : null,
          pc.list.map(k => h("button", { class: "mchip" + (k.id === c.id ? " on" : ""), onclick: () => { openConcept(k.id, pageOf(k.id) !== st.page ? false : true); } }, k.title))) : null,
        h("p", { class: "lead" }, c.note),
        h("ol", { class: "steps" }, c.steps.map(s => h("li", null, s))),
        h("div", { class: "remember" }, h("div", { class: "tag", html: ICON.bulb.replace(/#fff/g, "#4a3a00") + "<span>Esda tuting</span>" }), c.remember),
        h("div", { class: "actions" },
          h("button", { class: "btn", onclick: () => { closePanel(); startQuiz({ concept: c.id }); } }, `Savollar (${nq})`),
          pageOf(c.id) !== st.page ? h("button", { class: "btn ghost", onclick: () => openConcept(c.id) }, "Kitobda ko'rish") : null,
          h("button", { class: "btn ghost", onclick: closePanel }, "Yopish")),
        h("p", { style: "margin-top:14px" }, h("span", { class: "chip s" + L }, "Bilim darajasi: " + LVL[L]))));
  }

  /* ---- marker banneri ---- */
  function showBanner(cid, back) {
    const c = D.byId[cid], b = $("banner"); b.innerHTML = "";
    [h("div", { class: "bt" }, h("b", null, "Qayta o'qing: "), c.title, " — ", lab(pageOf(cid)) + "-bet"),
      h("button", { onclick: () => { hideBanner(); openConcept(cid); } }, "Izoh"),
      back ? h("button", { class: "pri", onclick: () => { hideBanner(); st.mark = null; renderBook(); back(); } }, "Savolga qaytish") : null,
      h("button", { "aria-label": "Markerni o'chirish", onclick: () => { hideBanner(); st.mark = null; renderBook(); } }, "✕")].filter(Boolean).forEach(x => b.append(x));
    requestAnimationFrame(() => b.classList.add("show"));
  }
  function hideBanner() { $("banner").classList.remove("show"); }
  function showInBook(cid, back) {
    closeSheet(); st.cid = null; st.mark = cid; st.page = pageOf(cid); hidePanel();
    renderBook(); showBanner(cid, back);
  }

  /* ================= ASBOBLAR TUGMASI ================= */
  const DOCK = [["pages", "Sahifalar", "book", "#6b7fd6"], ["quiz", "Savollar", "ques", "#f08a24"], ["recall", "Esingizdami?", "note", "#e6a800"], ["notebook", "Daftar", "pencil", "#2c6fb7"], ["progress", "Mening bilimim", "chart", "#2fa35a"], ["teacher", "O'qituvchi", "user", "#8a5fc7"]];
  function renderDock() {
    $("fab").innerHTML = ICON.grid; $("fab").onclick = () => { st.dock = !st.dock; $("dock").classList.toggle("open", st.dock); document.body.classList.toggle("dockopen", st.dock); $("fab").innerHTML = st.dock ? ICON.close : ICON.grid; };
    const m = $("dockmenu"); m.innerHTML = "";
    DOCK.slice().reverse().forEach(([k, t, i, col]) => m.append(h("button", { class: "ditem", onclick: () => openSheet(k) }, h("i", { style: `background:${col}`, html: ICON[i] }), t)));
  }
  function collapseDock() { st.dock = false; $("dock").classList.remove("open"); document.body.classList.remove("dockopen"); $("fab").innerHTML = ICON.grid; }

  /* ================= VARAQLAR ================= */
  function openSheet(k) { st.sheet = k; collapseDock(); $("sheetback").classList.add("show"); document.body.classList.add("sheeted"); document.body.style.overflow = "hidden"; $("sheetback").scrollTop = 0; renderSheet(); }
  function closeSheet() { st.sheet = null; $("sheetback").classList.remove("show"); document.body.classList.remove("sheeted"); document.body.style.overflow = ""; }
  function renderSheet(keepScroll) {
    const sb = $("sheetback"), top = sb.scrollTop, sh = $("sheet"); sh.innerHTML = "";
    if (!sh._patched) { const ap = sh.append.bind(sh); sh.append = (...a) => ap(...a.flat(2).filter(x => x != null && x !== false)); sh._patched = true; }
    sh.append(h("button", { class: "xbtn", "aria-label": "Yopish", onclick: closeSheet }, ico("close")));
    ({ pages: sPages, recall: sRecall, quiz: sQuiz, notebook: sNotebook, progress: sProgress, teacher: sTeacher })[st.sheet](sh);
    sb.scrollTop = keepScroll === false ? 0 : top;
  }
  const head = (kick, title, sub) => [h("div", { class: "kicker" }, h("i"), kick), h("h2", null, title), sub ? h("p", { class: "sub" }, sub) : null];

  /* ---- sahifalar (mundarija) ---- */
  function sPages(sh) {
    sh.append(...head("Mundarija", h("span", null, "Kimyo, ", h("em", null, "7-sinf")), "Bo'lim va sahifani tanlang."));
    const toc = D.toc;
    D.chapters.forEach(ch => {
      sh.append(h("div", { class: "sechead" }, `${ch.n}-bob. ${ch.title}`));
      const list = h("div", { class: "rowlist" });
      toc.forEach((t, i) => {
        if (t[3] !== ch.n) return;
        const next = toc[i + 1] ? toc[i + 1][0] : D.book.lastPage + 1;
        const cs = D.concepts.filter(c => pageOf(c.id) >= t[0] && pageOf(c.id) < next);
        list.append(h("button", { class: "ritem", onclick: () => goPage(t[0]) }, h("b", null, t[1] === "T" ? "Lug'at" : t[1]), h("span", { style: "font-size:14px" }, t[2]),
          h("small", null, `${lab(t[0])}-bet${cs.length ? " · " + cs.length + " mavzu" : ""}`)));
      });
      sh.append(list);
    });
  }

  /* ---- savollar ---- */
  function pickPractice(n) {
    const w = cid => { const m = mastery(cid); return m === null ? 0.6 : 1 - m; };
    const sc = shuffle(D.questions).map(q => ({ q, s: w(q.c) * 10 - (S.seen[q.id] || 0) * 2 + Math.random() })).sort((a, b) => b.s - a.s);
    const cnt = {}, out = [];
    for (const x of sc) { if ((cnt[x.q.c] || 0) >= 3) continue; cnt[x.q.c] = (cnt[x.q.c] || 0) + 1; out.push(x.q); if (out.length >= n) break; }
    return out;
  }
  function startQuiz(opt) {
    let list, title;
    if (opt.concept) { list = shuffle(D.questions.filter(q => q.c === opt.concept)); title = D.byId[opt.concept].title; }
    else if (opt.hard) { const pool = D.questions.filter(q => q.lvl >= 3 && (!opt.chapter || D.byId[q.c].ch === opt.chapter)); list = shuffle(pool); if (!opt.chapter) list = list.slice(0, 15); title = opt.chapter ? chTitle(opt.chapter) + " — imtihon darajasi" : "Imtihon darajasi"; }
    else if (opt.chapter) { const ids = new Set(D.concepts.filter(c => c.ch === opt.chapter).map(c => c.id)); list = shuffle(D.questions.filter(q => ids.has(q.c))); title = chTitle(opt.chapter) + " — to'liq test"; }
    else if (opt.practice) { list = pickPractice(8); title = "Individual mashq"; }
    else { list = shuffle(D.questions.filter(q => q.lvl >= 2)).slice(0, 10); title = "Tezkor test"; }
    list.forEach(q => delete q._o);
    st.quiz = { title, list, i: 0, ans: null, res: [], chapter: opt.chapter || null };
    openSheet("quiz"); renderSheet(false);
  }
  const qtab = t => h("div", { class: "tab", html: ICON.ques.replace(/#fff/g, "#4a3a00") + `<span>${t}</span>` });
  function sQuiz(sh) {
    const Z = st.quiz;
    if (!Z) {
      const weak = D.concepts.filter(c => level(c.id) === 1);
      sh.append(...head("Savollar va testlar", h("span", null, "O'zingizni ", h("em", null, "sinab ko'ring")), `${D.questions.length} ta savol, 3 daraja. Xato qilsangiz — nima yetishmayotganini aytamiz va kitobdagi joyni belgilaymiz.`),
        h("div", { class: "menu" },
          h("button", { class: "mcard", onclick: () => startQuiz({}) }, h("i", { style: "background:#f08a24", html: ICON.ques }), h("div", null, h("b", null, "Tezkor test"), h("span", null, "Butun bobdan 10 ta aralash savol"))),
          h("button", { class: "mcard", onclick: () => startQuiz({ practice: true }) }, h("i", { style: "background:#2fa35a", html: ICON.chart }),
            h("div", null, h("b", null, "Individual mashq"), h("span", null, weak.length ? "Xatolaringizga mos: " + weak.slice(0, 2).map(c => c.title).join(", ") : "Kam o'rganilgan mavzulardan 8 ta savol")))),
        h("div", { class: "sechead" }, "Imtihon darajasi (murakkab, rasmli va hisobli savollar)"),
        h("div", { class: "rowlist" }, [h("button", { class: "ritem", onclick: () => startQuiz({ hard: true }) }, h("b", null, "Aralash"), "15 ta murakkab savol", h("small", null, D.questions.filter(q => q.lvl >= 3).length + " savoldan"))].concat(
          chaps().map(c => h("button", { class: "ritem", onclick: () => startQuiz({ hard: true, chapter: c.n }) }, h("b", null, c.n + "-bob"), c.title, h("small", null, D.questions.filter(q => q.lvl >= 3 && D.byId[q.c].ch === c.n).length + " savol"))))),
        h("div", { class: "sechead" }, "Bob testlari (bobdagi barcha savollar)"),
        h("div", { class: "rowlist" }, chaps().map(c => h("button", { class: "ritem", onclick: () => startQuiz({ chapter: c.n }) }, h("b", null, c.n + "-bob"), c.title,
          h("small", null, D.questions.filter(q => D.byId[q.c].ch === c.n).length + " savol")))),
        ...chaps().map(c => [h("div", { class: "sechead" }, "Mavzu bo'yicha — " + chTitle(c.n)),
          h("div", { class: "rowlist" }, D.concepts.filter(k => k.ch === c.n).map(k => h("button", { class: "ritem", onclick: () => startQuiz({ concept: k.id }) },
            h("span", { class: "dot s" + level(k.id) }), k.title, h("small", null, `${k.section} · ${D.questions.filter(q => q.c === k.id).length} savol`))))]));
      return;
    }
    if (Z.i >= Z.list.length) return quizEnd(sh);
    const q = Z.list[Z.i]; if (!q._o) q._o = shuffle(q.options); const a = Z.ans;
    sh.append(h("div", { class: "kicker" }, h("i"), Z.title), h("div", { class: "prog" }, h("i", { style: `width:${(Z.i / Z.list.length) * 100}%` })),
      h("div", { class: "sub", style: "margin:0" }, `${Z.i + 1} / ${Z.list.length} · ${["", "1-daraja", "2-daraja", "3-daraja"][q.lvl]}`),
      h("div", { class: "qbox" }, qtab("Savol"), h("p", { class: "qtext" }, q.text), q.img ? h("img", { class: "qimg", src: q.img, alt: "Savol rasmi" }) : null,
        h("div", { class: "opts" }, q._o.map((o, i) => {
          let cls = "opt"; if (a) { if (o.ok) cls += " ok"; else if (a === o) cls += " bad"; }
          return h("button", { class: cls, disabled: !!a, onclick: () => answerQ(q, o) }, h("span", { class: "n" }, i + 1), o.t);
        }))),
      a ? quizFb(q, a) : null);
  }
  function answerQ(q, o) {
    const Z = st.quiz; Z.ans = o; const cid = o.ok ? q.c : o.c;
    record(cid, o.ok, q.id, o.ok ? null : { opt: o.t });
    if (!o.ok && cid !== q.c) record(q.c, false, null, null, true);
    Z.res.push({ q, ok: o.ok, cid }); renderSheet();
  }
  function backToSheet(k) { return () => { openSheet(k); renderSheet(); }; }
  function quizFb(q, a) {
    const Z = st.quiz, box = h("div", { class: "fb " + (a.ok ? "ok" : "bad") });
    if (a.ok) box.append(h("b", null, "To'g'ri! "), q.expl || "");
    else {
      const c = D.byId[a.c], right = q.options.find(o => o.ok);
      box.append(h("b", null, "Noto'g'ri. "), a.why || "",
        h("p", null, h("b", null, "Yetishmayotgan bilim: "), c.title, ` (${c.section}, ${lab(pageOf(c.id))}-bet)`),
        h("p", { class: "small" }, "To'g'ri javob: ", h("b", null, right.t)),
        h("button", { class: "btn red", onclick: () => showInBook(a.c, backToSheet("quiz")) }, "Kitobda shu joyni ko'rish"));
    }
    return h("div", null, box, h("button", { class: "btn", onclick: () => { Z.i++; Z.ans = null; renderSheet(); } }, Z.i + 1 >= Z.list.length ? "Natijani ko'rish" : "Keyingi savol →"));
  }
  function chapterBar(n) {
    const cs = D.concepts.filter(c => c.ch === n), st3 = cs.filter(c => level(c.id) === 3).length;
    return h("div", { style: "margin-top:14px" }, h("b", null, n + "-bob o'zlashtirilishi: " + st3 + " / " + cs.length + " mavzu mustahkam"), h("div", { class: "prog" }, h("i", { style: "width:" + (st3 / cs.length * 100) + "%" })));
  }
  function quizEnd(sh) {
    const Z = st.quiz, ok = Z.res.filter(r => r.ok).length, miss = {};
    Z.res.filter(r => !r.ok).forEach(r => miss[r.cid] = (miss[r.cid] || 0) + 1);
    const ids = Object.keys(miss);
    sh.append(...head("Natija", h("span", null, `${ok} / ${Z.res.length} `, h("em", null, ok === Z.res.length ? "— a'lo!" : "to'g'ri")), ids.length ? "Quyidagi joylarni qayta o'qib chiqing:" : "Hamma javob to'g'ri."),
      ids.length ? h("div", { class: "rowlist" }, ids.map(id => h("button", { class: "ritem", onclick: () => showInBook(id, backToSheet("quiz")) }, h("span", { class: "dot s1" }), D.byId[id].title, h("small", null, `${lab(pageOf(id))}-bet · ${miss[id]} xato`)))) : null,
      Z.chapter ? chapterBar(Z.chapter) : null,
      h("div", { class: "actions", style: "margin-top:16px" },
        Z.res.some(r => !r.ok) ? h("button", { class: "btn red", onclick: () => { const L = Z.res.filter(r => !r.ok).map(r => r.q); L.forEach(q => delete q._o); st.quiz = { title: "Xatolar ustida ishlash", list: shuffle(L), i: 0, ans: null, res: [], chapter: Z.chapter }; renderSheet(false); } }, "Xatolarni qayta ishlash") : null,
        h("button", { class: "btn", onclick: () => startQuiz({ practice: true }) }, "Individual mashq"),
        h("button", { class: "btn ghost", onclick: () => { st.quiz = null; renderSheet(); } }, "Boshqa test")));
  }

  /* ---- daftar ---- */
  const SUB = "₀₁₂₃₄₅₆₇₈₉";
  function norm(s) {
    return String(s).toLowerCase().replace(/[₀-₉]/g, c => SUB.indexOf(c)).replace(/[ʻʼ’‘`´']/g, "").replace(/→|->|=>/g, ">").replace(/[\s.,;:!?«»"]/g, "");
  }
  function checkStep(s, raw) {
    raw = String(raw).trim(); if (!raw) return null;
    if (s.type === "num") {
      const v = parseFloat(raw.replace(",", ".")); if (isNaN(v)) return { ok: false, msg: "Raqam yozing.", c: s.c };
      if (v === s.answer) return { ok: true };
      return { ok: false, msg: (s.wrong && s.wrong[v]) || s.generic || "Bu javob to'g'ri emas.", c: s.c };
    }
    if (s.type === "set") {
      const key = arr => arr.map(norm).filter(Boolean).sort().join("+");
      const mine = key(raw.split(/\+|,|;|\bva\b/i));
      if (s.sets.some(a => key(a) === mine)) return { ok: true };
      for (const k in (s.wrong || {})) if (key(k.split("+")) === mine) return { ok: false, msg: s.wrong[k], c: s.c };
      return { ok: false, msg: s.generic || "Bu javob to'g'ri emas.", c: s.c };
    }
    const n = norm(raw);
    if ((s.accept || []).map(norm).includes(n)) return { ok: true };
    for (const k in (s.wrong || {})) { const kk = norm(k); if (n === kk || (kk.length > 3 && n.includes(kk))) return { ok: false, msg: s.wrong[k], c: s.c }; }
    if ((s.kw || []).some(k => n.includes(norm(k)))) return { ok: true };
    return { ok: false, msg: s.generic || "Bu javob to'g'ri emas.", c: s.c };
  }
  function sNotebook(sh) {
    if (!st.task) {
      sh.append(...head("Raqamli daftar", h("span", null, "Masala va ", h("em", null, "misollar")), "Yechimni o'zingiz yozing. Har bir qadam tekshiriladi; xato bo'lsa, aynan qaysi qadamda adashganingiz va kitobning qaysi joyini o'qish kerakligi ko'rsatiladi."),
        ...D.chapters.filter(c => D.tasks.some(t => t.ch === c.n)).map(c => [h("div", { class: "sechead" }, chTitle(c.n)),
          h("div", { class: "menu" }, D.tasks.filter(t => t.ch === c.n).map((t, i) => h("button", { class: "mcard", onclick: () => { st.task = t; st.run = { i: 0, wrong: {}, first: {}, fb: null, hint: {} }; renderSheet(false); } },
            h("i", { style: "background:#2c6fb7", html: ICON.pencil }), h("div", null, h("b", null, `${i + 1}. ${t.title}`), h("span", null, `${t.steps.length} qadam`)))))]));
      return;
    }
    const t = st.task, R = st.run;
    const nb = h("div", { class: "nb" }, h("h3", null, t.title), h("p", { class: "statement" }, t.statement));
    t.steps.forEach((s, i) => {
      if (i > R.i) return;
      const el = h("div", { class: "step" }, h("div", { class: "pr" }, s.prompt));
      if (i < R.i) el.append(h("div", { class: "done" }, "✔ ", s.type === "num" ? String(s.answer) : s.show));
      else {
        const inp = h("input", { type: s.type === "num" ? "text" : "text", inputmode: s.type === "num" ? "decimal" : "text", autocomplete: "off", placeholder: s.type === "num" ? "javob (raqam)" : "javobingizni yozing…", "aria-label": "Javob" });
        const go = () => submitStep(s, i, inp.value);
        inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
        el.append(h("div", { class: "ans" }, inp, h("button", { class: "btn", onclick: go }, "Tekshirish"), h("button", { class: "btn ghost", onclick: () => { R.hint[i] = 1; renderSheet(); } }, "Maslahat")));
        if (R.hint[i]) el.append(h("div", { class: "err", style: "background:var(--teal-l);border-color:var(--teal)" }, "Shu qadam uchun kitobdan qayta o'qing: ", h("b", null, D.byId[s.c].title), " ", h("button", { class: "lnk", onclick: () => showInBook(s.c, backToSheet("notebook")) }, "Kitobda ko'rish")));
        if (R.fb && R.fb.i === i) el.append(h("div", { class: "err" }, h("b", null, "Xato shu qadamda. "), R.fb.msg, h("div", { style: "margin-top:6px" }, h("b", null, "Yetishmayotgan bilim: "), D.byId[R.fb.c].title, " ",
          h("button", { class: "lnk", onclick: () => showInBook(R.fb.c, backToSheet("notebook")) }, "Kitobda shu joyni ko'rish"))));
        setTimeout(() => { const x = document.querySelector(".ans input"); if (x && !R.focused) { x.focus(); } }, 30);
      }
      nb.append(el);
    });
    if (R.i >= t.steps.length) {
      const w = Object.keys(R.wrong).length;
      nb.append(h("div", { class: "fb ok" }, h("b", null, "Yechim: "), t.answer, h("p", { class: "small" }, w ? `${w} qadamda birinchi urinishda adashdingiz.` : "Hamma qadam birinchi urinishda to'g'ri!")));
    }
    sh.append(h("div", { class: "kicker" }, h("i"), "Raqamli daftar"), nb, handBox(t.id),
      h("div", { class: "actions", style: "margin-top:14px" },
        h("button", { class: "btn ghost", onclick: () => { st.task = null; renderSheet(false); } }, "← Masalalar ro'yxati"),
        R.i >= t.steps.length ? h("button", { class: "btn", onclick: () => { const k = D.tasks.indexOf(t) + 1; if (k < D.tasks.length) { st.task = D.tasks[k]; st.run = { i: 0, wrong: {}, first: {}, fb: null, hint: {} }; renderSheet(false); } else { st.task = null; renderSheet(false); } } }, "Keyingi masala →") : null));
  }
  function submitStep(s, i, raw) {
    const R = st.run, r = checkStep(s, raw); if (!r) return;
    if (r.ok) { if (!R.first[i]) { R.first[i] = 1; record(s.c, true, null); } R.i++; R.fb = null; }
    else { if (!R.first[i]) { R.first[i] = 1; R.wrong[i] = 1; record(r.c, false, null, { task: st.task.id, step: i + 1 }); } R.fb = { i, msg: r.msg, c: r.c }; }
    renderSheet();
  }
  /* qoralama: yozuv + qo'lda chizma */
  function handBox(tid) {
    const wrap = h("div", { class: "hand" });
    const tabs = h("div", { class: "tabs2" },
      h("button", { class: st.handTab === "text" ? "on" : "", onclick: () => { st.handTab = "text"; renderSheet(); } }, "Qoralama (yozuv)"),
      h("button", { class: st.handTab === "draw" ? "on" : "", onclick: () => { st.handTab = "draw"; renderSheet(); } }, "Qo'lda yozish / chizish"));
    wrap.append(tabs);
    if (st.handTab === "text") {
      const ta = h("textarea", { placeholder: "Bu yerga yechim yoki hisob-kitoblarni erkin yozing (masalan: 4 − 2 = 2; 10 × 10 = 100)…", "aria-label": "Qoralama" });
      ta.value = S.scratch[tid] || ""; ta.addEventListener("input", () => { S.scratch[tid] = ta.value; save(); }); wrap.append(ta);
    } else {
      const cv = h("canvas", { width: 800, height: 260 }); const ctx = cv.getContext("2d");
      if (st.draw[tid]) { const im = new Image(); im.onload = () => ctx.drawImage(im, 0, 0); im.src = st.draw[tid]; }
      ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.strokeStyle = "#1c4e8c"; let on = false;
      const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
      cv.addEventListener("pointerdown", e => { on = true; cv.setPointerCapture(e.pointerId); const [x, y] = pos(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + .1, y + .1); ctx.stroke(); });
      cv.addEventListener("pointermove", e => { if (!on) return; const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); });
      const end = () => { if (on) { on = false; st.draw[tid] = cv.toDataURL(); } };
      cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
      wrap.append(cv, h("div", { class: "actions", style: "margin-top:6px" }, h("button", { class: "btn ghost", onclick: () => { st.draw[tid] = null; renderSheet(); } }, "Tozalash"),
        h("span", { class: "small", style: "color:var(--muted);align-self:center" }, "Sichqoncha, barmoq yoki stilus bilan yozing.")));
    }
    return wrap;
  }

  /* ---- mening bilimim ---- */
  function ring(p, size, stroke, color) {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return h("div", { html: `<svg viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(0,0,0,.09)" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" ${p <= 0 ? 'opacity="0"' : ""}/></svg>` , style: "position:absolute;inset:0" });
  }
  const LCOL = ["#b9b09a", "#e0574c", "#e8a317", "#2fa35a"];
  function sProgress(sh) {
    const n = D.concepts.length, strong = D.concepts.filter(c => level(c.id) === 3).length, weak = D.concepts.filter(c => level(c.id) === 1);
    const pct = S.total ? Math.round(S.right / S.total * 100) : 0, p = strong / n;
    const nameIn = h("input", { type: "text", value: S.name || "", placeholder: "ismingiz", maxlength: 30, style: "border:2px solid var(--line);border-radius:8px;padding:6px 10px;font:inherit;width:190px", "aria-label": "O'quvchi ismi" });
    nameIn.addEventListener("input", () => { S.name = nameIn.value.trim(); save(); });
    sh.append(...head("Mening bilimim", h("span", null, "Bilim ", h("em", null, "kundaligi")), "Natijalar shu qurilmada saqlanadi. Daraja oxirgi javoblaringizga qarab hisoblanadi."),
      h("div", { class: "hero" },
        h("div", { class: "ring" }, ring(p, 120, 12, "#1b8a9b"), h("div", { class: "num" }, `${strong}/${n}`)),
        h("div", null, h("h3", { style: "margin:0 0 4px;font-size:20px" }, strong === n ? "Kitob to'liq o'zlashtirildi!" : `${strong} ta tushuncha mustahkam`),
          h("p", { style: "margin:0 0 10px;color:var(--muted)" }, weak.length ? `Qayta o'qish tavsiya etiladi: ${weak.length} ta tushuncha` : "Davom eting — savollar va masalalar bilan mustahkamlang."),
          h("div", { class: "stats" },
            h("div", { class: "stat" }, h("b", null, S.total), h("span", null, "javoblar")),
            h("div", { class: "stat" }, h("b", { style: "color:var(--ok)" }, pct + "%"), h("span", null, "to'g'ri")),
            h("div", { class: "stat" }, h("b", { style: "color:var(--bad)" }, S.total - S.right), h("span", null, "xato")),
            h("div", { class: "stat" }, h("b", null, weak.length), h("span", null, "zaif joy"))))));
    chaps().forEach(ch => {
      const cs = D.concepts.filter(c => c.ch === ch.n), st3 = cs.filter(c => level(c.id) === 3).length;
      sh.append(h("div", { class: "sechead" }, `${chTitle(ch.n)} · ${st3}/${cs.length}`), h("div", { class: "cgrid" }, cs.map(c => {
        const m = mastery(c.id), L = level(c.id);
        return h("div", { class: "ccard s" + L },
          h("div", { class: "mini" }, ring(m === null ? 0 : m, 54, 6, LCOL[L]), h("span", null, m === null ? "—" : Math.round(m * 100) + "%")),
          h("div", null, h("b", null, c.title), h("small", null, `${c.section} · ${lab(pageOf(c.id))}-bet · ${LVL[L]}`),
            h("div", { class: "row2" }, h("button", { class: "lnk", onclick: () => showInBook(c.id, backToSheet("progress")) }, "Kitobda"), h("button", { class: "lnk", onclick: () => startQuiz({ concept: c.id }) }, "Mashq"))));
      })));
    });
    const errs = S.errors.slice(-6).reverse();
    if (errs.length) sh.append(h("div", { class: "sechead" }, "So'nggi xatolar"), h("div", { class: "hist" }, errs.map(e => h("div", null, h("span", null, D.byId[e.c] ? D.byId[e.c].title : e.c), h("small", null, new Date(e.t).toLocaleDateString("uz"))))));
    sh.append(h("div", { class: "actions", style: "margin-top:18px;align-items:center" }, h("span", { class: "small" }, "O'quvchi: "), nameIn,
      h("button", { class: "btn", onclick: () => startQuiz({ practice: true }) }, weak.length ? "Zaif joylar bo'yicha mashq" : "Individual mashq"),
      h("button", { class: "btn ghost", onclick: sendResults }, "Natijani o'qituvchiga yuborish"),
      h("button", { class: "btn ghost", onclick: () => { if (confirm("Barcha natijalar o'chiriladi. Davom etasizmi?")) { S = Object.assign(load(), { hist: {}, seen: {}, errors: [], total: 0, right: 0 }); save(); renderSheet(); renderBook(); } } }, "Tozalash")));
  }
  /* natijani qisqa kod sifatida yuborish (Telegram va h.k. orqali) */
  function makeCode() {
    const d = { n: S.name, d: new Date().toISOString().slice(0, 10), h: S.hist, t: S.total, r: S.right };
    return "ILMNUR1:" + btoa(unescape(encodeURIComponent(JSON.stringify(d))));
  }
  function parseCode(c) { try { return JSON.parse(decodeURIComponent(escape(atob(c.replace(/^ILMNUR1:/, ""))))); } catch (e) { return null; } }
  async function sendResults() {
    if (!S.name) { alert("Avval pastdagi maydonga ismingizni yozing."); return; }
    const text = "ILMNUR natijam (" + S.name + "):\n" + makeCode();
    if (TG && TG.openTelegramLink) { TG.openTelegramLink("https://t.me/share/url?url=" + encodeURIComponent("https://omadbek7634.github.io/ilmnur/") + "&text=" + encodeURIComponent(text)); return; }
    if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
    try { await navigator.clipboard.writeText(text); alert("Natija nusxalandi. Uni o'qituvchiga Telegram yoki boshqa chat orqali yuboring."); }
    catch (e) { prompt("Bu matnni nusxalab o'qituvchiga yuboring:", text); }
  }
  /* ---- o'qituvchi ---- */
  const TKEY = "ilmnur.teacher.v1";
  function loadT() { try { return JSON.parse(localStorage.getItem(TKEY) || "[]"); } catch (e) { return []; } }
  function saveT() { try { localStorage.setItem(TKEY, JSON.stringify(st.teacher)); } catch (e) {} }
  function sTeacher(sh) {
    const T = st.teacher, ta = h("textarea", { placeholder: "O'quvchilardan kelgan matnlarni shu yerga qo'ying (bir nechtasini ketma-ket qo'yish mumkin)…", rows: 4, style: "width:100%;border:2px solid var(--line);border-radius:10px;padding:8px;font:inherit;font-size:14px" });
    const msg = h("p", { class: "small", style: "min-height:18px;margin:6px 0 0" });
    sh.append(...head("O'qituvchi", h("span", null, "Sinf bo'yicha ", h("em", null, "natijalar")), "O'quvchi «Mening bilimim» → «Natijani o'qituvchiga yuborish» ni bosadi va chiqqan matnni Telegram orqali sizga yuboradi. Siz kelgan matnlarni shu yerga qo'yasiz — qaysi mavzuda xato ko'pligi ko'rinadi."),
      h("div", { class: "filebox" }, ta, h("div", { class: "actions", style: "margin-top:8px" }, h("button", { class: "btn", onclick: () => {
        const found = (ta.value.match(/ILMNUR1:[A-Za-z0-9+\/=]+/g) || []).map(parseCode).filter(x => x && x.n && x.h);
        if (!found.length) { msg.textContent = "Bunday natija topilmadi. Matnni to'liq nusxalang."; return; }
        found.forEach(f => { const k = T.findIndex(x => x.n === f.n); if (k >= 0) T[k] = f; else T.push(f); });
        saveT(); ta.value = ""; renderSheet();
      } }, "Qo'shish")), msg));
    if (!T.length) return;
    const rows = D.concepts.map(c => {
      let ok = 0, tot = 0, who = 0;
      T.forEach(s => { const a = s.h[c.id]; if (a && a.length) { who++; tot += a.length; ok += a.reduce((x, y) => x + y, 0); } });
      return { c, who, err: tot ? 1 - ok / tot : null };
    }).filter(r => r.err !== null).sort((a, b) => b.err - a.err).slice(0, 15);
    sh.append(h("div", { class: "sechead" }, T.length + " ta o'quvchi · eng ko'p xato qilingan mavzular"),
      rows.length ? h("table", { class: "tcards" }, h("thead", null, h("tr", null, h("th", null, "Mavzu"), h("th", null, "Kitobda"), h("th", null, "Xato"))),
        h("tbody", null, rows.map(r => h("tr", null, h("td", null, r.c.title), h("td", { "data-l": "Kitobda" }, r.c.section + " · " + lab(pageOf(r.c.id)) + "-bet"),
          h("td", { "data-l": "Xato" }, h("span", { class: "pill " + (r.err >= .5 ? "hi" : r.err >= .25 ? "mid" : "lo") }, Math.round(r.err * 100) + "% (" + r.who + " ta)")))))) : h("p", { class: "sub" }, "Hozircha javoblar yo'q."),
      h("div", { class: "sechead" }, "O'quvchilar"),
      h("table", { class: "tcards" }, h("thead", null, h("tr", null, h("th", null, "Ism"), h("th", null, "To'g'ri"), h("th", null, "Mustahkam"), h("th", null, ""))),
        h("tbody", null, T.map(s => {
          const lv = c => { const a = s.h[c.id]; if (!a || !a.length) return 0; const m = a.reduce((x, y) => x + y, 0) / a.length; return m >= .8 && a.length >= 3 ? 3 : m >= .5 ? 2 : 1; };
          return h("tr", null, h("td", null, s.n), h("td", { "data-l": "To'g'ri javoblar" }, s.t ? Math.round(s.r / s.t * 100) + "% (" + s.t + ")" : "—"), h("td", { "data-l": "Mustahkam mavzu" }, D.concepts.filter(c => lv(c) === 3).length + " / " + D.concepts.length),
            h("td", null, h("button", { class: "lnk", onclick: () => { st.teacher = T.filter(x => x !== s); saveT(); renderSheet(); } }, "o'chirish")));
        }))),
      h("div", { class: "actions", style: "margin-top:12px" }, h("button", { class: "btn ghost", onclick: () => { if (confirm("Barcha o'quvchi natijalari o'chiriladi. Davom etasizmi?")) { st.teacher = []; saveT(); renderSheet(); } } }, "Hammasini tozalash")));
  }

  /* ================= BOSHLASH ================= */
  $("prev").innerHTML = ICON.left; $("next").innerHTML = ICON.right;
  $("dockdim").addEventListener("click", collapseDock);
  $("prev").onclick = () => turn(-1); $("next").onclick = () => turn(1);
  $("pageimg").addEventListener("click", () => { if (st.mark) { st.mark = null; hideBanner(); renderBook(); } }); // sahifani bossangiz marker o'chadi
  $("sheetback").addEventListener("mousedown", e => { if (e.target === $("sheetback")) closeSheet(); });
  document.addEventListener("keydown", e => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (e.key === "Escape") { if (st.sheet) closeSheet(); else closePanel(); return; }
    if (tag === "input" || tag === "textarea" || st.sheet) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") turn(1);
    if (e.key === "ArrowLeft" || e.key === "PageUp") turn(-1);
  });
  let tx = null;
  document.addEventListener("touchstart", e => { tx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  document.addEventListener("touchend", e => { if (tx == null || st.sheet) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 90) turn(dx < 0 ? 1 : -1); tx = null; }, { passive: true });

  st.teacher = loadT();
  if (TG) {
    try {
      // kompyuterda Telegram oynasini butun ekranga ochish
      const desk = ["tdesktop", "macos", "weba", "webk", "unknown"].includes(TG.platform);
      if (desk && TG.isVersionAtLeast && TG.isVersionAtLeast("8.0") && TG.requestFullscreen && !TG.isFullscreen) TG.requestFullscreen();
      const insets = () => { const t = (TG.safeAreaInset || {}).top || 0, c = (TG.contentSafeAreaInset || {}).top || 0; document.documentElement.style.setProperty("--tgtop", (TG.isFullscreen ? t + c : 0) + "px"); };
      insets(); ["fullscreenChanged", "safeAreaChanged", "contentSafeAreaChanged"].forEach(ev => TG.onEvent && TG.onEvent(ev, insets));
    } catch (e) {}
    try { TG.ready(); TG.expand(); if (TG.setHeaderColor) TG.setHeaderColor("#cfe3dc"); if (TG.setBackgroundColor) TG.setBackgroundColor("#cfe3dc"); } catch (e) {}
    const u = TG.initDataUnsafe && TG.initDataUnsafe.user;
    if (!S.name && u) { S.name = [u.first_name, u.last_name].filter(Boolean).join(" "); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
    cloudLoad(() => { renderBook(); if (st.sheet) renderSheet(); });
  }
  renderDock(); renderBook();
  // havola orqali ochish: #c=ph_log (tushuncha), #sheet=progress, #p=85 (sahifa), #mark=lakmus (marker)
  (function () {
    const q = new URLSearchParams(location.hash.slice(1));
    if (q.get("p")) goPage(+q.get("p"));
    if (q.get("mark") && D.byId[q.get("mark")]) showInBook(q.get("mark"), null);
    if (q.get("c") && D.byId[q.get("c")]) openConcept(q.get("c"));
    if (q.get("sheet") && ["pages", "recall", "quiz", "notebook", "progress", "teacher"].includes(q.get("sheet"))) openSheet(q.get("sheet"));
    if (q.get("task") && D.tasks[+q.get("task")]) { st.task = D.tasks[+q.get("task")]; st.run = { i: +(q.get("step") || 0), wrong: {}, first: {}, fb: null, hint: {} }; openSheet("notebook"); }
    if (q.get("quiz")) startQuiz({ concept: q.get("quiz") });
    if (q.get("hard")) startQuiz({ hard: true, chapter: +q.get("hard") || undefined });
    if (q.get("hint") === "0") S.hintSeen = true;
  })();
  if (!S.hintSeen) {
    const hint = $("hint");
    hint.append(h("span", null, "Sahifa chetidagi ", h("b", { style: "color:#ffb340" }, "💡 tugma"), " — mavzu tushuntirishi. Pastdagi ", h("b", null, "☰"), " — savollar, daftar va natijalar. Varaq o'tkazish: ← →"),
      h("button", { onclick: () => { hint.classList.remove("show"); S.hintSeen = true; save(); } }, "Tushunarli"));
    setTimeout(() => hint.classList.add("show"), 700);
  }
})();

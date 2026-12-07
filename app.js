/* SNBT Quest 2027 v7 — 600 Soal · 7 Subtes Lengkap, Acak Anti-Hafalan, Trik Cepat & Skor IRT Detail */
(function () {
  "use strict";

  const STORAGE_KEY = "snbt_quest_v9_state";
  const ACTIVE_KEY = "snbt_quest_v9_active";

  const ICONS = {
    logo: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    learn: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="10 8 16 12 10 16 10 8" fill="currentColor"/></svg>',
    timer: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/></svg>',
    repeat: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    shuffle: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    chart: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><rect x="7" y="10" width="3" height="7" rx="1"/><rect x="12" y="6" width="3" height="11" rx="1"/><rect x="17" y="13" width="3" height="4" rx="1"/></svg>',
    book: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8z"/></svg>',
    flame: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.5 3.5-2.5 5.5-2.5 9a4.5 4.5 0 0 0 9 0c0-3-2-5.5-3.5-7 .2 1.8-.8 3-2 3.5C13 5.5 12.8 3.5 12 2z"/></svg>',
    zap: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    sun: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2"/></svg>',
    moon: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>',
    play: '<svg class="ico ico-xl" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg>',
    check: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    flag: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
    grid: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    heart: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5A5.5 5.5 0 0 1 7.5 3c1.74 0 3.41.81 4.5 2.09A6 6 0 0 1 16.5 3 5.5 5.5 0 0 1 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    trophy: '<svg class="ico ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4a2 2 0 0 1 0-4h2"/><path d="M18 9h2a2 2 0 0 0 0-4h-2"/><path d="M4 22h16"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    target: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    download: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    upload: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    trash: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
    arrowRight: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    arrowLeft: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>'
  };

  let MATERI = null;
  let SOAL = null;
  let PTN = null;
  let state = null;
  let ui = {
    tab: "learn",
    subtestId: "PU",
    phase: "all",
    openNode: null,
    theme: "light",
    session: null,
    summary: null,
    reviewFilter: "all",
    showNavDrawer: false,
    modal: null,
    obIntensity: 2,
    obSubtest: "PU",
    ptnFilter: "ALL",
    ptnQuery: "",
    ptnSimScore: ""
  };
  let timerInterval = null;

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function defaultState() {
    return {
      schemaVersion: "7.0.0",
      onboarded: false,
      dailyTargetPacks: 2,
      xp: 0,
      streak: 0,
      lastActiveDate: null,
      dailyPacksDone: { date: todayStr(), count: 0 },
      completedNodes: {},
      seenIds: {},
      wrongBank: [],
      topicStats: {},
      history: [],
      tryoutHistory: [],
      targetPtns: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const s = Object.assign(defaultState(), JSON.parse(raw));
      if (!s.dailyPacksDone || s.dailyPacksDone.date !== todayStr()) {
        s.dailyPacksDone = { date: todayStr(), count: 0 };
      }
      if (!s.seenIds || typeof s.seenIds !== "object") s.seenIds = {};
      if (!Array.isArray(s.tryoutHistory)) s.tryoutHistory = [];
      if (!Array.isArray(s.targetPtns)) s.targetPtns = [];
      return s;
    } catch (_) { return defaultState(); }
  }

  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {} }
  function saveActive() {
    try {
      if (ui.session) localStorage.setItem(ACTIVE_KEY, JSON.stringify(ui.session));
      else localStorage.removeItem(ACTIVE_KEY);
    } catch (_) {}
  }
  function getActive() { try { const r = localStorage.getItem(ACTIVE_KEY); return r ? JSON.parse(r) : null; } catch (_) { return null; } }

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function showToast(msg) {
    const old = document.querySelector(".toast");
    if (old) old.remove();
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `${ICONS.check}<span>${esc(msg)}</span>`;
    document.body.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.remove(); }, 2800);
  }

  function bumpStreak() {
    const today = todayStr();
    if (state.lastActiveDate === today) return;
    if (state.lastActiveDate) {
      const diff = Math.round((new Date(today + "T00:00:00") - new Date(state.lastActiveDate + "T00:00:00")) / 86400000);
      state.streak = diff === 1 ? state.streak + 1 : 1;
    } else {
      state.streak = 1;
    }
    state.lastActiveDate = today;
  }

  function getScoreCategory(irt) {
    if (irt >= 800) return { label: "Top Tier PTN", cls: "top", desc: "Sangat siap bersaing di jurusan favorit nasional." };
    if (irt >= 700) return { label: "Sangat Kuat", cls: "top", desc: "Peluang besar lolos PTN unggulan, pertahankan konsistensi." };
    if (irt >= 600) return { label: "Kompetitif", cls: "mid", desc: "Fondasi bagus; genjot soal Tantangan Sulit untuk tembus 700+." };
    if (irt >= 500) return { label: "Cukup", cls: "low", desc: "Perbanyak latihan soal Sedang & review Trik Cepat di Bank Salah." };
    return { label: "Perlu Fondasi", cls: "low", desc: "Fokus kuasai konsep dasar di Panduan & Latihan Santai dulu." };
  }

  function prepareOptionShuffle(q) {
    const clone = JSON.parse(JSON.stringify(q));
    if (clone.type === "mcq" && Array.isArray(clone.options) && clone.options.length > 1) {
      const pairs = clone.options.map((text, idx) => ({ text, isAns: idx === clone.correctIndex }));
      const sh = shuffle(pairs);
      clone.options = sh.map(p => p.text);
      clone.correctIndex = sh.findIndex(p => p.isAns);
    }
    return clone;
  }

  function orderDuolingoStyle(rawQs, subtestId) {
    const diffRank = { mudah: 1, sedang: 2, sulit: 3 };
    if (subtestId === "PBM" || subtestId === "LBI" || subtestId === "LBE") {
      const groups = new Map();
      rawQs.forEach(q => {
        const g = q.passageGroup || q.id;
        if (!groups.has(g)) groups.set(g, []);
        groups.get(g).push(prepareOptionShuffle(q));
      });
      const groupList = Array.from(groups.values()).map(list => {
        const avg = list.reduce((acc, x) => acc + (diffRank[x.difficulty] || 2), 0) / list.length;
        return { avg, list };
      });
      groupList.sort((a, b) => a.avg - b.avg);
      return groupList.flatMap(g => g.list);
    }
    const easy = shuffle(rawQs.filter(q => q.difficulty === "mudah")).map(prepareOptionShuffle);
    const med = shuffle(rawQs.filter(q => q.difficulty === "sedang")).map(prepareOptionShuffle);
    const hard = shuffle(rawQs.filter(q => q.difficulty === "sulit")).map(prepareOptionShuffle);
    return [...easy, ...med, ...hard];
  }

  // Helper evaluasi peluang PTN 2026 berdasarkan skor (memperhitungkan min-max Excel @TakanashiKim)
  function evalPtnChance(score, item) {
    if (score == null || isNaN(score) || score <= 0) return { label: "Belum ada skor", cls: "mid", diff: 0 };
    if (score >= item.max) return { label: "Peluang Aman", cls: "safe", diff: Math.round((score - item.max) * 10) / 10 };
    if (score >= item.min) return { label: "Kompetitif", cls: "mid", diff: Math.round((score - item.min) * 10) / 10 };
    const need = Math.ceil(item.min - score);
    return { label: `Naikkan +${need} poin`, cls: "low", diff: -need };
  }

  function getActiveUserScore() {
    if (ui.ptnSimScore !== "" && !isNaN(Number(ui.ptnSimScore)) && Number(ui.ptnSimScore) >= 200) {
      return Math.min(1000, Number(ui.ptnSimScore));
    }
    const th = state.tryoutHistory || [];
    if (th.length) return Math.max(...th.map(t => t.irt));
    const h = state.history || [];
    if (h.length) return h[0].irt;
    return null;
  }

  // Smart Randomized Draw: Always fresh random set prioritizing unseen questions (with optional 3-phase filter)!
  function drawRandomizedSet(subtestId, count, phaseFilter) {
    const pf = phaseFilter || "all";
    const pool = SOAL.questions.filter(q => q.subtestId === subtestId && (pf === "all" || q.phase === pf));
    if (!pool.length) return [];
    const seen = state.seenIds || {};

    if (subtestId === "PBM" || subtestId === "LBI" || subtestId === "LBE") {
      const gMap = new Map();
      pool.forEach(q => {
        const g = q.passageGroup || q.id;
        if (!gMap.has(g)) gMap.set(g, []);
        gMap.get(g).push(q);
      });
      const allGroups = Array.from(gMap.values());
      const unseenGroups = shuffle(allGroups.filter(grp => grp.some(q => !seen[q.id])));
      const seenGroups = shuffle(allGroups.filter(grp => grp.every(q => seen[q.id])));
      const orderedGroups = [...unseenGroups, ...seenGroups];
      const picked = [];
      for (let i = 0; i < orderedGroups.length && picked.length < count; i++) {
        const grp = orderedGroups[i];
        for (let j = 0; j < grp.length && picked.length < count; j++) {
          picked.push(grp[j]);
        }
      }
      return orderDuolingoStyle(picked, subtestId);
    }

    // Balanced difficulty targets (approx 33% mudah, 40% sedang, 27% sulit)
    const targetEasy = Math.round(count * 0.33);
    const targetMed = Math.round(count * 0.40);
    const targetHard = Math.max(0, count - targetEasy - targetMed);

    const pickFromTier = (tier, need) => {
      const tierPool = pool.filter(q => q.difficulty === tier);
      const unseen = shuffle(tierPool.filter(q => !seen[q.id]));
      const old = shuffle(tierPool.filter(q => seen[q.id]));
      return [...unseen, ...old].slice(0, need);
    };

    const chosen = [
      ...pickFromTier("mudah", targetEasy),
      ...pickFromTier("sedang", targetMed),
      ...pickFromTier("sulit", targetHard)
    ];

    // Fill if any tier had fewer than needed
    if (chosen.length < count) {
      const usedIds = new Set(chosen.map(q => q.id));
      const rest = shuffle(pool.filter(q => !usedIds.has(q.id)));
      chosen.push(...rest.slice(0, count - chosen.length));
    }
    return orderDuolingoStyle(chosen.slice(0, count), subtestId);
  }

  function getSubtestCoverage(subtestId, phaseFilter) {
    const pf = phaseFilter || "all";
    const pool = SOAL.questions.filter(q => q.subtestId === subtestId && (pf === "all" || q.phase === pf));
    const seen = state.seenIds || {};
    const done = pool.filter(q => seen[q.id]).length;
    return { done, total: pool.length, pct: pool.length ? Math.round((done / pool.length) * 100) : 0 };
  }

  function startSession(opts) {
    stopTimer();
    const ordered = opts.keepOrder ? opts.questions : orderDuolingoStyle(opts.questions, opts.subtestId);
    if (!ordered.length) { showToast("Belum ada soal untuk sesi ini."); return; }
    ui.session = {
      mode: opts.mode, // practice | quiz | cbt | tryout | wrong
      nodeKey: opts.nodeKey || null,
      subtestId: opts.subtestId || "MIX",
      title: opts.title,
      tryoutType: opts.tryoutType || null,
      questions: ordered,
      index: 0,
      answers: {},
      flagged: {},
      hearts: opts.mode === "quiz" ? 5 : null,
      xpEarned: 0,
      wrongStreak: 0,
      isRedemption: false,
      redemptionIds: [],
      durationSec: opts.durationSec || 0,
      remainingSec: opts.durationSec || 0,
      elapsedSec: 0,
      sections: opts.sections || null,
      sectionIndex: 0
    };
    ui.summary = null;
    ui.openNode = null;
    ui.showNavDrawer = false;
    saveActive();
    startTimer();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startTryout(fullMode) {
    const blocks = MATERI.subtests.map(st => {
      const count = fullMode ? Math.min(st.officialQuestionCount || 20, st.poolCount) : 5;
      const picked = drawRandomizedSet(st.id, count, "all");
      const mins = fullMode ? st.officialDurationMinutes : 5;
      return { subtestId: st.id, name: st.name, count: picked.length, durationSec: mins * 60, questions: picked };
    });
    const totalQ = blocks.reduce((a, b) => a + b.count, 0);
    const first = blocks[0];
    startSession({
      mode: "tryout",
      tryoutType: fullMode ? "full" : "quick",
      subtestId: first.subtestId,
      title: fullMode ? `Tryout Penuh 7 Subtes (${totalQ} Soal)` : `Tryout Cepat 7 Subtes (${totalQ} Soal)`,
      questions: first.questions,
      keepOrder: true,
      durationSec: first.durationSec,
      sections: { blocks, results: [] }
    });
  }

  function stopTimer() { if (timerInterval) { clearInterval(timerInterval); timerInterval = null; } }
  function startTimer() {
    stopTimer();
    if (!ui.session) return;
    timerInterval = setInterval(() => {
      if (!ui.session) { stopTimer(); return; }
      ui.session.elapsedSec += 1;
      if (ui.session.durationSec > 0) {
        ui.session.remainingSec -= 1;
        const el = document.getElementById("timer-val");
        if (el) {
          el.textContent = formatTime(ui.session.remainingSec);
          if (ui.session.remainingSec <= 60) el.closest(".exam-chip").classList.add("warn");
        }
        if (ui.session.remainingSec <= 0) {
          stopTimer();
          showToast("Waktu habis! Jawaban otomatis dikumpulkan.");
          finishSession(true);
        }
      }
    }, 1000);
  }

  function evalAns(q, val) {
    if (val == null) return false;
    if (q.type === "short_answer") {
      const n = String(val).trim().toLowerCase().replace(/,/g, ".");
      return q.acceptedAnswers.some(a => String(a).trim().toLowerCase().replace(/,/g, ".") === n);
    }
    if (q.type === "table") {
      return Array.isArray(val) && val.length === q.rows.length && q.rows.every((r, i) => Number(val[i]) === Number(r.answer));
    }
    return Number(val) === Number(q.correctIndex);
  }

  function isFilled(q, val) {
    if (val == null) return false;
    if (q.type === "short_answer") return String(val).trim().length > 0;
    if (q.type === "table") return Array.isArray(val) && val.length === q.rows.length && val.every(v => v === 0 || v === 1);
    return typeof val === "number";
  }

  function checkCurrent() {
    const s = ui.session;
    const q = s.questions[s.index];
    const ans = s.answers[s.index];
    if (!ans || !isFilled(q, ans.value)) { showToast("Pilih atau isi jawabanmu dulu."); return; }
    const ok = evalAns(q, ans.value);
    ans.checked = true;
    ans.correct = ok;

    if (ok) {
      const w = (MATERI.xpWeights && MATERI.xpWeights[q.difficulty]) || 15;
      s.xpEarned += s.isRedemption ? Math.round(w / 2) : w;
      s.wrongStreak = 0;
      state.wrongBank = state.wrongBank.filter(id => id !== q.id);
    } else {
      s.wrongStreak += 1;
      if (!s.isRedemption && !s.redemptionIds.includes(q.id)) s.redemptionIds.push(q.id);
      if (!state.wrongBank.includes(q.id)) state.wrongBank.push(q.id);
      if (s.hearts !== null) s.hearts = Math.max(0, s.hearts - 1);

      if (s.mode === "practice" && !s.isRedemption && s.subtestId !== "PBM" && s.wrongStreak >= 2) {
        const nextIdx = s.index + 1;
        if (nextIdx < s.questions.length && s.questions[nextIdx].difficulty === "sulit") {
          const easierIdx = s.questions.findIndex((item, idx) => idx > nextIdx && item.difficulty !== "sulit");
          if (easierIdx > -1) {
            const tmp = s.questions[nextIdx];
            s.questions[nextIdx] = s.questions[easierIdx];
            s.questions[easierIdx] = tmp;
          }
        }
      }
    }
    if (!s.isRedemption) {
      state.seenIds[q.id] = true;
      const k = `${q.subtestId} · ${q.topic}`;
      if (!state.topicStats[k]) state.topicStats[k] = { correct: 0, total: 0 };
      state.topicStats[k].total += 1;
      if (ok) state.topicStats[k].correct += 1;
    }
    saveState();
    saveActive();
    render();
  }

  function nextOrFinish() {
    const s = ui.session;
    if (s.hearts !== null && s.hearts <= 0) { finishSession(false); return; }
    if (s.index < s.questions.length - 1) {
      s.index += 1;
      saveActive();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if ((s.mode === "practice" || s.mode === "quiz") && !s.isRedemption && s.redemptionIds.length > 0) {
      const redQs = s.redemptionIds.map(id => SOAL.questions.find(x => x.id === id)).filter(Boolean).map(prepareOptionShuffle);
      if (redQs.length) {
        s.mainSnap = { questions: s.questions, answers: s.answers, flagged: s.flagged };
        s.isRedemption = true;
        s.questions = redQs;
        s.index = 0;
        s.answers = {};
        s.flagged = {};
        showToast(`Ulasan Akhir Sesi: tebus ${redQs.length} soal yang tadi keliru.`);
        saveActive();
        render();
        return;
      }
    }
    finishSession(false);
  }

  function estimateIrt(details) {
    if (!details.length) return 200;
    const wMap = (MATERI && MATERI.irtWeights) || { mudah: 1.0, sedang: 1.4, sulit: 1.9 };
    let got = 0, max = 0;
    details.forEach(d => { const w = wMap[d.q.difficulty] || 1.2; max += w; if (d.ok) got += w; });
    return Math.round(200 + (got / max) * 800);
  }

  function computeDiffBreakdown(details) {
    const out = { mudah: { ok: 0, total: 0 }, sedang: { ok: 0, total: 0 }, sulit: { ok: 0, total: 0 } };
    details.forEach(d => {
      const k = d.q.difficulty || "sedang";
      if (!out[k]) out[k] = { ok: 0, total: 0 };
      out[k].total += 1;
      if (d.ok) out[k].ok += 1;
    });
    return out;
  }

  function finishSession(autoSub) {
    const s = ui.session;
    stopTimer();
    const mainQs = s.mainSnap ? s.mainSnap.questions : s.questions;
    const mainAns = s.mainSnap ? s.mainSnap.answers : s.answers;
    const mainFlg = s.mainSnap ? s.mainSnap.flagged : s.flagged;

    let okCount = 0;
    let xpCalc = s.xpEarned;
    const details = mainQs.map((q, idx) => {
      const a = mainAns[idx] || { value: null };
      const ok = evalAns(q, a.value);
      if (ok) okCount += 1;
      state.seenIds[q.id] = true;
      if (s.mode === "cbt" || s.mode === "tryout") {
        const w = (MATERI.xpWeights && MATERI.xpWeights[q.difficulty]) || 15;
        if (ok) { xpCalc += w; state.wrongBank = state.wrongBank.filter(id => id !== q.id); }
        else if (!state.wrongBank.includes(q.id)) state.wrongBank.push(q.id);
        const k = `${q.subtestId} · ${q.topic}`;
        if (!state.topicStats[k]) state.topicStats[k] = { correct: 0, total: 0 };
        state.topicStats[k].total += 1;
        if (ok) state.topicStats[k].correct += 1;
      }
      return { q, userValue: a.value, ok, flagged: !!mainFlg[idx] };
    });

    if (s.mode === "tryout" && s.sections) {
      const b = s.sections.blocks[s.sectionIndex];
      s.sections.results.push({ subtestId: b.subtestId, name: b.name, correct: okCount, total: mainQs.length, irt: estimateIrt(details), details });
      if (s.sectionIndex < s.sections.blocks.length - 1) {
        s.sectionIndex += 1;
        const nb = s.sections.blocks[s.sectionIndex];
        s.subtestId = nb.subtestId;
        s.questions = nb.questions;
        s.index = 0; s.answers = {}; s.flagged = {};
        s.durationSec = nb.durationSec; s.remainingSec = nb.durationSec;
        s.xpEarned = xpCalc;
        saveState(); saveActive();
        showToast(`Lanjut ke subtes berikutnya: ${nb.name}`);
        startTimer(); render(); window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    bumpStreak();
    state.xp += xpCalc;
    state.dailyPacksDone.count += 1;
    if (s.nodeKey) state.completedNodes[s.nodeKey] = true;

    const allDetails = (s.mode === "tryout" && s.sections) ? s.sections.results.flatMap(r => r.details) : details;
    const totalOk = allDetails.filter(d => d.ok).length;
    const totalQ = allDetails.length;
    const irt = estimateIrt(allDetails);
    const diffBreakdown = computeDiffBreakdown(allDetails);

    const histEntry = {
      date: new Date().toISOString(),
      title: s.title,
      mode: s.mode,
      subtestId: s.subtestId,
      correct: totalOk,
      total: totalQ,
      irt,
      xp: xpCalc
    };
    state.history.unshift(histEntry);
    if (state.history.length > 60) state.history = state.history.slice(0, 60);

    if (s.mode === "tryout" && s.sections) {
      const subScores = {};
      s.sections.results.forEach(r => { subScores[r.subtestId] = { irt: r.irt, correct: r.correct, total: r.total }; });
      state.tryoutHistory.unshift({
        date: histEntry.date,
        title: s.title,
        tryoutType: s.tryoutType || "quick",
        irt,
        correct: totalOk,
        total: totalQ,
        subScores
      });
      if (state.tryoutHistory.length > 30) state.tryoutHistory = state.tryoutHistory.slice(0, 30);
    }

    ui.summary = {
      title: s.title,
      mode: s.mode,
      subtestId: s.subtestId,
      tryoutType: s.tryoutType,
      correct: totalOk,
      total: totalQ,
      acc: totalQ ? Math.round((totalOk / totalQ) * 100) : 0,
      irt,
      xp: xpCalc,
      elapsedSec: s.elapsedSec,
      diffBreakdown,
      subtests: s.sections ? s.sections.results : null,
      details: allDetails
    };
    ui.session = null;
    ui.reviewFilter = "all";
    saveState(); saveActive();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== VIEWS ====================
  function renderOnboarding() {
    const intents = [
      { n: 1, title: "1 Jam / Hari", sub: "1 set (30 soal)" },
      { n: 2, title: "2 Jam / Hari", sub: "2 set (60 soal)" },
      { n: 3, title: "3 Jam / Hari", sub: "3 set (90 soal)" }
    ];
    return `
      <div class="onboard-wrap">
        <div class="onboard-card">
          <div class="onboard-badge">${ICONS.logo}<span>SNBT Quest 2027 · 600 Soal · 7 Subtes Lengkap Acak</span></div>
          <h1 class="onboard-title">Atur ritme belajarmu dulu</h1>
          <p class="onboard-sub">Tiap sesi menarik 30 soal acak baru (prioritas soal belum dikerjakan) lalu menyusunnya bertahap dari mudah ke sulit ala Duolingo.</p>

          <div class="choice-label">1. Intensitas Belajar Harian</div>
          <div class="choice-grid">
            ${intents.map(it => `
              <button class="choice-btn ${ui.obIntensity === it.n ? "active" : ""}" data-ob-int="${it.n}">
                <strong>${it.title}</strong><span>${it.sub}</span>
              </button>
            `).join("")}
          </div>

          <div class="choice-label">2. Mulai dari Subtes Mana?</div>
          <div class="choice-grid">
            ${MATERI.subtests.map(st => `
              <button class="choice-btn ${ui.obSubtest === st.id ? "active" : ""}" data-ob-sub="${st.id}">
                <strong>${st.code}</strong><span>${st.poolCount} Soal</span>
              </button>
            `).join("")}
          </div>

          <button class="btn btn-primary btn-full" id="btn-finish-ob"><span>Mulai Belajar Sekarang</span>${ICONS.arrowRight}</button>
        </div>
      </div>
    `;
  }

  function renderTopbar() {
    const navs = [
      { id: "learn", label: "Belajar", icon: ICONS.learn },
      { id: "tryout", label: "Tryout", icon: ICONS.timer },
      { id: "review", label: "Ulasan", icon: ICONS.repeat, badge: state.wrongBank.length },
      { id: "progress", label: "Progres", icon: ICONS.chart }
    ];
    return `
      <header class="topbar">
        <div class="topbar-inner">
          <button class="brand" data-nav="learn"><span class="brand-mark">${ICONS.logo}</span><span>SNBT Quest</span></button>
          <nav class="nav-links">
            ${navs.map(n => `
              <button class="nav-btn ${!ui.session && !ui.summary && ui.tab === n.id ? "active" : ""}" data-nav="${n.id}">
                ${n.icon}<span>${n.label}</span>${n.badge ? `<span class="nav-dot">${n.badge}</span>` : ""}
              </button>
            `).join("")}
          </nav>
          <div class="top-right">
            <div class="stat-chip streak" title="Streak">${ICONS.flame}<span>${state.streak}</span></div>
            <div class="stat-chip xp" title="XP">${ICONS.zap}<span>${state.xp}</span></div>
            <button class="icon-btn" id="btn-theme" title="Tema">${ui.theme === "dark" ? ICONS.sun : ICONS.moon}</button>
          </div>
        </div>
      </header>
      <nav class="mobile-nav">
        ${navs.map(n => `<button class="nav-btn ${!ui.session && !ui.summary && ui.tab === n.id ? "active" : ""}" data-nav="${n.id}">${n.icon}<span>${n.label}</span></button>`).join("")}
      </nav>
    `;
  }

  function renderLearn() {
    const st = MATERI.subtests.find(s => s.id === ui.subtestId) || MATERI.subtests[0];
    const targetDays = Math.max(0, Math.floor((new Date(MATERI.utbkEstimatedDate).getTime() - Date.now()) / 86400000));
    const goal = state.dailyTargetPacks || 2;
    const doneToday = state.dailyPacksDone.count;
    const goalPct = Math.min(100, Math.round((doneToday / goal) * 100));
    const saved = getActive();
    const activePhase = ui.phase || "all";
    const cov = getSubtestCoverage(st.id, activePhase);
    const phases = [
      { id: "all", label: "Semua Fase" },
      { id: "fundamental", label: "1. Fundamental" },
      { id: "subtes", label: "2. Subtes Utama" },
      { id: "intensif", label: "3. Intensif" }
    ];
    const phaseDesc = {
      all: "Campuran seluruh 150 soal manual (Fundamental + Subtes Utama + Intensif).",
      fundamental: "Fase 1 (Fundamental): kuasai dasar logika, berhitung inti, dan EYD V dulu.",
      subtes: "Fase 2 (Subtes Utama): variasi format UTBK 2025/2026, grafik & tabel.",
      intensif: "Fase 3 (Intensif): pola Alternatifa, soal berantai, trigonometri, fungsi sepotong & Bahasa Panda."
    };
    const phaseLabelShort = { all: "Semua", fundamental: "Fundamental", subtes: "Subtes", intensif: "Intensif" }[activePhase];

    const setN = Math.min(30, cov.total || 30);
    const nodes = [
      { key: `${st.id}:${activePhase}:s1`, title: `Latihan Acak 1 · ${phaseLabelShort} ${st.code}`, meta: (st.id === "PBM" || st.id === "LBI" || st.id === "LBE") ? `${setN} Soal Berteks · Bertahap` : `${setN} Soal Acak Baru · Mudah -> Sulit`, mode: "unit" },
      { key: `${st.id}:${activePhase}:s2`, title: `Latihan Acak 2 · ${phaseLabelShort} ${st.code}`, meta: "Prioritas soal baru + Trik Cepat <60 dtk", mode: "unit" },
      { key: `${st.id}:${activePhase}:cbt`, title: `Ujian Waktu CBT ${st.code} (${phaseLabelShort})`, meta: `Timer resmi ${st.officialDurationMinutes} menit · Skor IRT 200–1000`, mode: "cbt" }
    ];
    const firstUndone = nodes.findIndex(n => !state.completedNodes[n.key]);
    const activeIdx = firstUndone === -1 ? 0 : firstUndone;

    const renderNode = (n, idx) => {
      const isDone = !!state.completedNodes[n.key];
      const isActive = idx === activeIdx;
      const cls = isDone ? "done" : (isActive ? "active" : "upcoming");
      const icon = isDone ? ICONS.check : (n.mode === "cbt" ? ICONS.trophy : ICONS.play);
      return `
        <div class="node-wrap">
          ${isActive ? `<div class="start-bubble">${isDone ? "SET ACAK BARU" : "LANJUTKAN DI SINI"}</div>` : ""}
          <button class="node-circle ${cls}" data-node="${n.key}">${icon}</button>
          <div class="node-label">${esc(n.title)}</div>
          <div class="node-meta">${esc(n.meta)}</div>
          ${ui.openNode === n.key ? `
            <div class="popover-card">
              <div class="pop-title">${esc(n.title)}</div>
              <div class="pop-desc">${n.mode === "cbt"
                ? `Simulasi ujian murni ${st.officialDurationMinutes} menit dengan 30 soal acak baru. Skor IRT tampil saat selesai.`
                : `Menarik 30 soal acak baru dari ${cov.total} soal ${st.code} (prioritas yang belum dikerjakan), tersusun bertahap ala Duolingo.`}</div>
              <div class="pop-btns ${n.mode === "cbt" ? "single" : ""}">
                ${n.mode === "cbt"
                  ? `<button class="btn btn-primary" data-start-cbt="${st.id}|${activePhase}">${ICONS.timer}<span>Mulai Ujian CBT</span></button>`
                  : `<button class="btn btn-primary" data-start-rand="${st.id}|${n.key}|practice|${activePhase}">${ICONS.shuffle}<span>Latihan Santai</span></button>
                     <button class="btn btn-soft" data-start-rand="${st.id}|${n.key}|quiz|${activePhase}">${ICONS.timer}<span>Kuis ${st.officialDurationMinutes}m</span></button>`}
              </div>
            </div>
          ` : ""}
        </div>
      `;
    };

    return `
      <div class="shell-narrow">
        <div class="daily-strip">
          <div class="daily-left">
            <div class="daily-prog-wrap">
              <div class="daily-text">
                <span>Target Hari Ini (${goal} Jam · ${goal} Set)</span>
                <span style="color:var(--teal);">${doneToday}/${goal} selesai</span>
              </div>
              <div class="prog-track"><div class="prog-fill" style="width:${goalPct}%"></div></div>
            </div>
          </div>
          <div class="cd-inline" title="Estimasi UTBK 2027 (Asumsi format 2026)">${ICONS.target}<span>${targetDays} hari lagi</span></div>
        </div>

        ${saved ? `
          <div class="resume-bar">
            <span><strong>Lanjutkan sesi terakhir:</strong> ${esc(saved.title)} (${saved.index + 1}/${saved.questions.length})</span>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-teal btn-sm" id="btn-resume">Lanjutkan</button>
              <button class="btn btn-soft btn-sm" id="btn-discard">Hapus</button>
            </div>
          </div>
        ` : ""}

        <div class="subtest-bar">
          ${MATERI.subtests.map(s => {
            const c = getSubtestCoverage(s.id);
            return `
              <button class="sub-pill ${s.id === st.id ? "active" : ""}" data-sub="${s.id}">
                <span>${s.code}</span>
                <small>${c.done}/${c.total} soal</small>
              </button>
            `;
          }).join("")}
        </div>

        <div class="phase-bar">
          ${phases.map(p => {
            const pc = getSubtestCoverage(st.id, p.id);
            return `<button class="phase-pill ${activePhase === p.id ? "active" : ""}" data-phase="${p.id}"><span>${p.label}</span><small>${pc.done}/${pc.total} soal</small></button>`;
          }).join("")}
        </div>
        <div class="phase-banner">
          <span><strong>Alur 3 Fase:</strong> ${esc(phaseDesc[activePhase])}</span>
          <span style="font-weight:800; color:var(--primary);">1 hari · 1 subtes · 1 materi</span>
        </div>

        <div class="unit-section">
          <div class="unit-header">
            <div>
              <div class="unit-h-title">${esc(st.name)}</div>
              <div class="unit-h-sub">${esc(st.description)}</div>
            </div>
            <button class="guide-btn" data-guide="${st.id}">${ICONS.book}<span>Trik &amp; Materi</span></button>
          </div>

          <div class="pool-bar">
            <div class="pool-bar-top">
              <span class="pool-tag">${ICONS.shuffle}<span>Soal Acak Tiap Sesi (Prioritas Baru)</span></span>
              <span>${cov.done} / ${cov.total} soal terjelajahi (${cov.pct}%)</span>
            </div>
            <div class="prog-track"><div class="prog-fill indigo" style="width:${cov.pct}%"></div></div>
          </div>

          <div class="path-column">
            ${renderNode(nodes[0], 0)}
            <div class="path-line ${state.completedNodes[nodes[0].key] ? "done" : ""}"></div>
            ${renderNode(nodes[1], 1)}
            <div class="path-line ${state.completedNodes[nodes[1].key] ? "done" : ""}"></div>
            ${renderNode(nodes[2], 2)}
          </div>
        </div>
      </div>
    `;
  }

  function renderExam() {
    const s = ui.session;
    const q = s.questions[s.index];
    const ans = s.answers[s.index] || { value: null, checked: false, correct: false };
    const isInstant = s.mode === "practice" || s.mode === "quiz" || s.mode === "wrong";
    const pct = Math.round(((s.index + 1) / s.questions.length) * 100);
    const hasStim = !!(q.passage || q.diagramSvg || q.dataTable || q.pqBox || q.statementsBox);

    let stimHtml = "";
    if (hasStim) {
      stimHtml = `<section class="panel stim-panel">
        ${q.diagramSvg ? `<div class="diagram-wrap">${q.diagramSvg}</div>` : ""}
        ${q.passage ? `<div class="passage-text">${esc(q.passage)}</div>` : ""}
        ${q.dataTable ? `
          <div style="margin-top:10px; overflow-x:auto;">
            <div style="font-size:12.5px; font-weight:800; color:var(--text-muted); margin-bottom:4px;">${esc(q.dataTable.caption || "")}</div>
            <table class="utbk-table">
              <thead><tr>${q.dataTable.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
              <tbody>${q.dataTable.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
        ` : ""}
        ${q.pqBox ? `
          <div class="pq-box">
            <div class="pq-cell"><div class="pq-head">Kuantitas P</div><div class="pq-val">${esc(q.pqBox.p)}</div></div>
            <div class="pq-cell"><div class="pq-head">Kuantitas Q</div><div class="pq-val">${esc(q.pqBox.q)}</div></div>
          </div>
        ` : ""}
        ${q.statementsBox ? `<div class="stmt-list">${q.statementsBox.map(st => `<div class="stmt-item">${esc(st)}</div>`).join("")}</div>` : ""}
      </section>`;
    }

    let inputHtml = "";
    if (q.type === "short_answer") {
      inputHtml = `<input type="text" class="short-inp" id="short-inp" value="${esc(ans.value || "")}" placeholder="${esc(q.placeholder || "Ketik jawaban...")}" ${ans.checked && isInstant ? "disabled" : ""} autocomplete="off"/>`;
    } else if (q.type === "table") {
      const cur = Array.isArray(ans.value) ? ans.value : q.rows.map(() => null);
      const h = q.tableHeaders || ["Pernyataan", "Benar", "Salah"];
      inputHtml = `
        <table class="tf-table">
          <thead><tr><th>${esc(h[0])}</th><th class="tf-cell">${esc(h[1])}</th><th class="tf-cell">${esc(h[2])}</th></tr></thead>
          <tbody>
            ${q.rows.map((r, ri) => `
              <tr>
                <td>${esc(r.text)}</td>
                ${[0, 1].map(ci => {
                  let cls = "";
                  if (ans.checked && isInstant) { if (r.answer === ci) cls = "correct"; else if (cur[ri] === ci) cls = "wrong"; }
                  else if (cur[ri] === ci) cls = "active";
                  return `<td class="tf-cell"><button class="tf-btn ${cls}" data-tf="${ri}:${ci}" ${ans.checked && isInstant ? "disabled" : ""}>${(cur[ri] === ci || (ans.checked && isInstant && r.answer === ci)) ? ICONS.check : ""}</button></td>`;
                }).join("")}
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
    } else {
      const L = ["A", "B", "C", "D", "E"];
      inputHtml = `<div class="opt-list">
        ${q.options.map((opt, idx) => {
          let cls = "";
          if (ans.checked && isInstant) { if (idx === q.correctIndex) cls = "correct"; else if (ans.value === idx) cls = "wrong"; }
          else if (ans.value === idx) cls = "selected";
          return `<button class="opt-btn ${cls}" data-opt="${idx}" ${ans.checked && isInstant ? "disabled" : ""}><span class="opt-key">${L[idx]}</span><span>${esc(opt)}</span></button>`;
        }).join("")}
      </div>`;
    }

    const isLast = s.index === s.questions.length - 1;
    const footerRight = isInstant
      ? (ans.checked
          ? `<button class="btn btn-teal" id="btn-next"><span>${isLast ? "Lihat Skor & Rekapan" : "Lanjut"}</span>${ICONS.arrowRight}</button>`
          : `<button class="btn btn-primary" id="btn-check">${ICONS.check}<span>Periksa</span></button>`)
      : `<div style="display:flex; gap:8px;">
           ${s.index > 0 ? `<button class="btn btn-soft btn-sm" id="btn-prev">${ICONS.arrowLeft}<span>Sebelumnya</span></button>` : ""}
           ${isLast ? `<button class="btn btn-primary btn-sm" id="btn-submit">${ICONS.check}<span>Kumpulkan</span></button>`
                    : `<button class="btn btn-primary btn-sm" id="btn-next"><span>Selanjutnya</span>${ICONS.arrowRight}</button>`}
         </div>`;

    return `
      <div class="shell-wide">
        <div class="exam-bar">
          <button class="icon-btn" id="btn-exit" title="Keluar & Simpan">${ICONS.x}</button>
          <div class="exam-prog-box"><div class="exam-prog-track"><div class="exam-prog-fill" style="width:${pct}%"></div></div></div>
          <span class="exam-count">${s.index + 1} / ${s.questions.length}</span>
          ${s.durationSec > 0 ? `<div class="exam-chip ${s.remainingSec <= 60 ? "warn" : ""}">${ICONS.timer}<span id="timer-val">${formatTime(s.remainingSec)}</span></div>` : ""}
          ${s.hearts !== null ? `<div class="exam-chip hearts">${ICONS.heart}<span>${s.hearts}</span></div>` : ""}
          <button class="exam-chip ${s.flagged[s.index] ? "flag" : ""}" id="btn-flag">${ICONS.flag}<span>Ragu</span></button>
          <button class="exam-chip" id="btn-nav">${ICONS.grid}<span>Daftar</span></button>
        </div>

        ${ui.showNavDrawer ? `
          <div class="nav-drawer">
            <div style="font-size:13px; font-weight:800;">Navigator Soal (${s.questions.length} Nomor)</div>
            <div class="nav-grid">
              ${s.questions.map((_, i) => {
                const a = s.answers[i];
                let cls = i === s.index ? "current" : "";
                if (a && a.checked && isInstant) cls += a.correct ? " ok" : " bad";
                else if (a && isFilled(s.questions[i], a.value)) cls += " answered";
                if (s.flagged[i]) cls += " flagged";
                return `<button class="nav-num ${cls}" data-jump="${i}">${i + 1}</button>`;
              }).join("")}
            </div>
          </div>
        ` : ""}

        <div class="exam-split ${hasStim ? "has-stim" : ""}">
          ${stimHtml}
          <section class="panel">
            ${s.isRedemption ? `<div class="hard-banner">${ICONS.repeat}<span>Ulasan Kesalahan</span></div>`
              : (q.difficulty === "sulit" ? `<div class="hard-banner">${ICONS.zap}<span>Tantangan Sulit</span></div>` : "")}
            <div class="q-topic">${esc(q.subtestId)} · ${esc(q.topic)}</div>
            <div class="q-prompt">${esc(q.question)}</div>
            ${inputHtml}
            ${isInstant && ans.checked ? `
              <div class="feedback-box ${ans.correct ? "ok" : "bad"}">
                <div class="fb-title">${ans.correct ? ICONS.check : ICONS.x}<span>${ans.correct ? "Tepat!" : "Belum Tepat"}</span></div>
                ${q.trick ? `<div class="trick-box"><div class="trick-head">${ICONS.zap}<span>Trik Cepat (&lt;60 Detik)</span></div><div class="trick-text">${esc(q.trick)}</div></div>` : ""}
                <div class="fb-body"><strong>Langkah Lengkap:</strong> ${esc(q.explanation)}</div>
              </div>
            ` : ""}
            <div class="exam-foot">
              <span style="font-size:12px; color:var(--text-soft);">${esc(s.title)}</span>
              ${footerRight}
            </div>
          </section>
        </div>
      </div>
    `;
  }

  function renderSummary() {
    const sum = ui.summary;
    const cat = getScoreCategory(sum.irt);
    const db = sum.diffBreakdown || { mudah: { ok: 0, total: 0 }, sedang: { ok: 0, total: 0 }, sulit: { ok: 0, total: 0 } };
    const list = sum.details.filter(d => ui.reviewFilter === "wrong" ? !d.ok : (ui.reviewFilter === "flagged" ? d.flagged : true));
    const fmtAns = (q, v) => {
      if (v == null || v === "") return "(Kosong)";
      if (q.type === "short_answer") return String(v);
      if (q.type === "table") { const h = q.tableHeaders || ["", "Benar", "Salah"]; return Array.isArray(v) ? v.map((x, i) => `${i + 1}:${x === 0 ? h[1] : h[2]}`).join(", ") : "-"; }
      return `${["A", "B", "C", "D", "E"][v]}. ${q.options[v] || ""}`;
    };
    const fmtKey = (q) => {
      if (q.type === "short_answer") return q.acceptedAnswers[0];
      if (q.type === "table") { const h = q.tableHeaders || ["", "Benar", "Salah"]; return q.rows.map((r, i) => `${i + 1}:${r.answer === 0 ? h[1] : h[2]}`).join(", "); }
      return `${["A", "B", "C", "D", "E"][q.correctIndex]}. ${q.options[q.correctIndex]}`;
    };

    return `
      <div class="shell-wide">
        <div class="page-head">
          <div><h1 class="page-title">Skor &amp; Koreksi Sesi</h1><p class="page-sub">${esc(sum.title)} · Durasi ${formatTime(sum.elapsedSec)}</p></div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${sum.mode !== "wrong" ? `<button class="btn btn-teal btn-sm" id="btn-retry-rand">${ICONS.shuffle}<span>Set Acak Baru</span></button>` : ""}
            <button class="btn btn-primary btn-sm" id="btn-home">Kembali ke Belajar</button>
          </div>
        </div>

        <div class="score-hero">
          <div class="score-main">
            <div class="score-label">Skor Estimasi UTBK (Skala IRT-Lite)</div>
            <div class="score-big-row">
              <span class="score-big">${sum.irt}</span>
              <span class="score-scale">/ 1000</span>
            </div>
            <div class="score-badge ${cat.cls}">${ICONS.trophy}<span>${cat.label}</span></div>
            <p class="score-note">${cat.desc} Sistem tanpa minus · Bobot: Mudah 1.0x, Sedang 1.4x, Sulit 1.9x.</p>
          </div>
          <div>
            <div style="font-size:12px; font-weight:800; color:var(--text-soft); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:8px;">Rincian per Tingkat Kesulitan</div>
            <div class="diff-grid">
              <div class="diff-box">
                <div class="diff-head"><span>Mudah</span><span>1.0x</span></div>
                <div class="diff-val" style="color:var(--teal);">${db.mudah.ok}/${db.mudah.total}</div>
              </div>
              <div class="diff-box">
                <div class="diff-head"><span>Sedang</span><span>1.4x</span></div>
                <div class="diff-val" style="color:var(--primary);">${db.sedang.ok}/${db.sedang.total}</div>
              </div>
              <div class="diff-box">
                <div class="diff-head"><span>Sulit</span><span>1.9x</span></div>
                <div class="diff-val" style="color:var(--amber);">${db.sulit.ok}/${db.sulit.total}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="kpi-4">
          <div class="kpi"><div class="kpi-l">Jawaban Benar</div><div class="kpi-v">${sum.correct}/${sum.total}</div></div>
          <div class="kpi"><div class="kpi-l">Akurasi</div><div class="kpi-v">${sum.acc}%</div></div>
          <div class="kpi"><div class="kpi-l">Waktu Pengerjaan</div><div class="kpi-v">${formatTime(sum.elapsedSec)}</div></div>
          <div class="kpi"><div class="kpi-l">XP Didapat</div><div class="kpi-v" style="color:var(--primary)">+${sum.xp}</div></div>
        </div>

        ${sum.subtests ? `
          <div class="cards-3">
            ${sum.subtests.map(b => {
              const bc = getScoreCategory(b.irt);
              return `
                <div class="card">
                  <div style="font-size:12px; font-weight:800; color:var(--text-soft);">${esc(b.subtestId)} · ${esc(b.name)}</div>
                  <div style="font-size:26px; font-weight:900; color:var(--primary); margin:4px 0;">${b.irt} <span style="font-size:13px; color:var(--text-muted); font-weight:700;">(${b.correct}/${b.total})</span></div>
                  <div class="score-badge ${bc.cls}">${bc.label}</div>
                </div>
              `;
            }).join("")}
          </div>
        ` : ""}

        ${PTN && PTN.items && PTN.items.length ? (() => {
          const targets = (state.targetPtns || []).map(k => PTN.items.find(x => `${x.ptn}||${x.prodi}` === k)).filter(Boolean);
          const recs = targets.length ? targets : PTN.items.slice().sort((a, b) => Math.abs(a.avg - sum.irt) - Math.abs(b.avg - sum.irt)).slice(0, 4);
          return `
            <div class="ptn-card" style="margin-bottom:16px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
                <div>
                  <h3 style="font-size:15.5px; font-weight:800;">Cek Peluang PTN 2026 (Skor Sesi Ini: ${sum.irt})</h3>
                  <p style="font-size:12.5px; color:var(--text-muted);">${targets.length ? "Perbandingan langsung terhadap Target Pilihan PTN kamu." : "Contoh prodi dengan skor diterima 2026 yang dekat dengan skormu (atur Target PTN di menu Tryout)."}</p>
                </div>
                <button class="btn btn-soft btn-sm" id="btn-goto-ptn">Cari &amp; Atur Target PTN</button>
              </div>
              ${recs.map(item => {
                const ev = evalPtnChance(sum.irt, item);
                const rng = item.min === item.max ? item.min.toFixed(2) : `${item.min.toFixed(2)} – ${item.max.toFixed(2)}`;
                return `
                  <div class="ptn-row">
                    <div>
                      <div style="font-size:13.5px; font-weight:800;">${esc(item.ptn)} · ${esc(item.prodi)}</div>
                      <div style="font-size:12px; color:var(--text-soft);">Skor diterima 2026: <strong>${rng}</strong> (${item.n} data · ${esc(item.region)})</div>
                    </div>
                    <span class="ptn-status ${ev.cls}">${esc(ev.label)}</span>
                  </div>
                `;
              }).join("")}
              <div class="ptn-note">${esc(PTN.note)}</div>
            </div>
          `;
        })() : ""}

        <div class="filter-row">
          <button class="chip-btn ${ui.reviewFilter === "all" ? "active" : ""}" data-rf="all">Semua (${sum.details.length})</button>
          <button class="chip-btn ${ui.reviewFilter === "wrong" ? "active" : ""}" data-rf="wrong">Salah (${sum.details.filter(d => !d.ok).length})</button>
          <button class="chip-btn ${ui.reviewFilter === "flagged" ? "active" : ""}" data-rf="flagged">Ragu (${sum.details.filter(d => d.flagged).length})</button>
        </div>

        ${list.map((d, idx) => `
          <div class="rev-card ${d.ok ? "ok" : "bad"}">
            <div style="font-size:12px; font-weight:800; color:${d.ok ? "var(--teal)" : "var(--danger)"}; margin-bottom:4px;">#${idx + 1} · ${esc(d.q.id)} · ${esc(d.q.topic)} (${esc(d.q.difficulty)}) · ${d.ok ? "BENAR" : "SALAH"}</div>
            <div style="font-weight:700; margin-bottom:8px;">${esc(d.q.question)}</div>
            <div style="font-size:13px; margin-bottom:3px;"><strong>Jawabanmu:</strong> ${esc(fmtAns(d.q, d.userValue))}</div>
            ${!d.ok ? `<div style="font-size:13px; color:var(--teal); margin-bottom:8px;"><strong>Kunci:</strong> ${esc(fmtKey(d.q))}</div>` : ""}
            ${d.q.trick ? `<div class="trick-box" style="margin-top:8px;"><div class="trick-head">${ICONS.zap}<span>Trik Cepat (&lt;60 Detik)</span></div><div class="trick-text">${esc(d.q.trick)}</div></div>` : ""}
            <div style="font-size:13px; color:var(--text-muted); white-space:pre-line; background:var(--surface-soft); padding:10px 12px; border-radius:10px;"><strong>Pembahasan:</strong> ${esc(d.q.explanation)}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderTryout() {
    const th = state.tryoutHistory || [];
    const best = th.length ? Math.max(...th.map(t => t.irt)) : null;
    const bestCat = best !== null ? getScoreCategory(best) : null;
    const avgSub = (code) => {
      const vals = th.map(t => t.subScores && t.subScores[code] ? t.subScores[code].irt : null).filter(v => v !== null);
      if (!vals.length) return "—";
      return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
    };

    return `
      <div class="shell-wide">
        <div class="page-head">
          <div><h1 class="page-title">Tryout UTBK-SNBT &amp; Skor IRT</h1><p class="page-sub">Simulasi Blocking Time resmi dengan soal acak baru tiap sesi (prioritas soal yang belum pernah dikerjakan).</p></div>
        </div>

        <div class="sub-avg-grid">
          <div class="kpi">
            <div class="kpi-l">Skor Terbaik</div>
            <div class="kpi-v" style="color:var(--primary);">${best !== null ? best : "—"}</div>
            ${bestCat ? `<div style="font-size:11px; font-weight:700; color:var(--teal); margin-top:2px;">${bestCat.label}</div>` : `<div style="font-size:11px; color:var(--text-soft);">Belum ada tryout</div>`}
          </div>
          ${MATERI.subtests.map(s => `<div class="kpi"><div class="kpi-l">Avg ${s.code}</div><div class="kpi-v">${avgSub(s.code)}</div></div>`).join("")}
        </div>

        <div class="cards-2">
          <div class="card">
            <div style="font-size:12px; font-weight:800; color:var(--teal); margin-bottom:6px;">35 MENIT · 35 SOAL · 7 SUBTES LENGKAP</div>
            <h2 style="font-size:18px; font-weight:800; margin-bottom:6px;">Tryout Cepat 7 Subtes</h2>
            <p style="font-size:13.5px; color:var(--text-muted); margin-bottom:16px;">5 soal acak per subtes (PU → PPU → PBM → PK → LBI → LBE → PM, 5 mnt/subtes). Cocok untuk cek skor harian semua subtes.</p>
            <button class="btn btn-teal btn-full" id="btn-to-quick">${ICONS.timer}<span>Mulai Tryout Cepat (7 Subtes)</span></button>
          </div>
          <div class="card">
            <div style="font-size:12px; font-weight:800; color:var(--primary); margin-bottom:6px;">180 MENIT · 165 SOAL · BLOCKING TIME</div>
            <h2 style="font-size:18px; font-weight:800; margin-bottom:6px;">Tryout Penuh 7 Subtes Resmi</h2>
            <p style="font-size:13.5px; color:var(--text-muted); margin-bottom:16px;">Simulasi penuh seluruh 7 subtes resmi UTBK-SNBT (PU, PPU, PBM, PK, LBI, LBE, PM) dengan timer Blocking Time + skor IRT per subtes.</p>
            <button class="btn btn-primary btn-full" id="btn-to-full">${ICONS.trophy}<span>Mulai Tryout Penuh (7 Subtes)</span></button>
          </div>
        </div>

        <div class="cards-2">
          <div class="card">
            <h3 style="font-size:15.5px; font-weight:800; margin-bottom:10px;">Cara Hitung Skor Tryout (IRT-Lite 200–1000)</h3>
            <p style="font-size:13px; color:var(--text-muted); margin-bottom:10px;">Tidak ada sistem pengurangan nilai (minus 0). Setiap soal berbobot sesuai tingkat kesulitannya: <strong>Mudah 1.0x</strong>, <strong>Sedang 1.4x</strong>, dan <strong>Sulit 1.9x</strong>, lalu dikonversi ke skala 200–1000.</p>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-size:12.5px;">
              <div style="padding:7px 10px; border-radius:9px; background:var(--surface-soft);"><strong>≥ 800</strong> · Top Tier PTN</div>
              <div style="padding:7px 10px; border-radius:9px; background:var(--surface-soft);"><strong>700–799</strong> · Sangat Kuat</div>
              <div style="padding:7px 10px; border-radius:9px; background:var(--surface-soft);"><strong>600–699</strong> · Kompetitif</div>
              <div style="padding:7px 10px; border-radius:9px; background:var(--surface-soft);"><strong>&lt; 600</strong> · Perlu Penguatan</div>
            </div>
          </div>

          <div class="card">
            <h3 style="font-size:15.5px; font-weight:800; margin-bottom:10px;">Riwayat Skor Tryout (${th.length})</h3>
            ${th.length === 0
              ? `<p style="font-size:13px; color:var(--text-muted);">Belum ada riwayat tryout. Coba Tryout Cepat 30 menit untuk melihat skor awalmu!</p>`
              : th.slice(0, 6).map(t => {
                  const c = getScoreCategory(t.irt);
                  const ss = t.subScores || {};
                  const subLine = ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"].map(k => ss[k] ? `${k} ${ss[k].irt}` : "").filter(Boolean).join(" · ");
                  return `
                    <div style="display:flex; justify-content:space-between; align-items:center; padding:9px 0; border-bottom:1px solid var(--border); gap:10px;">
                      <div>
                        <div style="font-size:13.5px; font-weight:800;">${esc(t.title)}</div>
                        <div style="font-size:11.5px; color:var(--text-soft);">${new Date(t.date).toLocaleDateString("id-ID")} · ${t.correct}/${t.total} benar · ${subLine}</div>
                      </div>
                      <div style="text-align:right; flex-shrink:0;">
                        <div style="font-size:17px; font-weight:900; color:var(--primary);">${t.irt}</div>
                        <div style="font-size:11px; font-weight:700; color:var(--teal);">${c.label}</div>
                      </div>
                    </div>
                  `;
                }).join("")}
          </div>
        </div>

        ${PTN && PTN.items && PTN.items.length ? (() => {
          const scoreRef = getActiveUserScore();
          const ptnNames = Array.from(new Set(PTN.items.map(x => x.ptn))).sort();
          const qLow = (ui.ptnQuery || "").trim().toLowerCase();
          const filtered = PTN.items.filter(x => (ui.ptnFilter === "ALL" || x.ptn === ui.ptnFilter) && (!qLow || x.prodi.toLowerCase().includes(qLow) || x.ptn.toLowerCase().includes(qLow) || x.region.toLowerCase().includes(qLow)));
          const targets = (state.targetPtns || []).map(k => PTN.items.find(x => `${x.ptn}||${x.prodi}` === k)).filter(Boolean);
          return `
            <div class="ptn-card">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
                <div>
                  <h3 style="font-size:16.5px; font-weight:800;">Cek Peluang &amp; Target PTN 2026 (${PTN.totalProdi} Prodi · ${ptnNames.length} PTN)</h3>
                  <p style="font-size:12.5px; color:var(--text-muted);">Pilih maksimal 2 prodi target (Pilihan 1 &amp; 2) lalu bandingkan dengan skor tryout terbaikmu${scoreRef ? ` (acuan aktif: <strong>${scoreRef}</strong>)` : " atau ketik skor simulasi"}.</p>
                </div>
              </div>

              <div class="ptn-targets" style="margin-top:12px;">
                ${[0, 1].map(idx => {
                  const t = targets[idx];
                  if (!t) return `<div class="ptn-slot"><div style="font-size:12.5px; color:var(--text-soft);"><strong>Pilihan ${idx + 1}:</strong> Belum dipilih (klik tombol Pilih di daftar bawah)</div></div>`;
                  const ev = evalPtnChance(scoreRef, t);
                  const rng = t.min === t.max ? t.min.toFixed(2) : `${t.min.toFixed(2)} – ${t.max.toFixed(2)}`;
                  return `
                    <div class="ptn-slot">
                      <div>
                        <div style="font-size:11px; font-weight:800; color:var(--primary);">PILIHAN ${idx + 1}</div>
                        <div style="font-size:13.5px; font-weight:800;">${esc(t.ptn)} · ${esc(t.prodi)}</div>
                        <div style="font-size:11.5px; color:var(--text-soft);">Skor 2026: ${rng}</div>
                      </div>
                      <div style="display:flex; flex-direction:column; align-items:flex-end; gap:5px;">
                        <span class="ptn-status ${ev.cls}">${esc(ev.label)}</span>
                        <button class="btn btn-soft btn-sm" style="padding:4px 8px; font-size:11px;" data-ptn-del="${esc(t.ptn + '||' + t.prodi)}">Hapus</button>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>

              <div class="ptn-controls">
                <select class="ptn-sel" id="sel-ptn">
                  <option value="ALL">Semua PTN (${ptnNames.length})</option>
                  ${ptnNames.map(p => `<option value="${esc(p)}" ${ui.ptnFilter === p ? "selected" : ""}>${esc(p)}</option>`).join("")}
                </select>
                <input type="text" class="ptn-inp" id="inp-ptn-q" value="${esc(ui.ptnQuery)}" placeholder="Cari jurusan atau wilayah (misal: Kedokteran, Informatika, Hukum, DIY)..."/>
                <input type="number" class="ptn-inp" id="inp-ptn-score" min="200" max="1000" value="${esc(ui.ptnSimScore)}" placeholder="Simulasi skor..."/>
              </div>

              <div style="font-size:12px; color:var(--text-soft); margin-bottom:6px;">Menampilkan ${Math.min(20, filtered.length)} dari ${filtered.length} prodi cocok:</div>
              <div>
                ${filtered.length === 0
                  ? `<p style="font-size:13px; color:var(--text-muted); padding:12px 0;">Tidak ada prodi yang cocok dengan pencarian tersebut.</p>`
                  : filtered.slice(0, 20).map(item => {
                      const key = `${item.ptn}||${item.prodi}`;
                      const isPicked = (state.targetPtns || []).includes(key);
                      const ev = evalPtnChance(scoreRef, item);
                      const rng = item.min === item.max ? item.min.toFixed(2) : `${item.min.toFixed(2)} – ${item.max.toFixed(2)}`;
                      return `
                        <div class="ptn-row">
                          <div>
                            <div style="font-size:13.5px; font-weight:800;">${esc(item.ptn)} · ${esc(item.prodi)}</div>
                            <div style="font-size:11.5px; color:var(--text-soft);">Skor diterima 2026: <strong>${rng}</strong> · Rata-rata ${item.avg.toFixed(2)} (${item.n} data · ${esc(item.region)})</div>
                          </div>
                          <div style="display:flex; align-items:center; gap:8px;">
                            <span class="ptn-status ${ev.cls}">${esc(ev.label)}</span>
                            <button class="btn ${isPicked ? "btn-teal" : "btn-soft"} btn-sm" style="padding:5px 10px; font-size:11.5px;" data-ptn-pick="${esc(key)}">${isPicked ? "Dipilih" : "Pilih"}</button>
                          </div>
                        </div>
                      `;
                    }).join("")}
              </div>
              <div class="ptn-note"><strong>Sumber:</strong> ${esc(PTN.source)}. ${esc(PTN.note)}</div>
            </div>
          `;
        })() : ""}
      </div>
    `;
  }

  function renderReview() {
    const qs = state.wrongBank.map(id => SOAL.questions.find(q => q.id === id)).filter(Boolean);
    return `
      <div class="shell-narrow">
        <div class="page-head">
          <div><h1 class="page-title">Ulasan Kesalahan (${qs.length})</h1><p class="page-sub">Spaced repetition: jawab benar di sini untuk menguasai kembali soal yang pernah keliru beserta Trik Cepatnya.</p></div>
          ${qs.length ? `<button class="btn btn-primary btn-sm" id="btn-drill-wrong">${ICONS.repeat}<span>Latih Ulang (${qs.length})</span></button>` : ""}
        </div>
        ${qs.length === 0 ? `<div class="card" style="text-align:center; padding:32px;"><p style="color:var(--text-muted);">Belum ada soal di daftar ulasan. Mulai latihan di tab Belajar!</p></div>` : qs.slice(0, 40).map(q => `
          <div class="rev-card bad">
            <div style="font-size:12px; font-weight:800; color:var(--text-soft); margin-bottom:4px;">${esc(q.subtestId)} · ${esc(q.topic)}</div>
            <div style="font-weight:700;">${esc(q.question)}</div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderProgress() {
    const topics = Object.entries(state.topicStats).map(([k, v]) => ({ name: k, acc: v.total ? Math.round((v.correct / v.total) * 100) : 0, c: v.correct, t: v.total })).sort((a, b) => a.acc - b.acc);
    const totalSeen = Object.keys(state.seenIds || {}).length;
    return `
      <div class="shell-wide">
        <div class="page-head">
          <div><h1 class="page-title">Progres &amp; Rencana 7 Hari</h1><p class="page-sub">Target aktif: ${state.dailyTargetPacks} jam/hari · ${totalSeen} / ${SOAL.questions.length} soal terjelajahi.</p></div>
          <div style="display:flex; gap:7px; flex-wrap:wrap;">
            <button class="btn btn-soft btn-sm" id="btn-reconfig">Ubah Target Harian</button>
            <button class="btn btn-primary btn-sm" id="btn-export">${ICONS.download}<span>Ekspor</span></button>
            <label class="btn btn-soft btn-sm" style="cursor:pointer;">${ICONS.upload}<span>Impor Rekap</span><input type="file" id="inp-prog" accept=".json" style="display:none;"/></label>
            <label class="btn btn-soft btn-sm" style="cursor:pointer;">${ICONS.book}<span>Muat soal.json</span><input type="file" id="inp-soal" accept=".json" style="display:none;"/></label>
            <button class="btn btn-danger btn-sm" id="btn-reset">${ICONS.trash}<span>Reset</span></button>
          </div>
        </div>

        <div class="kpi-4">
          <div class="kpi"><div class="kpi-l">Total XP</div><div class="kpi-v" style="color:var(--primary)">${state.xp}</div></div>
          <div class="kpi"><div class="kpi-l">Streak Harian</div><div class="kpi-v" style="color:var(--amber)">${state.streak} hari</div></div>
          <div class="kpi"><div class="kpi-l">Soal Terjelajahi</div><div class="kpi-v" style="color:var(--teal)">${totalSeen}/${SOAL.questions.length}</div></div>
          <div class="kpi"><div class="kpi-l">Perlu Diulas</div><div class="kpi-v" style="color:var(--danger)">${state.wrongBank.length}</div></div>
        </div>

        <div class="card" style="margin-bottom:18px;">
          <h3 style="font-size:16px; font-weight:800; margin-bottom:12px;">Rencana Belajar 1 Minggu (1–3 Jam/Hari)</h3>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:10px;">
            ${MATERI.weeklyPlan.map(d => `
              <div style="background:var(--surface-soft); border:1px solid var(--border); border-radius:12px; padding:12px;">
                <div style="font-weight:800; font-size:13.5px; color:var(--primary); margin-bottom:5px;">${esc(d.title)}</div>
                <ul style="padding-left:16px; font-size:12.5px; color:var(--text-muted);">${d.tasks.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="cards-2">
          <div class="card">
            <h3 style="font-size:15.5px; font-weight:800; margin-bottom:12px;">Topik Terlemah</h3>
            ${topics.length === 0 ? `<p style="font-size:13px; color:var(--text-muted);">Belum ada data topik.</p>` : topics.slice(0, 6).map(t => `
              <div style="margin-bottom:10px;">
                <div style="display:flex; justify-content:space-between; font-size:12.5px; font-weight:700; margin-bottom:4px;"><span>${esc(t.name)}</span><span>${t.acc}% (${t.c}/${t.t})</span></div>
                <div class="prog-track"><div class="prog-fill" style="width:${t.acc}%"></div></div>
              </div>
            `).join("")}
          </div>
          <div class="card">
            <h3 style="font-size:15.5px; font-weight:800; margin-bottom:12px;">Riwayat Terakhir</h3>
            ${state.history.length === 0 ? `<p style="font-size:13px; color:var(--text-muted);">Belum ada sesi selesai.</p>` : state.history.slice(0, 8).map(h => `
              <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--border); font-size:13px;">
                <div><strong>${esc(h.title)}</strong><div style="font-size:11.5px; color:var(--text-soft);">${new Date(h.date).toLocaleDateString("id-ID")} · ${h.correct}/${h.total} benar</div></div>
                <div style="text-align:right; font-weight:800; color:var(--teal);">Skor ${h.irt}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderModal() {
    if (!ui.modal) return "";
    if (ui.modal === "reset") {
      return `<div class="modal-bg"><div class="modal-box">
        <h3 style="font-size:17px; font-weight:800; margin-bottom:8px;">Reset Semua Progres?</h3>
        <p style="font-size:13.5px; color:var(--text-muted); margin-bottom:16px;">Semua XP, streak, progres 600 soal (7 subtes), skor tryout, dan ulasan salah di browser ini akan dihapus.</p>
        <div style="display:flex; gap:8px; justify-content:flex-end;">
          <button class="btn btn-soft btn-sm" id="btn-m-close">Batal</button>
          <button class="btn btn-danger btn-sm" id="btn-m-reset">Ya, Reset</button>
        </div>
      </div></div>`;
    }
    if (ui.modal && ui.modal.type === "guide") {
      const st = MATERI.subtests.find(s => s.id === ui.modal.subtestId) || MATERI.subtests[0];
      return `<div class="modal-bg"><div class="modal-box" style="max-width:600px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <h3 style="font-size:18px; font-weight:800;">Trik &amp; Materi ${esc(st.name)}</h3>
          <button class="icon-btn" id="btn-m-close">${ICONS.x}</button>
        </div>
        ${st.studyNotes.map(n => `
          <div style="margin-bottom:16px; padding-bottom:14px; border-bottom:1px solid var(--border);">
            <h4 style="font-size:14.5px; font-weight:800; margin-bottom:8px; color:var(--primary);">${esc(n.title)}</h4>
            ${n.diagramSvg ? `<div class="diagram-wrap">${n.diagramSvg}</div>` : ""}
            <ul style="padding-left:18px; font-size:13.2px; color:var(--text-muted); display:flex; flex-direction:column; gap:5px;">
              ${n.points.map(p => `<li>${esc(p)}</li>`).join("")}
            </ul>
          </div>
        `).join("")}
        <button class="btn btn-primary btn-full" id="btn-m-close-2">Mengerti, Tutup Panduan</button>
      </div></div>`;
    }
    return "";
  }

  function render() {
    document.documentElement.setAttribute("data-theme", ui.theme);
    const root = document.getElementById("app");
    if (!state.onboarded) {
      root.innerHTML = renderOnboarding();
      bindEvents();
      return;
    }
    let body = "";
    if (ui.session) body = renderExam();
    else if (ui.summary) body = renderSummary();
    else if (ui.tab === "tryout") body = renderTryout();
    else if (ui.tab === "review") body = renderReview();
    else if (ui.tab === "progress") body = renderProgress();
    else body = renderLearn();

    root.innerHTML = `${renderTopbar()}<main>${body}</main>${renderModal()}`;
    bindEvents();
  }

  function bindEvents() {
    // Onboarding
    document.querySelectorAll("[data-ob-int]").forEach(b => b.onclick = () => { ui.obIntensity = Number(b.getAttribute("data-ob-int")); render(); });
    document.querySelectorAll("[data-ob-sub]").forEach(b => b.onclick = () => { ui.obSubtest = b.getAttribute("data-ob-sub"); render(); });
    const obGo = document.getElementById("btn-finish-ob");
    if (obGo) obGo.onclick = () => {
      state.dailyTargetPacks = ui.obIntensity;
      state.onboarded = true;
      ui.subtestId = ui.obSubtest;
      saveState();
      render();
    };

    // Nav & Theme
    document.querySelectorAll("[data-nav]").forEach(b => b.onclick = () => {
      if (ui.session) { stopTimer(); saveActive(); ui.session = null; }
      ui.summary = null; ui.tab = b.getAttribute("data-nav"); render();
    });
    const bt = document.getElementById("btn-theme");
    if (bt) bt.onclick = () => { ui.theme = ui.theme === "dark" ? "light" : "dark"; render(); };

    // Learn Path (Always draws fresh randomized set prioritizing unseen questions!)
    document.querySelectorAll("[data-sub]").forEach(b => b.onclick = () => { ui.subtestId = b.getAttribute("data-sub"); ui.openNode = null; render(); });
    document.querySelectorAll("[data-phase]").forEach(b => b.onclick = () => { ui.phase = b.getAttribute("data-phase"); ui.openNode = null; render(); });
    document.querySelectorAll("[data-node]").forEach(b => b.onclick = () => { const k = b.getAttribute("data-node"); ui.openNode = ui.openNode === k ? null : k; render(); });
    document.querySelectorAll("[data-guide]").forEach(b => b.onclick = () => { ui.modal = { type: "guide", subtestId: b.getAttribute("data-guide") }; render(); });

    document.querySelectorAll("[data-start-rand]").forEach(b => b.onclick = () => {
      const [subId, nodeKey, mode, phase] = b.getAttribute("data-start-rand").split("|");
      const st = MATERI.subtests.find(s => s.id === subId);
      const qs = drawRandomizedSet(subId, 30, phase);
      const pTag = phase && phase !== "all" ? ` · ${phase.charAt(0).toUpperCase() + phase.slice(1)}` : "";
      startSession({
        mode, subtestId: subId, nodeKey,
        title: `${mode === "quiz" ? "Kuis" : "Latihan"} Acak ${st.code}${pTag} (${qs.length} Soal)`,
        questions: qs,
        keepOrder: true,
        durationSec: mode === "quiz" ? st.officialDurationMinutes * 60 : 0
      });
    });

    document.querySelectorAll("[data-start-cbt]").forEach(b => b.onclick = () => {
      const [subId, phase] = b.getAttribute("data-start-cbt").split("|");
      const st = MATERI.subtests.find(s => s.id === subId);
      const qs = drawRandomizedSet(subId, 30, phase);
      const pTag = phase && phase !== "all" ? ` · ${phase.charAt(0).toUpperCase() + phase.slice(1)}` : "";
      startSession({
        mode: "cbt", subtestId: subId, nodeKey: `${subId}:${phase || "all"}:cbt`,
        title: `Ujian CBT ${st.name}${pTag} (${qs.length} Soal)`,
        questions: qs,
        keepOrder: true,
        durationSec: st.officialDurationMinutes * 60
      });
    });

    const br = document.getElementById("btn-resume");
    if (br) br.onclick = () => { ui.session = getActive(); startTimer(); render(); };
    const bd = document.getElementById("btn-discard");
    if (bd) bd.onclick = () => { try { localStorage.removeItem(ACTIVE_KEY); } catch (_) {} render(); };

    // Exam
    if (ui.session) {
      const s = ui.session;
      const q = s.questions[s.index];
      document.querySelectorAll("[data-opt]").forEach(b => b.onclick = () => { s.answers[s.index] = { value: Number(b.getAttribute("data-opt")), checked: false, correct: false }; saveActive(); render(); });
      const si = document.getElementById("short-inp");
      if (si) si.oninput = e => { s.answers[s.index] = { value: e.target.value, checked: false, correct: false }; saveActive(); };
      document.querySelectorAll("[data-tf]").forEach(b => b.onclick = () => {
        const [r, c] = b.getAttribute("data-tf").split(":").map(Number);
        const prev = (s.answers[s.index] && Array.isArray(s.answers[s.index].value)) ? s.answers[s.index].value.slice() : q.rows.map(() => null);
        prev[r] = c;
        s.answers[s.index] = { value: prev, checked: false, correct: false };
        saveActive(); render();
      });
      const bc = document.getElementById("btn-check"); if (bc) bc.onclick = checkCurrent;
      const bn = document.getElementById("btn-next"); if (bn) bn.onclick = nextOrFinish;
      const bp = document.getElementById("btn-prev"); if (bp) bp.onclick = () => { if (s.index > 0) { s.index -= 1; saveActive(); render(); } };
      const bs = document.getElementById("btn-submit"); if (bs) bs.onclick = () => finishSession(false);
      const bf = document.getElementById("btn-flag"); if (bf) bf.onclick = () => { s.flagged[s.index] = !s.flagged[s.index]; saveActive(); render(); };
      const bnav = document.getElementById("btn-nav"); if (bnav) bnav.onclick = () => { ui.showNavDrawer = !ui.showNavDrawer; render(); };
      document.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => { s.index = Number(b.getAttribute("data-jump")); saveActive(); render(); });
      const bex = document.getElementById("btn-exit"); if (bex) bex.onclick = () => { stopTimer(); saveActive(); ui.session = null; showToast("Progres sesi tersimpan."); render(); };
    }

    // Summary, Tryout, Review, Progress, Modals
    const bh = document.getElementById("btn-home"); if (bh) bh.onclick = () => { ui.summary = null; ui.tab = "learn"; render(); };
    const brr = document.getElementById("btn-retry-rand");
    if (brr && ui.summary) brr.onclick = () => {
      const sum = ui.summary;
      if (sum.mode === "tryout") { startTryout(sum.tryoutType === "full"); return; }
      const st = MATERI.subtests.find(s => s.id === sum.subtestId) || MATERI.subtests[0];
      const qs = drawRandomizedSet(st.id, 30);
      startSession({
        mode: sum.mode, subtestId: st.id,
        title: `${sum.mode === "cbt" ? "Ujian CBT" : (sum.mode === "quiz" ? "Kuis" : "Latihan")} Acak ${st.code} (${qs.length} Soal)`,
        questions: qs, keepOrder: true,
        durationSec: (sum.mode === "cbt" || sum.mode === "quiz") ? st.officialDurationMinutes * 60 : 0
      });
    };
    document.querySelectorAll("[data-rf]").forEach(b => b.onclick = () => { ui.reviewFilter = b.getAttribute("data-rf"); render(); });
    const tq = document.getElementById("btn-to-quick"); if (tq) tq.onclick = () => startTryout(false);
    const tf = document.getElementById("btn-to-full"); if (tf) tf.onclick = () => startTryout(true);
    const bptn = document.getElementById("btn-goto-ptn"); if (bptn) bptn.onclick = () => { ui.summary = null; ui.tab = "tryout"; render(); };
    const selPtn = document.getElementById("sel-ptn"); if (selPtn) selPtn.onchange = e => { ui.ptnFilter = e.target.value; render(); };
    const inpPtnQ = document.getElementById("inp-ptn-q");
    if (inpPtnQ) inpPtnQ.oninput = e => {
      const pos = e.target.selectionStart;
      ui.ptnQuery = e.target.value;
      render();
      const el = document.getElementById("inp-ptn-q");
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
    const inpPtnS = document.getElementById("inp-ptn-score");
    if (inpPtnS) inpPtnS.oninput = e => {
      ui.ptnSimScore = e.target.value;
      render();
      const el = document.getElementById("inp-ptn-score");
      if (el) el.focus();
    };
    document.querySelectorAll("[data-ptn-pick]").forEach(b => b.onclick = () => {
      const key = b.getAttribute("data-ptn-pick");
      const cur = Array.isArray(state.targetPtns) ? state.targetPtns.slice() : [];
      const idx = cur.indexOf(key);
      if (idx >= 0) { cur.splice(idx, 1); showToast("Target PTN dihapus."); }
      else {
        if (cur.length >= 2) cur.shift();
        cur.push(key);
        showToast("Target PTN tersimpan.");
      }
      state.targetPtns = cur;
      saveState();
      render();
    });
    document.querySelectorAll("[data-ptn-del]").forEach(b => b.onclick = () => {
      const key = b.getAttribute("data-ptn-del");
      state.targetPtns = (state.targetPtns || []).filter(k => k !== key);
      saveState();
      showToast("Target PTN dihapus.");
      render();
    });
    const dw = document.getElementById("btn-drill-wrong");
    if (dw) dw.onclick = () => {
      const qs = shuffle(state.wrongBank.map(id => SOAL.questions.find(q => q.id === id)).filter(Boolean)).slice(0, 30);
      startSession({ mode: "wrong", subtestId: "MIX", title: `Ulasan Kesalahan (${qs.length} Soal)`, questions: qs, durationSec: 0 });
    };
    const rc = document.getElementById("btn-reconfig");
    if (rc) rc.onclick = () => { state.onboarded = false; ui.obIntensity = state.dailyTargetPacks; ui.obSubtest = ui.subtestId; render(); };
    const bexp = document.getElementById("btn-export");
    if (bexp) bexp.onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
      a.download = `snbt-quest-rekap-${todayStr()}.json`; a.click();
      showToast("Rekap JSON berhasil diekspor.");
    };
    const ip = document.getElementById("inp-prog");
    if (ip) ip.onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const d = JSON.parse(r.result);
          if (!d || !d.schemaVersion || typeof d.xp !== "number" || !Array.isArray(d.history)) throw new Error("Struktur file rekap tidak valid.");
          state = Object.assign(defaultState(), d); saveState(); showToast("Rekap berhasil diimpor!"); render();
        } catch (err) { showToast("Gagal impor: " + err.message); }
      };
      r.readAsText(f);
    };
    const is = document.getElementById("inp-soal");
    if (is) is.onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const d = JSON.parse(r.result);
          if (!d || !d.schemaVersion || !Array.isArray(d.questions) || !d.questions.length) throw new Error("Format soal.json tidak valid.");
          SOAL = d; showToast(`Bank soal dimuat (${d.questions.length} soal).`); render();
        } catch (err) { showToast("Gagal muat: " + err.message); }
      };
      r.readAsText(f);
    };
    const brs = document.getElementById("btn-reset"); if (brs) brs.onclick = () => { ui.modal = "reset"; render(); };
    const bmc = document.getElementById("btn-m-close"); if (bmc) bmc.onclick = () => { ui.modal = null; render(); };
    const bmc2 = document.getElementById("btn-m-close-2"); if (bmc2) bmc2.onclick = () => { ui.modal = null; render(); };
    const bmr = document.getElementById("btn-m-reset");
    if (bmr) bmr.onclick = () => { state = defaultState(); saveState(); try { localStorage.removeItem(ACTIVE_KEY); } catch (_) {} ui.modal = null; showToast("Data berhasil direset."); render(); };
  }

  window.addEventListener("keydown", e => {
    if (!ui.session) return;
    if (document.activeElement && document.activeElement.tagName === "INPUT") {
      if (e.key === "Enter") { e.preventDefault(); const c = document.getElementById("btn-check") || document.getElementById("btn-next"); if (c) c.click(); }
      return;
    }
    if (["1", "2", "3", "4", "5"].includes(e.key)) {
      const b = document.querySelector(`[data-opt="${Number(e.key) - 1}"]`);
      if (b && !b.disabled) b.click();
    } else if (e.key === "Enter") {
      const c = document.getElementById("btn-check") || document.getElementById("btn-next");
      if (c) c.click();
    }
  });

  async function init() {
    state = loadState();
    try {
      const [mR, sR, pR] = await Promise.all([fetch("./materi.json"), fetch("./soal.json"), fetch("./ptn2026.json")]);
      if (mR.ok && sR.ok) { MATERI = await mR.json(); SOAL = await sR.json(); }
      if (pR.ok) { PTN = await pR.json(); }
    } catch (_) {}
    if (!MATERI || !SOAL) { MATERI = window.__FALLBACK_MATERI__; SOAL = window.__FALLBACK_SOAL__; }
    if (!PTN) { PTN = window.__FALLBACK_PTN__ || { items: [] }; }
    render();
  }
  init();
})();

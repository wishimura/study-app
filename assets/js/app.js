/* ==========================================================================
   Citrus Learning - common app utilities
   HTMLモックのため、サーバー/DBの代わりに localStorage で状態を再現しています。
   ========================================================================== */

const STORAGE_KEYS = {
  USER: "citrus_user",
  PROGRESS: "citrus_progress",
  REVIEW: "citrus_review",
  HISTORY: "citrus_history",
};

/* ---------------------------- ユーザー ---------------------------- */

function getUser() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER));
  } catch (e) {
    return null;
  }
}

function saveUser(user) {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.USER);
  location.href = "login.html";
}

function requireLogin() {
  if (!getUser()) {
    location.href = "login.html";
  }
}

function ensureDemoUser() {
  if (!getUser()) {
    saveUser({
      name: "さいたま 太郎",
      email: "demo@citrusapp.jp",
      grade: "中学2年",
      joinedAt: "2026-04-10",
    });
  }
}

/* ---------------------------- 学習進捗 ---------------------------- */

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS)) || {};
  } catch (e) {
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
}

function updateDeckProgress(deckId, totalQuestions, correctCount, answeredCount) {
  const progress = getProgress();
  const prev = progress[deckId] || { attempted: 0, correct: 0, total: totalQuestions, bestAccuracy: 0 };
  const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
  progress[deckId] = {
    attempted: Math.max(prev.attempted, answeredCount),
    correct: correctCount,
    total: totalQuestions,
    bestAccuracy: Math.max(prev.bestAccuracy || 0, accuracy),
    lastStudied: todayLabel(),
  };
  saveProgress(progress);
}

function todayLabel() {
  return new Date().toISOString().slice(0, 10);
}

/* ---------------------------- 復習リスト ---------------------------- */

function getReviewList() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEW)) || [];
  } catch (e) {
    return [];
  }
}

function saveReviewList(list) {
  localStorage.setItem(STORAGE_KEYS.REVIEW, JSON.stringify(list));
  updateReviewBadges();
}

function addToReview(deckId, questionId) {
  const list = getReviewList();
  const exists = list.find((r) => r.deckId === deckId && r.questionId === questionId);
  if (exists) {
    exists.missCount = (exists.missCount || 1) + 1;
  } else {
    list.push({ deckId, questionId, missCount: 1, addedAt: todayLabel() });
  }
  saveReviewList(list);
}

function removeFromReview(deckId, questionId) {
  const list = getReviewList().filter((r) => !(r.deckId === deckId && r.questionId === questionId));
  saveReviewList(list);
}

function isInReview(deckId, questionId) {
  return getReviewList().some((r) => r.deckId === deckId && r.questionId === questionId);
}

function updateReviewBadges() {
  const count = getReviewList().length;
  document.querySelectorAll("[data-review-badge]").forEach((el) => {
    if (count > 0) {
      el.textContent = count;
      el.style.display = "";
    } else {
      el.style.display = "none";
    }
  });
}

/* ---------------------------- 学習履歴 ---------------------------- */

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY)) || [];
  } catch (e) {
    return [];
  }
}

function addHistory(record) {
  const history = getHistory();
  history.unshift({ ...record, date: todayLabel() });
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history.slice(0, 50)));
}

/* ---------------------------- 音声再生（モック TTS） ----------------------------
   本番では佐藤様側で取得いただく音声合成APIキーを利用する想定。
   このモックではブラウザ標準の SpeechSynthesis で代替し、
   「ボタンを押せば何度でも再生できる」体験を再現しています。 */

let currentUtteranceBtn = null;

function speakText(text, lang, btn) {
  if (!text) return;
  if (!("speechSynthesis" in window)) {
    showToast("このブラウザは音声再生に対応していません（デモ環境の制限）");
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang || "en-US";
  utter.rate = 0.88;

  if (currentUtteranceBtn) currentUtteranceBtn.classList.remove("is-playing");
  if (btn) {
    btn.classList.add("is-playing");
    currentUtteranceBtn = btn;
  }
  utter.onend = () => {
    if (btn) btn.classList.remove("is-playing");
  };
  window.speechSynthesis.speak(utter);
}

/* ---------------------------- トースト通知 ---------------------------- */

let toastTimer = null;
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

/* ---------------------------- ナビゲーション（共通挙動） ---------------------------- */

function initChrome() {
  ensureDemoUser();
  const user = getUser();

  document.querySelectorAll("[data-user-name]").forEach((el) => {
    if (user) el.textContent = user.name;
  });
  document.querySelectorAll("[data-user-email]").forEach((el) => {
    if (user) el.textContent = user.email;
  });
  document.querySelectorAll("[data-user-grade]").forEach((el) => {
    if (user) el.textContent = user.grade;
  });
  document.querySelectorAll("[data-user-initial]").forEach((el) => {
    if (user) el.textContent = user.name.slice(0, 1);
  });

  document.querySelectorAll("[data-logout]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      logout();
    });
  });

  const menuToggle = document.querySelector("[data-menu-toggle]");
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.querySelector(".sidebar-overlay");
  if (menuToggle && sidebar && overlay) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.add("is-open");
      overlay.classList.add("is-open");
    });
    overlay.addEventListener("click", () => {
      sidebar.classList.remove("is-open");
      overlay.classList.remove("is-open");
    });
  }

  updateReviewBadges();
}

document.addEventListener("DOMContentLoaded", initChrome);

/* ---------------------------- 汎用ヘルパー ---------------------------- */

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function qs(name) {
  return new URLSearchParams(location.search).get(name);
}

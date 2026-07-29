document.addEventListener("DOMContentLoaded", () => {
  requireLogin();
  renderSummary();
  renderDecks("all");

  document.querySelectorAll(".pill-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".pill-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderDecks(tab.dataset.filter);
    });
  });
});

function renderSummary() {
  const progress = getProgress();
  const decks = getAllDecks();
  const studiedDecks = Object.keys(progress).length;
  const reviewCount = getReviewList().length;

  let totalAnswered = 0;
  let totalCorrect = 0;
  Object.values(progress).forEach((p) => {
    totalAnswered += p.attempted || 0;
    totalCorrect += p.correct || 0;
  });
  const overallAccuracy = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  document.getElementById("stat-decks").textContent = `${studiedDecks} / ${decks.length}`;
  document.getElementById("stat-accuracy").textContent = `${overallAccuracy}%`;
  document.getElementById("stat-review").textContent = reviewCount;
  document.getElementById("stat-streak").textContent = "3日";
}

function renderDecks(filter) {
  const wrap = document.getElementById("deck-grid");
  const decks = getAllDecks().filter((d) => filter === "all" || d.subject === filter);
  const progress = getProgress();

  wrap.innerHTML = decks
    .map((deck) => {
      const questions = getQuestionsByDeck(deck.id);
      const total = questions.length;
      const p = progress[deck.id];
      const pct = p && total ? Math.min(100, Math.round((p.attempted / total) * 100)) : 0;
      const startedLabel = p ? "つづきから" : "はじめる";

      return `
        <div class="subject-card">
          <div class="subject-emoji ${toneEmojiClass(deck.tone)}">${deck.icon}</div>
          <div>
            <div class="subject-title">${deck.title}</div>
            <div class="subject-meta">${deck.grade} ・ 全${total}問</div>
          </div>
          <div>
            <div class="progress-row">
              <span>進捗</span>
              <span>${pct}%</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="subject-actions">
            <a class="btn btn-primary btn-sm" href="quiz.html?deck=${deck.id}">${startedLabel}</a>
            <a class="btn btn-outline btn-sm" href="flashcard.html?deck=${deck.id}">カード</a>
          </div>
        </div>`;
    })
    .join("");

  if (!decks.length) {
    wrap.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--color-text-muted);">この教科の問題セットはまだありません。</div>`;
  }
}

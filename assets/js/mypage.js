document.addEventListener("DOMContentLoaded", () => {
  requireLogin();
  renderProfile();
  renderOverview();
  renderSubjectProgress();
  renderHistory();
});

function renderProfile() {
  const user = getUser();
  if (!user) return;
  document.getElementById("profile-name").textContent = user.name;
  document.getElementById("profile-email").textContent = user.email;
  document.getElementById("profile-avatar").textContent = user.name.slice(0, 1);
  document.getElementById("profile-grade").textContent = user.grade;
  document.getElementById("profile-joined").textContent = `${user.joinedAt} から利用中`;
}

function renderOverview() {
  const progress = getProgress();
  const history = getHistory();
  const reviewCount = getReviewList().length;

  let totalAnswered = 0;
  let totalCorrect = 0;
  Object.values(progress).forEach((p) => {
    totalAnswered += p.attempted || 0;
    totalCorrect += p.correct || 0;
  });
  const accuracy = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  document.getElementById("ov-sessions").textContent = history.length;
  document.getElementById("ov-accuracy").textContent = `${accuracy}%`;
  document.getElementById("ov-review").textContent = reviewCount;
  document.getElementById("ov-decks").textContent = Object.keys(progress).length;
}

function renderSubjectProgress() {
  const progress = getProgress();
  const decks = getAllDecks();
  const wrap = document.getElementById("subject-progress-list");

  const studied = decks.filter((d) => progress[d.id]);

  if (!studied.length) {
    wrap.innerHTML = `<p style="color:var(--color-text-muted);font-size:13.5px;">まだ学習履歴がありません。ホームからテストを始めましょう。</p>`;
    return;
  }

  wrap.innerHTML = studied
    .map((deck) => {
      const p = progress[deck.id];
      const total = getQuestionsByDeck(deck.id).length || 1;
      const pct = Math.min(100, Math.round((p.attempted / total) * 100));
      return `
        <div class="subject-progress-row">
          <div class="emoji-sm subject-emoji ${toneEmojiClass(deck.tone)}">${deck.icon}</div>
          <div class="info">
            <div class="name">${deck.title}</div>
            <div class="progress-track"><div class="progress-fill lime" style="width:${pct}%"></div></div>
          </div>
          <div class="pct">${pct}%</div>
        </div>`;
    })
    .join("");
}

function renderHistory() {
  const history = getHistory();
  const tbody = document.getElementById("history-body");

  if (!history.length) {
    document.getElementById("history-empty").style.display = "block";
    document.getElementById("history-table-wrap").style.display = "none";
    return;
  }

  tbody.innerHTML = history
    .map((h) => {
      const pct = h.total ? Math.round((h.score / h.total) * 100) : 0;
      const tier = pct >= 80 ? "good" : pct >= 50 ? "mid" : "low";
      return `
        <tr>
          <td>${h.date}</td>
          <td>${h.deckTitle}</td>
          <td><span class="badge badge-muted">${h.type}</span></td>
          <td><span class="score-tag ${tier}">${h.score}/${h.total} (${pct}%)</span></td>
        </tr>`;
    })
    .join("");
}

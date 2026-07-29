document.addEventListener("DOMContentLoaded", () => {
  requireLogin();
  renderReviewList();
});

function renderReviewList() {
  const list = getReviewList();
  const wrap = document.getElementById("review-list");
  const emptyState = document.getElementById("review-empty");
  const countLabel = document.getElementById("review-count-label");

  countLabel.textContent = `未消化の問題: ${list.length}問`;

  if (!list.length) {
    wrap.style.display = "none";
    emptyState.style.display = "block";
    return;
  }
  wrap.style.display = "block";
  emptyState.style.display = "none";

  wrap.innerHTML = list
    .map((item) => {
      const deck = getDeckById(item.deckId);
      const questions = getQuestionsByDeck(item.deckId);
      const q = questions.find((qq) => qq.id === item.questionId);
      if (!deck || !q) return "";

      const choices = shuffle(q.choices.map((text, i) => ({ text, correct: i === 0 })));
      const letters = ["A", "B", "C", "D"];
      const itemKey = `${item.deckId}__${q.id}`;

      return `
        <div class="review-item" id="review-${itemKey}">
          <div class="review-item-head">
            <span class="subject-emoji" style="width:30px;height:30px;font-size:15px;" class="subject-emoji ${toneEmojiClass(deck.tone)}">${deck.icon}</span>
            <span class="deck-name">${deck.title}</span>
            <span class="badge badge-danger">${item.missCount || 1}回 間違い</span>
            <span class="miss-count">${q.audio ? "🔊 音声あり" : ""}</span>
          </div>
          <div class="review-question">${q.prompt}${q.sub ? ` <span style="color:var(--color-text-muted);font-weight:600;font-size:14px;">(${q.sub})</span>` : ""}</div>
          ${q.audio ? `<button class="btn btn-speak btn-sm" data-speak="${escapeAttr(q.audio)}" data-lang="${q.lang || "en-US"}" style="margin-bottom:14px;">🔊 音声を聞く</button>` : ""}
          <div class="review-choice-grid">
            ${choices
              .map(
                (c, i) => `
              <button class="choice-btn" data-correct="${c.correct}">
                <span class="choice-letter">${letters[i]}</span>
                <span>${c.text}</span>
              </button>`
              )
              .join("")}
          </div>
          <div class="review-feedback"></div>
        </div>`;
    })
    .join("");

  wrap.querySelectorAll(".review-item").forEach((itemEl) => {
    itemEl.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakText(btn.dataset.speak, btn.dataset.lang, btn));
    });
    itemEl.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => onReviewAnswer(itemEl, btn));
    });
  });
}

function onReviewAnswer(itemEl, btn) {
  if (itemEl.dataset.locked === "true") return;
  itemEl.dataset.locked = "true";

  const [deckId, questionIdStr] = itemEl.id.replace("review-", "").split("__");
  const questionId = Number(questionIdStr);
  const isCorrect = btn.dataset.correct === "true";

  itemEl.querySelectorAll(".choice-btn").forEach((b) => {
    b.disabled = true;
    if (b.dataset.correct === "true") b.classList.add("is-correct");
    else if (b === btn) b.classList.add("is-wrong");
    else b.classList.add("is-dim");
  });

  const feedback = itemEl.querySelector(".review-feedback");
  feedback.classList.add("show");

  if (isCorrect) {
    feedback.textContent = "正解！ この問題は復習一覧から削除されます。";
    feedback.style.color = "var(--color-success)";
    setTimeout(() => {
      removeFromReview(deckId, questionId);
      itemEl.classList.add("is-clearing");
      setTimeout(renderReviewList, 320);
    }, 700);
  } else {
    feedback.textContent = "また間違えました。もう少し復習しましょう。";
    feedback.style.color = "var(--color-danger)";
    addToReview(deckId, questionId);
  }
}

function escapeAttr(str) {
  return String(str).replace(/"/g, "&quot;");
}

let quizState = {
  deck: null,
  questions: [],
  index: 0,
  correct: 0,
  answered: 0,
  locked: false,
};

document.addEventListener("DOMContentLoaded", () => {
  requireLogin();
  const deckId = qs("deck") || "eng-g1";
  const deck = getDeckById(deckId);
  const questions = shuffle(getQuestionsByDeck(deckId));

  if (!deck || !questions.length) {
    document.getElementById("quiz-card").innerHTML =
      '<p style="padding:30px 0;">この問題セットにはまだ問題が登録されていません。</p><a class="btn btn-primary" href="home.html">ホームへ戻る</a>';
    return;
  }

  quizState.deck = deck;
  quizState.questions = questions;

  document.getElementById("deck-title").textContent = deck.title;
  renderQuestion();
});

function renderQuestion() {
  const { deck, questions, index } = quizState;
  quizState.locked = false;
  const q = questions[index];
  const choices = shuffle(
    q.choices.map((text, i) => ({ text, correct: i === 0 }))
  );

  document.getElementById("quiz-question").textContent = q.prompt;
  document.getElementById("quiz-question-sub").textContent = q.sub || "";
  document.getElementById("quiz-question-sub").style.display = q.sub ? "block" : "none";

  const speakBtn = document.getElementById("speak-btn");
  if (q.audio) {
    speakBtn.style.display = "inline-flex";
    speakBtn.onclick = () => speakText(q.audio, q.lang, speakBtn);
  } else {
    speakBtn.style.display = "none";
  }

  const grid = document.getElementById("choice-grid");
  const letters = ["A", "B", "C", "D"];
  grid.innerHTML = choices
    .map(
      (c, i) => `
      <button class="choice-btn" data-correct="${c.correct}" data-index="${i}">
        <span class="choice-letter">${letters[i]}</span>
        <span>${c.text}</span>
      </button>`
    )
    .join("");

  grid.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => onAnswer(btn));
  });

  document.getElementById("quiz-feedback").classList.remove("show");
  document.getElementById("next-btn").style.display = "none";

  const total = questions.length;
  document.getElementById("quiz-progress-fill").style.width = `${(index / total) * 100}%`;
  document.getElementById("quiz-progress-label").textContent = `問題 ${index + 1} / ${total}`;
  document.getElementById("quiz-score").textContent = `正解 ${quizState.correct} / ${quizState.answered}`;
}

function onAnswer(btn) {
  if (quizState.locked) return;
  quizState.locked = true;

  const { deck, questions, index } = quizState;
  const q = questions[index];
  const isCorrect = btn.dataset.correct === "true";
  quizState.answered++;
  if (isCorrect) quizState.correct++;

  document.querySelectorAll(".choice-btn").forEach((b) => {
    b.disabled = true;
    if (b.dataset.correct === "true") {
      b.classList.add("is-correct");
    } else if (b === btn) {
      b.classList.add("is-wrong");
    } else {
      b.classList.add("is-dim");
    }
  });

  const feedback = document.getElementById("quiz-feedback");
  feedback.classList.remove("correct", "wrong");
  if (isCorrect) {
    feedback.textContent = "正解！ よくできました 🎉";
    feedback.classList.add("correct");
    if (isInReview(deck.id, q.id)) removeFromReview(deck.id, q.id);
  } else {
    feedback.textContent = `不正解… 正解は「${q.choices[0]}」。あとで復習一覧に追加されます。`;
    feedback.classList.add("wrong");
    addToReview(deck.id, q.id);
  }
  feedback.classList.add("show");

  document.getElementById("quiz-score").textContent = `正解 ${quizState.correct} / ${quizState.answered}`;

  const nextBtn = document.getElementById("next-btn");
  nextBtn.style.display = "inline-flex";
  nextBtn.textContent = index === questions.length - 1 ? "結果を見る" : "次の問題へ";
}

function nextQuestion() {
  quizState.index++;
  if (quizState.index >= quizState.questions.length) {
    finishQuiz();
  } else {
    renderQuestion();
  }
}

function finishQuiz() {
  const { deck, questions, correct, answered } = quizState;
  updateDeckProgress(deck.id, questions.length, correct, answered);
  addHistory({
    deckId: deck.id,
    deckTitle: deck.title,
    type: "4択テスト",
    score: correct,
    total: answered,
  });

  const pct = answered ? Math.round((correct / answered) * 100) : 0;

  document.getElementById("quiz-topbar").style.display = "none";
  const card = document.getElementById("quiz-card");
  card.innerHTML = `
    <div class="quiz-result">
      <div class="eyebrow">テスト結果</div>
      <div class="score-circle" style="--pct:${pct}">
        <div class="score-circle-inner">
          <div class="score-num">${pct}%</div>
          <div class="score-sub">${correct} / ${answered} 問正解</div>
        </div>
      </div>
      <h2 style="font-size:20px;font-weight:800;">${deck.title} お疲れさまでした！</h2>
      <p style="color:var(--color-text-muted);margin-top:6px;">
        ${pct >= 80 ? "素晴らしい正答率です。この調子で続けましょう。" : "間違えた問題は復習一覧に追加されました。時間をおいて解き直しましょう。"}
      </p>
      <div class="result-actions">
        <a class="btn btn-outline" href="home.html">ホームへ戻る</a>
        <a class="btn btn-secondary" href="review.html">復習一覧を見る</a>
        <a class="btn btn-primary" href="quiz.html?deck=${deck.id}">もう一度挑戦</a>
      </div>
    </div>`;
}

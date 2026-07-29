let flashState = {
  deck: null,
  questions: [],
  index: 0,
  known: 0,
  reviewed: 0,
};

document.addEventListener("DOMContentLoaded", () => {
  requireLogin();
  const deckId = qs("deck") || "eng-g1";
  const deck = getDeckById(deckId);
  const questions = shuffle(getQuestionsByDeck(deckId));

  if (!deck || !questions.length) {
    document.getElementById("flash-stage").innerHTML =
      '<p style="padding:30px 0;">この問題セットにはまだカードが登録されていません。</p>';
    return;
  }

  flashState.deck = deck;
  flashState.questions = questions;

  document.getElementById("deck-title").textContent = deck.title;

  document.getElementById("flip-card").addEventListener("click", flipCard);
  document.getElementById("speak-btn").addEventListener("click", () => {
    const q = flashState.questions[flashState.index];
    speakText(q.audio || q.prompt, q.lang || "en-US", document.getElementById("speak-btn"));
  });
  document.getElementById("know-btn").addEventListener("click", () => markCard(true));
  document.getElementById("unknown-btn").addEventListener("click", () => markCard(false));

  renderCard();
});

function renderCard() {
  const { questions, index } = flashState;
  const q = questions[index];
  const card = document.getElementById("flip-card");
  card.classList.remove("is-flipped");

  document.getElementById("card-front-word").textContent = q.prompt;
  document.getElementById("card-front-sub").textContent = q.sub || "";
  document.getElementById("card-back-word").textContent = q.choices[0];

  const speakBtn = document.getElementById("speak-btn");
  speakBtn.style.display = q.audio || q.lang === "en-US" || q.prompt ? "inline-flex" : "none";

  document.getElementById("flash-counter").textContent = `${index + 1} / ${questions.length} 枚目 ・ 覚えた ${flashState.known} 枚`;
}

function flipCard() {
  document.getElementById("flip-card").classList.toggle("is-flipped");
}

function markCard(known) {
  const { deck, questions, index } = flashState;
  const q = questions[index];
  flashState.reviewed++;

  if (known) {
    flashState.known++;
    if (isInReview(deck.id, q.id)) removeFromReview(deck.id, q.id);
  } else {
    addToReview(deck.id, q.id);
  }

  if (index >= questions.length - 1) {
    finishDeck();
  } else {
    flashState.index++;
    renderCard();
  }
}

function finishDeck() {
  const { deck, questions, known, reviewed } = flashState;
  updateDeckProgress(deck.id, questions.length, known, reviewed);
  addHistory({
    deckId: deck.id,
    deckTitle: deck.title,
    type: "フラッシュカード",
    score: known,
    total: reviewed,
  });

  document.getElementById("flash-stage").innerHTML = `
    <div class="quiz-result">
      <div class="eyebrow">カード終了</div>
      <h2 style="font-size:20px;font-weight:800;">全${questions.length}枚 終わりました！</h2>
      <p style="color:var(--color-text-muted);margin-top:6px;">
        覚えた: ${known}枚 ／ まだの: ${reviewed - known}枚
      </p>
      <div class="result-actions">
        <a class="btn btn-outline" href="home.html">ホームへ戻る</a>
        <a class="btn btn-secondary" href="review.html">復習一覧を見る</a>
        <a class="btn btn-primary" href="flashcard.html?deck=${deck.id}">もう一度</a>
      </div>
    </div>`;
  document.getElementById("flash-controls").style.display = "none";
  document.getElementById("flash-know-row").style.display = "none";
}

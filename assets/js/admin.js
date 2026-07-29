document.addEventListener("DOMContentLoaded", () => {
  requireLogin();
  renderDeckTable();

  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      document.querySelectorAll(".admin-panel").forEach((p) => (p.style.display = "none"));
      document.getElementById(tab.dataset.panel).style.display = "block";
    });
  });

  document.getElementById("csv-input").addEventListener("input", renderCsvPreview);
  document.getElementById("import-btn").addEventListener("click", importCsv);

  document.querySelectorAll("[data-sample-fill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("csv-input").value = btn.dataset.sampleFill;
      renderCsvPreview();
    });
  });
});

function renderDeckTable() {
  const tbody = document.getElementById("deck-table-body");
  const decks = getAllDecks();

  tbody.innerHTML = decks
    .map((d) => {
      const count = getQuestionsByDeck(d.id).length;
      return `
        <tr>
          <td><span class="subject-emoji ${toneEmojiClass(d.tone)}" style="width:32px;height:32px;font-size:15px;">${d.icon}</span></td>
          <td class="deck-table-name">${d.title}</td>
          <td>${d.subjectLabel}</td>
          <td>${d.grade}</td>
          <td>${count}問</td>
          <td><span class="badge badge-orange">${d.source || "AI生成"}</span></td>
          <td>
            <div class="deck-table-actions">
              <button class="btn btn-outline btn-sm" onclick="showToast('デモ版のため編集は保存されません')">編集</button>
              <button class="btn btn-ghost btn-sm" onclick="showToast('デモ版のため削除は無効化されています')">削除</button>
            </div>
          </td>
        </tr>`;
    })
    .join("");
}

function renderCsvPreview() {
  const raw = document.getElementById("csv-input").value.trim();
  const previewWrap = document.getElementById("csv-preview-wrap");
  const previewTable = document.getElementById("csv-preview-table");
  const importBtn = document.getElementById("import-btn");

  if (!raw) {
    previewWrap.style.display = "none";
    importBtn.disabled = true;
    return;
  }

  const rows = raw
    .split("\n")
    .map((r) => r.trim())
    .filter(Boolean)
    .map((r) => r.split(",").map((c) => c.trim()));

  const valid = rows.filter((r) => r.length >= 3);

  if (!valid.length) {
    previewWrap.style.display = "none";
    importBtn.disabled = true;
    return;
  }

  previewWrap.style.display = "block";
  previewTable.innerHTML = `
    <tr><th>問題文</th><th>正解</th><th>誤答の選択肢</th></tr>
    ${valid
      .map(
        (r) =>
          `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r.slice(2).join(" ／ ")}</td></tr>`
      )
      .join("")}
  `;
  importBtn.disabled = false;
  importBtn.textContent = `この${valid.length}問を取り込む`;
}

function importCsv() {
  const deckName = document.getElementById("new-deck-name").value.trim() || "カスタム問題セット";
  const subjectLabel = document.getElementById("new-deck-subject").value;
  const grade = document.getElementById("new-deck-grade").value.trim() || "指定なし";
  const raw = document.getElementById("csv-input").value.trim();

  const rows = raw
    .split("\n")
    .map((r) => r.trim())
    .filter(Boolean)
    .map((r) => r.split(",").map((c) => c.trim()))
    .filter((r) => r.length >= 3);

  if (!rows.length) return;

  const deckId = "custom-" + Date.now();
  const questions = rows.map((r, i) => ({
    id: i + 1,
    prompt: r[0],
    sub: "",
    choices: [r[1], ...r.slice(2)],
    audio: null,
  }));

  const customDecks = JSON.parse(localStorage.getItem("citrus_custom_decks") || "[]");
  customDecks.push({
    id: deckId,
    subject: "custom",
    subjectLabel,
    grade,
    title: deckName,
    icon: "📘",
    tone: "blue",
    description: "管理画面から追加されたオリジナル問題セット",
    source: "手動インポート",
  });
  localStorage.setItem("citrus_custom_decks", JSON.stringify(customDecks));

  const customQuestions = JSON.parse(localStorage.getItem("citrus_custom_questions") || "{}");
  customQuestions[deckId] = questions;
  localStorage.setItem("citrus_custom_questions", JSON.stringify(customQuestions));

  showToast(`「${deckName}」を追加しました（${questions.length}問）`);
  document.getElementById("csv-input").value = "";
  document.getElementById("new-deck-name").value = "";
  renderCsvPreview();
  renderDeckTable();
}

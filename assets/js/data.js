/* ==========================================================================
   Citrus Learning - Mock content data
   AI生成データのモック。本番では管理画面（content-admin.html）から
   教科ごとに問題データを流し込む想定。
   ========================================================================== */

const DECKS = [
  {
    id: "eng-g1",
    subject: "english",
    subjectLabel: "英語",
    grade: "中学1年",
    title: "英単語 中学1年",
    icon: "🍊",
    tone: "orange",
    description: "教科書レベルの基礎英単語",
    source: "AI生成（要レビュー）",
  },
  {
    id: "eng-g2",
    subject: "english",
    subjectLabel: "英語",
    grade: "中学2年",
    title: "英単語 中学2年",
    icon: "🍋",
    tone: "lemon",
    description: "中2教科書対応の英単語",
    source: "AI生成（要レビュー）",
  },
  {
    id: "eng-g3",
    subject: "english",
    subjectLabel: "英語",
    grade: "中学3年",
    title: "英単語 中学3年",
    icon: "🍇",
    tone: "grape",
    description: "受験も見据えた英単語",
    source: "AI生成（要レビュー）",
  },
  {
    id: "kanji-g1",
    subject: "kanji",
    subjectLabel: "漢字",
    grade: "中学1年",
    title: "漢字 中学1年",
    icon: "文",
    tone: "lime",
    description: "読み書き基礎漢字",
    source: "AI生成（要レビュー）",
  },
  {
    id: "wh-basic",
    subject: "history",
    subjectLabel: "世界史",
    grade: "中学生〜",
    title: "世界史 基礎編",
    icon: "🌍",
    tone: "blue",
    description: "古代文明〜近代の基礎知識",
    source: "AI生成（要レビュー）",
  },
];

/* 各デッキの問題データ。quiz / flashcard 共通で利用。
   choices[0] が常に正解。表示側でシャッフルする。 */
const QUESTIONS = {
  "eng-g1": [
    { id: 1, prompt: "apple", sub: "アップル", choices: ["りんご", "いぬ", "ほん", "くるま"], audio: "apple", lang: "en-US" },
    { id: 2, prompt: "friend", sub: "フレンド", choices: ["友達", "先生", "家族", "学校"], audio: "friend", lang: "en-US" },
    { id: 3, prompt: "school", sub: "スクール", choices: ["学校", "病院", "公園", "図書館"], audio: "school", lang: "en-US" },
    { id: 4, prompt: "morning", sub: "モーニング", choices: ["朝", "夜", "昼", "夕方"], audio: "morning", lang: "en-US" },
    { id: 5, prompt: "study", sub: "スタディ", choices: ["勉強する", "遊ぶ", "眠る", "走る"], audio: "study", lang: "en-US" },
    { id: 6, prompt: "book", sub: "ブック", choices: ["本", "机", "椅子", "窓"], audio: "book", lang: "en-US" },
    { id: 7, prompt: "happy", sub: "ハッピー", choices: ["幸せな", "悲しい", "怒った", "眠い"], audio: "happy", lang: "en-US" },
    { id: 8, prompt: "dog", sub: "ドッグ", choices: ["犬", "猫", "鳥", "魚"], audio: "dog", lang: "en-US" },
    { id: 9, prompt: "water", sub: "ウォーター", choices: ["水", "火", "土", "空気"], audio: "water", lang: "en-US" },
    { id: 10, prompt: "family", sub: "ファミリー", choices: ["家族", "友人", "先生", "隣人"], audio: "family", lang: "en-US" },
    { id: 11, prompt: "run", sub: "ラン", choices: ["走る", "歩く", "泳ぐ", "飛ぶ"], audio: "run", lang: "en-US" },
    { id: 12, prompt: "weekend", sub: "ウィークエンド", choices: ["週末", "平日", "祝日", "来週"], audio: "weekend", lang: "en-US" },
  ],
  "eng-g2": [
    { id: 1, prompt: "opinion", sub: "オピニオン", choices: ["意見", "問題", "理由", "結果"], audio: "opinion", lang: "en-US" },
    { id: 2, prompt: "decide", sub: "ディサイド", choices: ["決める", "忘れる", "考える", "話す"], audio: "decide", lang: "en-US" },
    { id: 3, prompt: "environment", sub: "エンバイロンメント", choices: ["環境", "経済", "歴史", "文化"], audio: "environment", lang: "en-US" },
    { id: 4, prompt: "improve", sub: "インプルーヴ", choices: ["改善する", "壊す", "無視する", "止める"], audio: "improve", lang: "en-US" },
    { id: 5, prompt: "culture", sub: "カルチャー", choices: ["文化", "科学", "気候", "経済"], audio: "culture", lang: "en-US" },
    { id: 6, prompt: "communicate", sub: "コミュニケート", choices: ["伝える", "隠す", "作る", "測る"], audio: "communicate", lang: "en-US" },
    { id: 7, prompt: "similar", sub: "シミラー", choices: ["似ている", "反対の", "珍しい", "難しい"], audio: "similar", lang: "en-US" },
    { id: 8, prompt: "success", sub: "サクセス", choices: ["成功", "失敗", "努力", "挑戦"], audio: "success", lang: "en-US" },
    { id: 9, prompt: "several", sub: "セベラル", choices: ["いくつかの", "すべての", "一つの", "最後の"], audio: "several", lang: "en-US" },
    { id: 10, prompt: "expensive", sub: "エクスペンシブ", choices: ["高価な", "安い", "軽い", "重い"], audio: "expensive", lang: "en-US" },
  ],
  "eng-g3": [
    { id: 1, prompt: "achieve", sub: "アチーブ", choices: ["達成する", "諦める", "延期する", "拒否する"], audio: "achieve", lang: "en-US" },
    { id: 2, prompt: "essential", sub: "エッセンシャル", choices: ["不可欠な", "無関係な", "余分な", "曖昧な"], audio: "essential", lang: "en-US" },
    { id: 3, prompt: "conclude", sub: "コンクルード", choices: ["結論づける", "開始する", "疑う", "中断する"], audio: "conclude", lang: "en-US" },
    { id: 4, prompt: "reduce", sub: "リデュース", choices: ["減らす", "増やす", "維持する", "測る"], audio: "reduce", lang: "en-US" },
    { id: 5, prompt: "immediately", sub: "イミディエイトリー", choices: ["すぐに", "後で", "たまに", "決して〜ない"], audio: "immediately", lang: "en-US" },
    { id: 6, prompt: "global", sub: "グローバル", choices: ["世界的な", "地域の", "個人的な", "歴史的な"], audio: "global", lang: "en-US" },
    { id: 7, prompt: "opportunity", sub: "オポチュニティ", choices: ["機会", "危機", "義務", "習慣"], audio: "opportunity", lang: "en-US" },
    { id: 8, prompt: "consider", sub: "コンシダー", choices: ["考慮する", "無視する", "拒む", "急ぐ"], audio: "consider", lang: "en-US" },
    { id: 9, prompt: "various", sub: "ヴァリアス", choices: ["様々な", "唯一の", "同じ", "単純な"], audio: "various", lang: "en-US" },
    { id: 10, prompt: "response", sub: "レスポンス", choices: ["返答", "質問", "沈黙", "命令"], audio: "response", lang: "en-US" },
  ],
  "kanji-g1": [
    { id: 1, prompt: "「絶対」の読み方は？", sub: "熟語の読み", choices: ["ぜったい", "ぜつたい", "せつだい", "ぜつだい"], audio: "絶対", lang: "ja-JP" },
    { id: 2, prompt: "「机」の読み方は？", sub: "訓読み", choices: ["つくえ", "いす", "たな", "まど"], audio: "机", lang: "ja-JP" },
    { id: 3, prompt: "「郵便」の読み方は？", sub: "熟語の読み", choices: ["ゆうびん", "ゆびん", "ゆうべん", "ゆうひん"], audio: "郵便", lang: "ja-JP" },
    { id: 4, prompt: "「規則」の読み方は？", sub: "熟語の読み", choices: ["きそく", "きすう", "きそう", "ぎそく"], audio: "規則", lang: "ja-JP" },
    { id: 5, prompt: "「呼吸」の読み方は？", sub: "熟語の読み", choices: ["こきゅう", "こきょう", "こうきゅう", "こうきょう"], audio: "呼吸", lang: "ja-JP" },
    { id: 6, prompt: "「垂れる」の読み方は？", sub: "訓読み", choices: ["たれる", "すれる", "つれる", "はれる"], audio: "垂れる", lang: "ja-JP" },
    { id: 7, prompt: "「専門」の読み方は？", sub: "熟語の読み", choices: ["せんもん", "せんぶん", "せんめん", "ぜんもん"], audio: "専門", lang: "ja-JP" },
    { id: 8, prompt: "「操作」の読み方は？", sub: "熟語の読み", choices: ["そうさ", "そうさく", "しょうさ", "そうさつ"], audio: "操作", lang: "ja-JP" },
  ],
  "wh-basic": [
    { id: 1, prompt: "ピラミッドが建設された文明は？", sub: "古代文明", choices: ["古代エジプト文明", "メソポタミア文明", "インダス文明", "黄河文明"], audio: null },
    { id: 2, prompt: "紙・火薬・羅針盤を発明した文明は？", sub: "古代文明", choices: ["中国文明", "ギリシャ文明", "ローマ文明", "エジプト文明"], audio: null },
    { id: 3, prompt: "民主政が生まれた古代都市国家は？", sub: "古代ギリシャ", choices: ["アテネ", "スパルタ", "ローマ", "カルタゴ", ], audio: null },
    { id: 4, prompt: "十字軍が派遣された主な目的地は？", sub: "中世ヨーロッパ", choices: ["エルサレム", "パリ", "ロンドン", "北京"], audio: null },
    { id: 5, prompt: "ルネサンスが最初に花開いた地域は？", sub: "近世ヨーロッパ", choices: ["イタリア", "スペイン", "ドイツ", "オランダ"], audio: null },
    { id: 6, prompt: "フランス革命が始まった年は？", sub: "近代史", choices: ["1789年", "1776年", "1804年", "1848年"], audio: null },
    { id: 7, prompt: "産業革命が最初に起こった国は？", sub: "近代史", choices: ["イギリス", "フランス", "ドイツ", "アメリカ"], audio: null },
    { id: 8, prompt: "第一次世界大戦が始まった年は？", sub: "近現代史", choices: ["1914年", "1918年", "1939年", "1929年"], audio: null },
  ],
};

/* ---- localStorage 上に保存されたカスタムデッキ（管理画面から追加） と結合 ---- */
function getAllDecks() {
  const custom = JSON.parse(localStorage.getItem("citrus_custom_decks") || "[]");
  return [...DECKS, ...custom];
}

function getDeckById(id) {
  return getAllDecks().find((d) => d.id === id);
}

function getQuestionsByDeck(id) {
  const custom = JSON.parse(localStorage.getItem("citrus_custom_questions") || "{}");
  return QUESTIONS[id] || custom[id] || [];
}

function toneEmojiClass(tone) {
  return "tone-" + (tone || "orange");
}

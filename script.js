const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const retryBtn = document.getElementById("retryBtn");

const startScreen = document.querySelector(".start-screen");
const quizScreen = document.querySelector(".quiz-screen");
const resultScreen = document.querySelector(".result-screen");

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const resultEl = document.getElementById("result");
const quizNumberEl = document.getElementById("quiz-number");

//最初の質問から始める(進み具合カウント)
let currentQuestion = 0;
// 正解数をカウントする変数
let correctCount = 0;

const questions = [
  {
    text: "俺っちの1番好きな食べ物は？",
    choices: ["ハンバーグ", "オムライス", "トマトパスタ", "牛丼"],
    answer: "オムライス",
    comment: "本当は全部好き！",
  },
  {
    text: "俺っちの実家のペットは？",
    choices: ["いぬ", "ねこ", "とり", "かめ"],
    answer: "いぬ",
    comment: "名前は「にまめ」だよ🐶💖",
  },
  {
    text: "俺っちの苦手なスポーツは？",
    choices: ["サッカー", "バスケ", "スノボー", "バレー"],
    answer: "サッカー",
    comment: "蹴るの苦手で足に当たりもしない・・・",
  },
  {
    text: "俺っち兄弟は？",
    choices: ["一人っ子", "兄がいる", "姉と妹がいる", "兄と姉がいる"],
    answer: "兄と姉がいる",
    comment: "末っ子なんだよね",
  },
  {
    text: "俺っちの好きな映画のジャンルは？",
    choices: ["ロマンス", "コメディー", "SF", "ホラー"],
    answer: "SF",
    comment: "SF映画は映画館で観るのがいいよね！",
  },
];

// 結果に応じてコメントを返す
function getResult(correctAnswers) {
  let message;
  if (correctAnswers <= 2) {
    message = "俺っちとたくさん話そう！";
  } else if (correctAnswers <= 4) {
    message = "俺っちの親友✨";
  } else {
    message = "俺っちマスターだね！";
  }
  return `${questions.length}問中${correctAnswers}問正解！<br>${message}`;
}

// 質問を表示
function showQuestion() {
  const q = questions[currentQuestion];
  quizNumberEl.textContent = `第${currentQuestion + 1}問`;
  questionEl.textContent = q.text;
  choicesEl.innerHTML = "";
  nextBtn.classList.add("hidden"); // 次へボタンを非表示にする

  //選択肢を一つ一つボタン化
  q.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.onclick = () => handleChoice(btn, choice);
    choicesEl.appendChild(btn);
  });
}

// 選択肢を処理する関数
function handleChoice(selectedBtn, choice) {
  const q = questions[currentQuestion];

  // 全てのボタンを無効化
  choicesEl.querySelectorAll("button").forEach((btn) => (btn.disabled = true));

  // クリックされたボタンに 'selected' クラスを追加
  selectedBtn.classList.add("selected");

  // 正解を判定
  const isCorrect = choice === q.answer;
  if (isCorrect) {
    correctCount++; // 正解数を増やす
    selectedBtn.classList.add("correct");
    selectedBtn.textContent = `${choice} ⭕️`; // 正解マークを追加
  } else {
    selectedBtn.classList.add("incorrect");
    selectedBtn.textContent = `${choice} ❌`; // 不正解マークを追加

    // 正解の選択肢に正解マークを追加
    choicesEl.querySelectorAll("button").forEach((btn) => {
      if (btn.textContent === q.answer) {
        btn.classList.add("correct");
        btn.textContent = `${q.answer} ⭕️`;
      }
    });
  }

  // 正解・不正解に関わらず、同じコメントを表示
  questionEl.textContent = q.comment;

  // 次へボタンを表示
  nextBtn.classList.remove("hidden");
}

//スタート画面
startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
});

//次へボタン
nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    resultEl.innerHTML = getResult(correctCount);
  }
});

// もう一度
retryBtn.addEventListener("click", () => {
  currentQuestion = 0;
  correctCount = 0;
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
});

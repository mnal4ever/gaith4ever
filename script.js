const openBtn = document.getElementById("openBtn");
const audioFrame = document.getElementById("audioFrame");

let isPlaying = false;

// PUT YOUR YOUTUBE VIDEO ID HERE
const VIDEO_ID = "WD3qvV_QQ5g"; // replace this

openBtn.addEventListener("click", () => {
  if (!isPlaying) {
    audioFrame.src = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1`;
    openBtn.textContent = "Stop";
    isPlaying = true;
  } else {
    audioFrame.src = ""; // stops audio
    openBtn.textContent = "Open";
    isPlaying = false;
  }
});


 // -------------------------------
// Friends card (3 custom questions with changing buttons)
// -------------------------------
const friendsQuestions = [
  {
    q: "Pick the correct word",
    options: ["ثليج", "جليد", "icecube"],
    answer: "ثليج"
  },
  {
    q: "Pick the number that reminds you of me?",
    options: ["123", "132", "143"],
    answer: "143"
  },
  {
    q: "Which game did you enjoy most with me?",
    options: ["The forest", "Portal 2", "A way out"],
    answer: null
  }
];

let fi = 0;

const fq = document.getElementById("friendsQuestion");
const fs = document.getElementById("friendsStatus");
const friendsNextBtn = document.getElementById("friendsNext");
const friendsChoicesEl = document.getElementById("friendsChoices");
const chips = Array.from(friendsChoicesEl.querySelectorAll(".chip"));

function renderFriendsQuestion() {
  const q = friendsQuestions[fi];
  fq.textContent = q.q;
  fs.textContent = "";

  // update button labels + show only needed amount
  chips.forEach((btn, i) => {
    if (i < q.options.length) {
      btn.style.display = "inline-block";
      btn.textContent = q.options[i];
      btn.classList.remove("selected");
      btn.disabled = false;
    } else {
      btn.style.display = "none";
    }
  });
}

friendsNextBtn.addEventListener("click", () => {
  fi = (fi + 1) % friendsQuestions.length;
  renderFriendsQuestion();
});

chips.forEach((btn) => {
  btn.addEventListener("click", () => {
    const q = friendsQuestions[fi];

    // if this button is hidden, ignore
    if (btn.style.display === "none") return;

    chips.forEach((x) => x.classList.remove("selected"));
    btn.classList.add("selected");

    if (q.answer === null) {
  fs.textContent = "Valid choice 💙";
} else if (btn.textContent === q.answer) {
  fs.textContent = "Correct ✅";
} else {
  fs.textContent = `Wrong — correct answer: ${q.answer}`;
}

  });
});

// -------------------------------
// How well do you know me? (custom quiz)
// -------------------------------
const knowQuestions = [
  {
    prompt: "Your most worn color?",
    options: ["Black", "White", "Blue", "Gray", "Red", "Green"],
    answer: "Black"
  },
  {
    prompt: "Who is وعد؟",
    options: [
      "صحبتي فالاساينمينت",
      "اختي",
      "جارتي",
      "زميلتي فالجامعة"
    ],
    answer: "صحبتي فالاساينمينت"
  },
  {
    prompt: "ايش اكثر اكله ما تحبها؟",
    options: ["مولوخيه", "كبسة", "بيتزا", "مكرونة"],
    answer: "مولوخيه"
  }
];

let knowIndex = -1;

const knowPromptEl = document.getElementById("knowPrompt");
const knowOptionsEl = document.getElementById("knowOptions");
const knowStatusEl = document.getElementById("knowStatus");
const knowStartBtn = document.getElementById("knowStart");

function renderKnowQuestion() {
  knowIndex = (knowIndex + 1) % knowQuestions.length;
  const q = knowQuestions[knowIndex];

  knowPromptEl.textContent = q.prompt;
  knowOptionsEl.innerHTML = "";
  knowStatusEl.textContent = "";

  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = opt;

    btn.addEventListener("click", () => {
      // clear previous styles
      const all = knowOptionsEl.querySelectorAll(".quiz-option");
      all.forEach((b) => b.classList.remove("correct", "wrong"));

      if (opt === q.answer) {
        btn.classList.add("correct");
        knowStatusEl.textContent = "Correct ✅";
      } else {
        btn.classList.add("wrong");
        knowStatusEl.textContent = `Wrong — correct answer: ${q.answer}`;
      }
    });

    knowOptionsEl.appendChild(btn);
  });

  // After first click, it becomes "Next"
  knowStartBtn.textContent = "Next";
}

knowStartBtn.addEventListener("click", renderKnowQuestion);


// Load first question immediately
renderFriendsQuestion();

// -------------------------------
// Proud slider
// -------------------------------
const proudRange = document.getElementById("proudRange");
const proudValue = document.getElementById("proudValue");

if (proudRange && proudValue) {
  proudValue.textContent = proudRange.value + " / 10";

  proudRange.addEventListener("input", () => {
    proudValue.textContent = proudRange.value + " / 10";
  });
}


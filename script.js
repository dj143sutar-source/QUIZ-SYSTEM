const questions = [
  {
    question: "Which company developed Java?",
    options: ["Microsoft", "Sun Microsystems", "Google", "IBM"],
    answer: 2
  },
  {
    question: "Which keyword is used to inherit a class in Java?",
    options: ["implement", "super", "extends", "this"],
    answer: 3
  },
  {
    question: "Which method is the entry point of a Java program?",
    options: ["init()", "main()", "run()", "start()"],
    answer: 2
  },
  {
    question: "Which data type is used to create a variable that should store text?",
    options: ["String", "int", "float", "char"],
    answer: 1
  },
  {
    question: "Which of the following is not a java feature?",
    options: ["object-oriented", "Portable", "Dynamic", "use of pointers"],
    answer: 4
  },
  {
    question: "Which symbol is used to end a statement in Java?",
options: [".", ",", ";", ":"],
answer: 3
  }
];

let currentQuestion = 0;
let score = 0;

function showQuestion() {
  if (currentQuestion < questions.length) {
    const q = questions[currentQuestion];
    document.getElementById("question").innerText = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((opt, index) => {
      const btn = document.createElement("button");
      btn.innerText = opt;
      btn.classList.add("option-btn");
      btn.onclick = () => checkAnswer(index);
      optionsDiv.appendChild(btn);
    });
  } else {
    showResult();
  }
}

function checkAnswer(selected) {
  if (selected+1 === questions[currentQuestion].answer) {
    score++;
  }
  currentQuestion++;
  showQuestion();
}

function showResult() {
  document.getElementById("question-box").classList.add("hidden");
  document.getElementById("result-box").classList.remove("hidden");
  document.getElementById("score").innerText = `your score: ${score} / ${questions.length}`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  document.getElementById("result-box").classList.add("hidden");
  document.getElementById("question-box").classList.remove("hidden");
  showQuestion();
}

document.getElementById("next-btn").addEventListener("click", () => {
  currentQuestion++;
  showQuestion();
});

showQuestion();
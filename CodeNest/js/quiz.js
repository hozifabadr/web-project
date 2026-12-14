// ===== كود صفحة الكويز =====

// الأسئلة: answer هو رقم الإجابة الصح (بيبدأ من 0)
var questions = [
  { q: "Which tag is used to create a link?",        options: ["<img>", "<a>", "<p>", "<div>"],                                   answer: 1 },
  { q: "Which CSS property changes the text color?", options: ["font-color", "text-style", "color", "background"],               answer: 2 },
  { q: "Which keyword creates a variable in JavaScript?", options: ["var", "int", "string", "dim"],                               answer: 0 },
  { q: "In Bootstrap, how many columns are in the grid?", options: ["6", "10", "12", "16"],                                       answer: 2 },
  { q: "Which method selects an element by its id?",  options: ["getElementById", "getElement", "selectId", "findById"],         answer: 0 }
];

var quizBox = document.getElementById("quizBox");
var submitBtn = document.getElementById("submitBtn");
var resetBtn = document.getElementById("resetBtn");
var result = document.getElementById("result");

// عرض الأسئلة
function showQuiz() {
  quizBox.innerHTML = "";

  for (var i = 0; i < questions.length; i++) {
    var html = '<div class="card p-3 mb-3" style="animation-delay: ' + (i * 0.1) + 's">';
    html += "<h6>" + (i + 1) + ". " + questions[i].q + "</h6>";

    for (var j = 0; j < questions[i].options.length; j++) {
      html += '<label class="option-label" id="opt-' + i + "-" + j + '">' +
              '<input type="radio" name="q' + i + '" value="' + j + '"> ' +
              questions[i].options[j].replace("<", "&lt;").replace(">", "&gt;") +
              "</label>";
    }
    html += "</div>";
    quizBox.innerHTML += html;
  }

  result.innerHTML = "";
  submitBtn.classList.remove("d-none");
  resetBtn.classList.add("d-none");
}

// تصحيح الإجابات
function checkAnswers() {
  var score = 0;
  var unanswered = 0;

  for (var i = 0; i < questions.length; i++) {
    var chosen = document.querySelector('input[name="q' + i + '"]:checked');

    if (chosen === null) {
      unanswered++;
    }
  }

  // لازم يجاوب على كل الأسئلة الأول
  if (unanswered > 0) {
    result.innerHTML = '<div class="alert alert-warning">Please answer all questions (' + unanswered + " left).</div>";
    return;
  }

  for (var i = 0; i < questions.length; i++) {
    var chosen = document.querySelector('input[name="q' + i + '"]:checked');
    var chosenIndex = Number(chosen.value);
    var right = questions[i].answer;

    // نلون الإجابة الصح بالأخضر
    document.getElementById("opt-" + i + "-" + right).classList.add("correct");

    if (chosenIndex === right) {
      score++;
    } else {
      document.getElementById("opt-" + i + "-" + chosenIndex).classList.add("wrong");
    }
  }

  showResult(score);
}

// عرض النتيجة
function showResult(score) {
  var percent = (score / questions.length) * 100;
  var message = "";
  var color = "";

  if (percent >= 80) {
    message = "Excellent! 🏆";
    color = "success";
  } else if (percent >= 50) {
    message = "Good job, keep learning 👍";
    color = "warning";
  } else {
    message = "Do not give up, try again 💪";
    color = "danger";
  }

  result.innerHTML =
    '<div class="alert alert-' + color + ' text-center">' +
    "<h4>Your score: " + score + " / " + questions.length + "</h4>" +
    "<p>" + message + "</p>" +
    '<div class="progress"><div class="progress-bar bg-' + color + '" style="width:' + percent + '%">' + percent + "%</div></div>" +
    "</div>";

  submitBtn.classList.add("d-none");
  resetBtn.classList.remove("d-none");
}

submitBtn.addEventListener("click", checkAnswers);
resetBtn.addEventListener("click", showQuiz);

showQuiz();

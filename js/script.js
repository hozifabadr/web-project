
var yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}


var themeBtn = document.getElementById("themeBtn");

function setTheme(theme) {
 
  document.documentElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem("theme", theme);
  if (themeBtn) {
    themeBtn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
  }
}


var savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  setTheme(savedTheme);
}

if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    var current = document.documentElement.getAttribute("data-bs-theme");
    if (current === "dark") {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  });
}


var topBtn = document.getElementById("topBtn");
if (topBtn) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      topBtn.style.display = "block";
    } else {
      topBtn.style.display = "none";
    }
  });
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


var revealItems = document.querySelectorAll(".reveal");

function checkReveal() {
  for (var i = 0; i < revealItems.length; i++) {
    var top = revealItems[i].getBoundingClientRect().top;
    if (top < window.innerHeight - 60) {
      revealItems[i].classList.add("show");
    }
  }
}

window.addEventListener("scroll", checkReveal);
window.addEventListener("load", checkReveal);
checkReveal();

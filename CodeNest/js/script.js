// ===== كود JavaScript المشترك بين كل الصفحات =====

// 1) السنة الحالية في الفوتر (Date Object + DOM)
var yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// 2) الوضع الليلي Dark Mode (Event + DOM + localStorage)
var themeBtn = document.getElementById("themeBtn");

function setTheme(theme) {
  // Bootstrap 5.3 بيدعم data-bs-theme
  document.documentElement.setAttribute("data-bs-theme", theme);
  localStorage.setItem("theme", theme);
  if (themeBtn) {
    themeBtn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
  }
}

// نرجّع الوضع اللي المستخدم كان مختاره قبل كده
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

// 3) زرار الرجوع لفوق (Scroll Event)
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

// 4) Reveal: العناصر اللي عليها class="reveal" بتظهر لما نوصلها بالسكرول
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

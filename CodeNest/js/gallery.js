// ===== كود صفحة المعرض =====

var tilesList = document.querySelectorAll(".tile");
var modal = new bootstrap.Modal(document.getElementById("picModal"));

// نعمل Event لكل صورة
for (var i = 0; i < tilesList.length; i++) {
  tilesList[i].addEventListener("click", function () {
    document.getElementById("picTitle").textContent = this.getAttribute("data-title");
    document.getElementById("picEmoji").textContent = this.getAttribute("data-emoji");
    modal.show();
  });
}

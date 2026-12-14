// ===== كود صفحة المدونة: زرار اللايك =====

var likeButtons = document.querySelectorAll(".like-btn");

for (var i = 0; i < likeButtons.length; i++) {
  likeButtons[i].addEventListener("click", function () {
    var counter = this.querySelector(".likes");
    var count = Number(counter.textContent);

    if (this.classList.contains("liked")) {
      // لو عامل لايك قبل كده نشيله
      count = count - 1;
      this.classList.remove("liked");
    } else {
      count = count + 1;
      this.classList.add("liked");
    }
    counter.textContent = count;
  });
}

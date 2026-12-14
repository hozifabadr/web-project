// ===== كود صفحة الأسعار =====

var yearSwitch = document.getElementById("yearSwitch");
var prices = document.querySelectorAll(".price");
var periods = document.querySelectorAll(".period");

// لما المستخدم يبدل بين شهري وسنوي
yearSwitch.addEventListener("change", function () {
  for (var i = 0; i < prices.length; i++) {
    var monthly = Number(prices[i].getAttribute("data-monthly"));

    if (yearSwitch.checked) {
      // السنوي = 12 شهر ناقص خصم 20%
      prices[i].textContent = Math.round(monthly * 12 * 0.8);
      periods[i].textContent = "per year";
    } else {
      prices[i].textContent = monthly;
      periods[i].textContent = "per month";
    }
  }
});

// اختيار الخطة
var chooseButtons = document.querySelectorAll(".choose-btn");

for (var i = 0; i < chooseButtons.length; i++) {
  chooseButtons[i].addEventListener("click", function () {
    var plan = this.getAttribute("data-plan");
    var type = yearSwitch.checked ? "yearly" : "monthly";

    document.getElementById("planMsg").innerHTML =
      '<div class="alert alert-success text-center">You chose the <b>' + plan +
      "</b> plan (" + type + ") 🎉</div>";
  });
}

// ===== كود صفحة التواصل: التحقق من الفورم (Form Validation) =====

var form = document.getElementById("contactForm");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var phoneInput = document.getElementById("phone");
var subjectInput = document.getElementById("subject");
var messageInput = document.getElementById("message");

// عداد الحروف وقت الكتابة
messageInput.addEventListener("input", function () {
  document.getElementById("charCount").textContent = messageInput.value.length;
});

// دالة بتحط أو تشيل شكل الخطأ الأحمر (Bootstrap)
function setValid(input, isValid) {
  if (isValid) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
  }
}

// أول ما المستخدم يدوس Send
form.addEventListener("submit", function (event) {
  event.preventDefault(); // نمنع الصفحة من إنها تعمل refresh

  var allOk = true;

  // 1) الاسم: 3 حروف على الأقل
  if (nameInput.value.trim().length >= 3) {
    setValid(nameInput, true);
  } else {
    setValid(nameInput, false);
    allOk = false;
  }

  // 2) الإيميل: لازم يكون فيه @ و .
  var email = emailInput.value.trim();
  if (email.includes("@") && email.includes(".") && email.length >= 6) {
    setValid(emailInput, true);
  } else {
    setValid(emailInput, false);
    allOk = false;
  }

  // 3) التليفون: 11 رقم
  var phone = phoneInput.value.trim();
  if (phone.length === 11 && !isNaN(phone)) {
    setValid(phoneInput, true);
  } else {
    setValid(phoneInput, false);
    allOk = false;
  }

  // 4) الموضوع: لازم يختار حاجة
  if (subjectInput.value !== "") {
    setValid(subjectInput, true);
  } else {
    setValid(subjectInput, false);
    allOk = false;
  }

  // 5) الرسالة: 10 حروف على الأقل
  if (messageInput.value.trim().length >= 10) {
    setValid(messageInput, true);
  } else {
    setValid(messageInput, false);
    allOk = false;
  }

  // النتيجة النهائية
  var box = document.getElementById("formMsg");
  if (allOk) {
    box.innerHTML =
      '<div class="alert alert-success">Thank you ' + nameInput.value.trim() +
      "! Your message was sent successfully ✅</div>";
    form.reset();
    document.getElementById("charCount").textContent = 0;

    // نشيل علامات الصح الخضرا
    var inputs = form.querySelectorAll(".is-valid");
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].classList.remove("is-valid");
    }
  } else {
    box.innerHTML = '<div class="alert alert-danger">Please fix the errors below ❌</div>';
  }
});

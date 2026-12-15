var form = document.getElementById("contactForm");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var phoneInput = document.getElementById("phone");
var subjectInput = document.getElementById("subject");
var messageInput = document.getElementById("message");

messageInput.addEventListener("input", function () {
  document.getElementById("charCount").textContent = messageInput.value.length;
});


function setValid(input, isValid) {
  if (isValid) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

  var allOk = true;

  
  if (nameInput.value.trim().length >= 3) {
    setValid(nameInput, true);
  } else {
    setValid(nameInput, false);
    allOk = false;
  }

  
  var email = emailInput.value.trim();
  if (email.includes("@") && email.includes(".") && email.length >= 6) {
    setValid(emailInput, true);
  } else {
    setValid(emailInput, false);
    allOk = false;
  }


  var phone = phoneInput.value.trim();
  if (phone.length === 11 && !isNaN(phone)) {
    setValid(phoneInput, true);
  } else {
    setValid(phoneInput, false);
    allOk = false;
  }

  
  if (subjectInput.value !== "") {
    setValid(subjectInput, true);
  } else {
    setValid(subjectInput, false);
    allOk = false;
  }

  
  if (messageInput.value.trim().length >= 10) {
    setValid(messageInput, true);
  } else {
    setValid(messageInput, false);
    allOk = false;
  }

  
  var box = document.getElementById("formMsg");
  if (allOk) {
    box.innerHTML =
      '<div class="alert alert-success">Thank you ' + nameInput.value.trim() +
      "! Your message was sent successfully ✅</div>";
    form.reset();
    document.getElementById("charCount").textContent = 0;
    
    var inputs = form.querySelectorAll(".is-valid");
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].classList.remove("is-valid");
    }
  } else {
    box.innerHTML = '<div class="alert alert-danger">Please fix the errors below ❌</div>';
  }
});

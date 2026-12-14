// ===== كود صفحة الكورسات =====

// Array of Objects: قايمة الكورسات
var courses = [
  { id: 1, title: "HTML for Beginners",   category: "HTML",       price: 20, icon: "📄", desc: "Learn tags, links, images, lists, tables and forms." },
  { id: 2, title: "HTML Forms & Tables",  category: "HTML",       price: 25, icon: "📝", desc: "Build forms and tables the right way." },
  { id: 3, title: "CSS Basics",           category: "CSS",        price: 30, icon: "🎨", desc: "Colors, fonts, box model, display and positioning." },
  { id: 4, title: "CSS Flexbox",          category: "CSS",        price: 35, icon: "📐", desc: "Arrange your page elements easily with Flexbox." },
  { id: 5, title: "JavaScript Basics",    category: "JavaScript", price: 40, icon: "⚡", desc: "Variables, functions, loops, arrays and conditions." },
  { id: 6, title: "JavaScript DOM",       category: "JavaScript", price: 45, icon: "🧩", desc: "Change the page and react to user events." },
  { id: 7, title: "Bootstrap Grid",       category: "Bootstrap",  price: 30, icon: "🧱", desc: "Build responsive layouts with rows and columns." },
  { id: 8, title: "Bootstrap Components", category: "Bootstrap",  price: 35, icon: "🧰", desc: "Navbar, cards, modal, carousel and more." }
];

// المتغيرات اللي بنحتاجها
var currentCategory = "All";   // القسم المختار
var myList = [];               // الكورسات اللي المستخدم اشترك فيها

var coursesList = document.getElementById("coursesList");
var searchBox = document.getElementById("searchBox");
var noResult = document.getElementById("noResult");

// ----- 1) عرض الكورسات (Function + Loop) -----
function showCourses(list) {
  coursesList.innerHTML = "";

  for (var i = 0; i < list.length; i++) {
    var c = list[i];
    coursesList.innerHTML +=
      '<div class="col-12 col-sm-6 col-lg-3">' +
        '<div class="card h-100 text-center">' +
          '<div class="card-body">' +
            '<div class="feature-icon">' + c.icon + '</div>' +
            '<h5 class="card-title mt-2">' + c.title + '</h5>' +
            '<span class="badge bg-info text-dark">' + c.category + '</span>' +
            '<p class="fw-bold mt-2">$' + c.price + '</p>' +
          '</div>' +
          '<div class="card-footer">' +
            '<button class="btn btn-sm btn-outline-primary me-1" onclick="showDetails(' + c.id + ')">Details</button>' +
            '<button class="btn btn-sm btn-main" onclick="enroll(' + c.id + ')">Enroll</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // لو مفيش نتايج نظهر الرسالة
  if (list.length === 0) {
    noResult.classList.remove("d-none");
  } else {
    noResult.classList.add("d-none");
  }
}

// ----- 2) الفلترة بالقسم + البحث -----
function applyFilter() {
  var text = searchBox.value.toLowerCase();
  var result = [];

  for (var i = 0; i < courses.length; i++) {
    var matchCategory = (currentCategory === "All" || courses[i].category === currentCategory);
    var matchText = courses[i].title.toLowerCase().includes(text);

    if (matchCategory && matchText) {
      result.push(courses[i]);
    }
  }
  showCourses(result);
}

function filterCourses(category) {
  currentCategory = category;
  applyFilter();
}

// Event: كل ما المستخدم يكتب في البحث
searchBox.addEventListener("keyup", applyFilter);

// ----- 3) نافذة التفاصيل (Bootstrap Modal) -----
function showDetails(id) {
  var course = findCourse(id);

  document.getElementById("modalTitle").textContent = course.icon + " " + course.title;
  document.getElementById("modalBody").innerHTML =
    "<p><b>Category:</b> " + course.category + "</p>" +
    "<p><b>Price:</b> $" + course.price + "</p>" +
    "<p>" + course.desc + "</p>";

  var modal = new bootstrap.Modal(document.getElementById("detailsModal"));
  modal.show();
}

// دالة بتدور على كورس بالـ id
function findCourse(id) {
  for (var i = 0; i < courses.length; i++) {
    if (courses[i].id === id) {
      return courses[i];
    }
  }
}

// ----- 4) الاشتراك في كورس -----
function enroll(id) {
  var course = findCourse(id);

  // نتأكد إنه مش مشترك قبل كده (if/else)
  for (var i = 0; i < myList.length; i++) {
    if (myList[i].id === id) {
      showMessage("You already enrolled in " + course.title, "warning");
      return;
    }
  }

  myList.push(course);
  showMessage("Enrolled successfully in " + course.title + " ✅", "success");
  showMyCourses();
}

// ----- 5) حذف كورس من القايمة -----
function removeCourse(index) {
  myList.splice(index, 1);
  showMyCourses();
}

// ----- 6) عرض جدول كورساتي وحساب الإجمالي -----
function showMyCourses() {
  var tbody = document.getElementById("myCourses");
  var total = 0;
  tbody.innerHTML = "";

  if (myList.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="text-center">You have not enrolled in any course yet.</td></tr>';
  }

  for (var i = 0; i < myList.length; i++) {
    total = total + myList[i].price;
    tbody.innerHTML +=
      "<tr>" +
        "<td>" + (i + 1) + "</td>" +
        "<td>" + myList[i].title + "</td>" +
        "<td>$" + myList[i].price + "</td>" +
        '<td><button class="btn btn-danger btn-sm" onclick="removeCourse(' + i + ')">X</button></td>' +
      "</tr>";
  }

  document.getElementById("totalPrice").textContent = "$" + total;
}

// ----- 7) رسالة تنبيه (Bootstrap Alert) بتختفي بعد 3 ثواني -----
function showMessage(text, type) {
  var box = document.getElementById("msgBox");
  box.innerHTML = '<div class="alert alert-' + type + ' mt-3">' + text + "</div>";

  setTimeout(function () {
    box.innerHTML = "";
  }, 3000);
}

// أول ما الصفحة تفتح نعرض كل الكورسات
showCourses(courses);

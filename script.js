// get the form and input elements from the page
var loginForm = document.getElementById("login-form");
var nameInput = document.getElementById("full-name");
var languageSelect = document.getElementById("language");
var experienceInput = document.getElementById("experience");
var successCard = document.getElementById("success-card");
var successMessage = document.getElementById("success-message");
var loginAgainBtn = document.getElementById("login-again-btn");
var navLoginBtn = document.getElementById("nav-login-btn");
var heroLoginBtn = document.getElementById("hero-login-btn");

// show an error message and make the input border red
function showError(input, errorId, message) {
  var errorBox = document.getElementById(errorId);
  errorBox.textContent = message;
  input.classList.add("input-error");
  input.classList.remove("input-valid");
  return false;
}

// remove the error message and make the input border green
function clearError(input, errorId) {
  var errorBox = document.getElementById(errorId);
  errorBox.textContent = "";
  input.classList.remove("input-error");
  input.classList.add("input-valid");
  return true;
}

// check the name input
function checkName() {
  var name = nameInput.value.trim();

  // if name is empty show error
  if (name === "") {
    return showError(nameInput, "name-error", "Enter your name.");
  }

  // check every character to allow only letters and spaces
  for (var i = 0; i < name.length; i++) {
    var ch = name[i];
    var isUpper = ch >= "A" && ch <= "Z";
    var isLower = ch >= "a" && ch <= "z";
    if (!isUpper && !isLower && ch !== " ") {
      return showError(nameInput, "name-error", "Use letters and spaces only.");
    }
  }

  if (name.length < 3 || name.length > 40) {
    return showError(nameInput, "name-error", "Name must be at least 3 characters.");
  }

  return clearError(nameInput, "name-error");
}

// check if a programming language is selected
function checkLanguage() {
  if (languageSelect.value === "") {
    return showError(languageSelect, "language-error", "Choose a language.");
  }
  return clearError(languageSelect, "language-error");
}

// check if years of experience is a whole number from 0 to 40
function checkExperience() {
  var value = experienceInput.value.trim();

  if (value === "" && !experienceInput.validity.badInput) {
    return showError(experienceInput, "experience-error", "Enter your experience.");
  }

  var number = Number(value);
  if (experienceInput.validity.badInput || isNaN(number) || number < 0 || number > 40 || number % 1 !== 0) {
    return showError(experienceInput, "experience-error", "Use a whole number from 0 to 40.");
  }

  return clearError(experienceInput, "experience-error");
}

// run all checks when the user submits the form
function handleSubmit(event) {
  event.preventDefault();

  var isNameOk = checkName();
  var isLanguageOk = checkLanguage();
  var isExperienceOk = checkExperience();

  if (!isNameOk || !isLanguageOk || !isExperienceOk) {
    return;
  }

  successMessage.textContent = "Welcome to the arena, " + nameInput.value.trim() +
    "! Language: " + languageSelect.value + ", Experience: " + experienceInput.value.trim() + " years.";

  loginForm.hidden = true;
  successCard.hidden = false;
}

// clear the form and show it again when Login again is clicked
function resetForm() {
  loginForm.reset();
  nameInput.classList.remove("input-valid", "input-error");
  languageSelect.classList.remove("input-valid", "input-error");
  experienceInput.classList.remove("input-valid", "input-error");
  successCard.hidden = true;
  loginForm.hidden = false;
}

// scroll smoothly down to the login form
function scrollToLogin() {
  loginForm.scrollIntoView({ behavior: "smooth" });
}

loginForm.addEventListener("submit", handleSubmit);
nameInput.addEventListener("input", checkName);
experienceInput.addEventListener("input", checkExperience);
languageSelect.addEventListener("change", checkLanguage);
navLoginBtn.addEventListener("click", scrollToLogin);
heroLoginBtn.addEventListener("click", scrollToLogin);
loginAgainBtn.addEventListener("click", resetForm);

// handle the share feedback form at the bottom
var feedbackForm = document.getElementById("feedback-form");
var feedbackGrid = document.getElementById("feedback-grid");

feedbackForm.addEventListener("submit", function (event) {
  event.preventDefault();

  var fbName = document.getElementById("fb-name").value.trim();
  var fbRating = Number(document.getElementById("fb-rating").value);
  var fbComment = document.getElementById("fb-comment").value.trim();

  if (fbName === "" || fbComment === "") {
    return;
  }

  var card = document.createElement("div");
  card.className = "card";

  var stars = document.createElement("p");
  stars.className = "stars";
  var starText = "";
  for (var i = 0; i < fbRating; i++) {
    starText = starText + "★";
  }
  stars.textContent = starText;

  var quote = document.createElement("p");
  quote.className = "quote";
  quote.textContent = '"' + fbComment + '"';

  var studentName = document.createElement("p");
  studentName.className = "student-name";
  studentName.textContent = fbName;

  var studentRole = document.createElement("p");
  studentRole.className = "muted small";
  studentRole.textContent = "B.Tech CSE student";

  card.appendChild(stars);
  card.appendChild(quote);
  card.appendChild(studentName);
  card.appendChild(studentRole);
  feedbackGrid.appendChild(card);

  feedbackForm.reset();
});

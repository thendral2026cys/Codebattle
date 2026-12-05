// Get form, input, and button elements from the page
var form = document.getElementById("login-form");
var nameInput = document.getElementById("name");
var languageSelect = document.getElementById("language");
var experienceInput = document.getElementById("experience");
var navLoginBtn = document.getElementById("nav-login-btn");
var heroLoginBtn = document.getElementById("hero-login-btn");
var loginSection = document.getElementById("login");

// Show an error message under a field and add a red border
function showError(input, errorId, message) {
  input.classList.add("input-error");
  document.getElementById(errorId).textContent = message;
}

// Clear the error message and remove the red border
function clearError(input, errorId) {
  input.classList.remove("input-error");
  document.getElementById(errorId).textContent = "";
}

// Check that the name is at least 3 characters long
function validateName() {
  if (nameInput.value.trim().length < 3) {
    showError(nameInput, "name-error", "Enter your name (min 3 letters).");
    return false;
  }
  clearError(nameInput, "name-error");
  return true;
}

// Check that a programming language is selected
function validateLanguage() {
  if (languageSelect.value === "") {
    showError(languageSelect, "language-error", "Choose a language.");
    return false;
  }
  clearError(languageSelect, "language-error");
  return true;
}

// Check that experience is a number between 0 and 40
function validateExperience() {
  var value = experienceInput.value.trim();
  var years = Number(value);
  if (value === "" || isNaN(years) || years < 0 || years > 40) {
    showError(experienceInput, "experience-error", "Enter experience between 0 and 40.");
    return false;
  }
  clearError(experienceInput, "experience-error");
  return true;
}

// Smoothly scroll down to the login form
function scrollToLogin() { loginSection.scrollIntoView({ behavior: "smooth" }); }

// Event: "click" on navbar and hero Login buttons to scroll to the form
navLoginBtn.addEventListener("click", scrollToLogin);
heroLoginBtn.addEventListener("click", scrollToLogin);

// Event: "input" on each field to clear its error when the user types again
nameInput.addEventListener("input", function () { clearError(nameInput, "name-error"); });
languageSelect.addEventListener("input", function () { clearError(languageSelect, "language-error"); });
experienceInput.addEventListener("input", function () { clearError(experienceInput, "experience-error"); });

// Event: "submit" on the form to validate all fields and show the success message
form.addEventListener("submit", function (event) {
  event.preventDefault();
  var isNameOk = validateName();
  var isLanguageOk = validateLanguage();
  var isExperienceOk = validateExperience();

  if (isNameOk && isLanguageOk && isExperienceOk) {
    var msg = document.createElement("p");
    msg.className = "success-msg";
    msg.textContent = "> Access granted. Welcome, " + nameInput.value.trim() + "! Language: " + languageSelect.value + ". Experience: " + experienceInput.value.trim() + " years.";
    form.replaceChildren(msg);
  }
});

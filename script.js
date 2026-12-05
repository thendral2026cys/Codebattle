// Grab form, input, error, and button elements
const loginForm = document.getElementById("login-form");
const nameInput = document.getElementById("full-name");
const languageSelect = document.getElementById("language");
const experienceInput = document.getElementById("experience");
const successCard = document.getElementById("success-card");
const successMessage = document.getElementById("success-message");
const loginAgainBtn = document.getElementById("login-again-btn");
// Show an error message and add a red border
function showError(input, errorId, message) {
  document.getElementById(errorId).textContent = message;
  input.classList.add("input-error");
  input.classList.remove("input-valid");
  return false;
}
// Clear an error message and add a green border
function clearError(input, errorId) {
  document.getElementById(errorId).textContent = "";
  input.classList.remove("input-error");
  input.classList.add("input-valid");
  return true;
}

// Check that the name is 3-40 characters and uses letters and spaces only
function validateName() {
  const value = nameInput.value.trim();
  if (!value) return showError(nameInput, "name-error", "Enter your name.");
  if (!/^[A-Za-z ]+$/.test(value)) return showError(nameInput, "name-error", "Use letters and spaces only.");
  if (value.length < 3 || value.length > 40) return showError(nameInput, "name-error", "Name must be at least 3 characters.");
  return clearError(nameInput, "name-error");
}
// Check that a programming language is chosen
function validateLanguage() {
  if (!languageSelect.value) return showError(languageSelect, "language-error", "Choose a language.");
  return clearError(languageSelect, "language-error");
}
// Check that experience is a whole number from 0 to 40
function validateExperience() {
  const raw = experienceInput.value.trim();
  if (!raw && !experienceInput.validity.badInput) return showError(experienceInput, "experience-error", "Enter your experience.");
  const num = Number(raw);
  if (experienceInput.validity.badInput || !Number.isInteger(num) || num < 0 || num > 40) {
    return showError(experienceInput, "experience-error", "Use a whole number from 0 to 40.");
  }
  return clearError(experienceInput, "experience-error");
}
// Handle form submit, run all validators, and show welcome message on success
function handleSubmit(event) {
  event.preventDefault();
  const nameOk = validateName();
  const langOk = validateLanguage();
  const expOk = validateExperience();
  if (!nameOk || !langOk || !expOk) return;
  successMessage.textContent = "Welcome to the arena, " + nameInput.value.trim() +
    "! Language: " + languageSelect.value + ", Experience: " + experienceInput.value.trim() + " years.";
  loginForm.hidden = true;
  successCard.hidden = false;
}

// Reset the form and show it again
function resetForm() {
  loginForm.reset();
  [nameInput, languageSelect, experienceInput].forEach((el) => el.classList.remove("input-valid", "input-error"));
  successCard.hidden = true;
  loginForm.hidden = false;
}

// 1. Submit event on the form: stop reload and validate all fields
loginForm.addEventListener("submit", handleSubmit);
// 2. Input events on name and experience: validate while typing
nameInput.addEventListener("input", validateName);
experienceInput.addEventListener("input", validateExperience);
// 3. Change event on language dropdown: validate when selected
languageSelect.addEventListener("change", validateLanguage);
// 4. Click events on nav and hero Login buttons: smooth scroll to the form
document.getElementById("nav-login-btn").addEventListener("click", () => loginForm.scrollIntoView({ behavior: "smooth" }));
document.getElementById("hero-login-btn").addEventListener("click", () => loginForm.scrollIntoView({ behavior: "smooth" }));
loginAgainBtn.addEventListener("click", resetForm);

// Optional feedback form: append a new testimonial card when all fields are filled
document.getElementById("feedback-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const fbName = document.getElementById("fb-name").value.trim();
  const fbRating = Number(document.getElementById("fb-rating").value);
  const fbComment = document.getElementById("fb-comment").value.trim();
  if (!fbName || !fbComment) return;
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = '<p class="stars"></p><p class="quote"></p><p class="student-name"></p><p class="muted-text student-role">B.Tech CSE student</p>';
  card.querySelector(".stars").textContent = "★".repeat(fbRating);
  card.querySelector(".quote").textContent = '"' + fbComment + '"';
  card.querySelector(".student-name").textContent = fbName;
  document.getElementById("feedback-grid").appendChild(card);
  event.target.reset();
});

/**
 * CodeBattle 2027 — Interactive Entry & Navigation Script
 * Handles hamburger menu toggling, smooth scrolling, live form validation,
 * submission timing, confirmation card display, and localStorage persistence.
 */

const STORAGE_KEY = "codebattle_2027_warriors";
const MAX_SEATS = 100;

/**
 * Event: DOMContentLoaded
 * Waits until the HTML document is parsed, then caches DOM elements,
 * restores saved entries from localStorage, and binds all event handlers.
 */
document.addEventListener("DOMContentLoaded", () => {
  // Navigation & mobile hamburger elements
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const scrollLinks = document.querySelectorAll(".js-scroll-link");

  // Form & input elements
  const entryForm = document.getElementById("entry-form");
  const fullNameInput = document.getElementById("full-name");
  const languageSelect = document.getElementById("language");
  const yearsInput = document.getElementById("experience-years");
  const levelSelector = document.getElementById("level-selector");
  const levelButtons = document.querySelectorAll(".level-pill");
  const submitBtn = document.getElementById("submit-btn");
  const formStatus = document.getElementById("form-status");

  // Field error message elements (aria-live)
  const nameError = document.getElementById("name-error");
  const languageError = document.getElementById("language-error");
  const yearsError = document.getElementById("years-error");
  const levelError = document.getElementById("level-error");

  // Confirmation card elements
  const confirmationCard = document.getElementById("confirmation-card");
  const confirmHeading = document.getElementById("confirm-heading");
  const confirmEntryId = document.getElementById("confirm-entry-id");
  const confirmLanguage = document.getElementById("confirm-language");
  const confirmLevel = document.getElementById("confirm-level");
  const confirmYears = document.getElementById("confirm-years");
  const resetFormBtn = document.getElementById("reset-form-btn");

  // Seat tracker & warriors entered list elements
  const seatsCounter = document.getElementById("seats-counter");
  const seatsProgress = document.getElementById("seats-progress");
  const warriorsList = document.getElementById("warriors-list");
  const warriorsEmpty = document.getElementById("warriors-empty");

  // Component state
  let selectedLevel = "";
  let isSubmitting = false;

  // Load saved warriors from localStorage on startup
  const warriors = loadWarriors();
  renderSeatsAndWarriors(warriors);

  /* ------------------------------------------------------------------------
     Validation Visual Helpers
     ------------------------------------------------------------------------ */

  function applyControlState(control, errorEl, message) {
    if (message) {
      control.classList.add("is-error");
      control.classList.remove("is-valid");
      control.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
      return false;
    }

    control.classList.remove("is-error");
    control.classList.add("is-valid");
    control.setAttribute("aria-invalid", "false");
    errorEl.textContent = "";
    return true;
  }

  function applyLevelState(message) {
    if (message) {
      levelSelector.classList.add("is-error");
      levelSelector.classList.remove("is-valid");
      levelError.textContent = message;
      return false;
    }

    levelSelector.classList.remove("is-error");
    levelSelector.classList.add("is-valid");
    levelError.textContent = "";
    return true;
  }

  function clearFormStates() {
    [fullNameInput, languageSelect, yearsInput].forEach((field) => {
      field.classList.remove("is-error", "is-valid");
      field.setAttribute("aria-invalid", "false");
    });

    levelSelector.classList.remove("is-error", "is-valid");
    levelButtons.forEach((btn) => btn.setAttribute("aria-pressed", "false"));
    selectedLevel = "";

    nameError.textContent = "";
    languageError.textContent = "";
    yearsError.textContent = "";
    levelError.textContent = "";
    formStatus.textContent = "";
  }

  /* ------------------------------------------------------------------------
     Field Validators
     ------------------------------------------------------------------------ */

  function validateName() {
    const value = fullNameInput.value.trim();
    let message = "";

    if (!value) {
      message = "Enter your name.";
    } else if (!/^[A-Za-z ]+$/.test(value)) {
      message = "Use letters and spaces only.";
    } else if (value.length < 3 || value.length > 40) {
      message = "Name must be between 3 and 40 characters.";
    }

    return applyControlState(fullNameInput, nameError, message);
  }

  function validateLanguage() {
    const message = languageSelect.value ? "" : "Choose a language to compete with.";
    return applyControlState(languageSelect, languageError, message);
  }

  function validateYears() {
    const rawValue = yearsInput.value.trim();
    let message = "";

    if (yearsInput.validity.badInput) {
      message = "Use a whole number from 0 to 40.";
    } else if (rawValue === "") {
      message = "Enter your years of coding experience.";
    } else if (!/^\d+$/.test(rawValue)) {
      message = "Use a whole number from 0 to 40.";
    } else {
      const years = Number(rawValue);
      if (years < 0 || years > 40) {
        message = "Use a whole number from 0 to 40.";
      }
    }

    return applyControlState(yearsInput, yearsError, message);
  }

  function validateLevel() {
    const message = selectedLevel ? "" : "Pick your experience level.";
    return applyLevelState(message);
  }

  /* ------------------------------------------------------------------------
     Event: click on hamburger button to toggle the mobile dropdown menu
     ------------------------------------------------------------------------ */
  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  /* ------------------------------------------------------------------------
     Event: click on navbar links and hero/footer buttons for smooth scrolling
     ------------------------------------------------------------------------ */
  scrollLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      const targetSection = document.querySelector(href);
      if (!targetSection) return;

      event.preventDefault();
      targetSection.scrollIntoView({ behavior: "smooth", block: "start" });

      // Update active nav link highlight when clicking a navbar link
      if (link.classList.contains("nav-link")) {
        navLinks.forEach((item) => item.classList.remove("is-active"));
        link.classList.add("is-active");
      }

      // Close mobile menu after choosing a destination
      if (navMenu.classList.contains("is-open")) {
        navMenu.classList.remove("is-open");
        hamburgerBtn.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* ------------------------------------------------------------------------
     Events: input and blur on text/number fields for live validation
     ------------------------------------------------------------------------ */
  fullNameInput.addEventListener("input", () => {
    validateName();
    formStatus.textContent = "";
  });
  fullNameInput.addEventListener("blur", validateName);

  yearsInput.addEventListener("input", () => {
    validateYears();
    formStatus.textContent = "";
  });
  yearsInput.addEventListener("blur", validateYears);

  /* ------------------------------------------------------------------------
     Event: change on the programming language dropdown
     ------------------------------------------------------------------------ */
  languageSelect.addEventListener("change", () => {
    validateLanguage();
    formStatus.textContent = "";
  });

  /* ------------------------------------------------------------------------
     Event: click on experience level pill buttons
     ------------------------------------------------------------------------ */
  levelButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedLevel = button.dataset.level || "";

      levelButtons.forEach((pill) => {
        pill.setAttribute("aria-pressed", String(pill === button));
      });

      validateLevel();
      formStatus.textContent = "";
    });
  });

  /* ------------------------------------------------------------------------
     Event: submit on the registration form
     Prevents page reload, validates all fields, focuses first invalid field,
     or saves to localStorage after an 800 ms "Entering..." transition.
     ------------------------------------------------------------------------ */
  entryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    const isNameValid = validateName();
    const isLanguageValid = validateLanguage();
    const isYearsValid = validateYears();
    const isLevelValid = validateLevel();

    if (!isNameValid || !isLanguageValid || !isYearsValid || !isLevelValid) {
      formStatus.textContent = "Please fix the highlighted fields above.";

      if (!isNameValid) {
        fullNameInput.focus();
      } else if (!isLanguageValid) {
        languageSelect.focus();
      } else if (!isYearsValid) {
        yearsInput.focus();
      } else if (!isLevelValid) {
        levelButtons[0].focus();
      }
      return;
    }

    if (warriors.length >= MAX_SEATS) {
      formStatus.textContent = "All 100 seats have already been claimed.";
      return;
    }

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Entering...";
    formStatus.textContent = "Reserving your free arena seat...";

    const newEntry = {
      id: `CB-2027-${String(warriors.length + 1).padStart(4, "0")}`,
      name: fullNameInput.value.trim(),
      language: languageSelect.value,
      years: Number(yearsInput.value.trim()),
      level: selectedLevel,
    };

    window.setTimeout(() => {
      warriors.push(newEntry);
      saveWarriors(warriors);
      renderSeatsAndWarriors(warriors);
      showConfirmation(newEntry);

      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = "Enter the Battle";
      formStatus.textContent = "";
    }, 800);
  });

  /* ------------------------------------------------------------------------
     Event: click on "Enter another warrior" to reset and restore the form
     ------------------------------------------------------------------------ */
  resetFormBtn.addEventListener("click", () => {
    entryForm.reset();
    clearFormStates();
    confirmationCard.hidden = true;
    entryForm.hidden = false;
    fullNameInput.focus();
  });

  /* ------------------------------------------------------------------------
     Confirmation & localStorage Helpers
     ------------------------------------------------------------------------ */

  function showConfirmation(entry) {
    confirmHeading.textContent = `You're in, ${entry.name}!`;
    confirmEntryId.textContent = entry.id;
    confirmLanguage.textContent = entry.language;
    confirmLevel.textContent = entry.level;
    confirmYears.textContent =
      entry.years === 1 ? "1 year" : `${entry.years} years`;

    entryForm.hidden = true;
    confirmationCard.hidden = false;
  }

  function loadWarriors() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveWarriors(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      formStatus.textContent = "Could not save locally, but your entry was confirmed.";
    }
  }

  function renderSeatsAndWarriors(list) {
    const taken = list.length;
    const percent = Math.min((taken / MAX_SEATS) * 100, 100);

    seatsCounter.textContent = `${taken} / ${MAX_SEATS} seats taken`;
    seatsProgress.style.width = `${percent}%`;

    warriorsList.innerHTML = "";

    if (taken === 0) {
      warriorsEmpty.hidden = false;
      return;
    }

    warriorsEmpty.hidden = true;

    list.forEach((warrior) => {
      const li = document.createElement("li");
      li.className = "warrior-tag";

      const nameSpan = document.createElement("span");
      nameSpan.className = "warrior-name";
      nameSpan.textContent = warrior.name;

      const langSpan = document.createElement("span");
      langSpan.className = "warrior-lang";
      langSpan.textContent = warrior.language;

      li.append(nameSpan, langSpan);
      warriorsList.appendChild(li);
    });
  }
});

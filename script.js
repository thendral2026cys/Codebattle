/**
 * CodeBattle — Contest Entry Portal Script
 * Handles smooth scrolling, live form validation, submission state,
 * confirmation view, and localStorage persistence for entered warriors.
 */

const STORAGE_KEY = "codebattle_2026_warriors";
const MAX_SEATS = 100;

/**
 * Event: DOMContentLoaded
 * Initialises DOM references, loads saved warriors from localStorage,
 * and attaches all event listeners once the HTML document is parsed.
 */
document.addEventListener("DOMContentLoaded", () => {
  // Form & control elements
  const entryForm = document.getElementById("entry-form");
  const fullNameInput = document.getElementById("full-name");
  const languageSelect = document.getElementById("language");
  const yearsInput = document.getElementById("experience-years");
  const levelSelector = document.getElementById("level-selector");
  const levelButtons = document.querySelectorAll(".level-pill");
  const submitBtn = document.getElementById("submit-btn");

  // Error message elements (aria-live regions)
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

  // Warriors entered list & counter elements
  const warriorsList = document.getElementById("warriors-list");
  const warriorsEmpty = document.getElementById("warriors-empty");
  const seatsCounter = document.getElementById("seats-counter");

  // Navigation & hero smooth-scroll links
  const scrollLinks = document.querySelectorAll(".js-scroll-link");

  // Track currently selected experience level and submitting state
  let selectedLevel = "";
  let isSubmitting = false;

  // Load saved warriors on startup and render list + counter
  let warriors = loadWarriors();
  renderWarriorsList(warriors);

  /* ------------------------------------------------------------------------
     Helper: Visual State Updaters (Error & Valid Indicators)
     ------------------------------------------------------------------------ */

  function setFieldState(controlEl, wrapperEl, errorEl, errorMessage) {
    if (errorMessage) {
      wrapperEl.classList.add("is-error");
      wrapperEl.classList.remove("is-valid");
      controlEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = errorMessage;
      return false;
    }

    wrapperEl.classList.remove("is-error");
    wrapperEl.classList.add("is-valid");
    controlEl.setAttribute("aria-invalid", "false");
    errorEl.textContent = "";
    return true;
  }

  function setLevelState(errorMessage) {
    const levelWrapper = levelSelector.closest(".level-wrapper");

    if (errorMessage) {
      levelSelector.classList.add("is-error");
      levelSelector.classList.remove("is-valid");
      levelWrapper.classList.remove("is-valid");
      levelError.textContent = errorMessage;
      return false;
    }

    levelSelector.classList.remove("is-error");
    levelSelector.classList.add("is-valid");
    levelWrapper.classList.add("is-valid");
    levelError.textContent = "";
    return true;
  }

  function clearAllFieldStates() {
    [fullNameInput, languageSelect, yearsInput].forEach((field) => {
      field.closest(".input-wrapper").classList.remove("is-error", "is-valid");
      field.setAttribute("aria-invalid", "false");
    });

    levelSelector.classList.remove("is-error", "is-valid");
    levelSelector.closest(".level-wrapper").classList.remove("is-valid");

    levelButtons.forEach((btn) => btn.setAttribute("aria-pressed", "false"));
    selectedLevel = "";

    nameError.textContent = "";
    languageError.textContent = "";
    yearsError.textContent = "";
    levelError.textContent = "";
  }

  /* ------------------------------------------------------------------------
     Field Validators
     ------------------------------------------------------------------------ */

  function validateName() {
    const value = fullNameInput.value.trim();
    const wrapper = fullNameInput.closest(".input-wrapper");
    let message = "";

    if (!value) {
      message = "Enter your name.";
    } else if (!/^[A-Za-z ]+$/.test(value)) {
      message = "Use letters and spaces only.";
    } else if (value.length < 3) {
      message = "Name must be at least 3 characters.";
    } else if (value.length > 40) {
      message = "Name must be 40 characters or fewer.";
    }

    return setFieldState(fullNameInput, wrapper, nameError, message);
  }

  function validateLanguage() {
    const value = languageSelect.value;
    const wrapper = languageSelect.closest(".input-wrapper");
    const message = value ? "" : "Choose a language to fight with.";

    return setFieldState(languageSelect, wrapper, languageError, message);
  }

  function validateYears() {
    const rawValue = yearsInput.value.trim();
    const wrapper = yearsInput.closest(".input-wrapper");
    let message = "";

    if (yearsInput.validity.badInput) {
      message = "Use a whole number between 0 and 40.";
    } else if (rawValue === "") {
      message = "Enter your years of experience.";
    } else if (!/^\d+$/.test(rawValue)) {
      message = "Use a whole number between 0 and 40.";
    } else {
      const years = Number(rawValue);
      if (years < 0 || years > 40) {
        message = "Use a whole number between 0 and 40.";
      }
    }

    return setFieldState(yearsInput, wrapper, yearsError, message);
  }

  function validateLevel() {
    const message = selectedLevel ? "" : "Pick your level.";
    return setLevelState(message);
  }

  /* ------------------------------------------------------------------------
     Event: click on navbar links and hero buttons for smooth scrolling
     ------------------------------------------------------------------------ */
  scrollLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) return;

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      event.preventDefault();
      targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ------------------------------------------------------------------------
     Events: input and blur on text/number fields for live validation
     ------------------------------------------------------------------------ */
  fullNameInput.addEventListener("input", validateName);
  fullNameInput.addEventListener("blur", validateName);

  yearsInput.addEventListener("input", validateYears);
  yearsInput.addEventListener("blur", validateYears);

  /* ------------------------------------------------------------------------
     Event: change on the language dropdown
     ------------------------------------------------------------------------ */
  languageSelect.addEventListener("change", validateLanguage);

  /* ------------------------------------------------------------------------
     Event: click on segmented experience level buttons
     ------------------------------------------------------------------------ */
  levelButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedLevel = button.dataset.level || "";

      levelButtons.forEach((btn) => {
        const isCurrent = btn === button;
        btn.setAttribute("aria-pressed", String(isCurrent));
      });

      validateLevel();
    });
  });

  /* ------------------------------------------------------------------------
     Event: submit on the entry form
     Calls preventDefault(), validates every field, focuses the first invalid
     field if any fail, or transitions to the confirmation card on success.
     ------------------------------------------------------------------------ */
  entryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    // Run all validators together so every invalid field displays feedback
    const isNameValid = validateName();
    const isLanguageValid = validateLanguage();
    const isYearsValid = validateYears();
    const isLevelValid = validateLevel();

    // Stop if any validation failed and focus the first invalid control
    if (!isNameValid || !isLanguageValid || !isYearsValid || !isLevelValid) {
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

    // Prevent exceeding the 100-seat arena limit
    if (warriors.length >= MAX_SEATS) {
      levelError.textContent = "All 100 seats have been claimed.";
      return;
    }

    // Show brief submitting state on button
    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Entering...";

    const newEntry = {
      id: generateEntryId(warriors.length + 1),
      name: fullNameInput.value.trim(),
      language: languageSelect.value,
      years: Number(yearsInput.value.trim()),
      level: selectedLevel,
    };

    window.setTimeout(() => {
      warriors.push(newEntry);
      saveWarriors(warriors);
      renderWarriorsList(warriors);
      showConfirmation(newEntry);

      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = "Enter the battle";
    }, 450);
  });

  /* ------------------------------------------------------------------------
     Event: click on "Enter another warrior" to reset and restore the form
     ------------------------------------------------------------------------ */
  resetFormBtn.addEventListener("click", () => {
    entryForm.reset();
    clearAllFieldStates();
    confirmationCard.hidden = true;
    entryForm.hidden = false;
    fullNameInput.focus();
  });

  /* ------------------------------------------------------------------------
     Confirmation & localStorage Helpers
     ------------------------------------------------------------------------ */

  function generateEntryId(seatNumber) {
    const paddedNumber = String(seatNumber).padStart(4, "0");
    return `CB-2026-${paddedNumber}`;
  }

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
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveWarriors(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function renderWarriorsList(list) {
    seatsCounter.textContent = `${list.length} / ${MAX_SEATS} seats taken`;
    warriorsList.innerHTML = "";

    if (list.length === 0) {
      warriorsEmpty.hidden = false;
      return;
    }

    warriorsEmpty.hidden = true;

    list.forEach((warrior) => {
      const item = document.createElement("li");
      item.className = "warrior-tag";

      const nameSpan = document.createElement("span");
      nameSpan.className = "warrior-name";
      nameSpan.textContent = warrior.name;

      const langSpan = document.createElement("span");
      langSpan.className = "warrior-lang";
      langSpan.textContent = warrior.language;

      item.append(nameSpan, langSpan);
      warriorsList.appendChild(item);
    });
  }
});

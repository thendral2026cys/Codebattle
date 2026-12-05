# CodeBattle

A dark-themed contest entry website for **CodeBattle**, a 3-hour live coding duel for students. Built using only plain HTML, CSS, and vanilla JavaScript with no frameworks or build tools.

## Features

- **Duel-inspired dark UI**: Built around electric cyan (`#3DD9EB`) and hot pink (`#FF4D8D`) accents on a deep navy background (`#0E1020`).
- **Hero arena preview**: Features a subtle code-editor window mockup with a blinking cursor and event info chips.
- **Rules & Prizes**: Clear card-based breakdown of competition rules and prize tiers.
- **Live-validated entry form**:
  - Full name validation (3–40 characters, letters and spaces only).
  - Programming language selector (`Python`, `Java`, `C++`, `C`, `JavaScript`, `Go`, `Other`).
  - Experience years validation (`0` to `40` whole numbers) and segmented level selector (`Beginner`, `Intermediate`, `Advanced`).
  - Accessible `aria-live` error messages, focus management on submit, and valid state checkmarks.
- **Confirmation & Seat Tracker**: Displays a generated entry ID (`CB-2026-XXXX`) upon submission and persists entered warriors in `localStorage` with a live `X / 100 seats taken` counter.

## Project Structure

```text
codebattle/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## How to Run

1. Clone or download this repository.
2. Open `index.html` directly in any modern web browser, **or** serve the folder with a local static server (for example, `npx serve .` or VS Code Live Server).

## Screenshot

![CodeBattle Screenshot Placeholder](./screenshot.png)

> Replace `./screenshot.png` with a screenshot of your running application.

# CodeBattle 2027

A dark glassmorphism contest entry website for **CodeBattle 2027**, a free 3-hour live coding battle for students. Built using only plain HTML, CSS, and vanilla JavaScript with no frameworks or build tools.

## Features

- **Dark glassmorphism UI**: Translucent glass cards, blurred hero glow orbs, alternating section bands, and gradient accents (`#a078ff` → `#0053db`).
- **Developer terminal hero**: Numbered Python snippet (`arena_2027.py`) with syntax highlighting, blinking cursor, and floating glass chips.
- **Complete event sections**: Sticky navbar with mobile hamburger menu, Prizes (`₹50,000` pool), About, Event Stats, Rules, Registration Form, native `<details>` FAQs, and 3-column Footer.
- **Accessible live validation**:
  - Full Name (`3–40` characters, letters and spaces only).
  - Programming Language (`Python`, `Java`, `C++`, `C`, `JavaScript`, `Go`, `Other`).
  - Experience years (`0–40` whole numbers) and pill-based level selector (`Beginner`, `Intermediate`, `Advanced`).
  - `aria-live` error messages, first-invalid-field focus on submit, and green valid borders.
- **Confirmation & seat tracker**: Generates an entry ID (`CB-2027-XXXX`), updates the `X / 100 seats taken` progress bar, and persists entered warriors in `localStorage`.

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
2. Open `index.html` in a modern browser, or start a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Screenshot

![CodeBattle 2027 Screenshot Placeholder](./screenshot.png)

> Replace `./screenshot.png` with a screenshot of the running page.

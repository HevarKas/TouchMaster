# TouchMaster — Interactive 10-Finger Typing Course

A free, progressive touch typing learning platform built with pure HTML, CSS, and Vanilla JavaScript. No frameworks, no backend, no signup required — open `index.html` and start learning.

---

## Features

- **24 progressive lessons** — from home row basics to full paragraphs
- **Visual keyboard** with color-coded finger zones and real-time key highlighting
- **Three practice modes** — Guided (hints on), Normal (keyboard only), Challenge (keyboard hidden)
- **Live stats** — WPM, accuracy, errors, and time updated as you type
- **Achievement system** — 6 unlockable achievements tracking your milestones
- **Dark / Light theme** — saved to localStorage, no flash on page load
- **Fully offline** — runs entirely in the browser, no network required
- **SEO ready** — structured data (JSON-LD), Open Graph, sitemap, robots.txt

---

## Getting Started

No installation needed.

1. Download or clone the repository
2. Open `index.html` in any modern browser
3. Click **Start Free Course** and begin with Lesson 1

---

## Lesson Progression

| Stage | Lessons | Keys Introduced |
|-------|---------|-----------------|
| 1 — Home Row | 1–5 | A S D F G H J K L ; |
| 2 — Top Row | 6–10 | Q W E R T Y U I O P |
| 3 — Bottom Row | 11–15 | Z X C V B N M , . / |
| 4 — Words | 16–18 | Common English words |
| 5 — Sentences | 19–21 | Full sentences with punctuation |
| 6 — Paragraphs | 22–24 | Extended passages |

A lesson unlocks the next only after reaching **90% accuracy**. Progress is saved automatically to localStorage.

---

## File Structure

```
touch_master/
├── index.html          Home page — stats, progress, achievements
├── lessons.html        All 24 lessons grouped by stage
├── practice.html       Main typing interface
├── statistics.html     Detailed progress and lesson history
├── robots.txt
├── sitemap.xml
├── css/
│   ├── style.css       Design system, all page styles
│   ├── keyboard.css    Virtual keyboard component
│   └── responsive.css  Mobile and tablet breakpoints
├── js/
│   ├── app.js          Theme, navigation, shared utilities
│   ├── storage.js      localStorage read/write layer
│   ├── keyboard.js     Keyboard renderer and key highlighting
│   ├── practice.js     Typing engine, WPM/accuracy, modals
│   ├── lessons.js      Lessons page renderer
│   └── statistics.js   Statistics page renderer
├── data/
│   └── lessons.js      All 24 lesson definitions + keyboard map + achievements
└── assets/
    └── icons/
        ├── touch-master-dark-mode-logo.png
        └── touch-master-white-mode-logo.jpeg
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, keyframe animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Storage | localStorage API |
| Fonts | System font stack |
| Dependencies | None |

---

## Practice Modes

| Mode | Keyboard | Finger Hints |
|------|----------|--------------|
| Guided | Visible + key highlighted | Finger zone highlighted |
| Normal | Visible + key highlighted | Off |
| Challenge | Hidden | Off |

---

## Completion Rules

- Complete all exercises in a lesson
- Finish with **≥ 90% accuracy** to unlock the next lesson
- Backspace is allowed for corrections
- Errors are tracked and shown in the completion modal

---

## Achievements

| Achievement | Condition |
|-------------|-----------|
| Beginner | Complete first lesson |
| Home Row Master | Complete all 5 home row lessons |
| Keyboard Explorer | Unlock the top row lessons |
| Fast Learner | Reach 30 WPM in any lesson |
| Accuracy Expert | Reach 98% accuracy in any lesson |
| Touch Typist | Complete all 24 lessons |

---

## Browser Support

Works in all modern browsers (Chrome, Firefox, Edge, Safari). Desktop recommended — a physical keyboard is required for practice.

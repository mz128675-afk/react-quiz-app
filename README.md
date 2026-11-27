# React Quiz App

**Live demo:** https://mz128675-afk.github.io/react-quiz-app/

A multiple-choice quiz built with **React 19 + Vite**. Test your knowledge of HTML, CSS, JavaScript, React, Python and databases — 10 questions, 15 seconds each, with a score and a full answer review at the end.

## Features

- **10 MCQ questions** — HTML, CSS, JavaScript, React, SQL, Python, databases and computer science, each with a short explanation
- **Per-question timer** — 15 seconds per question; the timer bar turns red under 5 seconds, and a timeout counts as unanswered
- **Instant feedback** — the correct answer lights up green, a wrong pick turns red, then the quiz moves on automatically
- **Score + best score** — your best score is saved in localStorage and shown on the start screen
- **Answer review** — at the end, see every question with your answer, the correct answer, and why it is correct
- **Play again** — restart the quiz with one click
- **Responsive UI** — clean layout that works on phone and desktop

## Tech used

- React 19
- Vite 8
- Plain CSS (no UI library)
- localStorage for the best score

## How to run

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

To build for production:

```bash
npm run build
npm run preview
```

## Run from source

The full Vite source code is in the `source/` folder:

```bash
cd source
npm install
npm run dev
```

## Project

This is project **#11** in Mirza Zubair's GitHub portfolio (mz128675-afk). Built with only the languages he knows: HTML, CSS, JavaScript, React.

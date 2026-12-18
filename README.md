# Sourav Patra · AI & Machine Learning

**[Visit my portfolio](https://student-souravpatra.github.io/portfolio/)** · [Résumé (PDF)](https://student-souravpatra.github.io/portfolio/Sourav-Patra-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/souravpatra-aiml/)

I’m a third-year Computer Science & Engineering student at Adamas University. As a machine learning intern at Future Interns, I built models for support ticket routing and retail sales forecasting. I’m looking for internships in machine learning, data analytics or backend engineering.

![Python, C++, SQL, scikit-learn and React](assets/stack.svg)

<a href="https://student-souravpatra.github.io/portfolio/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/portfolio-preview-dark.png">
    <img src="assets/portfolio-preview.png" alt="Sourav Patra’s portfolio with a formal portrait and interactive project illustrations" width="100%">
  </picture>
</a>

## Selected projects

| Project | What I built |
| --- | --- |
| [Support ticket classifier](https://github.com/student-SouravPatra/FUTURE_ML_02) | Two models that predict department and priority from ticket text. I evaluated them on 5,718 held-out tickets and examined misrouted requests. |
| [Sales and demand forecast](https://github.com/student-SouravPatra/FUTURE_ML_01) | A six-month sales forecast based on 9,994 retail transactions. I compared monthly predictions with actual sales to find where the model missed demand spikes. |
| [AccessBridge](https://github.com/student-SouravPatra/AccessBridge) | An accessibility tracker that keeps each issue’s report, fix and retest together. [Try the keyboard demo](https://accessbridge-ym8m.onrender.com/). |
| [Expense Tracker](https://github.com/student-SouravPatra/Expense-tracker) | Personal finance tracker with categories, localStorage persistence, dark mode, spending charts and AI insights. Built one feature per day using vibe coding. [Live demo](https://student-souravpatra.github.io/expense-tracker/). |
| [📅 Campus Events Board](https://github.com/student-SouravPatra/Campus-Events-Board) | ⭐ Top 1% Software | Campus events board with club tracking, RSVP counters, share links, AI description writer from 5 words, dark mode, CSV export, search/filter, edit/delete, and WCAG 2.1 accessibility. Built with 10 features in 10 days using vibe coding. [Live demo](https://student-souravpatra.github.io/Campus-Events-Board/). |
| [📝 Previous Year Paper Analyser](https://github.com/student-SouravPatra/Previous-Year-Paper-Analyser) | ⭐ Top 1% Software | Exam paper analyser with topic extraction, frequency chart, AI insights, dark mode, CSV export, search/filter, edit/delete, and WCAG 2.1 accessibility. Built with 10 features in 10 days using vibe coding. [Live demo](https://student-souravpatra.github.io/Previous-Year-Paper-Analyser/). |
| [📄 Resume-Reviewer](https://github.com/student-SouravPatra/Resume-Reviewer) | ⭐ Top 1% Software | AI-powered resume reviewer with section checking, scoring out of 10, job matching, AI feedback, dark mode, CSV export, search/filter, edit/delete, and WCAG 2.1 accessibility. Built with FastAPI backend and 10 features in 10 days using vibe coding. [Live demo](https://student-souravpatra.github.io/Resume-Reviewer/). |
| [📚 Exam-Study-Planner](https://github.com/student-SouravPatra/Exam-Study-Planner) | ⭐ Top 1% Software | Exam study planner with subject tracking, progress bars, behind-schedule warnings, AI syllabus-to-plan converter, dark mode, CSV export, search/filter, edit/delete, and WCAG 2.1 accessibility. Built 10 features in 10 days using vibe coding. [Live demo](https://student-souravpatra.github.io/Exam-Study-Planner/). |
| [🔥 Coding-Streak-Tracker](https://github.com/student-SouravPatra/Coding-Streak-Tracker) | ⭐ Top 1% Software | Professional-grade streak tracker with calendar heatmap, AI weekly insights, dark mode, CSV export, search/filter, edit/delete CRUD, and WCAG 2.1 accessibility. Built 10 features in 10 days using vibe coding. [Live demo](https://student-souravpatra.github.io/Coding-Streak-Tracker/). |
| [ESP32 energy monitor](https://github.com/student-SouravPatra/esp32-energy-monitor) | Our team built a lamp monitoring prototype with two voltage models. [Estimate energy use](https://student-souravpatra.github.io/portfolio/#energy-monitor) for a sample load. |

In the [interactive case studies](https://student-souravpatra.github.io/portfolio/#projects), pick a ticket to inspect a saved prediction or select a month to compare predicted and actual sales. You can also explore my [internship and education](https://student-souravpatra.github.io/portfolio/#about) and [credentials](https://student-souravpatra.github.io/portfolio/#credentials).

## Run locally

The site uses HTML, CSS and vanilla JavaScript. There’s no build step. With Python 3 installed, run the following commands.

```sh
git clone https://github.com/student-SouravPatra/portfolio.git
cd portfolio
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). Hover over or focus a project illustration to see its 3D layers. Select it to open the case study. The page respects your device’s reduced-motion preference.

## How the site works

- [index.html](index.html) contains the profile, project case studies and credentials.
- [style.css](style.css) defines the responsive layout and loads the locally hosted fonts.
- [site.js](site.js) handles navigation, the light and dark themes, interactive notebook results and credential filters.
- [motion.js](motion.js) controls pointer-driven 3D tilt and one-time section animations.

The portrait combines an AI-assisted studio image with a small thumbnail of my university badge. The original ID photograph stays out of this repository.

GitHub Pages publishes the site from the root of the `main` branch.

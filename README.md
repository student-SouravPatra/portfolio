# Sourav Patra · AI & Machine Learning

**[Visit my portfolio](https://student-souravpatra.github.io/portfolio/)** · [Résumé (PDF)](https://student-souravpatra.github.io/portfolio/Sourav-Patra-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/souravpatra-aiml/)

I’m a third-year Computer Science & Engineering student at Adamas University. As a machine learning intern at Future Interns, I built models for support ticket routing and retail sales forecasting. I’m looking for internships in machine learning, data analytics or backend engineering.

![Python, C++, SQL, scikit-learn and React](assets/stack.svg)

<a href="https://student-souravpatra.github.io/portfolio/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/portfolio-preview-dark.png">
    <img src="assets/portfolio-preview.png" alt="Sourav Patra’s portfolio with a formal portrait and interactive 3D background" width="100%">
  </picture>
</a>

## Selected projects

| Project | What I built |
| --- | --- |
| [Support ticket classifier](https://github.com/student-SouravPatra/FUTURE_ML_02) | Two models that predict department and priority from ticket text. I evaluated them on 5,718 held-out tickets and examined misrouted requests. |
| [Sales and demand forecast](https://github.com/student-SouravPatra/FUTURE_ML_01) | A six-month sales forecast based on 9,994 retail transactions. I compared monthly predictions with actual sales to find where the model missed demand spikes. |
| [AccessBridge](https://github.com/student-SouravPatra/AccessBridge) | An accessibility tracker that keeps each issue’s report, fix and retest together. [Try the keyboard demo](https://accessbridge-ym8m.onrender.com/). |

In the [interactive case studies](https://student-souravpatra.github.io/portfolio/#projects), pick a ticket to inspect a saved prediction or select a month to compare predicted and actual sales. You can also explore my [internship and education](https://student-souravpatra.github.io/portfolio/#about) and [credentials](https://student-souravpatra.github.io/portfolio/#credentials).

## Run locally

The site uses HTML, CSS and vanilla JavaScript. There’s no build step. With Python 3 installed, run the following commands.

```sh
git clone https://github.com/student-SouravPatra/portfolio.git
cd portfolio
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). Drag the 3D background behind my portrait to rotate it, use the arrows to switch shapes, or pause the animation. The site starts with motion paused if your system requests reduced motion.

## How the site works

- [index.html](index.html) contains the profile, project case studies and credentials.
- [style.css](style.css) defines the responsive layout and loads the locally hosted fonts.
- [site.js](site.js) handles navigation, the light and dark themes, interactive notebook results and credential filters.
- [sculpture.js](sculpture.js) samples points along three mathematical curves and projects them onto an HTML canvas.

The AI-assisted portrait uses a simplified university badge that omits personal ID numbers and the QR code.

GitHub Pages publishes the site from the root of the `main` branch.

# Sourav Patra · AI & Machine Learning

**[Visit my portfolio](https://student-souravpatra.github.io/portfolio/)** · [Résumé (PDF)](https://student-souravpatra.github.io/portfolio/Sourav-Patra-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/souravpatra-aiml/)

I’m a Computer Science & Engineering student specializing in AI and machine learning at Adamas University. I build models for real-world datasets and study the mistakes they make. I’m open to internships in machine learning, data analytics and backend engineering.

[![Portfolio homepage showing Sourav Patra’s introduction and an interactive blue trefoil knot](assets/portfolio-preview.png)](https://student-souravpatra.github.io/portfolio/)

## Selected projects

| Project | What I built |
| --- | --- |
| [Support ticket classifier](https://github.com/student-SouravPatra/FUTURE_ML_02) | Two models that predict department and priority from ticket text. I evaluated them on 5,718 held-out tickets and examined misrouted requests. |
| [Sales and demand forecast](https://github.com/student-SouravPatra/FUTURE_ML_01) | A six-month sales forecast based on 9,994 retail transactions. I compared monthly predictions with actual sales to find where the model missed demand spikes. |
| [AccessBridge](https://github.com/student-SouravPatra/AccessBridge) | An accessibility tracker that keeps each issue’s report, fix and retest together. [Try the keyboard demo](https://accessbridge-ym8m.onrender.com/). |

The [case studies](https://student-souravpatra.github.io/portfolio/#projects) cover the methods, results and limitations. You can also explore my [internship and education](https://student-souravpatra.github.io/portfolio/#about) and [credentials](https://student-souravpatra.github.io/portfolio/#credentials).

## Run locally

The site uses HTML, CSS and vanilla JavaScript. There’s no build step. With Python 3 installed, run the following commands.

```sh
git clone https://github.com/student-SouravPatra/portfolio.git
cd portfolio
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). Drag the knot to rotate it, use the arrows to switch shapes, or pause the animation. The site starts with motion paused if your system requests reduced motion.

## How the site works

- [index.html](index.html) contains the profile, project case studies and credentials.
- [style.css](style.css) defines the responsive layout and loads the locally hosted fonts.
- [site.js](site.js) handles navigation, case study dialogs and credential filters.
- [sculpture.js](sculpture.js) samples points along three mathematical curves and projects them onto an HTML canvas.

GitHub Pages publishes the site from the root of the `main` branch.

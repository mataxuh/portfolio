# Muhammad Rabiu — Personal Portfolio

[![Portfolio Live](https://img.shields.io/badge/Portfolio-Live-10b981?style=flat-square&logo=vercel)](https://mrmataxuh.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-2563eb?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/muhammad-rabiu-iot-my/)
[![GitHub](https://img.shields.io/badge/GitHub-Mataxuh-1a1a2e?style=flat-square&logo=github)](https://github.com/Mataxuh)
[![Open to Work](https://img.shields.io/badge/Status-Open%20to%20Work-10b981?style=flat-square)](mailto:muhammadrabiumtz@gmail.com)

> Personal portfolio website for Muhammad Rabiu (Mataxuh) — IT Support & IoT Developer, Final Year IT Student at UniSIRAJ, Malaysia.

> **Project documentation:** See [PROJECT_BIBLE.md](PROJECT_BIBLE.md) for the full project story, technical inventory, case-study material, LinkedIn post drafts, evidence checklist, and future roadmap.

---

## About

This is my personal portfolio website built with pure HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies beyond a few CDN libraries. Every design and content decision was made by me. The code structure is intentionally human-readable and easy to edit.

---

## Live Demo

Visit: **[https://mrmataxuh.vercel.app/]**

---

## Pages

| Page | Description |
|---|---|
| `index.html` | Homepage with hero section, IoT particle background, and featured projects |
| `pages/about.html` | Personal bio, background highlights, languages |
| `pages/skills.html` | Technical skills organized by category |
| `pages/projects.html` | All 10 projects with dates, stack tags, and screenshot slots |
| `pages/experience.html` | Work experience, education timeline, and certifications |
| `pages/contact.html` | Contact cards, social links, and Formspree-powered contact form |

---

## Tech Stack

| Category | Tools Used |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom, no framework) |
| Interactivity | Vanilla JavaScript |
| 3D Effects | Three.js (IoT particle background), VanillaTilt.js (card tilt) |
| Icons | Font Awesome 6 |
| Fonts | Inter, Space Grotesk (Google Fonts) |
| Contact Form | Formspree |
| Deployment | Vercel |

---

## Project Structure

```
portfolio/
├── index.html              # Homepage
├── README.md               # This file
├── LICENSE                 # MIT License
├── assets/
│   ├── Muhammad_Rabiu_CV.pdf   # Downloadable CV
│   └── AI_Coffee_Shop_Ecosystem_Build_Notes.pdf   # Linked from the AI Coffee Shop card
├── docs/
│   └── AI_Coffee_Shop_Ecosystem_Build_Notes.pdf   # Same Build Notes, for the repo
├── css/
│   └── style.css           # Main stylesheet (fully commented)
├── js/
│   └── main.js             # Main JavaScript (fully commented)
├── images/
│   ├── profile1.jpeg       # Profile photo
│   └── screenshots/        # Project screenshots (add after deployment)
└── pages/
    ├── about.html
    ├── skills.html
    ├── projects.html
    ├── experience.html
    └── contact.html
```

---

## Features

- **IoT Particle Network** — Subtle Three.js particle background in the hero section. Nodes react to mouse movement and represent IoT connectivity.
- **3D Card Tilt** — VanillaTilt.js applied to project cards, skill cards, highlight cards, and contact cards.
- **Typing Animation** — Hero section cycles through job titles automatically.
- **Scroll Progress Bar** — Thin blue line at the top of every page showing scroll progress.
- **Back to Top Button** — Appears after scrolling 400px, smooth scroll back to top.
- **Scroll Reveal** — Cards fade in and slide up as they enter the viewport.
- **Contact Form** — Connected to Formspree. Submits and emails directly to inbox.
- **CV Download** — Direct PDF download from the hero and contact page.
- **Copy Email** — One-click clipboard copy with visual confirmation.
- **Responsive** — Works on all screen sizes from mobile to desktop.
- **Reduced Motion** — Particle animation is disabled for users with motion sensitivity enabled in their OS.

---

## How to Edit

The codebase is intentionally structured so you can update content without touching layout or design code.

**To update personal info:**
Edit `index.html` hero section — name, bio, stats, and social links are clearly labelled in comments.

**To add a new project:**
Copy any `project-card` block in `pages/projects.html` and update the icon, title, date, description, stack tags, and links.

**To add a new skill:**
Add a `<span class="skill-tag">Tag Name</span>` inside any `.skill-tags` div in `pages/skills.html`.

**To add project screenshots:**
Save images to `images/screenshots/` and replace the placeholder `screenshot-slot` divs with:
```html
<img src="../images/screenshots/your-image.png" alt="Description"/>
```

**To update the contact form redirect after deployment:**
In `pages/contact.html`, find the hidden `_next` field and replace `YOUR-VERCEL-URL` with your actual Vercel domain.

---

## Deployment

This portfolio is deployed on [Vercel](https://mrmataxuh.vercel.app/).

To deploy your own copy:
1. Fork or clone this repository
2. Connect the repo to your Vercel account
3. Vercel will auto-detect it as a static site and deploy instantly
4. Update the `_next` field in `contact.html` with your Vercel URL

---

## License

This project is open source under the [MIT License](LICENSE).
You are free to use this as inspiration or a starting point for your own portfolio,
but please do not copy the personal content (bio, projects, photos).

---

## Contact

- **Email:** muhammadrabiumtz@gmail.com
- **LinkedIn:** [Muhammad Rabiu](https://www.linkedin.com/in/muhammad-rabiu-iot-my/)
- **GitHub:** [@Mataxuh](https://github.com/Mataxuh)
- **Portfolio:** [Live Site](https://mrmataxuh.vercel.app/)

---

*Built with care by Muhammad Rabiu (Mataxuh) · 2025*

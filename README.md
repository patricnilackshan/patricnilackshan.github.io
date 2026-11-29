<div align="center">

# Patric Nilackshan — Portfolio Website

My personal portfolio website, a responsive single-page site introducing me, my skills and selected projects.

**Live site: [patricnilackshan.github.io](https://patricnilackshan.github.io/)**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-CC6699?style=flat-square&logo=sass&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

</div>

## Overview

A static, dependency-free portfolio site hosted on GitHub Pages. It is written in plain HTML and vanilla JavaScript, with styles authored in modular Sass partials (abstracts, base, components, pages) and compiled to a single minified `css/style.css` that the page loads directly, so no build step is needed to serve it.

## Features

- About section covering current work at WSO2, the Digital Transformation internship and a skills list (Java, Python, TypeScript, Go, React, Spring Boot, WSO2 API Manager and Identity Server, OAuth 2.0 and more)
- About section with a personal summary and a skills list (C++, Docker, Express, Go, React, MySQL, PHP, Python, Tailwind CSS and more)
- Projects section showcasing WSO2 People Ops Suite contributions, UoM DMS Toolkit, a bank database management system, Handy and a Windows password security guide, each with an image and link
- Contact form that opens the visitor's email app with the name, email and message pre-filled (no backend needed on GitHub Pages)
- Responsive layout with a JavaScript-driven hamburger menu for small screens
- Smooth in-page scrolling between sections

## Tech Stack

| Layer | Technology |
|-------|------------|
| Markup | HTML5 |
| Styling | Sass (SCSS) compiled to CSS, Google Fonts (Source Sans Pro) |
| Interactivity | Vanilla JavaScript |
| Hosting | GitHub Pages |

## Getting Started

### Prerequisites
- Any modern web browser
- (Optional) [Dart Sass](https://sass-lang.com/install) to recompile styles after editing the `.scss` files

### Installation & Run
```bash
git clone https://github.com/patricnilackshan/patricnilackshan.github.io.git
cd patricnilackshan.github.io
open index.html            # or serve locally: python3 -m http.server 8000
```

To rebuild the stylesheet after changing the Sass sources:

```bash
sass sass/main.scss css/style.css --style=compressed
```

## Project Structure

```
patricnilackshan.github.io/
├── index.html           # single-page site: header, hero, about, projects, contact, footer
├── index.js             # hamburger menu toggle and logo navigation
├── css/style.css        # compiled, minified stylesheet
├── sass/
│   ├── main.scss        # Sass entry point
│   ├── abstracts/       # variables, mixins, utilities
│   ├── base/            # base styles
│   ├── components/      # header, footer, skills, mouse-scroll
│   └── pages/           # home and project case-study styles
└── assets/              # favicon, profile and social icons, SVGs, project screenshots
```

## Credits

The layout and styles are based on [Dopefolio](https://github.com/rammcodes/Dopefolio) by Ram Maheshwari (MIT License).

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

## Author

**Patric Nilackshan** — [GitHub](https://github.com/patricnilackshan) · [LinkedIn](https://linkedin.com/in/patricnilackshan)

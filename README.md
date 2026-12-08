tech div: EdTech Landing Page

A modern, fully responsive landing page for tech div, an online learning company that teaches web development, data and design through live, project-based courses.

Built with React.js and custom CSS only (no UI libraries). Frontend only: no backend or database.

Live demo: add your Vercel link here

Features
Responsive layout for mobile, tablet and desktop
Sticky navbar with a mobile menu
Hero section with a call to action
About Us with mission and values
Popular courses with a category filter
Why Choose Us feature cards
Student testimonials
FAQ accordion (one answer open at a time)
Contact form with validation (name, email, phone, course, message)
Footer with quick links, social links and contact details
Keyboard-friendly and respects the reduced-motion setting
Sections

## Sections

```text
+---+-----------------+---------------------------------------------------+
| # | Section         | Description                                       |
+---+-----------------+---------------------------------------------------+
| 1 | Navbar          | Logo, links, "Enroll now" button, mobile menu     |
| 2 | Hero            | Headline, description, buttons, nested-div visual |
| 3 | About Us        | Company introduction and mission                  |
| 4 | Popular Courses | Course cards with images and details              |
| 5 | Why Choose Us   | Key benefits and features                         |
| 6 | Testimonials    | Student feedback cards                            |
| 7 | FAQ             | Expandable questions and answers                  |
| 8 | Contact Us      | Form with basic validation                        |
| 9 | Footer          | Links, social media, contact details              |
+---+-----------------+---------------------------------------------------+
```

## Project structure

```text
techdiv/
|-- public/
|   |-- favicon.svg
|   `-- images/            (course and About illustrations)
|-- src/
|   |-- components/        (one component + CSS file per section)
|   |-- data/
|   |   `-- content.js     (all page text lives here)
|   |-- App.jsx
|   |-- main.jsx
|   `-- index.css          (colors, fonts and shared styles)
|-- index.html
|-- package.json
`-- vite.config.js
```
## Brand

Brand name: **tech div**

```text
+-----------------+---------+-------------------------------+
| Color           | Hex     | Used for                      |
+-----------------+---------+-------------------------------+
| Navy            | #0F1B44 | Text, headings, dark sections |
| Cobalt blue     | #2B50F0 | Buttons, links, logo          |
| Sun yellow      | #FFC53D | Accents, highlights, icons    |
| Mint            | #14B8A6 | Success and progress          |
| Paper           | #F4F6FD | Light section backgrounds     |
| Muted blue-gray | #5B6486 | Body and secondary text       |
| Line            | #DDE2F2 | Borders and dividers          |
+-----------------+---------+-------------------------------+
```

## Tech stack

```text
+-----------------+---------------------+---------------------------------------------+
| Category        | Technology          | Purpose                                     |
+-----------------+---------------------+---------------------------------------------+
| Framework       | React 18            | Reusable UI components                      |
| Build tool      | Vite                | Fast dev server and build                   |
| Styling         | Custom CSS          | No UI libraries, one CSS file per component |
| Fonts           | Bricolage Grotesque | Headings                                    |
| Fonts           | Figtree             | Body text                                   |
| Fonts           | JetBrains Mono      | Code-style labels in the hero               |
| Images          | SVG                 | Logo, course art, About illustration        |
| Hosting         | Vercel              | Deployment                                  |
| Version control | Git and GitHub      | Source code                                 |
+-----------------+---------------------+---------------------------------------------+
```

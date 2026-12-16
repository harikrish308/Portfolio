# Hari Krishnan — BCA Student Portfolio

A responsive personal portfolio website for a first-year BCA student. It uses plain HTML, CSS, and vanilla JavaScript—no frameworks or JavaScript libraries.

## Project structure

```text
portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Run the website

1. Download and extract the ZIP file, or keep the files in this folder structure.
2. Open `index.html` in a modern web browser.

No build step or local server is needed. Google Fonts load from the internet; the site uses system fonts if they are unavailable.

## Customize the portfolio

Open the files in a code editor such as VS Code and search for the sample text in brackets or the details below.

### Personal information and links

- In `index.html`, update the name, introduction, college, location, education, and contact details.
- Replace the GitHub and LinkedIn URLs with your profile URLs. The current links go to the platforms’ homepages.
- Replace `your.email@example.com` with your email address in both `index.html` and `js/script.js`. The contact form uses this address to prepare an email in the visitor’s email app; it does not send messages to a server.
- To use your own profile photo, replace the `profile-placeholder` block in `index.html` with an image, for example: `<img src="images/profile.jpg" alt="Hari Krishnan">`. Put the image in an `images` folder and adjust its styling in `css/style.css`.
- The résumé button downloads an editable text template. Replace or adjust its contents in `js/script.js` with your real information, or change the button in `index.html` to link to your own résumé file.

### Skills

Edit the skill cards and tags in the `#skills` section of `index.html`. Remove anything you have not learned yet and describe developing skills honestly.

### Achievements, projects, certificates, and activities

- Achievement cards are prompts. Replace each title, description, date, category, proof placeholder, and link with a genuine milestone.
- Project cards are starter ideas. Update their descriptions and technology tags after building each project, then replace the GitHub and Demo placeholder links with working URLs.
- Certificate cards are also placeholders. Add the real certificate title, issuing organization, completion date, and a link or image of the certificate. Clicking a card currently opens a preview prompt.
- Replace the activity timeline prompts with real workshops, events, volunteering, or peer-learning activities and their dates.

The sample prompts are not claims that these achievements, projects, or certificates have already been completed.

## Features

- Responsive layout and mobile navigation menu
- Dark and light theme toggle, with the selected theme saved in the browser
- Smooth in-page navigation and active section highlighting
- Scroll reveal animations and a rotating hero introduction
- Project card hover effects and certificate preview dialog
- Contact form validation and a `mailto:` action (no backend)
- Back-to-top button and reduced-motion support

## Change the colors

At the top of `css/style.css`, edit the CSS variables in `:root`. The current palette uses deep navy backgrounds and warm orange accents.

## Files

- `index.html` — page content and semantic structure
- `css/style.css` — layout, colors, responsive styles, and animations
- `js/script.js` — menu, theme, reveal effects, previews, and form behavior

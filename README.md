# Four Tables

CST8914 Accessible by Design final project. Four Tables is a fictional restaurant showcasing traditional Turkish, Persian, Indian and Eritrean cuisine.

**Live site:** https://onurozko.github.io/CST8914-FinalProject-FourTables/

## Run locally

Open `index.html` in a modern browser with JavaScript enabled. Alternatively, run the following command from the project folder and visit `http://localhost:8000`:

```sh
python -m http.server 8000
```

No framework, installation or backend is required. Use sample information in the order form; the JavaScript handles orders locally and does not send or save them.

## Project structure

- `index.html` — the three views, navigation, FAQ, form and dialog.
- `style.css` — theme, layout, responsive design and focus indicators.
- `script.js` — navigation, accordion, modal, filtering and form validation.
- `images/` — local decorative illustration and country flag SVGs.

## Accessibility features

- Hash-based Home, Menu and Order views with browser Back/Forward, current-page indicator, document titles and heading focus.
- Skip link, headings and semantic landmarks.
- FAQ buttons with `aria-expanded` and `aria-controls`.
- Native modal dialog with an accessible name and description, keyboard focus management and Escape support.
- Cuisine filter with a live results count that does not move focus.
- Labelled required form fields, linked error messages, invalid states, focus on the first invalid field and a live success message.
- Responsive layout and visible keyboard focus indicators.

## Accessibility testing

Test all three views and the expanded FAQ, filtered menu, open dialog, invalid form and successful submission states. Use WAVE, Axe DevTools and Accessibility Insights for Web, then verify keyboard operation, NVDA announcements, colour contrast and text resize/reflow manually. Record actual results and any limitations in the separate testing report. Automated tools do not replace manual tests.

For the live demonstration, use the deployed site and repeat the required tests in front of the professor.

## Deployment

GitHub Pages serves the site from the `main` branch, `/ (root)`. Keep the `images/` folder alongside the HTML, CSS and JavaScript files.

## Assets and AI use

The food illustration is an original AI-assisted decorative SVG. Country flag SVGs are sourced from [FlagCDN](https://flagcdn.com/) and are stored locally. The images are decorative because the associated information is provided in nearby text.

Generative AI assisted with the website's design, implementation and code review. The team must perform and verify the required accessibility tests and explain the results during the live demonstration.

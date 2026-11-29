# Amir Abdelhamid Mohamed — Data Analyst & Power BI Portfolio

Static, zero-dependency HTML5/CSS3/JS portfolio built for GitHub Pages with Executive Dark & Light themes, interactive project case studies, and printable CV support.

## Updating Power BI Project Previews

All project cards and case studies are driven by the `PROJECTS` array in [`assets/js/main.js`](assets/js/main.js).

1. Place your Power BI dashboard screenshots in `images/` (for example, `images/must-dashboard.png`).
2. In `assets/js/main.js`, update the corresponding project object:
   - Set `image: 'images/must-dashboard.png'`
   - Optionally update `badge: 'Power BI · Live Case Study'`
   - Optionally add `liveUrl` (Power BI Publish-to-Web link) or `githubUrl`

## Enabling Direct CV PDF Download

By default, the **Download CV** / **Save / Print CV (PDF)** buttons trigger the browser's print-to-PDF layout using `@media print` in [`assets/css/main.css`](assets/css/main.css).

To serve a direct PDF file instead:
1. Copy your PDF to `assets/Amir_Abdelhamid_CV.pdf`.
2. In [`assets/js/main.js`](assets/js/main.js), set:
   ```js
   var CV_PDF_URL = 'assets/Amir_Abdelhamid_CV.pdf';
   ```

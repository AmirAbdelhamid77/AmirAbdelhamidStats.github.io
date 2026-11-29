# Amir Abdelhamid Mohamed — Data Analyst & BI Developer Portfolio

Static, zero-dependency HTML5/CSS3/JS portfolio built for GitHub Pages using a **Spatial Stage** architecture (Persistent Left Rail + Bento Overview + Tabbed Project Workbench) and a **Crisp Monochrome Studio** design system with OS-aware Dark/Light themes and Precision Cobalt accents.

## Key Capabilities
- **Spatial Stage Navigation:** Instant URL-hash routing (`#overview`, `#projects`, `#experience`, `#skills`, `#cv`, `#contact`) with keyboard shortcuts `1`–`6` and a `0ms` Raycast-style `⌘K` / `Ctrl+K` Command Palette.
- **Project Workbench & Architecture X-Ray:** In-place 4-project workbench featuring scrubbable MP4 walkthroughs, bespoke SVG Architecture X-Ray schematics, and a native EGX 5-Ruler interactive preview with optional live embed.
- **Provenance-Linked Impact Metrics:** Clicking telemetry counters (`155K+`, `500+`, `24`, `8 hrs/wk`) traces directly to the proving project or experience card.
- **Executive Dossier CV:** One-click `Copy ATS Plain-Text Summary` and dedicated `@media print` A4 PDF layout.

## Updating Walkthrough Videos (`ffmpeg`)

Project walkthroughs use lightweight H.264 `.mp4` loops and `-poster.png` frames in `images/` (keeping original `.gif` files untouched if desired):

```powershell
$ffmpeg = (Get-Command ffmpeg).Source
Get-ChildItem images\*.gif | ForEach-Object {
  $base = [System.IO.Path]::GetFileNameWithoutExtension($_.Name)
  & $ffmpeg -y -i $_.FullName -movflags +faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 -crf 23 -preset slow -an "images\$base.mp4"
  & $ffmpeg -y -i $_.FullName -frames:v 1 "images\$base-poster.png"
}
```

## Updating Projects & Enabling Direct CV PDF Download

All project cards, metrics, walkthroughs, and X-Ray captions are driven by the `PROJECTS` array in [`assets/js/main.js`](assets/js/main.js).

By default, **Save CV** / **Save / Print CV (PDF)** triggers the browser's print-to-PDF layout via `@media print` in [`assets/css/main.css`](assets/css/main.css). To serve a direct PDF file instead:
1. Copy your PDF to `assets/Amir_Abdelhamid_CV.pdf`.
2. In [`assets/js/main.js`](assets/js/main.js), set:
   ```js
   var CV_PDF_URL = 'assets/Amir_Abdelhamid_CV.pdf';
   ```

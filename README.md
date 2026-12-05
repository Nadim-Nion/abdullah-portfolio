# Abdullah Al Mahmood — Professional Portfolio

React + TypeScript + Tailwind CSS + Vite. Single-page responsive site.

## Local development
Install Node.js 22 LTS, unzip this folder, open a terminal inside it and run:

```sh
npm install
npm run dev
```
Open the URL Vite prints (normally http://localhost:5173).

## Production
```sh
npm run build
npm run preview
```
The output is in `dist/`.

## Netlify
Push the project to GitHub, import that repository in Netlify, and deploy. `netlify.toml` sets the build command and publish directory. Alternatively, build locally and upload the `dist` folder to Netlify Drop.

## Edit content
- `src/data.ts`: profile, education, experience, skills, and credentials.
- `src/main.tsx`: page sections and components.
- `src/style.css` and `tailwind.config.js`: style and palette.
- `public/profile.jpg`: actual embedded CV portrait.
- `public/quality-award.jpg`: rendered award from the supplied PDF.

## Source and publication notes
Content is based on the supplied CV and supporting certificates. The CV describes the ULOL role as QA/QC Manager; the employment letter lists Manager, Technical Services Department. The MJL career progression is taken from the CV; the employment letter confirms overall employment as Senior Chemist. The MSc is ongoing, not awarded. No research publications or unsupported performance metrics were added.

Personal street address, phone, references, membership number, CGPA, raw CV and other raw certificates are intentionally omitted from the public site. The supplied professional email and award scan are included; confirm permission to publish them and the portrait before deployment. The reference portfolio URL was reachable but its rendered layout could not be inspected; this is an original navy/teal design rather than an exact clone.

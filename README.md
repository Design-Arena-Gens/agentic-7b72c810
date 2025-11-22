## Carbon Footprint Project PDF Builder

Generate a polished PDF dossier for low-carbon initiatives. This Next.js app ships with a rich template pre-filled with a sample decarbonisation roadmap; update the fields, export to PDF, and share with stakeholders.

### Quickstart

1. `npm install`
2. `npm run dev`
3. Visit `http://localhost:3000` and tailor the strategy content.
4. Click **Download Strategy PDF** to export a ready-to-share document.

### Scripts

- `npm run dev` – local development server with fast refresh
- `npm run build` – production build with type-checking and linting
- `npm run start` – run the production build locally
- `npm run lint` – lint the codebase with ESLint

### Tech Stack

- Next.js 14 (App Router) + React 18
- TypeScript for end-to-end type safety
- jsPDF to generate the downloadable report

### Customising The PDF

Each section in the form maps to the exported PDF. Use line breaks to create bullet lists for objectives, initiatives, metrics, and more. The generator automatically handles page breaks and consistent styling, so the resulting PDF stays presentation-ready.

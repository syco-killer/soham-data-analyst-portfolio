# Soham Samanta — Futuristic Data Analyst Portfolio

Interactive personal portfolio website for **Soham Samanta** (Fresher Data Analyst | Entry-Level).

## Tech Stack
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **3D & Graphics:** Three.js, React Three Fiber, Drei, HTML5 Canvas Gravity Particle Engine
- **Motion & Icons:** Framer Motion, Lucide React
- **Charts:** Recharts

## Getting Started

If Node.js is installed globally, run from this folder:
```bash
npm install
npm run dev
```

Or use the included Windows launcher (`start-dev.bat`), which uses the local Node.js toolchain in `../.tools/node`.

## Configuration Notes
- **Contact Form (Optional):** Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ENDPOINT` to your Formspree endpoint URL to enable direct form submission. Without it, the form validates inputs and provides a prefilled email-client draft link.
- **Resume PDF:** Located at `public/resume/Soham_Samanta_Resume.pdf`. Replace with your final exported PDF at the same filename if desired.
- **Social / GitHub Links:** Currently marked as pending placeholders in `src/data/portfolioData.ts` (`PERSONAL_INFO.social` and `FEATURED_PROJECT.repositoryUrl`). Update them once your live URLs are ready.

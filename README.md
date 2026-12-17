# Muhammad Shariq’s portfolio

The Next.js App Router renders a single page at `/`. Use Node.js 24 and npm. Keep the reference HTML at the repository root, outside `public`.

## Local development

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Stop the development server before using the same port for production.

## Production checks

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

In another terminal, install the browser test dependencies and test the running production build with either contact mode. Playwright intercepts form submissions before they reach Formspree.

```sh
python -m pip install playwright pillow
python -m playwright install chromium webkit
npm test
python tests/motion.py
python tests/review.py
python tests/highlights.py
```

Set `PORTFOLIO_URL` to test another local port. The browser suite checks Chromium and uses WebKit when installed. Motion tests measure canvas activity, pointer listeners, layout shift and zoom. Run `python tests/review.py` for the current design in `comparisons/revised/`. Earlier comparisons document the original conversion. The revised portfolio intentionally changes work, experience, education, career goals and contact.

## Editing

- Edit section copy in `src/app/page.tsx`, experience, education and the animated goal in `src/components/Career.tsx`, profiles and icons in `src/components/Shared.tsx`, and project and toolkit records in `src/content/`.
- Both palettes, typography, animation timing and breakpoints live in `src/app/globals.css`, `src/app/portfolio.css` and `src/app/highlights.css`. Local fonts and their licenses are in `public/fonts/`.
- Edit processor geometry, colors and particles in `src/lib/scene.ts`. The canvas lifecycle, density cap, pointer easing and frame timing live in `src/components/Architecture.tsx`.
- The downloadable `public/Muhammad_Shariq.pdf` is a byte-for-byte copy of `Muhammad Shariq Resume Updated.pdf`. It includes direct contact details. Update both copies together and keep the highlights in `src/components/Resume.tsx` in sync.

## Contact

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` to your public HTTPS Formspree URL in the format `https://formspree.io/f/{formId}`. Restart development or rebuild and restart production. The value is public in the browser bundle. Empty or invalid values leave the form in local preview mode.

The configured local endpoint lives in the ignored `.env.local` file. Set the same environment variable in the hosting project before a future approved build. The tests exercise preview mode with an empty endpoint or mock successful, rejected and failed requests when enabled. Set `EXPECTED_ENDPOINT` to assert the exact request destination.

## Search and social previews

Edit the canonical domain and profile in `src/lib/site.ts`. The layout includes Open Graph, Twitter metadata and ProfilePage JSON-LD. Next.js serves the sitemap, robots file and SVG tab icon from `src/app/`. After changing the hero or logo, run `python tests/preview.py` against the local app to refresh the 1200 × 630 sharing image and Apple touch icon, then rebuild.

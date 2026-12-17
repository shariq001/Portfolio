# Implement Muhammad Shariq’s FDE portfolio in Next.js

You are the lead frontend engineer on this repository. Implement the complete, production-ready, single-page portfolio in Next.js and TypeScript. Work directly in the repository, run the application, inspect it in a browser, fix issues and deliver working code. A plan alone is insufficient.

## 1. Start with the actual design

The approved design is the self-contained file `Muhammad_Shariq_Portfolio.html` supplied with this prompt. It is the second design, identifiable by a dark navy background, a cyan and violet three-layer processor illustration, the heading “Muhammad Shariq.” and nine project case studies.

1. Read applicable repository instructions, inspect the working tree and identify the package manager, existing framework, router, styling conventions, scripts and deployment settings. Preserve unrelated work and uncommitted changes.
2. Find the HTML beside this prompt, in the repository root or under `reference/`. The original SHA-256 is `00df43f8e83caa9e25c3127be96776c7cdabe3b56494281c48257eb70aaeca0e`. Line-ending changes may affect the hash. Confirm the design by inspecting its content. If the reference is missing or only the older orange knot version exists, ask me for the correct file before making visual decisions.
3. Keep the source HTML unchanged. Read its markup, CSS, JavaScript, project arrays, canvas renderer, inline icons, fonts and downloadable PDF. For inspection, create a temporary copy that abbreviates data URIs. Always extract assets from the original.
4. Serve the reference locally, outside the production app’s public directory. Capture desktop and mobile baselines before coding. Inspect dark and light themes, active filters, a non-default project, mobile navigation and the contact form. Use the same browser, viewport, zoom, pixel ratio and font readiness for both implementations.
5. Match the reference in typography, measurements, line breaks, colors, copy, illustration, hierarchy, timing and behavior. Where this prompt summarizes a detail, use the HTML for precision. Explicit accessibility, privacy and responsive requirements below take priority over accidental defects.
6. Implement the page as real, reusable React components. Do not embed the HTML in an iframe, serve it as the finished page, inject its entire source, or replace interactive elements with screenshots. Do not introduce a new visual direction, stock images, extra sections, a loading screen or a chat widget.

## 2. Technical foundation

- Use Next.js App Router, React, strict TypeScript and a single public route at `/`. Reuse a compatible existing installation. If starting from scratch, create a stable Next.js project with the existing package manager or npm when no lockfile exists. Keep the reference files safe while scaffolding.
- Default to Server Components for static content. Use small Client Components for browser interactions. Keep the page’s meaningful copy and initial featured project present in the initial HTML.
- Prefer CSS custom properties, CSS Modules, native CSS animations and Canvas 2D. If Tailwind already exists, use it where helpful without letting its default spacing, reset or breakpoints change the design. No additional animation or WebGL library is needed to reproduce the original.
- Use stable IDs, typed content records and reusable components. Avoid parallel data arrays, raw HTML strings, manual DOM rebuilding, arbitrary timeouts and duplicate event listeners.
- All primary visual assets should work locally. Do not depend on a CDN, a live AI service, an API key, a database or access to external project sites for rendering.
- Keep the implementation suitable for Vercel. Do not publish, deploy, push or modify the current live portfolio without explicit permission.

### Suggested organization

Adapt paths to the repository while keeping responsibilities separate.

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    fonts.ts
  components/
    layout/
      Header.tsx
      MobileNav.tsx
      ScrollProgress.tsx
      Footer.tsx
    hero/
      Hero.tsx
      AgentArchitecture.tsx
      TechnologyMarquee.tsx
      hero.module.css
    work/
      SelectedWork.tsx
      ProjectFilters.tsx
      FeaturedProject.tsx
      WorkflowPreview.tsx
      ProjectPicker.tsx
      work.module.css
    experience/
      ExperienceTimeline.tsx
    about/
      About.tsx
      CareerGoal.tsx
      Education.tsx
      Credential.tsx
    stack/
      TechStack.tsx
    contact/
      ContactSection.tsx
      ContactForm.tsx
    shared/
      Icon.tsx
      SocialLinks.tsx
      SectionHeading.tsx
      TagList.tsx
      MotionPreferences.tsx
      CursorGlow.tsx
      Reveal.tsx
  content/
    profile.ts
    projects.ts
    experience.ts
    technologies.ts
  lib/
    animation/
      agentScene.ts
      canvasPrimitives.ts
    contact.ts
  assets/fonts/
public/
  Muhammad_Shariq.pdf
tests/
  portfolio.spec.ts
.env.example
README.md
```

Keep closely related pieces together where splitting adds no value. The canvas renderer must be independently testable and separate from its React lifecycle.

## 3. Recover the original assets

Extract the four WOFF data URIs from the inline font-face declarations. Use the family and weight on each declaration to name the files. Preserve the embedded font licenses in the repository. Load them with local font configuration or explicit font-face rules that preserve the original metrics.

| Font | Weight | Role |
| --- | --- | --- |
| Manrope | 700 | Name, headings, brand and role |
| Inter | 400, 700 | Body, navigation, buttons and labels |
| DM Mono, aliased as Mono | 400 | Technical labels, workflow steps and metadata |

Decode the PDF in the hero’s download link into `public/Muhammad_Shariq.pdf`. Confirm it begins with a PDF signature, opens, is one page, and matches the decoded source bytes. Use the privacy-safe PDF in this HTML. Do not substitute another résumé containing my direct email or phone number. Preserve the download filename and behavior.

Convert the original SVG paths and brand mark to accessible React SVG components. Preserve the viewBox, stroke widths, caps, joins and icon sizing. Decorative graphics should be hidden from assistive technology.

## 4. Visual system and responsive rules

Begin with the exact CSS values in the reference. Centralize the colors and preserve both palettes.

| Token | Dark | Light |
| --- | --- | --- |
| Background | #060a13 | #f6f9ff |
| Card | #0c1321 | #ffffff |
| Text | #f4f8ff | #101c34 |
| Muted text | #a2b1c8 | #475a74 |
| Border | #202c40 | #d0dcec |
| Teal | #60f4df | #00796f |
| Blue | #60baff | #105fd1 |
| Violet | #a48aff | #604bcd |

- Preserve the original translucent surfaces, blueprint grid, background falloff, shadows, button gradients, rounded corners and hover states. Keep the surrounding page calm enough for the animated hero to remain prominent.
- Desktop container width is `min(87%, 1340px)`, increasing to 90% at the existing narrower breakpoint. Use the same alignment guides for header, hero, projects, career, about, stack, contact and footer.
- Desktop header height is 78px. Hero columns are 52% and 48%. Hero minimum height is `clamp(620px, 48vw, 770px)`. The name uses `min(7.64vw, 118px)`, tight tracking and the deliberate line break after Muhammad.
- Preserve 100px desktop section padding, 64px mobile section padding, 20px panel radii, thin separators, responsive heading scales and the source’s component-specific spacing.
- Retain the reference breakpoints at 1080, 910, 740, 535 and 389 CSS pixels. Test one pixel on both sides of each breakpoint.
- At 910px and below, use the mobile navigation and two-column project picker. At 740px and below, use the 65px header and stack the hero, featured project, timeline layout, about, toolkit and contact. At 535px and below, use a single-column project picker. At 389px and below, compact the controls and typography as in the source.
- At 320px, verify every label, profile link, action, project name, tag, form field and animation. Wrap naturally where needed. Preserve brand readability and prevent header collisions. Keep the featured workflow text legible. Use min-width zero on shrinking grid and flex children.
- At ultrawide widths, preserve the maximum content width, centered composition and readable text measures. Do not stretch the illustration or let the two columns drift apart.
- No horizontal page scrolling, clipped focus rings, unintended overlaps, cut-off canvas labels, abandoned blank space or hidden content. Fix the element causing overflow. Reserve clipping for intentionally decorative regions.
- Include safe-area padding where needed, support touch and keyboard, and keep text inputs at least 16px on phones.

## 5. Implement every section in order

### Sticky navigation

Recreate the custom Shariq wordmark, section navigation, theme switch, “Let’s talk” button, mobile menu and thin gradient progress line. Preserve these anchors exactly.

| Visible control | Target |
| --- | --- |
| Brand and Home | #home |
| Work and Explore work | #work |
| Experience | #experience |
| About | #about |
| Stack | #stack |
| Let’s talk | #contact |
| Back to top | #home |

Use native anchors and correct scroll offsets for the sticky header. Match the reference’s active section threshold near 35% of viewport height. Update the progress bar on scroll, viewport resize and content height changes. Prevent division by zero. Close the mobile menu on selection, outside click, Escape and transition to desktop. Maintain aria-expanded, aria-controls and predictable focus.

### Hero

Keep the availability indicator, two-line name, animated surname gradient, “Full-Stack Developer & AI Automation” role, exact introductory paragraph, two calls to action, four profile links and interactive illustration. Preserve the remote-work positioning and GIAIC trainee language. Make the résumé action a working download.

Use these destinations in both hero and contact areas. Preserve the query string and punctuation.

- GitHub — https://github.com/shariq001
- LinkedIn — https://linkedin.com/in/muhammad---shariq
- Upwork — https://www.upwork.com/freelancers/~01d1e47120d0918186?mp_source=share
- Fiverr — https://www.fiverr.com/s/Q7ZKKVw

### Interactive agent architecture

Port the original Canvas 2D drawing algorithm into typed TypeScript. Keep the exact coordinate system, projection, shapes and drawing order from the HTML. This illustration is a core acceptance criterion.

- Maintain the 680 × 580 logical frame, pixel density capped at 2, centered transform, aspect ratio and original parallax.
- Reproduce the three floating isometric processor layers, rounded transparent faces, beveled edges, fine circuitry, glowing pin contacts, luminous stacked emblem, moving data streams, side traces and pulsing terminals.
- Preserve the 145 background particles, subtle variation, vertical bobbing, breathing layer gaps, teal/blue/violet palette and hue animation.
- Keep the “AI agents”, “MCP” and “Data” callouts with their connector lines and the Agent architecture motion control below the canvas.
- Read and port the actual source functions for rendering, planes, faces, glow, strokes, dots and pulses. Retain the reference’s particle seeds, time factors and eased pointer response. Keep the initial orientation stable for visual testing.
- Use a React ref for the canvas and mutable frame state. Use ResizeObserver to recalculate the backing store when the container changes. Redraw when fonts finish loading, when the theme changes and when the canvas resizes, including while paused.
- Match the original roughly 30 fps drawing cadence and cap elapsed time to avoid jumps. Stop work when paused, offscreen or the tab is hidden. Resume without a time jump. Cancel animation frames and disconnect observers and listeners on unmount. Verify React Strict Mode does not start duplicate loops.
- Do not use React state updates per frame. Preserve native page scrolling on touchscreens. Do not imply the decorative agent simulation connects to a live AI backend.

### Technology marquee

Render the original ordered sequence of tools and marks. Duplicate it for seamless horizontal motion. Keep the 40-second linear cycle, hover pause, thin borders and muted technical styling. Hide the duplicate from screen readers. Under reduced motion provide a static or manually scrollable version with every tool accessible.

### Selected work

Recreate the reference’s filter controls, large two-column feature panel, animated workflow window, project summary, tags, external links and selectable project grid. The workflow is a conceptual illustration. Preserve the visual steps without claiming live status or real analytics.

Transform the original projects, stages, tech, hues and signs arrays into one typed record per project. Map them by original index before adding filters. Each record should contain a stable slug, title, category, role label, short description, detail copy, four ordered workflow steps, workflow heading, accent, monogram, tags, primary URL and optional secondary URL.

Keep the source order and URLs.

| Project | Filter | URL |
| --- | --- | --- |
| Career Vixa | AI agents | https://career-vixa.vercel.app/ |
| PopArt Agency | Web | https://popart.agency/ro/ |
| AI Daily Briefing | AI agents | https://shariq001.github.io/AI-Daily-Briefing-Notion/ |
| TradeConnect | Web | https://business-platform-ashy.vercel.app/ |
| AxiomFlow | Web | https://high-end-ui-website.vercel.app/ |
| Wise case study | University | https://mushariq01.github.io/SEM3-DBMS-LAB-MID-PROJECT/ |
| DevVault | University | https://mushariq01.github.io/SEM3-DBMS-LAB-FINAL-PROJECT/ |
| Smart Parking | University | https://mushariq01.github.io/SEM3-DS-LAB-CCP/ |
| Résumé Builder | Web | https://resume---builder.vercel.app/ |

PopArt also has an English preview at https://israin-solutions.vercel.app/en/. Keep both destinations on the same project. Exclude the AI-Native Book entirely.

- Initially show All and feature Career Vixa. Expected counts are All 9, AI agents 2, Web 4 and University 3.
- Filtering selects the first matching project without moving focus unexpectedly. Selecting a picker updates the entire feature panel, replays the entrance animation and scrolls the panel into view below the header. Keep it keyboard accessible.
- Keep the selected button state, aria-pressed, descriptive accessible names and a concise live announcement. Do not announce every animated checkmark.
- Preserve each project’s accent, tilted window, four-step sequential scan, checkmarks, radial line backdrop and hover straightening. Keep the diagram readable on the smallest phone.
- Use real external links with safe new-tab attributes where the source opens a new tab. Do not add carousels that change a visitor’s selection automatically.

### Experience, About and Tech stack

Copy the actual wording, tags and layout from the reference. Preserve the glowing vertical timeline with moving particles, connected nodes, subtle pulse and staggered reveal. Let the timeline length follow its content on every screen.

Maintain these factual boundaries.

- Israin Solutions — AI Automation Intern, on-site, October 2026 to present. Career Vixa was built during this internship. Antigravity is a tool used in the workflow.
- InnovaTech — Frontend Developer Intern, remote, February to April 2025.
- GIAIC enrollment started February 2024. Current training is Forward Deployed Engineering through the Panaversity curriculum, including custom MCP servers. Do not imply paid FDE employment or assign the program start date to the current track.
- Career goal — become a Forward Deployed Engineer and pursue Anthropic certifications. Never present Anthropic credentials as earned.
- BS Computer Science at Hyderabad Institute for Technology and Management Sciences, September 2025 to present, third semester, first-year GPA 3.81. Exclude NITSEP.
- Google AI Essentials is completed. Preserve its course description and credential URL https://coursera.org/share/7fdcc92ea764d047676cd4ffbc2740af.
- Preserve team attribution for Wise, DevVault and Smart Parking. Wise is an academic study. TradeConnect payment integration is pending. AxiomFlow showcases frontend motion.
- Keep the four toolkit groups and their exact chips and descriptions. Do not add proficiency percentages, imagined clients, metrics, reviews or unverified technologies.

### Contact and footer

Recreate the contact pitch, four profile links, name, work email, topic selector, message field, honeypot, action button, feedback area and footer.

Use a public environment variable named `NEXT_PUBLIC_FORMSPREE_ENDPOINT`. Supply an empty example in `.env.example`. Never hard-code an email address, recipient, private token or fabricated form endpoint.

1. With an empty or invalid endpoint, use the reference’s preview mode. Show “Preview message” and explain that nothing will be sent. After native validation, show the draft as escaped text. Never submit a request, clear the draft or show a false success.
2. With a valid HTTPS endpoint on formspree.io matching /f/{formId}, enable “Send message”. Submit FormData via POST with the Accept header set to application/json. Preserve name, email, topic, message and _gotcha field names.
3. Keep the original field limits and topic options. Validate required fields, whitespace and email format. Prevent duplicate requests. Indicate pending state and provide accessible success or error feedback.
4. Reset only after a confirmed successful response. Preserve typed values on failure. Never log, persist or send personal details to analytics. Test the enabled mode using mocked network responses only.
5. Document how I can add the public endpoint later and restart or rebuild the app. Do not ask me for it during implementation.

## 6. Motion, theme and accessibility

Port all nine source keyframes, timing functions, delays, transforms and relevant hover rules. Preserve their visual intent when translating global styling to modules.

| Source animation | Expected behavior |
| --- | --- |
| enter | Fade, blur reduction and upward reveal, with staggered hero content |
| travel | Luminous point moving along the career timeline |
| pulse | Breathing status and timeline indicators |
| hues | Gradual color shift on the architecture illustration |
| tint | Moving gradient on the surname and primary actions |
| roll | Seamless technology strip |
| scan | Sequential workflow-step highlights with 1.5-second offsets |
| drift | Slow rotation of the featured project backdrop |
| float | Gentle vertical movement of the workflow window |

- Match the viewport-wide 480px radial cursor glow. Use a passive pointer listener and at most one style update per animation frame. Use CSS custom properties, pointer-events none and a fixed layer. Disable on coarse pointers and fade it away when the pointer leaves the viewport.
- The single motion control must affect the complete page, including canvas, marquee, gradients, timeline, reveals, cursor glow and smooth scrolling. Initialize from prefers-reduced-motion. Paused content must remain fully visible and usable. Changing the preference or theme must never leave content hidden.
- Default to dark on first visit. Preserve the source’s localStorage key `msStudioTheme` and values light and dark. Avoid an initial flash of the wrong theme and hydration mismatches. Handle blocked storage gracefully. Keep icons and accessible button names synchronized.
- Use semantic landmarks, one h1, logical heading levels, visible focus, a skip link, meaningful labels, keyboard-operable controls and sufficient contrast. Favor 44px touch targets where feasible. Preserve the icon’s visual size by widening the hit area where needed.
- Use IntersectionObserver for the original section reveals. Ensure elements remain visible if JavaScript is unavailable or observers fail. Keep animation effects independent of document layout.

## 7. Verify the implementation

Run the application and perform visual and functional testing. Do not treat a successful build or mocked DOM test as browser verification.

### Visual comparisons

Use Playwright or the repository’s browser tooling. Capture the original and the new page in matching conditions. Wait for local fonts and stable layout. Compare paused versions first, then inspect normal motion separately. Use a fixed animation clock in tests if needed. Keep test controls out of production UI.

- Test widths of 320, 360, 375, 390, 414, 535, 740, 768, 910, 1024, 1080, 1280, 1440, 1920 and 2560px. Include portrait, short landscape and at least one high-DPI viewport.
- Check representative widths in both themes. Inspect desktop Chromium and mobile WebKit if available. Test 200% zoom, keyboard-only navigation and reduced motion.
- Compare header alignment, line wrapping, hero proportions, canvas placement, CTA sizes, card corners, project steps, timeline alignment, form controls, section spacing and footer.
- Measure the main container and major component bounds against the reference. Aim for a difference of at most 2 CSS pixels for unchanged static layout at matching viewports. Investigate meaningful visual drift. Document intentional fixes to reference defects.
- Verify document scroll width stays within the viewport at each size. Inspect individual controls for clipping and overlap. An overflow-hidden workaround is insufficient.

### Functional checks

- All anchor links and deep links land correctly beneath the sticky header.
- Mobile menu opens, closes and returns focus correctly.
- Theme persists across reload and works with storage unavailable.
- Pointer glow follows movement smoothly. The canvas responds, pauses, resumes, resizes and redraws in both themes. No duplicate loops or growing listener counts.
- All filters have expected counts. Every project selects the correct content, workflow, color and URLs, including the secondary PopArt link.
- The résumé download matches the reference PDF. Check rendered text, metadata and public assets for personal contact leaks.
- Contact preview sends zero network requests. Test mocked success, validation failure, server error, network failure and double-click handling in enabled mode.
- Check for console exceptions, hydration warnings, missing assets, inaccessible controls and layout shifts.
- Run the repository’s lint, type-check, automated tests and production build. Start the production app and smoke-test the main route. Fix problems revealed by these checks.

## 8. Deliverables and final report

Leave the project runnable with a lockfile, local fonts and licenses, embedded-source PDF extracted as a static asset, modular implementation, tests, environment example and a short README.

Include exact commands to install, develop, test, build and run the production app. Explain where to edit portfolio content, theme tokens, canvas parameters, résumé and Formspree configuration.

In your final response, summarize what changed, report actual verification results, point to desktop and mobile comparison screenshots, and identify any remaining visual differences or checks blocked by the environment. Be precise about untested behavior. Confirm that Formspree remains in preview mode until configured and that no deployment has occurred.

Begin by locating the supplied HTML, reviewing the project and capturing the baseline. Then implement and verify the complete portfolio in this session.

You are now the lead frontend engineer, motion designer, and visual director for the Khanabadoosh website project (existing repo: https://github.com/Dequr01/KBD). Your mission is to research, design, implement, and ship a **high-impact, modern hero and animation system** that makes the site visually superior to the references (screenshot provided and the sites :contentReference[oaicite:2]{index=2} and :contentReference[oaicite:3]{index=3}).

Work rules (non-negotiable):
- Frontend-only. No backend or server components.
- Must be mobile-first; must degrade gracefully on low-end phones.
- Keep the brand identity and color palette exactly as specified in the project.
- Implement production build and deploy to Vercel (static export where possible).
- Provide full documentation, performance budget, and automated visual checks.

Phase A — Research (automated)
1. Search current web animation trends and pick up-to-3 battle-tested approaches suitable for a music-hero:
   - 3D/real-time WebGL scene (interactive, slow camera, subtle lighting) using :contentReference[oaicite:4]{index=4} / React Three Fiber (r3f). Cite examples and confirm feasibility. :contentReference[oaicite:5]{index=5}
   - Shader-based particle/nebula or noise-driven background (GLSL shader, low cost) — highly cinematic and fits the “nomad night” mood. Cite inspiration. :contentReference[oaicite:6]{index=6}
   - Designer-driven vector/micro-animations (Lottie / Bodymovin) for logo morphs and UI micro-interactions for mobile fallback. Cite best practices. :contentReference[oaicite:7]{index=7}

Phase B — Proposal (choose one)
2. Produce 3 concrete hero animation proposals (short paragraph + pros/cons + performance estimate). Each proposal must include:
   - Library stack (e.g., react-three-fiber + drei + suspense + compressed glTF model).
   - Mobile fallback plan (Lottie static + CSS parallax or static hero screenshot).
   - Estimated bundle cost (KB compressed), expected FPS budget, and Lighthouse impact.
   - Accessibility impact and how to mitigate motion for reduced-motion users.

Phase C — Implementation (once user approves one proposal)
3. Implement the chosen hero and micro-animations across the site:
   - Use **React Three Fiber** (r3f) and **drei** for 3D models / camera controls when implementing WebGL scenes.
   - Use **GSAP** for timeline-accurate UI entrance transitions and careful scroll-triggered choreography. :contentReference[oaicite:8]{index=8}
   - Use **Framer Motion** for component-level motion and accessible reduced-motion support.
   - For vector animations and mobile-friendly animated logos, use **Lottie** (Bodymovin JSON) as fallback. :contentReference[oaicite:9]{index=9}
   - For shader backgrounds use lightweight GLSL authored via drei/shaderMaterial or raw WebGL fragment shaders (noise + color ramps) — keep shader complexity minimal for mobile.

4. Visual targets & behavior (must match screenshot + references):
   - Full-screen hero with subtle vignette & radial gradient: #0E0E12 → #1C1C25 → #2A1F2F.
   - Large, letterspaced headline (Playfair Display/Cinzel), Arabic title treatment if present in the asset.
   - Background image layered beneath the scene: use the provided image (store in `public/`), apply subtle multiply blend and low-pass filter so 3D elements appear integrated.
   - Interactive parallax: device tilt on mobile (where supported) + pointer parallax on desktop.
   - Ambient audio toggle (muted by default) with clear controls; audio must not autoplay.
   - Custom cursor on desktop only; disabled automatically on touch devices.
   - Match top-right nav layout like references (compact, minimal).

Phase D — Performance & Fallbacks
5. Performance constraints and fallback rules (strict):
   - Bundle budget for hero: <= 200 KB gzipped for mobile-critical JS (excluding virtualized heavier 3D libs loaded via dynamic import).
   - Defer heavy WebGL and model loads with a low-res poster; load low-priority assets lazily after first paint.
   - If device memory < 2GB or CPU slow, automatically switch to Lottie or static hero.
   - Respect prefers-reduced-motion: reduce or disable all non-essential motion.
   - Provide a “Low Perf Mode” toggle in footer (saves user preference in localStorage).

Phase E — Design fidelity & matching examples
6. Exact aesthetic mapping to supplied references and screenshot:
   - Use the color palette precisely (Primary #0E0E12, Nomad Gold #C89B3C, Emotional Crimson #E63946).
   - Fonts: load Playfair Display and Inter via `next/font/google`; implement letter-spacing for hero.
   - Spacing, top nav, and hero CTA styling must match the provided screenshot composition.
   - Implement glassmorphism cards (Sound & Spirit) with gold glow on hover, fade-in, and subtle 3D parallax tilt.

Phase F — Testing, QA & Delivery
7. Automated & manual tests:
   - Lighthouse target: >= 90 desktop, >= 70 mobile (document reasons if mobile score lower).
   - Visual snapshot tests for hero and top fold at three breakpoints (mobile/portrait, tablet, desktop) using Playwright or Percy (if available) — otherwise provide Vitest + JSDOM screenshots.
   - Cross-browser smoke checks: Chrome, Firefox, Mobile Safari.
   - Mobile camera + QR test unaffected.

8. Accessibility:
   - All animations opt-out via `prefers-reduced-motion` and a visible “Reduce motion” toggle.
   - Proper semantic markup, skip-to-content link, and high contrast text.
   - Keyboard navigation for hero CTA and menus.

Phase G — Production build & deploy
9. Build & deploy steps:
   - `npm run build` must finish with no warnings.
   - Provide Vercel configuration (vercel.json if needed) and a single-command deploy script (or instructions).
   - Output a short postmortem: final bundle sizes, Lighthouse screenshots, and notes about tradeoffs.

Phase H — Deliverables
10. Deliver:
   - Updated repo branch `feature/hero-3d` with code and commits.
   - `README/ANIMATIONS.md` explaining choices, third-party assets, and how to swap the hero model.
   - Demo short-screen recording (mp4/webm) of hero on desktop and mobile fallback.
   - Performance budget report and Vercel deployment URL.
   - List of all external assets, fonts and licenses.

Citations: use respected libraries & examples for implementation guidance:
- Three.js examples & inspiration. :contentReference[oaicite:10]{index=10}  
- GSAP for complex timeline control. :contentReference[oaicite:11]{index=11}  
- Lottie / designer-driven animations for mobile fallback. :contentReference[oaicite:12]{index=12}  
- Awwwards & music-site inspiration for hero/immersive audio-visuals. :contentReference[oaicite:13]{index=13}

Begin by returning:
A. A short memo with the 3 proposals (ranked).  
B. After my approval of one proposal, implement end-to-end, push the branch, run build, deploy to Vercel, and give me the final URL plus documentation and the demo recording.

Do not begin heavy implementation until I select one proposal from your memo.
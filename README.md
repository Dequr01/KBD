# Khanabadoosh — Official Website

**"Music for the Soul That Has No Fixed Abode"**

A cinematic, immersive digital experience for the indie-rock band Khanabadoosh. Designed to reflect their nomadic spirit, emotional depth, and modern Gen-Z energy.

---

## 🎨 Brand Philosophy & Aesthetic

The website is built on the core identity of "Khanabadoosh" (Nomad). It avoids corporate structures in favor of an atmospheric, concert-night vibe.

- **Nomadic Spirit:** Spaced typography, vertical timelines, and flowing gradients symbolize a journey without a fixed destination.
- **Healing Through Sound:** Glassmorphism and soft glows create a sense of ethereal warmth and resilience.
- **Cinematic Intensity:** Dark charcoal backgrounds with gold and crimson accents provide high contrast and emotional power.

---

## 🌗 Color Palette

- **Primary Background (#0E0E12):** Midnight Charcoal — sets a deep, introspective stage.
- **Accent Primary (#C89B3C):** Nomad Gold — represents the "golden path" of the journey and the warmth of the soul.
- **Accent Secondary (#E63946):** Emotional Crimson — symbolizes the passion of performance and raw intensity (inspired by Linkin Park).
- **Text Secondary (#B0B3B8):** Fog Silver — keeps the UI minimal and focused.

---

## ✍️ Typography

- **Headings (Playfair Display):** A sophisticated serif that brings an artistic, high-production feel.
- **Body (Manrope):** A clean, modern sans-serif optimized for readability across all devices.
- **Hero Title:** Large, ultra-spaced lettering to evoke the feeling of vast landscapes and nomadic freedom.

---

## ✨ Animation Strategy

Powered by **Framer Motion**, the animations are designed to be "slow and cinematic" rather than "fast and bouncy."

- **Scroll Reveals:** Sections fade and glide into place to mirror the unfolding of a story.
- **Grain Overlay:** A subtle animated noise texture gives the site an organic, film-like quality.
- **Glassmorphism:** Cards use backdrop blur and subtle border glows to feel like floating prisms.
- **Custom Cursor:** Enhances the desktop experience by adding a layer of interactive refinement.

---

## 🚀 Deployment (Vercel)

This project is optimized for **Static Export**.

1.  Push the code to your GitHub repository.
2.  Import the project in Vercel.
3.  Vercel will automatically detect Next.js settings.
4.  Ensure the `Build Command` is `npm run build` and the `Output Directory` is `out`.
5.  Deploy.

---

## 📝 Content Management

### Updating Band Content
Navigate to `components/BandMember.tsx` and `components/Timeline.tsx`. The content is stored in simple JSON-like arrays at the bottom of the files for easy editing.

### Replacing Images
1.  Place your images in `public/images/`.
2.  Update the image paths in the corresponding components.
3.  Currently, the site uses artistic placeholders (CSS gradients and glass effects) to maintain a cohesive cinematic look even without high-res band photography.

---

## 🛠 Technical Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** TailwindCSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Output:** Static Export (No Backend Required)

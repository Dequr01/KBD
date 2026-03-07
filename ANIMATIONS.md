# Khanabadoosh Animation System

This document explains the technical choices, assets, and implementation details for the high-impact hero and animation system.

## 🚀 Overview
The animation system is designed to create a "visually superior" digital experience, balancing state-of-the-art 3D visuals with high performance and accessibility.

## 💎 Core Components

### 1. The Interactive "Nomadic Prism" (`PrismScene.tsx`)
A procedural 3D hero scene built with **React Three Fiber** and **drei**.
- **The Prism:** An icosahedron with `MeshDistortMaterial`, creating a refractive, crystalline effect that symbolizes the "Soul."
- **Nomad Dust:** A custom GPU-accelerated particle system representing the nomadic spirit.
- **GSAP Orchestration:** Synchronized entrance transitions for the 3D scene and HTML content.

### 2. Physical Interaction (`GlassCard.tsx`)
Hover-based 3D tilt effects using **Framer Motion**'s `useSpring` and `useTransform`.
- Layers use `preserve-3d` to create depth.
- Dynamic radial glows react to mouse position.

### 3. Premium Cursor (`CustomCursor.tsx`)
A custom dual-element cursor with GSAP-driven "lag" for a high-end, immersive feel.
- **Dot:** Precision pointer.
- **Follower:** Smooth reactive trailing circle.
- **Constraint:** Automatically disabled on touch devices.

## ⚙️ Performance & Fallbacks

### useLowPerfMode
A custom hook that detects:
- Low device memory (< 4GB).
- Low CPU core count (< 4).
- User preference for `prefers-reduced-motion`.

**Fallback Behavior:**
When Low Perf Mode is active:
- The 3D Prism Scene is replaced with a performant CSS radial gradient.
- Heavy animations are disabled or simplified.
- Particle systems are removed.

## 🛠 Asset Management

### Swapping the Hero Model
To replace the icosahedron:
1. Open `components/motion/PrismScene.tsx`.
2. Replace `<icosahedronGeometry args={[2, 0]} />` with your desired geometry or a `useGLTF` model.

### Fonts
- **Heading:** Playfair Display (via `next/font/google`).
- **Body:** Manrope (via `next/font/google`).

## 📦 Bundle Management
- **Main Bundle:** Optimized through Next.js static export.
- **Motion Libs:** GSAP and R3F are only loaded on the client and deferred where possible.

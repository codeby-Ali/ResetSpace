# ResetSpace — Mindful Decompression Sanctuary

A lightweight, responsive, zero-login mental wellness web application designed and built by **Syed Ali Taqvi**. ResetSpace offers a calm, distraction-free space to check your mental bandwidth, release intrusive thoughts ephemerally, try sub-minute somatic resets, and store personal reflections locally in your browser.

---

## 🌿 Project Highlights & Philosophy

- **Zero External Heavy Frameworks**: 100% pure Semantic HTML5, Modern CSS3 (Flexbox, CSS Grid, Custom Properties, Glassmorphism), and Modular Vanilla JavaScript (IIFE Module Pattern).
- **Privacy First (Zero-Trace Guarantee)**: Shredded thoughts are never stored in cookies, `localStorage`, `sessionStorage`, or external servers. They are wiped from DOM and browser memory once the animation completes.
- **Calm Forest & Sage Palette**:
  - Deep Forest & Soft Sage Greens (`#1b4c32`, `#2e5a44`, `#4f8b6c`, `#e3ede6`)
  - Warm Off-Whites & Muted Neutrals (`#f4f6f4`, `#fafbf9`, `#d7e0d9`)
  - Warm Amber & Gold Accents (`#d9822b`, `#c29d66`)
- **Offline Web Audio API Synthesizer**: Ambient rain soundscape, mechanical paper-shredding crinkle, and completion chimes generated programmatically via the native browser **Web Audio API** (`AudioContext`, `BiquadFilterNode`, `GainNode`, `OscillatorNode`) — requiring zero external MP3/WAV assets.

---

## 🧭 Core Features

### 1. Energy Battery Selector
- **Interactive Pointer & Keyboard Slider**: Drag vertically (mouse or touch via Pointer Events) or use keyboard arrow keys (`ArrowUp` / `ArrowDown` in 5% increments) with full ARIA `role="slider"` semantics.
- **Tailored Zero-Pressure Guidance**:
  - **0–33% (Survival Mode)**: Gentle preservation, dimming lights/screens, and permission to rest without guilt.
  - **34–69% (The Measured Rhythm)**: One priority focus, scheduled 5-minute pauses, and avoiding multitasking traps.
  - **70–100% (Flow & Expansion)**: Channeling clarity while keeping reserves for tomorrow.

### 2. The Worry Shredder (Flagship Feature)
- **Lined Notepad Sheet**: Distraction-free textarea (`maxlength="600"`) with a live character counter.
- **Interactive Shredding Mechanics**:
  - Slices the typed worry across 12 staggered vertical paper strips with randomized CSS `--rand-rot` and `--rand-skew` transforms.
  - Accompanied by synthesized paper-crinkle audio via the Web Audio API.
  - Clears the input and DOM strips permanently after the animation, showing a randomized reassurance quote and exhale cue.

### 3. Fun Action Generator (Micro-Actions)
- **Under-60-Second Somatic Resets**: Curated science-backed exercises (Mindful Hydration Sip, Jaw & Tongue Release, Shoulder Drop & Roll, 20-20 Horizon Soften, Physiological Sigh, Texture & Temperature Touch, Hand Over Heart Calm, The Farthest Sound).
- **Neurobiological Rationale & Tracker**: Explains *why* each reset works and tracks completed resets per session with a synthesized chime.

### 4. Personal Diary & Vault
- **Client-Side Validation**: Custom form validation (`novalidate` + JS checks) for Title (`>= 3` chars), Category/Mood, and Thoughts (`>= 5` chars), with auto-detection of `https://` links (`rel="noopener noreferrer"`).
- **Persistent `localStorage` CRUD**: Stored under `resetspace_comfort_vault_v1` with sample starter entries, individual delete (event delegation), clear-all, and HTML escaping (`escapeHtml`) to prevent XSS.

### 5. Bonus Polish & About Page
- **4-4-4-4 Box Breathing Modal**: Guided Inhale → Hold → Exhale → Rest pacing ring built on the native HTML5 `<dialog>` API.
- **Time-Aware Greeting & Sticky Audio Bar**: Adapts greeting by local hour and provides one-click ambient rain and breathing access.
- **About & Community Reflections (`about.html`)**: Creator story, architecture highlights, and an interactive `localStorage`-backed ratings & reviews carousel (`resetspace_community_reviews_v1`).

---

## 📁 File Structure

```text
ResetSpace/
├── index.html       # Main application with Semantic HTML5 & ARIA landmarks
├── about.html       # Creator page, architecture overview & review carousel
├── style.css        # CSS custom properties, Flexbox/Grid, glassmorphism & keyframes
├── script.js        # Modular Vanilla JS (IIFE modules & Web Audio API engine)
├── favicon.svg      # Custom SVG brand icon
├── pfp.jpg          # Creator profile image
└── README.md        # Project documentation
```

---

## 🚀 How to Run Locally

No build tools, Node.js, or package managers required:

1. Open **`index.html`** directly in Chrome, Edge, Firefox, or Safari.
2. Or serve locally with Python or VS Code Live Server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

---

## 👤 Author

**Syed Ali Taqvi**
- GitHub: [@codeby-Ali](https://github.com/codeby-Ali)

---

## 🛡️ License

Open-source for learning, inspiration, and mindful breaks.

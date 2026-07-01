# 🎨 Saif.AI - Split-Screen Developer & Designer Portfolio

![Saif.AI Portfolio Mockup](assets/live_screenshot.png)

A premium, interactive personal portfolio website built for **Muhammad Saif ur Rehman**, an AI Engineer & UI/UX Developer. The website features a unique split-screen hero layout centered around an **asymmetric CSS art portrait**, mixing vector painting visuals (Design) with source code elements (Code).

## 🚀 Live Preview
Run locally at `http://127.0.0.1:3000`

## 🌟 Key Features
- **Split-Screen CSS Art Portrait**: A pure CSS portrait split in half; the left half is greyscale with a neon pink/lavender gradient (Designer), and the right half is in full color with code overlays (Coder).
- **Cosmic Neon Glassmorphism**: Interactive cards utilizing translucent backdrops, high-blur filters (`backdrop-filter`), and glowing top-border accent highlights.
- **Dynamic Projects Grid**: Client-side filtering system allowing users to sort projects instantly by category (AI, ML, Web, C++).
- **Interactive Work Timeline**: Clean, expandable accordion lists showing internship experiences and development timelines.
- **Persistent Contact Log**: Embedded form that records messages locally in the browser's `localStorage` for visual history tracking.
- **Fully Responsive & Dual-Themed**: Supports a sleek cosmic dark theme and a clean light theme, automatically adjusting the split layout on mobile devices.

## 🛠️ Technology Stack
- **Structure**: HTML5 (Semantic elements)
- **Styling**: Vanilla CSS3 (Custom properties, grid, flexbox, clip-path, keyframe animations)
- **Interactions**: Vanilla JavaScript (Typing simulation, category filtering, theme management, local storage)
- **Icons**: FontAwesome v6.4

## 📂 Project Structure
- `index.html` - Semantic structure, navigation, split-screen sections, and modal forms.
- `index.css` - Custom design system tokens, responsive glassmorphism rules, and CSS portrait layout.
- `index.js` - Dynamic interactions, typing simulation, project sorting, and localStorage persistence.
- `assets/` - Static resources (e.g. PDF CV, generated avatars).

## 💻 Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/SaifDevAI/saif-portfolio.git
   ```
2. Navigate to the project directory:
   ```bash
   cd saif-portfolio
   ```
3. Start a local server:
   ```bash
   npx http-server -p 3000 -c-1
   ```
4. Open your browser and navigate to `http://127.0.0.1:3000`

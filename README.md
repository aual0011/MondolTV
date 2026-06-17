# Mondol Sports TV 🔥

Mondol Sports TV is a premium, responsive live-streaming web portal and dynamic schedule viewer for the FIFA World Cup 2026. Mapped entirely to Bangladesh Standard Time (BST / GMT+6), it features high-performance stream integration, dynamic client-side HTML parsing, and interactive animations.

## 🚀 Key Features

* **Real-Time Schedule Parser**: Reads raw Next.js server-rendered markup from `/data.txt` at runtime, extracting fixture dates, team stats, group associations, stadium venues, and broadcaster metadata dynamically.
* **GMT+6 Kickoff Formatting**: Automatically maps and converts kickoff times into Bangladesh Standard Time (GMT+6) using a clean 12-hour AM/PM format (e.g., `10 AM`, `6:30 AM`, `11 PM`).
* **Source URL Obfuscation**: Secures stream playlist URLs (`.m3u8`) using Base64-encoding configurations and decodes them on-the-fly inside the browser to deter plain-text scraping.
* **Interactive Developer Mascot**: Sits beside the main heading as a wobbly winking face with a swaying `"BY ABDUL AUAl"` tag. Hovering triggers a rapid dizzy spin, and clicking cycles through 10 developer comments.
* **Time & Viewer Simulation**: Displays current BST clock and updates active live viewer estimates on-screen dynamically.
* **Premium Design Aesthetics**: Features custom Outfit and Inter typography, HSL gradient maps, translucent glassmorphism cards, and fluid transition frameworks built strictly with Vanilla CSS.

---

## 🛠️ Technology Stack

* **Structure**: HTML5 Semantic markup
* **Styling**: Vanilla CSS3 Custom design system (Transitions, Keyframes, Custom Variables)
* **Logic**: JavaScript (ES6+) client-side routing and schedule parsing
* **Video Player**: HLS.js (HTTP Live Streaming engine for streaming `.m3u8` playlists)
* **Data Core**: Client-side XML DOMParser API for parsing official FIFA data updates

---

## 📁 Project Structure

```bash
├── index.html       # Main application interface structure
├── style.css        # Premium glassmorphism design tokens & wobbly animations
├── app.js           # DOMParser extraction, Base64 decoding & mascot quotes
├── data.txt         # Raw Next.js fixture document loaded on-the-fly
├── assets/          # Application media assets
│   ├── logo.png     # Official brand logo
│   ├── banner.png   # Hero segment background graphic
│   └── developer.jpg# Developer photo mascot
└── README.md        # Portal setup and metadata guide
```

---

## 💻 Getting Started

To launch and run the project locally, serve the files from a local HTTP web server (this ensures the parser can fetch and load `data.txt` asynchronously via `fetch` API):

### Option A: Node.js (Recommended)
Run the following inside the root directory:
```bash
npx serve -l 3000
```
Open **http://localhost:3000** in your browser.

### Option B: Python
Alternatively, run the built-in HTTP server:
```bash
python -m http.server 8000
```
Open **http://localhost:8000** in your browser.

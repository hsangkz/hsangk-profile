# ⚡ hSangK Cyber Profile

**Status Tech Theme** — live at [hsangk.xyz](https://hsangk.xyz)

A premium cyber-anime personal profile with a Windows CMD intro, Discord-style presence cards, social links, avatar decoration, and a floating lofi music player.

## ✨ Preview Vibe

```
C:\Users\hSangK> boot profile
[ OK ] loading cyber interface...
[ OK ] syncing Discord presence...
[ OK ] joining world...
```

The page starts with an authentic terminal-style intro, then transitions into a polished glassmorphism profile dashboard with animated accents, realtime Discord-like status, and a compact music controller.

## 🌟 Features

### 🖥️ CMD Intro Experience
- Windows-style terminal window
- Multi-tab UI behavior
- Interactive command input tab
- Vietnamese typing tips and fake command responses

### 👤 Cyber Profile Home
- Animated banner and avatar frame
- Discord-inspired presence/status sections (live via Lanyard)
- Custom status line
- Activity and Spotify display areas

### 🎵 Floating Music Player
- Lofi background music
- Play/pause button
- Progress indicator
- External volume icon beside the player
- Expandable volume slider
- Auto-collapse after inactivity

### 🔗 Social Buttons
- Monochrome SVG icons
- Rounded compact button layout
- Opens links in a new tab

### 🎨 Premium UI Polish
- Glassmorphism panels
- Cyber gradients
- Ambient glow effects
- Scanline overlay
- Responsive mobile layout
- Cute anime-style custom cursor

## 🧩 Tech Stack

| Layer | Usage |
|---|---|
| HTML | Semantic page structure |
| CSS | Cyber theme, responsive layout, animations |
| JavaScript | Terminal logic, music controls, Discord presence rendering |
| Assets | Local decorations and music under `data/` |

No framework required — this project is intentionally lightweight and runs as a static website.

## 📁 Project Structure

```
pro5/
├─ index.html          # Main HTML structure
├─ styles.css          # Full cyber-anime design system
├─ script.js           # Terminal, music, presence, and UI logic
└─ data/
   ├─ decoration/      # Avatar decoration assets
   └─ music/           # Background music file
```

## 🚀 Run Locally

Because this is a static site, you can open `index.html` directly in a browser.

Recommended local server:

```bash
npx serve .
```

Or with Python:

```bash
python -m http.server 5500
```

Then open http://localhost:5500

## ⚙️ Customization

### Change music
Edit the audio source in `index.html`:

```html
<audio id="audio-player" src="./data/music/hsangk-song.mp3" preload="auto" loop></audio>
```

### Change profile text
Update the profile content in `index.html`: display name, about section, tags, social links, footer links.

### Change styling
Most visual tuning is inside `styles.css`: color tokens, glass panels, terminal styles, music player, responsive breakpoints.

## 🎮 Terminal Commands

The CMD tab supports playful fake commands, for example `help`, `status`, `ping`, `clear`. URL-like commands open in a new browser tab, while other commands return fun terminal-style responses.

## 📌 Notes

- Browser autoplay rules may require one user interaction before music can start.
- Discord/presence data depends on the configured API/source in `script.js` (Lanyard).
- The UI is optimized for modern browsers with CSS `backdrop-filter` support.

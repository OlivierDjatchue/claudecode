# Cashflow Academy — Remotion Template

## Setup (one time only)

```bash
cd cashflow-remotion
npm install
mkdir -p public
```

## For every new video

### Step 1 — Get your script
Paste a competitor transcript into the script generator tool in Claude.
Copy the output `data.json`.

### Step 2 — Generate your voiceover
Go to Google AI Studio → select a TTS model (e.g. Chirp3-HD).
Paste the full narration text.
Enable "Return timepoints" (word-level timestamps).
Download the mp3 → save as `public/audio.mp3`
Copy the `timepoints` array into `src/data.json` under the `audio` block.

### Step 3 — Update data.json
Replace `src/data.json` with the new script content.
The only fields you change each video:
- `meta.title`
- `audio.file` and `audio.timepoints`
- `scenes[]` array (type, text, durations)

### Step 4 — Preview in browser
```bash
npm start
```
Opens http://localhost:3000 — scrub through to check timing.

### Step 5 — Render
```bash
npm run render
```
Output: `out/video.mp4` — ready for YouTube or CapCut.

---

## Scene types available

| type | what it shows |
|------|--------------|
| hook | Title screen with animated particles |
| stats | 2×2 grid with counting numbers |
| rule | Big background number + rule text |
| chart | Animated bar chart |
| cta | Call to action with pulsing rings |

## Adding a new scene type
1. Create a new component in `src/scenes/Scenes.tsx`
2. Add a new `case` in `Video.tsx` SceneRouter
3. Add the scene object to `data.json`

## Brand colors (edit in data.json → brand)
- `bg` — main background
- `bgCard` — card/scene background
- `accent` — green highlight color
- `accentLight` — lighter green for subtitles
- `textPrimary` — main text color

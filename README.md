# For Naseha, With Love ♡

A birthday surprise website for **Naseha Tazalli**, made by **Afnan Himel**.

It's a plain static website (HTML + CSS + JavaScript). It needs no server, no login and no paid service, and it runs on phones, tablets and computers.

---

## What's inside

```
naseha-birthday-surprise/
├── index.html            ← the page structure
├── style.css             ← all colours, fonts and animations
├── script.js             ← all text, photos and music settings (CONFIG at the top)
├── README.md             ← this guide
└── assets/
    ├── images/           ← photo1.jpg … photo8.jpg, video1-poster.jpg
    ├── videos/           ← video1.mp4
    ├── music/            ← birthday-music.mp3
    └── decorations/      ← (empty, for any extra images you want later)
```

### The surprises, in order
1. **Secret garden opening.** The envelope opens, the music starts, then confetti and a welcome message.
2. **Hero**: "Happy Birthday, Naseha Tazalli! ♡"
3. **Letter from Afnan.** A folded note that unfolds when tapped.
4. **Memory Garden.** Polaroid photos and a video, with a full-screen viewer (swipe, arrows, keyboard).
5. **10 reasons.** Flower cards that flip over when tapped.
6. **Birthday cake.** The candles blow out when she makes her wish.
7. **Garden of wishes.** Each of the 6 flowers blooms and shows a wish.
8. **Secret letter.** A purple envelope that opens into a letter.
9. **Gift box.** The lid pops off and confetti, petals and a message come out.
10. **Night sky.** Moon, twinkling stars and shooting stars.
11. **Finale.** Confetti rain and a "Replay My Birthday Surprise ♡" button.

There's also a small music player in the bottom-right corner (play/pause with moving bars).

---

## Change the text (easy)

Open **`script.js`**. Everything you can change is in the `CONFIG` block at the very top:

| Setting | What it changes |
|---|---|
| `name`, `shortName` | Her name in titles and greetings |
| `fromName`, `fromShort` | Your name |
| `personalLetter` | The "Dear Naseha" letter |
| `secretLetter` | The letter inside the purple envelope |
| `giftMessage` | The message in the gift box |
| `cakeMessage` | The text after the candles go out |
| `reasons` | The 10 flip-card reasons |
| `birthdayWishes` | The 6 flower wishes |
| `photos` | Photo/video files and captions |
| `musicFile` | The song |

Letters go between the backticks `` ` ``. Leave an **empty line** to start a new paragraph. The **last paragraph** is automatically styled as the signature.

> Don't delete the commas `,` or quote marks `"` around each value. If the page goes blank after an edit, a missing comma or quote is usually the cause.

---

## Add, remove or replace photos

1. Put your photo in **`assets/images/`**. Short names without spaces are best, e.g. `photo9.jpg`.
2. In `script.js`, find `photos: [` and add a line:
   ```js
   { src: "assets/images/photo9.jpg", caption: "A beautiful day." },
   ```
3. To **remove** a photo, delete its line. To **replace** one, overwrite the file with a new one of the same name.

**Videos:** put the `.mp4` in `assets/videos/` and add:
```js
{ type: "video", src: "assets/videos/video2.mp4", poster: "assets/images/video2-poster.jpg", caption: "..." },
```
The `poster` is the still picture shown on the polaroid. Any photo works.

Tips:
- File names are **case-sensitive** on GitHub Pages: `Photo1.JPG` is not the same as `photo1.jpg`.
- Photos around 1000–1500 px wide load quickly on phones.
- If a file is missing, the polaroid shows "Add photo: …" instead of breaking.

## Change the music

Replace `assets/music/birthday-music.mp3` with any `.mp3` that has the same name, or change `musicFile` in `CONFIG`.
- The music starts when she taps **"Open Your Surprise ♡"**. Phones only allow sound after a tap, so it never autoplays before that.
- To stop it starting automatically, set `startMusicOnOpen: false`. She can still press play.
- To remove music completely, set `musicFile: ""`. The player hides and everything else still works.
- Music pauses while the video plays and resumes afterwards.

---

## Test it on your computer

Double-clicking `index.html` works in most browsers. For the most accurate test (especially video and music), run a tiny local server from inside the folder:

```bash
python -m http.server 8000
```
Then open <http://localhost:8000>.

---

## Put it online for FREE with GitHub Pages

### 1. Create a GitHub account
Go to <https://github.com> and sign up (free).

### 2. Create a repository
1. Click **+** (top right) → **New repository**.
2. Name it, e.g. `naseha-birthday`.
3. Choose **Public**. Free GitHub Pages needs a public repository.
4. Click **Create repository**.

### 3. Upload the files
1. On the new repository page, click **"uploading an existing file"** (or **Add file → Upload files**).
2. Open the `naseha-birthday-surprise` folder on your computer, select **everything inside it** (`index.html`, `style.css`, `script.js`, `README.md` and the `assets` folder) and drag it into the browser.
   - `index.html` must be at the **top level** of the repository, not inside another folder.
3. Click **Commit changes**.

> Dragging a folder keeps its sub-folders on Chrome, Edge and Firefox. If the `assets` folder doesn't appear, upload its files from inside the folders, or use **GitHub Desktop** (<https://desktop.github.com>).

### 4. Turn on GitHub Pages
1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)**, then **Save**.
4. Wait 1–2 minutes and refresh. Your link appears at the top:
   `https://YOUR-USERNAME.github.io/naseha-birthday/`

### 5. Share the link ♡
Send her the link. It works on Android, iPhone and computers.

### Updating later
Edit a file on GitHub (click it, then the ✏️ pencil), or upload a new version with the same name. The site updates within a minute or two. If you still see the old version, refresh the page.

---

## Good to know
- Fonts come free from Google Fonts (Dancing Script, Cormorant Garamond, Quicksand).
- All flowers, butterflies, the cake and the gift box are drawn in code, so there are no extra image files to manage.
- If her phone has **Reduce Motion** turned on, the site respects it: animations are toned down and everything still works.

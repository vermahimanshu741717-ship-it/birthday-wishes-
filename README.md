# 🎂 Birthday Wishes Page

A beautiful, shareable birthday wishes page with photos, voice message, background music, and animations. Deploy free to GitHub Pages!

## ✨ Features

- 📸 **Photo Gallery** - Swipe/click through memories with smooth transitions
- 🎤 **Voice Message** - Play your recorded voice wish
- 🎵 **Background Music** - Birthday music that loops
- 🎉 **Confetti & Floating Hearts** - Delightful animations on load
- 📱 **Mobile Responsive** - Works perfectly on all devices
- 🔗 **One-Click Share** - Copy link button to send to birthday person
- 🌙 **Dark Mode Support** - Automatically adapts to system preference
- ♿ **Accessible** - Keyboard navigation, screen reader support

## 🚀 Quick Deploy to GitHub Pages (Free!)

### Option 1: Drag & Drop (Easiest)
1. Go to [GitHub.com](https://github.com) and create a new repository named `birthday-wishes`
2. Go to **Settings** → **Pages** → **Source**: "Deploy from a branch" → **Branch**: `main` → **Folder**: `/ (root)` → **Save**
3. Wait 1-2 minutes, your site will be at: `https://YOURUSERNAME.github.io/birthday-wishes/`

### Option 2: GitHub Desktop
1. Download [GitHub Desktop](https://desktop.github.com/)
2. Clone your new repo
3. Copy all files from this folder into the repo folder
4. Commit & Push
5. Enable Pages in Settings (same as above)

### Option 3: Command Line
```bash
git init
git add .
git commit -m "Initial birthday page"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/birthday-wishes.git
git push -u origin main
```

## 🎨 Customization

Edit `config.js` - **no coding required!** Just change the values:

```javascript
const BIRTHDAY_CONFIG = {
    recipientName: "Alex",           // Birthday person's name
    senderName: "Sam",               // Your name
    birthdayDate: "today",           // Or "December 25, 2025"
    
    photos: [
        "photos/photo1.jpg",         // Your photo paths
        "photos/photo2.jpg",
        // ... up to 5 photos
    ],
    
    photoAlts: [
        "Our first memory together", // Alt text for each photo
        "That amazing trip we took",
        // ...
    ],
    
    wishesText: `Dear Alex 🎂,

    Happy Birthday! Your custom message here...
    
    With love,`,
    
    voiceMessage: "audio/voice-message.mp3",    // Your voice recording
    backgroundMusic: "audio/birthday-music.mp3", // Background music
    
    musicVolume: 0.4,              // 0.0 - 1.0
    autoSlidePhotos: true,         // Auto-advance gallery
    slideInterval: 4000,           // Milliseconds between slides
};
```

## 📁 Adding Your Media

### Photos
1. Put your photos in the `photos/` folder
2. Name them `photo1.jpg`, `photo2.jpg`, etc. (or update paths in config.js)
3. Recommended: 1200x900px, under 500KB each for fast loading

### Voice Message
1. Record your message (phone voice memo, Audacity, etc.)
2. Save as `voice-message.mp3` in the `audio/` folder
3. Recommended: 30-60 seconds, 128kbps MP3

### Background Music
1. Find royalty-free birthday music (see resources below)
2. Save as `birthday-music.mp3` in the `audio/` folder
3. Recommended: 1-2 minutes, loops seamlessly, 128kbps MP3

## 🎵 Free Music Resources

- **Pixabay Music**: https://pixabay.com/music/ (search "birthday")
- **YouTube Audio Library**: https://www.youtube.com/audiolibrary/music
- **Free Music Archive**: https://freemusicarchive.org/
- **Incompetech**: https://incompetech.filmmusic.io/

## 📱 Testing Locally

### Option 1: VS Code Live Server (Easiest)
1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

### Option 2: Python
```bash
cd birthday-wishes
python -m http.server 8000
# Open http://localhost:8000
```

### Option 3: Node.js
```bash
npx serve .
```

## 🔗 Sharing

Once deployed, your link will be:
```
https://YOURUSERNAME.github.io/birthday-wishes/
```

Send this link to the birthday person! They can:
- View on any device (phone, tablet, computer)
- Swipe through photos
- Play your voice message
- Listen to background music
- See confetti animation

## 🎨 Advanced Customization

### Custom Colors
Uncomment and edit in `config.js`:
```javascript
colors: {
    primary: "#ff6b9d",    // Main pink
    secondary: "#c44569",  // Darker pink
    accent: "#f8b500"      // Gold
}
```

### Add More Photos
1. Add more entries to `photos` array in config.js
2. Add corresponding `photoAlts`
3. The gallery auto-adjusts

### Change Fonts
Edit the Google Fonts import in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT&display=swap" rel="stylesheet">
```
Then update CSS `--font-family` variables.

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Photos not showing | Check file names match exactly (case-sensitive on GitHub) |
| Audio not playing | Browser blocks auto-play; user must click play button |
| Music too loud | Lower `musicVolume` in config.js (0.1 - 0.5 recommended) |
| Page not updating | Hard refresh (Ctrl+Shift+R) or wait for GitHub Pages cache |
| Confetti not showing | Check `enableConfetti: true` in config.js |

## 📄 License

MIT License - Feel free to use for personal projects!

## 💝 Made with Love

Created for making birthdays special. Hope it brings a smile! 😊

---

**Need help?** Check the browser console (F12) for errors, or verify file paths in config.js match your actual files exactly.
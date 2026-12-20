/**
 * Birthday Wishes Configuration
 * Edit this file to customize the birthday page
 * No coding knowledge needed - just change the values below!
 */

const BIRTHDAY_CONFIG = {
    // ============ RECIPIENT & SENDER INFO ============
    recipientName: "Krishna",        // Name of the birthday person
    senderName: "tumhara suar",      // Your name (shown at bottom)
    
    // ============ BIRTHDAY DATE ============
    // Set to specific date or leave as "today" for auto-detection
    birthdayDate: "January 1, Friday",           // Options: "today", "2025-12-25", "December 25, 2025", etc.
    
    // ============ PHOTOS ============
    // Add your photo URLs or local file paths (place photos in the same folder)
    // Supported formats: .jpg, .jpeg, .png, .webp, .gif
    photos: [
        "photos/photo1. jpg.jpeg",   // Your uploaded photos (exact filenames)
        "photos/photo2. jpg.jpeg",
        "photos/photo3. jpg.jpeg",
        "photos/photo4. jpg.jpeg",
        "photos/photo5. jpg.jpeg",
        "photos/photo6. jpg.jpeg"
    ],
    
    // Photo alt texts for accessibility (optional but recommended)
    photoAlts: [
        "Krishna's beautiful smile",
        "Precious birthday memories",
        "Joyful moments with Krishna",
        "Celebrating Krishna's special day",
        "Sweet memories together",
        "One more precious moment with Krishna"
    ],
    
    // ============ BIRTHDAY WISHES TEXT ============
    // Use \n for line breaks. Emojis work great!
    wishesText: `Dear Krishna 🎂,

Happy Birthday to someone who makes every day brighter just by being in it! ✨

From our late-night talks to our spontaneous adventures, every moment with you is a treasure I hold close to my heart. 💖

You have this incredible ability to light up any room, lift anyone's spirit, and turn ordinary days into extraordinary memories. That's a rare gift, and I'm so grateful to be on the receiving end of it.

This year, I wish you:
🌟 Endless reasons to smile
🌟 Dreams that come true
🌟 Adventures that take your breath away
🌟 Love that grows deeper every day
🌟 And cake... lots and lots of cake! 🍰

Thank you for being YOU - kind, funny, genuine, and absolutely irreplaceable. The world is better with you in it.

Here's to another year of making beautiful memories together! 🥂

With all my love,`,

    // ============ AUDIO FILES ============
    // Place your audio files in the same folder or provide URLs
    // Supported formats: .mp3, .wav, .ogg, .m4a
    voiceMessage: "audio/voice-message.mp3.m4a",    // Your recorded voice message
    backgroundMusic: "audio/birthday-music.mp3.m4a", // Background music (loops automatically)
    
    // ============ MUSIC SETTINGS ============
    musicVolume: 0.4,              // 0.0 to 1.0 (40% default - normal volume)
    musicDuckVolume: 0.002,        // 0.0 to 1.0 (0.2% - volume during voice message)
    musicLoop: true,               // Loop background music
    autoPlayMusic: true,           // Auto-start music on first user interaction
    
    // ============ ANIMATION SETTINGS ============
    enableConfetti: true,          // Show confetti animation on load
    enableFloatingHearts: true,    // Show floating hearts background
    enableHeartRain: true,         // Show rain of light hearts & kisses
    autoSlidePhotos: true,         // Auto-advance photo gallery
    slideInterval: 4000,           // Milliseconds between slides (4 seconds)
    
    // ============ PAGE SETTINGS ============
    pageTitle: "Happy Birthday Krishna! 🎂",  // Browser tab title
    metaDescription: "A special birthday wish for Krishna with photos, music, and a voice message!",
    
    // ============ COLORS (Optional - Advanced) ============
    // Uncomment and modify if you want custom colors
    // colors: {
    //     primary: "#ff6b9d",        // Main pink color
    //     secondary: "#c44569",      // Darker pink
    //     accent: "#f8b500"          // Gold/yellow accent
    // }
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BIRTHDAY_CONFIG;
}
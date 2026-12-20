/**
 * Birthday Wishes Application Logic
 * Handles all interactive features with audio ducking
 */

(function() {
    'use strict';

    // ============ STATE ============
    const state = {
        currentSlide: 0,
        totalSlides: 0,
        slideTimer: null,
        voiceAudio: null,
        musicAudio: null,
        isVoicePlaying: false,
        isMusicPlaying: false,
        musicTargetVolume: 0.4,  // Normal volume (from config)
        musicDuckVolume: 0.1,    // Low volume during voice (10%)
        fadeDuration: 500,       // Fade transition ms
        confettiAnimationId: null,
        heartsAnimationId: null,
        rainAnimationId: null,
        burstInterval: null,
        musicStarted: false      // Track if music auto-start attempted
    };

    // ============ DOM ELEMENTS ============
    const elements = {};

    function cacheElements() {
        elements.confettiCanvas = document.getElementById('confetti-canvas');
        elements.floatingHearts = document.getElementById('floating-hearts');
        elements.recipientName = document.getElementById('recipientName');
        elements.birthdayDate = document.getElementById('birthdayDate');
        elements.galleryContainer = document.getElementById('galleryContainer');
        elements.galleryNav = document.getElementById('galleryNav');
        elements.prevBtn = document.getElementById('prevBtn');
        elements.nextBtn = document.getElementById('nextBtn');
        elements.wishesText = document.getElementById('wishesText');
        elements.voiceBtn = document.getElementById('voiceBtn');
        elements.voiceIcon = document.getElementById('voiceIcon');
        elements.voiceBtnText = document.getElementById('voiceBtnText');
        elements.voiceStatus = document.getElementById('voiceStatus');
        elements.musicBtn = document.getElementById('musicBtn');
        elements.musicIcon = document.getElementById('musicIcon');
        elements.musicBtnText = document.getElementById('musicBtnText');
        elements.musicStatus = document.getElementById('musicStatus');
        elements.senderName = document.getElementById('senderName');
        elements.shareBtn = document.getElementById('shareBtn');
        elements.shareBtnText = document.getElementById('shareBtnText');
        elements.toast = document.getElementById('toast');
        elements.toastText = document.getElementById('toastText');
    }

    // ============ INITIALIZATION ============
    function init() {
        cacheElements();
        applyConfig();
        setupGallery();
        setupAudio();
        setupEventListeners();
        startAnimations();
        updateMetaTags();
        
        // Attempt to start music on first user interaction
        enableMusicAutoStart();
    }

    // ============ APPLY CONFIG ============
    function applyConfig() {
        const cfg = BIRTHDAY_CONFIG;
        
        // Set names
        elements.recipientName.textContent = cfg.recipientName;
        elements.senderName.textContent = cfg.senderName;
        
        // Set birthday date
        if (cfg.birthdayDate === 'today') {
            const today = new Date();
            const options = { weekday: 'long', month: 'long', day: 'numeric' };
            elements.birthdayDate.textContent = today.toLocaleDateString('en-US', options);
        } else {
            elements.birthdayDate.textContent = cfg.birthdayDate;
        }
        
        // Set wishes text (preserving line breaks)
        elements.wishesText.textContent = cfg.wishesText;
        
        // Set page title
        document.title = cfg.pageTitle;
        
        // Store music volumes from config
        state.musicTargetVolume = cfg.musicVolume || 0.4;
        state.musicDuckVolume = cfg.musicDuckVolume || 0.1;
        
        // Load photos
        loadPhotos();
    }

    function updateMetaTags() {
        const cfg = BIRTHDAY_CONFIG;
        let metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', cfg.metaDescription);
        }
        
        // Open Graph tags for social sharing
        setMetaProperty('og:title', cfg.pageTitle);
        setMetaProperty('og:description', cfg.metaDescription);
        setMetaProperty('og:type', 'website');
        setMetaProperty('og:image', cfg.photos[0] || '');
        setMetaProperty('twitter:card', 'summary_large_image');
        setMetaProperty('twitter:title', cfg.pageTitle);
        setMetaProperty('twitter:description', cfg.metaDescription);
        setMetaProperty('twitter:image', cfg.photos[0] || '');
    }

    function setMetaProperty(property, content) {
        if (!content) return;
        let meta = document.querySelector(`meta[property="${property}"]`);
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('property', property);
            document.head.appendChild(meta);
        }
        meta.setAttribute('content', content);
    }

    // ============ PHOTO GALLERY ============
    function loadPhotos() {
        const cfg = BIRTHDAY_CONFIG;
        const slides = elements.galleryContainer.querySelectorAll('.gallery-slide');
        
        cfg.photos.forEach((photoSrc, index) => {
            const slide = slides[index];
            if (!slide) return;
            
            const altText = cfg.photoAlts[index] || `Photo ${index + 1}`;
            
            const img = document.createElement('img');
            img.src = photoSrc;
            img.alt = altText;
            img.loading = index === 0 ? 'eager' : 'lazy';
            
            img.onerror = () => {
                slide.innerHTML = `<div class="placeholder">📸 ${altText}</div>`;
            };
            
            img.onload = () => {
                slide.innerHTML = '';
                slide.appendChild(img);
            };
            
            slide.innerHTML = '';
            slide.appendChild(img);
        });
        
        state.totalSlides = cfg.photos.length;
        createNavDots();
    }

    function createNavDots() {
        elements.galleryNav.innerHTML = '';
        for (let i = 0; i < state.totalSlides; i++) {
            const dot = document.createElement('button');
            dot.className = 'nav-dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', `Photo ${i + 1}`);
            dot.setAttribute('aria-selected', i === 0);
            dot.addEventListener('click', () => goToSlide(i));
            elements.galleryNav.appendChild(dot);
        }
    }

    function goToSlide(index) {
        const slides = elements.galleryContainer.querySelectorAll('.gallery-slide');
        const dots = elements.galleryNav.querySelectorAll('.nav-dot');
        
        if (index >= state.totalSlides) index = 0;
        if (index < 0) index = state.totalSlides - 1;
        
        slides[state.currentSlide].classList.remove('active');
        dots[state.currentSlide].classList.remove('active');
        dots[state.currentSlide].setAttribute('aria-selected', 'false');
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        dots[index].setAttribute('aria-selected', 'true');
        
        state.currentSlide = index;
        resetSlideTimer();
    }

    function nextSlide() { goToSlide(state.currentSlide + 1); }
    function prevSlide() { goToSlide(state.currentSlide - 1); }

    function resetSlideTimer() {
        if (state.slideTimer) clearInterval(state.slideTimer);
        if (BIRTHDAY_CONFIG.autoSlidePhotos && state.totalSlides > 1) {
            state.slideTimer = setInterval(nextSlide, BIRTHDAY_CONFIG.slideInterval);
        }
    }

    function setupGallery() {
        elements.prevBtn.addEventListener('click', prevSlide);
        elements.nextBtn.addEventListener('click', nextSlide);
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') prevSlide();
            if (e.key === 'ArrowRight') nextSlide();
        });
        
        let touchStartX = 0;
        elements.galleryContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        elements.galleryContainer.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                diff > 0 ? nextSlide() : prevSlide();
            }
        }, { passive: true });
        
        resetSlideTimer();
    }

    // ============ AUDIO WITH DUCKING ============
    function setupAudio() {
        const cfg = BIRTHDAY_CONFIG;
        
        // Voice message audio
        if (cfg.voiceMessage) {
            state.voiceAudio = new Audio(cfg.voiceMessage);
            state.voiceAudio.preload = 'auto';
            
            state.voiceAudio.addEventListener('play', onVoicePlay);
            state.voiceAudio.addEventListener('pause', onVoicePause);
            state.voiceAudio.addEventListener('ended', onVoiceEnded);
            state.voiceAudio.addEventListener('error', () => {
                elements.voiceStatus.textContent = 'Unable to load voice message';
                elements.voiceBtn.disabled = true;
            });
            state.voiceAudio.addEventListener('canplay', () => {
                elements.voiceStatus.textContent = 'Ready to play';
            });
        } else {
            elements.voiceBtn.disabled = true;
            elements.voiceBtnText.textContent = 'No voice message added';
            elements.voiceStatus.textContent = 'Add a voice file in config.js';
        }
        
        // Background music audio
        if (cfg.backgroundMusic) {
            state.musicAudio = new Audio(cfg.backgroundMusic);
            state.musicAudio.loop = cfg.musicLoop !== false;
            state.musicAudio.volume = 0; // Start at 0, will fade in
            state.musicAudio.preload = 'auto';
            
            state.musicAudio.addEventListener('play', () => {
                state.isMusicPlaying = true;
                updateMusicButton(true);
                fadeMusicTo(state.musicTargetVolume); // Fade in to normal
            });
            
            state.musicAudio.addEventListener('pause', () => {
                state.isMusicPlaying = false;
                updateMusicButton(false);
            });
            
            state.musicAudio.addEventListener('error', () => {
                elements.musicStatus.textContent = 'Unable to load music';
                elements.musicBtn.disabled = true;
            });
        } else {
            elements.musicBtn.disabled = true;
            elements.musicBtnText.textContent = 'No music added';
            elements.musicStatus.textContent = 'Add a music file in config.js';
        }
    }

    // ---- Music Volume Control (Ducking) ----
    let fadeInterval = null;

    function fadeMusicTo(targetVolume, duration = state.fadeDuration) {
        if (!state.musicAudio) return Promise.resolve();
        
        if (fadeInterval) clearInterval(fadeInterval);
        
        const startVolume = state.musicAudio.volume;
        const volumeDiff = targetVolume - startVolume;
        const startTime = Date.now();
        
        // If already at target, just set it
        if (Math.abs(volumeDiff) < 0.01) {
            state.musicAudio.volume = targetVolume;
            return Promise.resolve();
        }
        
        return new Promise((resolve) => {
            fadeInterval = setInterval(() => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function (ease-out)
                const eased = 1 - Math.pow(1 - progress, 3);
                
                state.musicAudio.volume = startVolume + (volumeDiff * eased);
                
                if (progress >= 1) {
                    clearInterval(fadeInterval);
                    fadeInterval = null;
                    state.musicAudio.volume = targetVolume;
                    resolve();
                }
            }, 16); // ~60fps
        });
    }

    function duckMusic() {
        // Fade music to low volume for voice
        fadeMusicTo(state.musicDuckVolume, 300);
    }

    function restoreMusic() {
        // Fade music back to normal volume
        fadeMusicTo(state.musicTargetVolume, 800);
    }

    // ---- Voice Event Handlers ----
    function onVoicePlay() {
        state.isVoicePlaying = true;
        updateVoiceButton(true);
        elements.voiceStatus.textContent = '🎤 Playing your message...';
        
        // Duck the background music
        if (state.musicAudio && state.isMusicPlaying) {
            duckMusic();
        }
    }

    function onVoicePause() {
        state.isVoicePlaying = false;
        updateVoiceButton(false);
        
        // Restore music if it was playing
        if (state.musicAudio && state.isMusicPlaying) {
            restoreMusic();
        }
    }

    function onVoiceEnded() {
        state.isVoicePlaying = false;
        updateVoiceButton(false);
        elements.voiceStatus.textContent = '✨ Message finished';
        
        // Restore music volume
        if (state.musicAudio && state.isMusicPlaying) {
            restoreMusic();
        }
        
        // Clear status after 3 seconds
        setTimeout(() => {
            if (!state.isVoicePlaying) {
                elements.voiceStatus.textContent = 'Ready to play again';
            }
        }, 3000);
    }

    function updateVoiceButton(playing) {
        if (playing) {
            elements.voiceBtn.classList.add('playing');
            elements.voiceIcon.innerHTML = '<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>';
            elements.voiceBtnText.textContent = 'Playing...';
            elements.voiceBtn.setAttribute('aria-label', 'Pause voice message');
        } else {
            elements.voiceBtn.classList.remove('playing');
            elements.voiceIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
            elements.voiceBtnText.textContent = 'Play Voice Message';
            elements.voiceBtn.setAttribute('aria-label', 'Play voice message');
        }
    }

    function updateMusicButton(playing) {
        if (playing) {
            elements.musicIcon.innerHTML = '<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>';
            elements.musicBtnText.textContent = 'Pause Music';
            elements.musicBtn.setAttribute('aria-label', 'Pause background music');
            elements.musicStatus.textContent = '🎵 Playing...';
        } else {
            elements.musicIcon.innerHTML = '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>';
            elements.musicBtnText.textContent = 'Play Music';
            elements.musicBtn.setAttribute('aria-label', 'Play background music');
            elements.musicStatus.textContent = 'Tap to start music';
        }
    }

    function toggleVoice() {
        if (!state.voiceAudio) return;
        
        if (state.isVoicePlaying) {
            state.voiceAudio.pause();
        } else {
            // Ensure music is playing (auto-start if needed)
            if (state.musicAudio && !state.isMusicPlaying) {
                startMusic();
            }
            state.voiceAudio.currentTime = 0;
            state.voiceAudio.play().catch(() => {
                elements.voiceStatus.textContent = 'Tap again to play';
            });
        }
    }

    function toggleMusic() {
        if (!state.musicAudio) return;
        
        if (state.isMusicPlaying) {
            // Fade out and pause
            fadeMusicTo(0, 500).then(() => {
                state.musicAudio.pause();
            });
        } else {
            startMusic();
        }
    }

    function startMusic() {
        if (!state.musicAudio) return;
        
        // If already playing, don't restart
        if (state.isMusicPlaying) return;
        
        state.musicAudio.volume = 0;
        const playPromise = state.musicAudio.play();
        
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    fadeMusicTo(state.musicTargetVolume);
                })
                .catch(() => {
                    elements.musicStatus.textContent = 'Tap again to play';
                });
        }
    }

    // ---- Auto-start music: try immediately on load, fallback to first interaction ----
    function enableMusicAutoStart() {
        if (!state.musicAudio || state.musicStarted) return;
        
        const startMusicOnce = () => {
            if (state.musicStarted) return;
            state.musicStarted = true;
            
            // Remove listeners after first interaction
            document.removeEventListener('click', startMusicOnce);
            document.removeEventListener('keydown', startMusicOnce);
            document.removeEventListener('touchstart', startMusicOnce);
            
            // Start music with fade-in
            startMusic();
        };
        
        // FIRST: Try to play immediately on page load
        state.musicAudio.volume = 0;
        const playPromise = state.musicAudio.play();
        
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    // Success! Music started automatically
                    state.musicStarted = true;
                    fadeMusicTo(state.musicTargetVolume);
                    elements.musicStatus.textContent = '🎵 Playing...';
                })
                .catch(() => {
                    // Blocked by browser - fallback to first interaction
                    elements.musicStatus.textContent = '🎵 Music starts on first tap...';
                    
                    // Listen for any user interaction
                    document.addEventListener('click', startMusicOnce, { once: true, passive: true });
                    document.addEventListener('keydown', startMusicOnce, { once: true, passive: true });
                    document.addEventListener('touchstart', startMusicOnce, { once: true, passive: true });
                });
        } else {
            // Older browsers - fallback to interaction
            document.addEventListener('click', startMusicOnce, { once: true, passive: true });
            document.addEventListener('keydown', startMusicOnce, { once: true, passive: true });
            document.addEventListener('touchstart', startMusicOnce, { once: true, passive: true });
        }
    }

    // ============ EVENT LISTENERS ============
    function setupEventListeners() {
        elements.voiceBtn.addEventListener('click', toggleVoice);
        elements.musicBtn.addEventListener('click', toggleMusic);
        elements.shareBtn.addEventListener('click', copyShareLink);
        
        // Pause music when page hides (tab switch)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && state.musicAudio && state.isMusicPlaying) {
                // Fade out quickly
                fadeMusicTo(0, 200).then(() => {
                    state.musicAudio.pause();
                });
            }
        });
    }

    // ============ SHARE FUNCTIONALITY ============
    async function copyShareLink() {
        const url = window.location.href;
        
        try {
            await navigator.clipboard.writeText(url);
            showToast('Link copied to clipboard! 🎉');
            elements.shareBtn.classList.add('copied');
            elements.shareBtnText.textContent = 'Copied!';
            setTimeout(() => {
                elements.shareBtn.classList.remove('copied');
                elements.shareBtnText.textContent = 'Share Link';
            }, 2000);
        } catch (err) {
            const textArea = document.createElement('textarea');
            textArea.value = url;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showToast('Link copied to clipboard! 🎉');
        }
    }

    function showToast(message) {
        elements.toastText.textContent = message;
        elements.toast.classList.add('show');
        setTimeout(() => elements.toast.classList.remove('show'), 3000);
    }

    // ============ ANIMATIONS ============
    function startAnimations() {
        if (BIRTHDAY_CONFIG.enableConfetti) {
            startConfetti();
        }
        if (BIRTHDAY_CONFIG.enableFloatingHearts) {
            startFloatingHearts();
        }
        if (BIRTHDAY_CONFIG.enableHeartRain) {
            startHeartRain();
        }
    }

    // Confetti Animation
    function startConfetti() {
        const canvas = elements.confettiCanvas;
        const ctx = canvas.getContext('2d');
        let width = 0, height = 0;
        const confetti = [];
        const colors = ['#ff6b9d', '#f8b500', '#6c5ce7', '#00cec9', '#ff9f1c', '#a29bfe'];
        
        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        
        function createConfetti() {
            for (let i = 0; i < 150; i++) {
                confetti.push({
                    x: Math.random() * width,
                    y: Math.random() * height - height,
                    w: 8 + Math.random() * 6,
                    h: 8 + Math.random() * 6,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    speed: 2 + Math.random() * 4,
                    angle: Math.random() * 360,
                    spin: (Math.random() - 0.5) * 10,
                    tilt: Math.random() * 10 - 5
                });
            }
        }
        
        function drawConfetti() {
            ctx.clearRect(0, 0, width, height);
            
            confetti.forEach((c, i) => {
                c.y += c.speed;
                c.angle += c.spin * 0.1;
                c.x += Math.sin(c.angle) * 2;
                
                ctx.save();
                ctx.translate(c.x + c.w/2, c.y + c.h/2);
                ctx.rotate(c.angle * Math.PI / 180);
                ctx.fillStyle = c.color;
                ctx.fillRect(-c.w/2, -c.h/2, c.w, c.h);
                ctx.restore();
                
                if (c.y > height) {
                    confetti.splice(i, 1);
                }
            });
            
            if (confetti.length < 100 && Math.random() < 0.02) {
                createConfetti();
            }
            
            state.confettiAnimationId = requestAnimationFrame(drawConfetti);
        }
        
        window.addEventListener('resize', resize);
        resize();
        createConfetti();
        drawConfetti();
        
        setTimeout(() => {
            if (state.confettiAnimationId) {
                cancelAnimationFrame(state.confettiAnimationId);
                ctx.clearRect(0, 0, width, height);
            }
        }, 10000);
    }

    // Floating Hearts
    function startFloatingHearts() {
        const container = elements.floatingHearts;
        const hearts = ['💖', '💕', '💗', '💓', '💝', '💘', '❤️', '🧡', '💛'];
        
        function createHeart() {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (16 + Math.random() * 24) + 'px';
            heart.style.animationDuration = (6 + Math.random() * 6) + 's';
            heart.style.animationDelay = Math.random() * 2 + 's';
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 12000);
        }
        
        for (let i = 0; i < 20; i++) {
            setTimeout(createHeart, i * 200);
        }
        
        state.heartsAnimationId = setInterval(createHeart, 800);
    }

    // Heart Rain - Falling light hearts and kisses (SHOWER MODE)
    function startHeartRain() {
        const container = elements.floatingHearts;
        // Light colored hearts and kisses - more variety
        const symbols = ['💗', '💖', '💕', '💓', '💝', '💘', '💋', '💞', '💟', '❣️', '💗', '💖', '💕', '💋', '❤️', '🧡', '💛', '💚', '💙', '💜'];
        const lightColors = [
            '#ffb3d9', '#ffcce0', '#ffe6f0', '#ff99cc', '#ff80cc',
            '#ffb3d9', '#ffcce0', '#ffe6f0', '#ffd9e6', '#ffb3d9',
            '#ff99bb', '#ff66aa', '#ffccdd', '#ffeef5', '#fff0f8'
        ];
        
        function createRainDrop() {
            const drop = document.createElement('div');
            drop.className = 'heart';
            drop.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            drop.style.left = Math.random() * 100 + 'vw';
            drop.style.fontSize = (16 + Math.random() * 22) + 'px';
            drop.style.color = lightColors[Math.floor(Math.random() * lightColors.length)];
            drop.style.opacity = '0.85';
            drop.style.animationName = 'rainFall';
            drop.style.animationDuration = (2.5 + Math.random() * 1.5) + 's';
            drop.style.animationTimingFunction = 'linear';
            drop.style.animationDelay = Math.random() * 0.3 + 's';
            container.appendChild(drop);
            
            setTimeout(() => drop.remove(), 5000);
        }
        
        // Add CSS for rain animation if not exists
        if (!document.getElementById('rain-style')) {
            const style = document.createElement('style');
            style.id = 'rain-style';
            style.textContent = `
                @keyframes rainFall {
                    0% { 
                        transform: translateY(-50px) rotate(0deg) scale(0.8); 
                        opacity: 0.85; 
                    }
                    50% { 
                        transform: translateY(50vh) rotate(180deg) scale(1); 
                        opacity: 0.9; 
                    }
                    100% { 
                        transform: translateY(100vh) rotate(360deg) scale(0.6); 
                        opacity: 0; 
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Create BIG initial burst - shower effect!
        for (let i = 0; i < 60; i++) {
            setTimeout(createRainDrop, i * 50);
        }
        
        // Continuous heavy shower
        state.rainAnimationId = setInterval(createRainDrop, 100);
        
        // Add periodic extra bursts every 3 seconds
        state.burstInterval = setInterval(() => {
            for (let i = 0; i < 15; i++) {
                setTimeout(createRainDrop, i * 80);
            }
        }, 3000);
    }

    // ============ CLEANUP ============
    function cleanup() {
        if (state.slideTimer) clearInterval(state.slideTimer);
        if (fadeInterval) clearInterval(fadeInterval);
        if (state.confettiAnimationId) cancelAnimationFrame(state.confettiAnimationId);
        if (state.heartsAnimationId) clearInterval(state.heartsAnimationId);
        if (state.rainAnimationId) clearInterval(state.rainAnimationId);
        if (state.burstInterval) clearInterval(state.burstInterval);
        if (state.voiceAudio) state.voiceAudio.pause();
        if (state.musicAudio) state.musicAudio.pause();
    }

    window.addEventListener('beforeunload', cleanup);

    // ============ START APP ============
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
/* ==========================================================
   Valentine's Day Love Letter — Main Script
   ========================================================== */

(function () {
  'use strict';

  /* ── SVG Helpers ────────────────────────────────────────── */

  var HEART_PATH = 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z';

  function createHeartSVG(size) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', HEART_PATH);
    svg.appendChild(path);
    return svg;
  }

  /* ── Gallery Data ───────────────────────────────────────── */

  var photos = [
    { src: 'images/photo1.jpg', caption: 'A Night to Remember' },
    { src: 'images/photo2.jpg', caption: 'Flowers for My Flower' },
    { src: 'images/photo3.png', caption: 'Together is My Favorite Place' },
    { src: 'images/photo4.png', caption: 'Moments Like These' },
    { src: 'images/photo5.png', caption: 'Our Little Adventures' }
  ];

  /* ── State ──────────────────────────────────────────────── */

  var isPlaying = false;
  var hasInteracted = false;
  var musicStarted = false;
  var currentLightbox = -1;

  /* ── DOM References ─────────────────────────────────────── */

  var els = {
    floatingHearts : document.getElementById('floatingHearts'),
    sparkles       : document.getElementById('sparkles'),
    carouselTrack  : document.getElementById('carouselTrack'),
    letterOverlay  : document.getElementById('letterOverlay'),
    closeLetterBtn : document.getElementById('closeLetterBtn'),
    actionArea     : document.getElementById('actionArea'),
    readAgainArea  : document.getElementById('readAgainArea'),
    lightbox       : document.getElementById('lightbox'),
    lightboxImg    : document.getElementById('lightboxImg'),
    lightboxCaption: document.getElementById('lightboxCaption'),
    lightboxPrev   : document.getElementById('lightboxPrev'),
    lightboxNext   : document.getElementById('lightboxNext'),
    musicOnIcon    : document.getElementById('musicOn'),
    musicOffIcon   : document.getElementById('musicOff'),
    bgMusic        : document.getElementById('bgMusic'),
    voiceMessage   : document.getElementById('voiceMessage')
  };

  /* ── Background Music ─────────────────────────────────── */

  function startBgMusic() {
    if (musicStarted) return;
    musicStarted = true;
    isPlaying = true;
    els.bgMusic.volume = 1.0;
    els.bgMusic.play().catch(function () {});
    els.musicOnIcon.style.display  = 'block';
    els.musicOffIcon.style.display = 'none';
  }

  // Auto-play background music when page loads
  // Note: Some browsers may block autoplay, in which case music will play on first interaction
  function initAutoPlayMusic() {
    startBgMusic();
    
    // Also set up interaction listener as fallback for browsers that block autoplay
    var interactionEvents = ['click', 'touchstart', 'keydown', 'scroll'];
    interactionEvents.forEach(function (evt) {
      document.addEventListener(evt, function () {
        if (!musicStarted) {
          startBgMusic();
        }
      }, { once: true });
    });
  }

  /* ── Voice Message (plays on envelope open) ───────────── */

  function playVoiceMessage() {
    var audio = els.voiceMessage;
    audio.currentTime = 0;
    audio.volume = 1.0;
    audio.play().catch(function () {});

    if (isPlaying) {
      els.bgMusic.volume = 0.05;
    }

    audio.onended = function () {
      if (isPlaying) {
        els.bgMusic.volume = 1.0;
      }
    };
  }

  /* ── Floating Hearts Generator ──────────────────────────── */

  function initFloatingHearts() {
    for (var i = 0; i < 15; i++) {
      var heart = document.createElement('div');
      heart.className = 'floating-heart';

      var size     = Math.random() * 16 + 10;
      var opacity  = Math.random() * 0.4 + 0.1;

      heart.style.left              = Math.random() * 100 + '%';
      heart.style.animationDelay    = Math.random() * 8 + 's';
      heart.style.animationDuration = (Math.random() * 6 + 8) + 's';
      heart.style.setProperty('--opacity', opacity);

      heart.appendChild(createHeartSVG(size));
      els.floatingHearts.appendChild(heart);
    }
  }

  /* ── Sparkles Generator ─────────────────────────────────── */

  function initSparkles() {
    for (var i = 0; i < 20; i++) {
      var sparkle = document.createElement('div');
      sparkle.className = 'sparkle';

      var size = Math.random() * 4 + 2;

      sparkle.style.left              = Math.random() * 100 + '%';
      sparkle.style.top               = Math.random() * 100 + '%';
      sparkle.style.width             = size + 'px';
      sparkle.style.height            = size + 'px';
      sparkle.style.animationDelay    = Math.random() * 4 + 's';
      sparkle.style.animationDuration = (2 + Math.random() * 3) + 's';

      els.sparkles.appendChild(sparkle);
    }
  }

  /* ── Photo Carousel ─────────────────────────────────────── */

  function initCarousel() {
    var duplicated = photos.concat(photos);

    duplicated.forEach(function (photo, index) {
      var realIndex = index % photos.length;
      var item = document.createElement('div');
      item.className = 'carousel-item';
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      item.setAttribute('aria-label', 'View photo: ' + photo.caption);

      item.innerHTML =
        '<div class="carousel-frame">' +
          '<div class="carousel-img-wrap">' +
            '<img class="carousel-img" src="' + photo.src + '" alt="' + photo.caption + '" loading="lazy">' +
          '</div>' +
          '<div class="carousel-caption">' + photo.caption + '</div>' +
        '</div>';

      item.addEventListener('click', function () { openLightbox(realIndex); });
      els.carouselTrack.appendChild(item);
    });
  }

  /* ── Love Letter Modal ──────────────────────────────────── */

  function openLetter() {
    els.letterOverlay.classList.add('open');

    playVoiceMessage();

    if (!hasInteracted) {
      hasInteracted = true;
      els.actionArea.classList.add('hidden');
      els.readAgainArea.classList.remove('hidden');
    }

    setTimeout(function () { els.closeLetterBtn.focus(); }, 700);
  }

  function closeLetter() {
    els.letterOverlay.classList.remove('open');

    var audio = els.voiceMessage;
    if (!audio.paused) {
      audio.pause();
      audio.currentTime = 0;
    }

    if (isPlaying) {
      els.bgMusic.volume = 1.0;
    }
  }

  /* ── Lightbox ───────────────────────────────────────────── */

  function openLightbox(index) {
    currentLightbox = index;
    updateLightbox();
    els.lightbox.classList.add('open');
  }

  function closeLightbox() {
    els.lightbox.classList.remove('open');
    currentLightbox = -1;
  }

  function lightboxNav(dir) {
    var next = currentLightbox + dir;
    if (next >= 0 && next < photos.length) {
      currentLightbox = next;
      updateLightbox();
    }
  }

  function updateLightbox() {
    var photo = photos[currentLightbox];
    els.lightboxImg.src = photo.src;
    els.lightboxImg.alt = photo.caption;
    els.lightboxCaption.textContent = photo.caption;
    els.lightboxPrev.style.visibility = currentLightbox > 0 ? 'visible' : 'hidden';
    els.lightboxNext.style.visibility = currentLightbox < photos.length - 1 ? 'visible' : 'hidden';
  }

  /* ── Music Toggle ───────────────────────────────────────── */

  function toggleMusic() {
    if (isPlaying) {
      els.bgMusic.pause();
      isPlaying = false;
    } else {
      els.bgMusic.volume = 1.0;
      els.bgMusic.play().catch(function () {});
      isPlaying = true;
    }
    els.musicOnIcon.style.display  = isPlaying ? 'block' : 'none';
    els.musicOffIcon.style.display = isPlaying ? 'none'  : 'block';
  }

  /* ── Keyboard Navigation ────────────────────────────────── */

  function handleKeyboard(e) {
    if (e.key === 'Escape') {
      if (els.lightbox.classList.contains('open'))       return closeLightbox();
      if (els.letterOverlay.classList.contains('open'))   return closeLetter();
    }

    if (els.lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft')  lightboxNav(-1);
      if (e.key === 'ArrowRight') lightboxNav(1);
    }
  }

  /* ── Expose globals for inline onclick handlers ─────────── */

  window.openLetter    = openLetter;
  window.closeLetter   = closeLetter;
  window.closeLightbox = closeLightbox;
  window.lightboxNav   = lightboxNav;
  window.toggleMusic   = toggleMusic;

  /* ── Initialize ─────────────────────────────────────────── */

  document.addEventListener('keydown', handleKeyboard);

  initFloatingHearts();
  initSparkles();
  initCarousel();
  initAutoPlayMusic();
})();

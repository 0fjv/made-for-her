// script.js - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
  // Smooth scrolling
  document.querySelector('#enter-btn').addEventListener('click', function() {
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
  });

  // Local Music Toggle
  const toggleBtn = document.getElementById('audio-toggle');
  let isPlaying = false;

const audio = document.getElementById('bg-music');
  audio.volume = 0.3;





  toggleBtn.addEventListener('click', function() {
    if (isPlaying) {
      audio.pause();
      isPlaying = false;
      toggleBtn.textContent = '♪';
    } else {
      audio.play();
      isPlaying = true;
      toggleBtn.textContent = '⏸️';
    }
  });


  // Generate floating hearts
  function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
    document.getElementById('hearts-bg').appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 7000);
  }

  setInterval(createHeart, 300);

  // Photo Gallery Lightbox
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('img');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const closeBtn = document.getElementById('close-lightbox');
  let currentIndex = 0;

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  function openLightbox(index) {
    currentIndex = index;
    lightboxImg.src = galleryItems[index].querySelector('img').src;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
  }

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    lightboxImg.src = galleryItems[currentIndex].querySelector('img').src;
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    lightboxImg.src = galleryItems[currentIndex].querySelector('img').src;
  });

  // Messages - Flip Animation
  document.querySelectorAll('.message-card').forEach(card => {
    card.addEventListener('click', function(e) {
      e.stopPropagation();
      this.classList.toggle('flipped');
    });
  });

  // Surprise Messages
  const surprises = [
    'You make my heart skip a beat every time I see you! 💕',
    'Forever and always, my love for you grows stronger. ❤️',
    'You are my sunshine on the cloudiest days. ☀️💖',
    'In your eyes, I found my home. 🏡❤️',
    'Every moment with you feels like a dream. 🌟',
    'You are the poem I always wanted to write. ✍️💕',
    'My love for you is like the stars—endless and bright. ⭐',
    'Thank you for being my everything. 🙏❤️',
    'With you, every day is Valentine\'s Day. 🌹',
    'I love you more than words can say... but I\'ll keep trying! 💌'
  ];

  document.getElementById('surprise-btn').addEventListener('click', function() {
    const messageEl = document.getElementById('surprise-message');
    const randomMsg = surprises[Math.floor(Math.random() * surprises.length)];
    messageEl.textContent = randomMsg;
    messageEl.style.display = 'block';
    messageEl.classList.add('typewriter');
    
    setTimeout(() => {
      messageEl.classList.remove('typewriter');
    }, 3000);
  });

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex') {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevBtn.click();
      if (e.key === 'ArrowRight') nextBtn.click();
    }
  });
});


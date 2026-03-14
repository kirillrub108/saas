(function() {
  var track = document.getElementById('testimonials-track');
  var dots = document.querySelectorAll('#testimonials-dots button');
  var prevBtn = document.getElementById('prev-testimonial');
  var nextBtn = document.getElementById('next-testimonial');
  if (!track) return;

  var current = 0;
  var total = 3;
  var autoplayInterval;
  var touchStartX = 0;
  var touchEndX = 0;

  function goTo(index) {
    current = ((index % total) + total) % total;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.forEach(function(d, i) {
      d.classList.toggle('active', i === current);
    });
  }

  function next() {
    goTo(current + 1);
  }

  function prev() {
    goTo(current - 1);
  }

  function startAutoplay() {
    autoplayInterval = setInterval(next, 4000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  nextBtn.addEventListener('click', function() {
    next();
    resetAutoplay();
  });

  prevBtn.addEventListener('click', function() {
    prev();
    resetAutoplay();
  });

  dots.forEach(function(dot) {
    dot.addEventListener('click', function() {
      goTo(parseInt(dot.getAttribute('data-slide')));
      resetAutoplay();
    });
  });

  // Touch support
  var slider = document.getElementById('testimonials');
  slider.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  slider.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    var diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
      resetAutoplay();
    }
  }, { passive: true });

  startAutoplay();
})();

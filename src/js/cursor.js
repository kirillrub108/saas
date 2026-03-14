(function() {
  if (window.innerWidth < 768) return;

  var dot = document.querySelector('.cursor-dot');
  var ring = document.querySelector('.cursor-ring');
  var mouseX = 0, mouseY = 0;
  var ringX = 0, ringY = 0;

  document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function lerp() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(lerp);
  }
  lerp();

  // Hover effects
  var buttons = document.querySelectorAll('.btn, a, button');
  buttons.forEach(function(btn) {
    btn.addEventListener('mouseenter', function() {
      ring.classList.add('hover-btn');
    });
    btn.addEventListener('mouseleave', function() {
      ring.classList.remove('hover-btn');
    });
  });

  var cards = document.querySelectorAll('.glass-card, .pricing-card, .dashboard-card');
  cards.forEach(function(card) {
    card.addEventListener('mouseenter', function() {
      ring.classList.add('hover-card');
    });
    card.addEventListener('mouseleave', function() {
      ring.classList.remove('hover-card');
    });
  });
})();

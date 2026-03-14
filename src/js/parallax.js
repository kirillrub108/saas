(function() {
  if (window.innerWidth < 768) return;

  var greenBlob = document.querySelector('.hero-blob--green');
  var purpleBlob = document.querySelector('.hero-blob--purple');
  if (!greenBlob || !purpleBlob) return;

  var targetX = 0, targetY = 0;
  var currentGX = 0, currentGY = 0;
  var currentPX = 0, currentPY = 0;

  document.addEventListener('mousemove', function(e) {
    targetX = (e.clientX - window.innerWidth / 2);
    targetY = (e.clientY - window.innerHeight / 2);
  });

  function animate() {
    currentGX += (targetX * 0.02 - currentGX) * 0.08;
    currentGY += (targetY * 0.02 - currentGY) * 0.08;
    currentPX += (targetX * -0.015 - currentPX) * 0.08;
    currentPY += (targetY * -0.015 - currentPY) * 0.08;

    greenBlob.style.transform = 'translate(' + currentGX + 'px, ' + currentGY + 'px)';
    purpleBlob.style.transform = 'translate(' + currentPX + 'px, ' + currentPY + 'px)';

    requestAnimationFrame(animate);
  }

  animate();

  // Generate particles
  var particlesContainer = document.getElementById('particles');
  if (!particlesContainer) return;

  for (var i = 0; i < 20; i++) {
    var p = document.createElement('div');
    p.className = 'particle';
    var size = 2 + Math.random() * 2;
    var isGreen = Math.random() > 0.4;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.background = isGreen ? 'var(--color-green)' : 'var(--color-purple)';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.opacity = (0.4 + Math.random() * 0.4).toString();
    p.style.animation = 'particle-blink ' + (2 + Math.random() * 3) + 's ease-in-out infinite';
    p.style.animationDelay = (Math.random() * 3) + 's';
    particlesContainer.appendChild(p);
  }
})();

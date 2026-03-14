(function() {
  var reveals = document.querySelectorAll('.reveal, .reveal-stagger');

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve stagger parents right away
        if (!entry.target.classList.contains('reveal-stagger')) {
          observer.unobserve(entry.target);
        }
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(function(el) {
    observer.observe(el);
  });
})();

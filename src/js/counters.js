(function() {
  function animateCount(el, target, suffix, isDecimal, duration) {
    var start = 0;
    var startTime = null;
    duration = duration || 2000;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      var ease = 1 - Math.pow(1 - progress, 3);
      var current = start + (target - start) * ease;

      if (isDecimal) {
        el.textContent = current.toFixed(1) + suffix;
      } else {
        el.textContent = Math.floor(current).toLocaleString('ru-RU') + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  // Metric counters
  var metricNumbers = document.querySelectorAll('.metric-number[data-count]');
  var metricObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        var isDecimal = el.getAttribute('data-decimal') === 'true';
        animateCount(el, target, suffix, isDecimal, 2500);
        metricObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  metricNumbers.forEach(function(el) {
    metricObserver.observe(el);
  });

  // Dashboard count-up
  var dashNumbers = document.querySelectorAll('.dashboard-big-number[data-count]');
  var dashObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count'));
        animateCount(el, target, '', false, 2000);
        dashObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  dashNumbers.forEach(function(el) {
    dashObserver.observe(el);
  });
})();

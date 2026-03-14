(function() {
  // Circular progress animation
  var progressBars = document.querySelectorAll('.progress-bar');
  var progressObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var bar = entry.target;
        var percent = parseInt(bar.getAttribute('data-percent'));
        var circumference = 2 * Math.PI * 45; // r=45
        var offset = circumference - (percent / 100) * circumference;
        bar.style.strokeDashoffset = offset;
        progressObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  progressBars.forEach(function(bar) {
    progressObserver.observe(bar);
  });

  // Flow list stagger animation
  var flowItems = document.querySelectorAll('.flow-item');
  var flowObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var items = entry.target.querySelectorAll('.flow-item');
        items.forEach(function(item, i) {
          setTimeout(function() {
            item.classList.add('visible');
          }, i * 200);
        });
        flowObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var flowList = document.getElementById('flow-list');
  if (flowList) flowObserver.observe(flowList);

  // Chart line draw animation
  var chartLines = document.querySelectorAll('.chart-draw');
  var chartObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var lines = entry.target.querySelectorAll('.chart-draw');
        lines.forEach(function(line) {
          var length = line.getTotalLength();
          line.style.strokeDasharray = length;
          line.style.strokeDashoffset = length;
          // Force reflow
          line.getBoundingClientRect();
          line.classList.add('visible');
        });
        chartObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var activityChart = document.getElementById('activity-chart');
  if (activityChart) chartObserver.observe(activityChart);

  // Chart tooltips
  var tooltip = document.getElementById('chart-tooltip');
  var dots = document.querySelectorAll('.chart-dot');
  dots.forEach(function(dot) {
    dot.addEventListener('mouseenter', function(e) {
      var day = dot.getAttribute('data-day');
      var tasks = dot.getAttribute('data-tasks');
      var savings = dot.getAttribute('data-savings');
      tooltip.innerHTML = '<strong>' + day + '</strong><br>Задачи: ' + tasks + '<br>Экономия: ' + savings + ' мин';
      tooltip.classList.add('visible');
      var rect = activityChart.getBoundingClientRect();
      var cx = parseFloat(dot.getAttribute('cx'));
      var cy = parseFloat(dot.getAttribute('cy'));
      var svgRect = activityChart.querySelector('svg').getBoundingClientRect();
      var scaleX = svgRect.width / 500;
      var scaleY = svgRect.height / 200;
      tooltip.style.left = (cx * scaleX - 40) + 'px';
      tooltip.style.top = (cy * scaleY - 60) + 'px';
    });
    dot.addEventListener('mouseleave', function() {
      tooltip.classList.remove('visible');
    });
  });
})();

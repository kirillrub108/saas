(function() {
  var toggle = document.getElementById('pricing-toggle');
  var monthlyLabel = document.getElementById('toggle-monthly');
  var yearlyLabel = document.getElementById('toggle-yearly');
  var prices = document.querySelectorAll('.price-animate');
  if (!toggle) return;

  var isYearly = false;

  function formatPrice(n) {
    if (n === 0) return '0';
    return n.toLocaleString('ru-RU');
  }

  toggle.addEventListener('click', function() {
    isYearly = !isYearly;
    toggle.classList.toggle('yearly', isYearly);
    toggle.setAttribute('aria-checked', isYearly);
    monthlyLabel.classList.toggle('active', !isYearly);
    yearlyLabel.classList.toggle('active', isYearly);

    prices.forEach(function(el) {
      el.classList.add('changing');
      setTimeout(function() {
        var value = isYearly
          ? parseInt(el.getAttribute('data-yearly'))
          : parseInt(el.getAttribute('data-monthly'));
        el.innerHTML = formatPrice(value) + ' <span class="currency">\u20BD</span>';
        el.classList.remove('changing');
      }, 300);
    });
  });
})();

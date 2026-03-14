(function() {
  var words = ['задачи', 'отчёты', 'email', 'заявки', 'процессы'];
  var target = document.getElementById('typewriter-target');
  if (!target) return;

  var wordIndex = 0;
  var charIndex = 0;
  var isDeleting = false;
  var typingSpeed = 100;
  var pauseTime = 2000;

  function type() {
    var currentWord = words[wordIndex];

    if (isDeleting) {
      target.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      target.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    var delay = typingSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 300;
    } else if (isDeleting) {
      delay = 50;
    }

    setTimeout(type, delay);
  }

  type();
})();

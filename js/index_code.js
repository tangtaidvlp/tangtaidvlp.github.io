// Highlight the active nav link based on which part of the page is in view.
(function () {
  var navProject = document.getElementById('nav-project');
  var navAbout = document.getElementById('nav-about');
  var navAchievement = document.getElementById('nav-achievement');
  var about = document.getElementById('about');
  var achievement = document.getElementById('achievement-section');

  function isReached(section) {
    return section.getBoundingClientRect().top <= window.innerHeight * 0.5;
  }

  function update() {
    var inAchievement = isReached(achievement);
    var inAbout = !inAchievement && isReached(about);
    navAchievement.classList.toggle('active', inAchievement);
    navAbout.classList.toggle('active', inAbout);
    navProject.classList.toggle('active', !inAbout && !inAchievement);
  }

  document.addEventListener('scroll', update, { passive: true });
  update();
})();

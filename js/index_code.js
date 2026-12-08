// Highlight the active nav link based on which part of the page is in view.
(function () {
  var navProject = document.getElementById('nav-project');
  var navAbout = document.getElementById('nav-about');
  var about = document.getElementById('about');

  function update() {
    var inAbout = about.getBoundingClientRect().top <= window.innerHeight * 0.5;
    navAbout.classList.toggle('active', inAbout);
    navProject.classList.toggle('active', !inAbout);
  }

  document.addEventListener('scroll', update, { passive: true });
  update();
})();

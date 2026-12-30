// Open and close the navigation menu on small screens.
(function () {
  var navToggle = document.querySelector('.global-nav__toggle');
  var navLinks = document.getElementById('nav-links');

  function setMenuOpen(isOpen) {
    navToggle.setAttribute('aria-expanded', isOpen);
  }

  navToggle.addEventListener('click', function () {
    setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true');
  });
  navLinks.addEventListener('click', function () {
    setMenuOpen(false);
  });
})();

// Mobilní menu – jediný skript webu. Bez JS zůstává menu viditelné.
(function () {
  document.documentElement.classList.add('js');

  var tlacitko = document.querySelector('.menu-tlacitko');
  var menu = document.getElementById('hlavni-menu');
  if (!tlacitko || !menu) return;

  tlacitko.addEventListener('click', function () {
    var otevrene = tlacitko.getAttribute('aria-expanded') === 'true';
    tlacitko.setAttribute('aria-expanded', String(!otevrene));
    menu.classList.toggle('je-otevrene', !otevrene);
  });
})();

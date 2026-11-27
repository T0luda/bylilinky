// Mobilní menu – jediný skript webu. Bez JS zůstává menu viditelné.
// Třídu .js nastavuje už malý inline skript v <head> (aby menu na mobilu neproblikávalo).
(function () {
  var tlacitko = document.querySelector('.menu-tlacitko');
  var menu = document.getElementById('hlavni-menu');
  if (!tlacitko || !menu) return;

  function nastav(otevrit) {
    tlacitko.setAttribute('aria-expanded', String(otevrit));
    menu.classList.toggle('je-otevrene', otevrit);
  }

  tlacitko.addEventListener('click', function () {
    nastav(tlacitko.getAttribute('aria-expanded') !== 'true');
  });

  // Escape zavře menu a vrátí focus na tlačítko.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && tlacitko.getAttribute('aria-expanded') === 'true') {
      nastav(false);
      tlacitko.focus();
    }
  });
})();

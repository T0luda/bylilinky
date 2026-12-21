// Sticky FOMO časomíra (zaokrouhlená celá hodina za 2 a něco hodiny) + interaktivní košík pro test.
(function () {
  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  // ---------- 1. Sticky FOMO časomíra ----------
  var casEl = document.querySelectorAll('.fomo-cas');
  var hodinaEl = document.querySelectorAll('.fomo-hodina');

  if (casEl.length) {
    var STORAGE_KEY = 'bylinky_fomo_deadline';

    function spocitejCil() {
      var d = new Date();
      // Zaokrouhlení nahoru na celou hodinu o 2 až 3 hodiny dopředu (např. v 15:07 -> 18:00, zbývá 02:52:xx).
      d.setMinutes(0, 0, 0);
      d.setHours(d.getHours() + 3);
      return d.getTime();
    }

    function nactiCil() {
      var ulozeno = null;
      try {
        ulozeno = Number(sessionStorage.getItem(STORAGE_KEY));
      } catch (e) {}
      var now = Date.now();
      if (!ulozeno || ulozeno <= now + 60000 || ulozeno > now + 3 * 3600000) {
        ulozeno = spocitejCil();
        try {
          sessionStorage.setItem(STORAGE_KEY, String(ulozeno));
        } catch (e) {}
      }
      return ulozeno;
    }

    var cil = nactiCil();

    function aktualizujCasomiru() {
      var zbyva = cil - Date.now();
      if (zbyva <= 0) {
        cil = spocitejCil();
        try {
          sessionStorage.setItem(STORAGE_KEY, String(cil));
        } catch (e) {}
        zbyva = cil - Date.now();
      }

      var celkemSek = Math.floor(zbyva / 1000);
      var h = Math.floor(celkemSek / 3600);
      var m = Math.floor((celkemSek % 3600) / 60);
      var s = celkemSek % 60;
      var textCas = pad(h) + ' : ' + pad(m) + ' : ' + pad(s);

      var d = new Date(cil);
      var textHodina = pad(d.getHours()) + ':00';

      for (var i = 0; i < casEl.length; i++) {
        casEl[i].textContent = textCas;
      }
      for (var j = 0; j < hodinaEl.length; j++) {
        hodinaEl[j].textContent = textHodina;
      }
    }

    aktualizujCasomiru();
    window.setInterval(aktualizujCasomiru, 1000);
  }

  // ---------- 2. Oznámení po testovacím stažení na ebook.html ----------
  var stazenoBanner = document.getElementById('stazeno-oznameni');
  if (stazenoBanner && window.location.search.indexOf('stazeno=1') !== -1) {
    stazenoBanner.hidden = false;
  }

  // ---------- 3. Společný interaktivní košík (kosik.html) ----------
  var kosikForm = document.getElementById('kosik-formular');
  if (!kosikForm) return;

  var params = new URLSearchParams(window.location.search);
  var vychozi = params.get('produkt');

  var stav = {
    ebook: vychozi !== 'ne',
    ne: vychozi === 'ne',
    ritualy: true
  };

  var seznamEl = document.getElementById('kosik-polozky');
  var doporuceniEl = document.getElementById('kosik-doporuceni');
  var souhrnPolozkyEl = document.getElementById('souhrn-polozky');
  var slevaRadekEl = document.getElementById('souhrn-sleva');
  var celkemEl = document.getElementById('souhrn-celkem');
  var tlacitkoEl = document.getElementById('kosik-odeslat');
  var stavZpravaEl = document.getElementById('kosik-zprava');

  function ceny() {
    var cenaEbook = stav.ebook ? 490 : 0;
    var cenaNe = stav.ne ? (stav.ebook ? 190 : 290) : 0;
    var uspora = stav.ebook && stav.ne ? 100 : 0;
    return {
      ebook: cenaEbook,
      ne: cenaNe,
      uspora: uspora,
      celkem: cenaEbook + cenaNe
    };
  }

  function vykresli() {
    var c = ceny();

    // Položky v košíku (levý sloupec)
    var htmlPolozky = '';

    if (stav.ebook) {
      htmlPolozky +=
        '<div class="kosik-polozka">' +
          '<div class="kosik-polozka__info">' +
            '<p class="kosik-polozka__typ">eBook v PDF · 35 stran</p>' +
            '<h3>Unavená máma neznamená špatná máma</h3>' +
            '<p class="male-pismo">9 kapitol, 6 bylinek, plán na 21 dní a 7 pracovních listů k vytištění.</p>' +
          '</div>' +
          '<div class="kosik-polozka__akce">' +
            '<span class="kosik-polozka__cena">490 Kč</span>' +
            (stav.ne ? '<button class="odkaz-tlacitko" type="button" data-odebrat="ebook">Odebrat</button>' : '') +
          '</div>' +
        '</div>';
    }

    if (stav.ne) {
      var cenaNeHtml = stav.ebook
        ? '<span class="prodej-cena__stara">290 Kč</span>190 Kč'
        : '290 Kč';
      htmlPolozky +=
        '<div class="kosik-polozka">' +
          '<div class="kosik-polozka__info">' +
            '<p class="kosik-polozka__typ">Mini eBook v PDF' + (stav.ebook ? ' · zvýhodněně v balíčku' : '') + '</p>' +
            '<h3>Jak říct NE bez výčitek</h3>' +
            '<p class="male-pismo">Konkrétní laskavé věty bez omluv pro rodinu, práci i kamarádky.</p>' +
          '</div>' +
          '<div class="kosik-polozka__akce">' +
            '<span class="kosik-polozka__cena">' + cenaNeHtml + '</span>' +
            (stav.ebook ? '<button class="odkaz-tlacitko" type="button" data-odebrat="ne">Odebrat</button>' : '') +
          '</div>' +
        '</div>';
    }

    if (stav.ritualy) {
      htmlPolozky +=
        '<div class="kosik-polozka kosik-polozka--bonus">' +
          '<div class="kosik-polozka__info">' +
            '<p class="kosik-polozka__typ">Bonus k objednávce · PDF</p>' +
            '<h3>3 bylinkové rituály pro unavené maminky</h3>' +
            '<p class="male-pismo">Odpolední pauza s tulsí, večerní meduňka a ranní protažení.</p>' +
          '</div>' +
          '<div class="kosik-polozka__akce">' +
            '<span class="kosik-polozka__cena">Zdarma</span>' +
          '</div>' +
        '</div>';
    }

    seznamEl.innerHTML = htmlPolozky;

    // Doporučené produkty k přidání do košíku
    var htmlDoporuceni = '';

    if (!stav.ne) {
      htmlDoporuceni +=
        '<div class="upsell-karta">' +
          '<div class="upsell-karta__telo">' +
            '<span class="stitek">Doporučeno k eBooku · úspora 100 Kč</span>' +
            '<h3>Mini eBook: Jak říct NE bez výčitek</h3>' +
            '<p>Aby sis na svůj čaj, procházku i odpočinek dokázala v běžném týdnu opravdu uchránit čas. V balíčku k eBooku ho máš za <strong>190 Kč</strong> místo běžných 290 Kč.</p>' +
          '</div>' +
          '<div class="upsell-karta__akce">' +
            '<button class="btn btn--jemne" type="button" data-pridat="ne">Přidat do košíku (+ 190 Kč)</button>' +
          '</div>' +
        '</div>';
    }

    if (!stav.ebook) {
      htmlDoporuceni +=
        '<div class="upsell-karta">' +
          '<div class="upsell-karta__telo">' +
            '<span class="stitek">Hlavní průvodce · úspora 100 Kč na balíčku</span>' +
            '<h3>eBook: Unavená máma neznamená špatná máma</h3>' +
            '<p>Kompletních 9 kapitol (35 stran v PDF), 6 bylinek, plán na 21 dní a 7 pracovních listů. Přidáním se ti navíc sníží cena mini eBooku z 290 Kč na 190 Kč.</p>' +
          '</div>' +
          '<div class="upsell-karta__akce">' +
            '<button class="btn btn--jemne" type="button" data-pridat="ebook">Přidat do košíku (+ 390 Kč celkem)</button>' +
          '</div>' +
        '</div>';
    }

    if (stav.ebook && stav.ne) {
      htmlDoporuceni =
        '<div class="upsell-karta upsell-karta--hotovo">' +
          '<p><strong>Máš kompletní balíček.</strong> V košíku jsou oba eBooky i bonusové 3 bylinkové rituály zdarma – šetříš 100 Kč.</p>' +
        '</div>';
    }

    doporuceniEl.innerHTML = htmlDoporuceni;

    // Pravý souhrn objednávky
    var htmlSouhrn = '';
    if (stav.ebook) {
      htmlSouhrn += '<div class="souhrn-radek"><span>Unavená máma neznamená špatná máma (PDF)</span><strong>490 Kč</strong></div>';
    }
    if (stav.ne) {
      htmlSouhrn += '<div class="souhrn-radek"><span>Jak říct NE bez výčitek (PDF)</span><strong>' + c.ne + ' Kč</strong></div>';
    }
    if (stav.ritualy) {
      htmlSouhrn += '<div class="souhrn-radek"><span>3 bylinkové rituály (bonus PDF)</span><strong>Zdarma</strong></div>';
    }
    souhrnPolozkyEl.innerHTML = htmlSouhrn;

    if (c.uspora > 0) {
      slevaRadekEl.hidden = false;
      slevaRadekEl.querySelector('strong').textContent = '−' + c.uspora + ' Kč';
    } else {
      slevaRadekEl.hidden = true;
    }

    celkemEl.textContent = c.celkem + ' Kč';
    tlacitkoEl.textContent = 'Objednat za ' + c.celkem + ' Kč (testovací stažení)';
  }

  document.addEventListener('click', function (e) {
    var pridat = e.target.getAttribute('data-pridat');
    if (pridat) {
      stav[pridat] = true;
      vykresli();
      return;
    }
    var odebrat = e.target.getAttribute('data-odebrat');
    if (odebrat) {
      stav[odebrat] = false;
      vykresli();
    }
  });

  kosikForm.addEventListener('submit', function (e) {
    e.preventDefault();

    tlacitkoEl.disabled = true;
    tlacitkoEl.textContent = 'Stahuji eBook…';
    if (stavZpravaEl) {
      stavZpravaEl.hidden = false;
      stavZpravaEl.textContent = 'Testovací objednávka proběhla. Spouštím stažení PDF a za okamžik tě vrátím zpět na prodejní stránku.';
    }

    // Spustit stažení finálního PDF eBooku
    var odkaz = document.createElement('a');
    odkaz.href = 'soubory/unavena-mama-neznamena-spatna-mama.pdf';
    odkaz.download = 'Unavena-mama-neznamena-spatna-mama.pdf';
    document.body.appendChild(odkaz);
    odkaz.click();
    document.body.removeChild(odkaz);

    // Vrátit zpět na prodejní stránku se zprávou o stažení
    window.setTimeout(function () {
      window.location.href = 'ebook.html?stazeno=1';
    }, 1000);
  });

  vykresli();
})();

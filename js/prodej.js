// Oznámení po stažení na ebook.html + společný košík s trvalou časomírou a jednorázovým popupem (jen v kosik.html).
(function () {
  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  // ---------- 1. Oznámení po testovacím stažení na ebook.html ----------
  var stazenoBanner = document.getElementById('stazeno-oznameni');
  if (stazenoBanner && window.location.search.indexOf('stazeno=1') !== -1) {
    stazenoBanner.hidden = false;
  }

  // ---------- 2. Logika košíku, trvalé časomíry a jednorázového popupu ----------
  var kosikForm = document.getElementById('kosik-formular');
  if (!kosikForm) return;

  var STORAGE_KEY = 'bylinky_kosik_nabidka_v1';
  var params = new URLSearchParams(window.location.search);

  // Pro vývoj/testování: ?reset=1 vymaže uložený stav popupu a časomíry.
  if (params.get('reset') === '1') {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    params.delete('reset');
    var cistaUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', cistaUrl);
    }
  }

  function vytvorPrirozenyCil() {
    // Za 2h 25m až 3h 10m, zaokrouhleno na přirozenou čtvrthodinu (:15, :30 nebo :45 – nikdy ne vždy :00).
    var minutyDopredu = 145 + Math.floor(Math.random() * 45);
    var surovy = Date.now() + minutyDopredu * 60000;
    var ctvrt = 15 * 60000;
    var zaokrouhleny = Math.ceil(surovy / ctvrt) * ctvrt;
    var d = new Date(zaokrouhleny);
    if (d.getMinutes() === 0) {
      zaokrouhleny += ctvrt;
    }
    return zaokrouhleny;
  }

  function nactiStavNabidky() {
    var ulozeno = null;
    try {
      ulozeno = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (e) {}

    if (!ulozeno || typeof ulozeno.deadline !== 'number') {
      ulozeno = {
        deadline: vytvorPrirozenyCil(),
        popupSeen: false,
        popupChoice: null
      };
      ulozStavNabidky(ulozeno);
    }
    return ulozeno;
  }

  function ulozStavNabidky(obj) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch (e) {}
  }

  var nabidka = nactiStavNabidky();

  function jeSlevaAktivni() {
    if (nabidka.popupChoice === 'declined') return false;
    return Date.now() < nabidka.deadline;
  }

  var vychozi = params.get('produkt');
  var stav = {
    ebook: vychozi !== 'ne',
    ne: vychozi === 'ne' || nabidka.popupChoice === 'accepted',
    ritualy: true
  };

  var fomoListaEl = document.getElementById('fomo-lista');
  var casEl = document.querySelectorAll('.fomo-cas');
  var hodinaEl = document.querySelectorAll('.fomo-hodina');
  var seznamEl = document.getElementById('kosik-polozky');
  var doporuceniEl = document.getElementById('kosik-doporuceni');
  var souhrnPolozkyEl = document.getElementById('souhrn-polozky');
  var slevaRadekEl = document.getElementById('souhrn-sleva');
  var celkemEl = document.getElementById('souhrn-celkem');
  var tlacitkoEl = document.getElementById('kosik-odeslat');
  var stavZpravaEl = document.getElementById('kosik-zprava');

  function ceny() {
    var sleva = jeSlevaAktivni();
    var cenaEbook = stav.ebook ? 490 : 0;
    var cenaNe = stav.ne ? (stav.ebook && sleva ? 190 : 290) : 0;
    var uspora = stav.ebook && stav.ne && sleva ? 100 : 0;
    return {
      ebook: cenaEbook,
      ne: cenaNe,
      uspora: uspora,
      celkem: cenaEbook + cenaNe,
      slevaAktivni: sleva
    };
  }

  function aktualizujCasomiru() {
    var aktivni = jeSlevaAktivni();
    if (!aktivni) {
      if (fomoListaEl) fomoListaEl.hidden = true;
      vykresli();
      return false;
    }

    if (fomoListaEl) fomoListaEl.hidden = false;

    var zbyva = Math.max(0, nabidka.deadline - Date.now());
    var celkemSek = Math.floor(zbyva / 1000);
    var h = Math.floor(celkemSek / 3600);
    var m = Math.floor((celkemSek % 3600) / 60);
    var s = celkemSek % 60;
    var textCas = pad(h) + ' : ' + pad(m) + ' : ' + pad(s);

    var d = new Date(nabidka.deadline);
    var textHodina = pad(d.getHours()) + ':' + pad(d.getMinutes());

    for (var i = 0; i < casEl.length; i++) {
      casEl[i].textContent = textCas;
    }
    for (var j = 0; j < hodinaEl.length; j++) {
      hodinaEl[j].textContent = textHodina;
    }
    return true;
  }

  function vykresli() {
    var c = ceny();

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
      var cenaNeHtml = (stav.ebook && c.slevaAktivni)
        ? '<span class="prodej-cena__stara">290 Kč</span>190 Kč'
        : '290 Kč';
      htmlPolozky +=
        '<div class="kosik-polozka">' +
          '<div class="kosik-polozka__info">' +
            '<p class="kosik-polozka__typ">Mini eBook v PDF' + (stav.ebook && c.slevaAktivni ? ' · zvýhodněně v balíčku' : '') + '</p>' +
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

    // Doporučené produkty
    var htmlDoporuceni = '';

    if (!stav.ne) {
      if (c.slevaAktivni) {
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
      } else {
        htmlDoporuceni +=
          '<div class="upsell-karta">' +
            '<div class="upsell-karta__telo">' +
              '<span class="stitek">Doplněk k objednávce</span>' +
              '<h3>Mini eBook: Jak říct NE bez výčitek</h3>' +
              '<p>Konkrétní laskavé věty bez omluv pro rodinu, práci i kamarádky za běžnou cenu <strong>290 Kč</strong>.</p>' +
            '</div>' +
            '<div class="upsell-karta__akce">' +
              '<button class="btn btn--jemne" type="button" data-pridat="ne">Přidat do košíku (+ 290 Kč)</button>' +
            '</div>' +
          '</div>';
      }
    }

    if (!stav.ebook) {
      var doplata = c.slevaAktivni ? 390 : 490;
      htmlDoporuceni +=
        '<div class="upsell-karta">' +
          '<div class="upsell-karta__telo">' +
            '<span class="stitek">' + (c.slevaAktivni ? 'Hlavní průvodce · úspora 100 Kč na balíčku' : 'Hlavní průvodce') + '</span>' +
            '<h3>eBook: Unavená máma neznamená špatná máma</h3>' +
            '<p>Kompletních 9 kapitol (35 stran v PDF), 6 bylinek, plán na 21 dní a 7 pracovních listů.' + (c.slevaAktivni ? ' Přidáním se ti sníží cena mini eBooku z 290 Kč na 190 Kč.' : '') + '</p>' +
          '</div>' +
          '<div class="upsell-karta__akce">' +
            '<button class="btn btn--jemne" type="button" data-pridat="ebook">Přidat do košíku (+ ' + doplata + ' Kč)</button>' +
          '</div>' +
        '</div>';
    }

    if (stav.ebook && stav.ne) {
      htmlDoporuceni =
        '<div class="upsell-karta upsell-karta--hotovo">' +
          '<p><strong>Máš v košíku oba eBooky</strong> i bonusové 3 bylinkové rituály zdarma' + (c.uspora > 0 ? ' (úspora 100 Kč v balíčku).' : '.') + '</p>' +
        '</div>';
    }

    doporuceniEl.innerHTML = htmlDoporuceni;

    // Pravý souhrn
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

  // ---------- 3. Jednorázový 2tlačítkový popup v košíku ----------
  var modalEl = document.getElementById('nabidka-modal');
  var modalNadpisEl = document.getElementById('modal-nadpis');
  var modalTextEl = document.getElementById('modal-text');
  var modalAnoEl = document.getElementById('modal-ano');
  var modalNeEl = document.getElementById('modal-ne');

  function zavriModal(volba) {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.classList.remove('modal-otevreny');
    nabidka.popupSeen = true;
    nabidka.popupChoice = volba;
    ulozStavNabidky(nabidka);

    if (volba === 'accepted') {
      stav.ebook = true;
      stav.ne = true;
    }
    aktualizujCasomiru();
    vykresli();
  }

  function otevriModalJednou() {
    if (!modalEl || nabidka.popupSeen || !jeSlevaAktivni() || (stav.ebook && stav.ne)) {
      return;
    }
    if (!stav.ebook && stav.ne) {
      modalNadpisEl.textContent = 'Chceš k mini eBooku přidat i hlavní eBook a ušetřit 100 Kč?';
      modalTextEl.textContent = 'Získáš kompletních 9 kapitol (35 stran), 6 bylinek, plán na 21 dní a 7 pracovních listů. Cena mini eBooku se ti v balíčku rovnou sníží z 290 Kč na 190 Kč.';
      modalAnoEl.textContent = 'Ano, chci celý balíček (680 Kč)';
    } else {
      modalNadpisEl.textContent = 'Chceš k eBooku přidat i „Jak říct NE bez výčitek“ za 190 Kč?';
      modalTextEl.textContent = 'Běžně stojí 290 Kč. Najdeš v něm konkrétní laskavé věty bez omluv, díky kterým si na svůj čaj, procházku i odpočinek dokážeš v týdnu opravdu udělat prostor.';
      modalAnoEl.textContent = 'Ano, chci to přidat za 190 Kč';
    }
    modalEl.hidden = false;
    document.body.classList.add('modal-otevreny');
    modalAnoEl.focus();
  }

  if (modalAnoEl) {
    modalAnoEl.addEventListener('click', function () {
      zavriModal('accepted');
    });
  }

  if (modalNeEl) {
    modalNeEl.addEventListener('click', function () {
      zavriModal('declined');
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalEl && !modalEl.hidden) {
      zavriModal('declined');
    }
  });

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

    var odkaz = document.createElement('a');
    odkaz.href = 'soubory/unavena-mama-neznamena-spatna-mama.pdf';
    odkaz.download = 'Unavena-mama-neznamena-spatna-mama.pdf';
    document.body.appendChild(odkaz);
    odkaz.click();
    document.body.removeChild(odkaz);

    window.setTimeout(function () {
      window.location.href = 'ebook.html?stazeno=1';
    }, 1000);
  });

  vykresli();
  var timerBezi = aktualizujCasomiru();
  if (timerBezi) {
    var intervalId = window.setInterval(function () {
      if (!aktualizujCasomiru()) {
        window.clearInterval(intervalId);
      }
    }, 1000);
  }

  if (!nabidka.popupSeen && jeSlevaAktivni() && !(stav.ebook && stav.ne)) {
    window.setTimeout(otevriModalJednou, 800);
  }
})();

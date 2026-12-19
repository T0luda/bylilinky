# Projekt: web „Bylinky s Janou“ (verze 2 – zaměření na bylinky)

Statický web pro Janu – mámu tří synů a milovnici bylinek, která ukazuje, jak si pomocí obyčejných bylinek, šálku čaje a krátkých každodenních rituálů dopřát kousek klidu i v plném dni. Součástí webu je i její osobní příběh (na stránce O mně) a její průvodce/eBooky.

Název značky je zatím PRACOVNÍ („Bylinky s Janou“). Drž ho jednotně na všech stránkách, ať jde snadno změnit.

## Hlavní rozdíl oproti verzi 1 (`web/`)

- **Verze 1 (`web/`)** staví na úvodu na osobním příběhu vyčerpání („Víš, že takhle to dál nejde…“, „Poznáváš se?“).
- **Verze 2 (`web-v2/`)** zachovává úplně stejný vizuální styl, barevnou paletu, typografii, rozložení sekcí, strukturu stránek i technické řešení, ale **hlavním tématem od prvního dojmu jsou bylinky, bylinkové čaje a jednoduché denní rituály**. Janin osobní příběh zůstává přirozenou součástí (upoutávka na úvodu + celá stránka `o-mne.html`), ne hlavním prodejním háčkem na úvodní obrazovce.

## Zásadní pravidla

1. **Texty vycházejí ze souboru `obsah.md` a z podkladů ve složce `../materialy/`.**
2. **Každá stránka má jeden hlavní cíl a jednu hlavní výzvu k akci** (kromě přehledu produktů).
3. **Žádná nepodložená zdravotní tvrzení** – u bylinek vždy jen „tradičně se používá“ (podle monografií EMA), nikdy „léčí“ nebo „pomáhá na nemoc“. Vždy uvádět bezpečnostní upozornění (těhotenství, kojení, léky, děti do 12 let).
4. **Nevymýšlej** recenze, ohlasy, neověřená fakta, chybějící ceny ani právní texty – kde údaj chybí, nech `[DOPLNIT: …]`.

## Technika & Design

Identické s verzí 1:
- Čisté HTML5 + jeden `css/style.css` + minimum vanilla JS v `js/main.js` (jen mobilní menu).
- Relativní cesty (připraveno pro GitHub Pages), `lang="cs"`, UTF-8, Open Graph tagy.
- Fonty přes `fonts.bunny.net` (Lora + Nunito Sans), žádné cookies ani analytika.
- Paleta: `--pozadi: #F4EDE4`, `--krem: #FBF8F3`, `--zelena: #5E7154`, `--zelena-svetla: #DDE3D5`, `--terakota: #9A5A44`, `--text: #3B3A36`.
- Zástupné boxy pro fotky (`.foto-placeholder`), bez fotek z internetu či AI obrázků.

## Struktura souborů

```
index.html                              – úvod (zaměřený na bylinky a rituály)
o-mne.html                              – o Janě Priessnitz a jejím osobním příběhu
produkty.html                           – PDF zdarma, eBook a mini eBook
ebook.html                              – dlouhá prodejní stránka eBooku (s balíčkem a FAQ)
zdarma.html                             – landing page pro PDF zdarma (BEZ menu a BEZ odkazů pryč)
dekuji.html                             – děkovná stránka po přihlášení k odběru
blog/index.html                         – seznam bylinkových článků
blog/medunka-bylinka-pro-klidnejsi-vecery.html – první hotový článek z materiálů
blog/clanek-vzor.html                   – šablona článku
ochrana-osobnich-udaju.html             – právní kostra
obchodni-podminky.html                  – právní kostra
404.html                                – chybová stránka
css/style.css
js/main.js
img/favicon.svg
```

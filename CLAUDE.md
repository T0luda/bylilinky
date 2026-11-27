# Projekt: web „Unavená máma" (Jana)

Statický web pro Janu – mámu tří synů, která pomáhá unaveným mámám najít cestu zpět k sobě přes přírodu, bylinky, pohyb a laskavější pohled na sebe. Cílovka: unavené, vyčerpané mámy. Tón: vřelý, osobní, tykání, žádný nátlak.

Název značky je zatím PRACOVNÍ („Unavená máma – cesta zpět k sobě"). Drž ho v jedné proměnné/místě, ať jde snadno změnit.

## Zásadní pravidla

1. **Texty ber VÝHRADNĚ ze souboru `obsah.md`.** Nepřepisuj je, nezkracuj, nevymýšlej nové. Kde text chybí, vlož `[DOPLNIT: popis]`.
2. **Každá stránka má jeden hlavní cíl a jednu hlavní výzvu k akci** (viz tabulka níže). Žádné další konkurenční tlačítka.
3. **Nevymýšlej** recenze, ohlasy, čísla, ceny, právní texty ani fakta o Janě.
4. Pracuj jen na tom, o co tě v daném kroku žádám. Neměň hotové stránky, pokud to výslovně neřeknu.

## Technika

- Čisté HTML5 + jeden společný `css/style.css` + minimum vanilla JS v `js/main.js` (jen mobilní menu). Žádné frameworky, žádný build, žádné npm.
- Hosting: GitHub Pages → jen relativní cesty (`css/style.css`, ne `/css/style.css`), aby to fungovalo i v podsložce.
- `lang="cs"`, UTF-8, `<meta name="viewport">`, u každé stránky vlastní `<title>` a `<meta name="description">`, Open Graph tagy (og:title, og:description, og:image = `img/og.jpg`).
- Mobile-first, responzivní. Breakpoint 768 px.
- Přístupnost: sémantické značky (header, nav, main, section, footer), jeden `<h1>` na stránku, `alt` u obrázků, viditelný focus, kontrast min. 4.5:1.
- **Žádné cookies, žádná analytika, žádné externí skripty** → není potřeba cookie lišta.
- Fonty přes **fonts.bunny.net** (GDPR-friendly náhrada Google Fonts), ne přes Google:
  `<link rel="stylesheet" href="https://fonts.bunny.net/css?family=lora:400,500,600|nunito-sans:400,600&display=swap">`
- Hlavička (logo/název + menu) a patička musí být na všech stránkách (kromě `zdarma.html`) **identické** – kopíruj je přesně.

## Design

Příroda, bylinky, klid, teplo. Jednoduchost, která dýchá: hodně bílého místa, žádné přeplácání, žádné agresivní barvy, jemné zaoblení (8–12 px), žádné výrazné stíny.

CSS proměnné (použij přesně tyto):

```css
:root {
  --pozadi: #F4EDE4;      /* teplá béžová – hlavní pozadí */
  --krem: #FBF8F3;        /* světlé sekce, karty */
  --zelena: #5E7154;      /* nadpisy, odkazy */
  --zelena-svetla: #DDE3D5; /* jemné podklady sekcí */
  --terakota: #9A5A44;    /* tlačítka (bílý text), akcenty */
  --terakota-hover: #844B38;
  --text: #3B3A36;
  --text-jemny: #6E6A62;
  --font-nadpis: 'Lora', Georgia, serif;
  --font-text: 'Nunito Sans', system-ui, sans-serif;
}
```

- Text 18 px, řádkování 1.7, max. šířka textového sloupce ~680 px.
- Tlačítko výzvy: `.btn` – terakota, bílý text, padding 14px 28px, zaoblení 999px, hover tmavší.
- Značková věta „Protože unavená máma neznamená špatná máma." má vlastní styl `.znackova-veta`: samostatný odstavec, Lora kurzívou, větší (cca 1.5em), zelená, hodně místa kolem.

### Fotky

Fotky zatím nejsou. Místo každé fotky vlož `<div class="foto-placeholder">FOTO: popis</div>` (béžovo-zelený box s přerušovaným rámečkem, poměr 4:3 nebo 3:4, text uprostřed). Popisy fotek jsou v `obsah.md`. Nikdy nepoužívej fotky z internetu ani vygenerované.

## Struktura souborů

```
index.html              – úvod
o-mne.html              – příběh
produkty.html           – eBooky a PDF
zdarma.html             – landing page pro PDF zdarma (BEZ menu a BEZ odkazů pryč)
dekuji.html             – po přihlášení k odběru
blog/index.html         – seznam článků
blog/clanek-vzor.html   – šablona článku
ochrana-osobnich-udaju.html
obchodni-podminky.html
404.html
css/style.css
js/main.js
img/                    – zatím prázdné
```

Menu: Úvod · O mně · Produkty · Blog. Vpravo v menu tlačítko „PDF zdarma" → `zdarma.html`.

## Cíl každé stránky

| Stránka | Hlavní výzva |
|---|---|
| index | Stáhnout PDF zdarma (`zdarma.html`) |
| o-mne | Stáhnout PDF zdarma |
| produkty | Každý produkt své tlačítko (výjimka – jde o přehled) |
| zdarma | Odeslat e-mail ve formuláři |
| dekuji | eBook „Unavená máma neznamená špatná máma" |
| blog, článek | Stáhnout PDF zdarma (box na konci článku) |

## Formulář a platby (zatím zástupné)

- Formulář na e-mail (v `zdarma.html`): pole jméno (nepovinné), e-mail (povinné), povinný nezaškrtnutý checkbox se souhlasem (text v `obsah.md`) s odkazem na `ochrana-osobnich-udaju.html`, tlačítko. `action="#"` a nad formulářem komentář:
  `<!-- TODO: nahradit embed kódem z e-mailového nástroje (MailerLite/Ecomail) -->`
- Tlačítka nákupu eBooků: `href="#"` + komentář `<!-- TODO: odkaz na platební bránu (SimpleShop/Fapi/Stripe) -->`.

## Právní stránky

NEPIŠ žádný právní text. Vytvoř jen kostru s nadpisy a `[DOPLNIT]` (správce, IČO, kontakt, účel zpracování, použitý nástroj, doba uchování, práva subjektu…).

## Patička (všude kromě zdarma.html)

© 2026 Jana [DOPLNIT příjmení] · odkazy na Ochranu osobních údajů a Obchodní podmínky · upozornění z `obsah.md` (sekce Patička).

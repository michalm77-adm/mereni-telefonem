/**
 * Help bubble texts (see help.ts for how a control finds its text).
 * Keys: data-help value, "#<data-testid>", aria-label (or its first words), button/link text, label text.
 * New button or field = add its text here; test T09 fails when a visible control has no help.
 */
export const HELP: Record<string, string> = {
  // Every page
  Návod: "Otevře návod k aplikaci: příprava terče, focení, měření, rozmístění zařízení, ukládání a časté problémy.",
  "← Zpět na příjem fotek": "Zpět na hlavní stránku s QR kódem a fotkami.",
  "Tisk terčů": "Stránka pro tisk měřicích terčů na A4. Bez vytištěného terče aplikace rozměry nespočítá.",
  Zrušit: "Zavře okno a nic nezmění.",
  Smazat: "Potvrdí smazání. Nejde vrátit zpět.",
  "Zkusit znovu": "Zkusí spojení nebo uložení navázat znovu. Pomůže po výpadku internetu nebo Wi-Fi.",

  // PC: pairing
  "copy-link":
    "Zkopíruje odkaz, který je v QR kódu – můžete ho poslat do telefonu třeba e-mailem, když QR kód nejde načíst. Odkaz otevře jen stránku pro posílání fotek do tohoto počítače.",
  Povolit: "Povolí tomuto telefonu posílat fotky do počítače. Počítač si ho zapamatuje, příště už se nebude ptát.",
  Odmítnout: "Telefon odpojí a jeho fotky nepřijme. Použijte, když telefon neznáte.",

  // PC: job and folder
  "#job-name":
    "Název zakázky, např. „Novákovi – rozvaděč“. Nové fotky se k ní přiřadí a ve vybrané složce se ukládají do podsložky s tímto názvem.",
  "Vybrat složku":
    "Vyberte složku na počítači (např. Dokumenty\\Měření). Fotky, kóty i plochy se do ní budou samy ukládat jako soubory – záloha i podklad pro kolegy.",
  "Povolit zápis": "Prohlížeč po restartu potřebuje znovu svolení k zápisu do vybrané složky. Jedno kliknutí stačí.",
  "Uložit teď": "Hned zapíše všechny fotky, kóty a plochy do složky (jinak se ukládá samo po každé změně).",
  "Změnit složku": "Vybere jinou složku pro ukládání. Už uložené soubory zůstanou ve staré složce.",
  "Vybrat jinou": "Vybere jinou složku, když do současné nejde zapisovat (např. byla smazána nebo přesunuta).",

  // PC: photos
  "#pc-photo-add":
    "Načte fotky uložené v počítači – třeba ty, které si zákazník vyfotil sám a poslal e-mailem. Projdou stejnou kontrolou jako fotky z telefonu. Fotky sem jde i přetáhnout myší.",
  "Měřit na fotce": "Otevře fotku pro měření: klikáním vytvoříte kóty v milimetrech nebo vyznačíte plochu pro rozmístění zařízení.",
  "Smazat fotku": "Smaže fotku z tohoto počítače (zeptá se). Plochy z ní zůstanou, jen bez fotky na pozadí. Soubor ve složce zůstane.",
  "wall-link": "Otevře plochu s rozmístěnými zařízeními.",
  "Smazat plochu": "Smaže plochu i s rozmístěnými zařízeními (zeptá se). Fotka zůstane.",

  // Phone
  "#add-photos":
    "Vyfoťte plochu s terčem nebo vyberte fotky z galerie. Fotky se hned pošlou do počítače a ten napíše, jestli jsou použitelné.",
  "Odeslat nepřijaté znovu": "Pošle znovu fotky, které počítač nepřijal (třeba při výpadku spojení).",

  // Measuring a photo
  zoom: "Zvětšení fotky. Při větším zvětšení klikáte na body přesněji; fotku posouvejte posuvníky.",
  Kóty: "Režim kót: klikněte na začátek a konec rozměru, aplikace ukáže vzdálenost v milimetrech. Esc zruší rozkreslenou kótu.",
  "Vyznačit plochu":
    "Režim plochy: klikejte postupně na rohy plochy (stěny, výklenku…). Z ní pak vznikne narovnaný pohled pro rozmístění zařízení.",
  "Vrátit poslední bod": "Smaže poslední kliknutý roh plochy.",
  "Uzavřít plochu a rozmístit zařízení":
    "Uzavře obrys plochy (aspoň 3 rohy) a otevře ji narovnanou zepředu ve skutečné velikosti pro rozmístění zařízení.",
  "Smazat kótu": "Smaže tuto kótu (zeptá se).",
  "Smazat všechny kóty": "Smaže všechny kóty na této fotce (zeptá se).",
  "#measure-svg": "Fotka pro měření. Měřte jen body na stejné ploše jako terč – co vystupuje nebo je hlouběji, vyjde špatně.",

  // Wall layout
  "Ano – srovnat podle podlahy":
    "Plocha se srovná tak, aby její spodní okraj (podlaha) byl vodorovný. Vhodné, když jste obkreslili plochu až k podlaze.",
  "Ne – zakreslím vodorovnou čáru":
    "Klikněte na dva body na něčem vodorovném (polička, parapet, spára obkladu, laserová čára) a plocha se srovná podle nich.",
  "Terč visí rovně – bez korekce": "Plocha zůstane natočená podle terče. Vhodné, když jste terč pověsili s vodováhou.",
  "Nechat jak je": "Zavře otázku a ponechá současné srovnání plochy.",
  Změnit: "Znovu se zeptá, podle čeho plochu srovnat (podlaha, vodorovná čára, nebo podle terče).",
  Fotka: "Vrátí se na fotku, ze které plocha vznikla (kóty, další plochy).",
  "← Fotky": "Zpět na hlavní stránku s QR kódem, fotkami a plochami.",
  "Přichytávat po 10 mm":
    "Zařízení při posouvání skáčou po 10 mm (vodorovně od levého kraje, svisle od podlahy). Vypněte pro jemné posouvání.",
  "#wall-canvas":
    "Plocha zepředu ve skutečné velikosti. Zařízení posouvejte myší nebo šipkami (10 mm, se Shiftem 1 mm), Delete vybrané smaže. Kóty ukazují vzdálenost k okrajům a k sousedním zařízením, přesah je červeně.",
  "#device": "Zařízení na ploše – klikněte pro výběr a táhněte myší, nebo posouvejte šipkami.",
  "Název plochy": "Název plochy, např. „Chodba – rozvaděč“. Ukáže se v seznamu ploch a v názvu souboru ve složce.",
  preset: "Přidá zařízení s obvyklým rozměrem doprostřed plochy. Rozměr pak můžete upravit u vybraného zařízení.",
  Vlastní: "Název vlastního zařízení, které není v nabídce.",
  Šířka: "Šířka vlastního zařízení v milimetrech.",
  Výška: "Výška vlastního zařízení v milimetrech.",
  "Přidat vlastní": "Přidá zařízení s vlastním názvem a rozměry.",
  "Šířka (mm)": "Šířka vybraného zařízení v milimetrech. Potvrďte Enterem.",
  "Výška (mm)": "Výška vybraného zařízení v milimetrech. Potvrďte Enterem.",
  "Od levého kraje": "Vzdálenost levé hrany zařízení od levého kraje plochy v mm. Zapište přesnou hodnotu a potvrďte Enterem.",
  "Střed nad podlahou":
    "Výška středu zařízení nad podlahou (spodním okrajem plochy) v mm – typicky zásuvky 300, vypínače 1200. Potvrďte Enterem.",
  "Smazat zařízení": "Smaže vybrané zařízení z plochy (zeptá se).",
  "#device-item":
    "Vybere zařízení – pak ho můžete posouvat šipkami a upravit jeho rozměr a polohu. ⚠ = zasahuje mimo plochu nebo do jiného zařízení.",
  "Smazat celou plochu": "Smaže plochu i se všemi zařízeními (zeptá se). Fotka zůstane.",

  // Targets
  "#target-from": "Číslo prvního terče. Každý terč má jiné číslo, aby je aplikace na fotkách rozlišila (1–249).",
  "#target-count": "Kolik terčů vytisknout. Každý bude na vlastním listu A4 s dalším číslem.",
  "print-targets": "Otevře tisk. Tiskněte na A4 na výšku ve skutečné velikosti (100 %), ne „Přizpůsobit stránce“.",

  // Guide
  "Vytisknout návod": "Vytiskne tento návod (nebo ho uložte jako PDF).",
  Zpět: "Vrátí se na předchozí stránku.",
};

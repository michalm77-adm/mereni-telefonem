import type { ReactNode } from "react";
import { Header } from "../components/Header";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="guide-section rounded-2xl bg-navy-light p-5 sm:p-6">
      <h2 id={id} className="mb-3 text-xl font-bold tracking-wide text-volt">
        {title}
      </h2>
      <div className="grid gap-3 text-lg leading-relaxed">{children}</div>
    </section>
  );
}

function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="grid gap-3">
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-volt font-bold text-navy">{i + 1}</span>
          <span className="pt-0.5">{it}</span>
        </li>
      ))}
    </ol>
  );
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="grid list-disc gap-2 pl-6">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}

/** User guide: what the app does, step by step, a bit of theory and common problems. Printable. */
export function GuidePage() {
  const back = () => {
    if (window.history.length > 1) window.history.back();
    else window.location.hash = "#/";
  };
  return (
    <div className="min-h-dvh">
      <Header
        subtitle="návod"
        guide={false}
        actions={
          <span className="no-print flex gap-2">
            <button type="button" onClick={() => window.print()} className="rounded-xl border border-white/20 px-4 py-2 font-semibold">
              Vytisknout návod
            </button>
            <button type="button" onClick={back} className="rounded-xl bg-volt px-4 py-2 font-bold text-navy">
              Zpět
            </button>
          </span>
        }
      />
      <main className="guide mx-auto grid max-w-4xl gap-5 px-4 py-8 sm:px-6" data-testid="guide">
        <p className="text-xl">
          Aplikace změří stěnu nebo jinou plochu <b>z fotek s vytištěným terčem</b> a pomůže na ni rozmístit zařízení (rozvaděč, zásuvky,
          vypínače, svítidla…) s kótami v milimetrech. Bez metru a bez přepisování rozměrů.
        </p>
        <p className="text-mist">
          Tip: skoro u každého tlačítka a pole je <b className="text-white">bublinová nápověda</b> – stačí na něj najet myší, na telefonu
          tlačítko chvíli podržet nebo klepnout do pole.
        </p>

        <Section id="g-target" title="1. Připravte terč">
          <Steps
            items={[
              <>Na počítači klikněte na <b>Tisk terčů</b> a vytiskněte terč na papír A4.</>,
              <>
                Tiskněte ve <b>skutečné velikosti (100 %)</b>, ne „Přizpůsobit stránce“. Pravítkem zkontrolujte, že černý čtverec má přesně
                180 mm – podle něj se počítají všechny rozměry.
              </>,
              <>Terč přilepte rovně a napnutý na plochu, kterou chcete měřit (nejlépe na tvrdou podložku). Nemusí viset úplně rovně, nakřivo to aplikace srovná.</>,
              <>Na velkou stěnu dejte víc terčů s různými čísly (každý terč má své číslo).</>,
            ]}
          />
        </Section>

        <Section id="g-photo" title="2. Nafoťte a pošlete fotky do počítače">
          <p>
            <b>Z vlastního telefonu:</b>
          </p>
          <Steps
            items={[
              <>Otevřete aplikaci na počítači. Ukáže QR kód.</>,
              <>Telefon potřebuje jen internet (Wi-Fi nebo mobilní data). Naskenujte QR kód fotoaparátem telefonu.</>,
              <>Poprvé klikněte na počítači u telefonu na <b>Povolit</b>. Příště už se telefon pozná sám.</>,
              <>V telefonu klepněte na velké tlačítko <b>+</b> a vyfoťte plochu nebo vyberte fotky z galerie. Fotky jdou přímo do počítače.</>,
            ]}
          />
          <p>
            <b>Fotky od zákazníka nebo z počítače:</b> když si zákazník plochu s terčem vyfotí sám a fotky vám pošle (e-mailem, přes WhatsApp, na
            flashce), uložte je do počítače a klikněte na <b>Načíst fotky z počítače</b> u seznamu fotek – nebo je do seznamu přetáhněte myší.
            Projdou stejnou kontrolou jako fotky z telefonu. Zákazníkovi stačí poslat terč k vytištění a tyto rady:
          </p>
          <Bullets
            items={[
              <>terč vytisknout ve skutečné velikosti a přilepit na stěnu,</>,
              <>fotit co nejvíc zepředu, celý terč musí být vidět a ostrý,</>,
              <>poslat fotky v plné kvalitě (v aplikacích volit „originál“ nebo „jako soubor“, zmenšená fotka je méně přesná).</>,
            ]}
          />
        </Section>

        <Section id="g-check" title="3. Zkontrolujte fotky">
          <p>Počítač u každé fotky hned napíše, jestli na ní našel terč:</p>
          <Bullets
            items={[
              <><b className="text-emerald-300">Terč nalezen</b> – fotka je použitelná pro měření.</>,
              <><b className="text-volt">Terč je na fotce moc malý</b> – přibližte se nebo dejte terč blíž k měřenému místu.</>,
              <><b className="text-volt">Terč je moc z boku</b> – foťte víc zepředu.</>,
              <><b className="text-red-300">Terč nenalezen</b> – terč musí být celý vidět, ostrý a bez odlesků (pozor na lesklý papír a blesk).</>,
            ]}
          />
        </Section>

        <Section id="g-measure" title="4. Měřte na fotce">
          <Steps
            items={[
              <>U použitelné fotky klikněte na <b>Měřit</b>.</>,
              <>Klikněte na začátek a konec rozměru. Aplikace ukáže vzdálenost v milimetrech. Kót můžete udělat libovolně mnoho.</>,
              <>Měřte jen body na <b>stejné ploše jako terč</b> – co vystupuje nebo je hlouběji (výklenek, sousední stěna), vyjde špatně.</>,
            ]}
          />
        </Section>

        <Section id="g-wall" title="5. Vyznačte plochu a rozmístěte zařízení">
          <Steps
            items={[
              <>Na fotce klikněte na <b>Vyznačit plochu</b> a postupně klikejte na rohy plochy. Pak klikněte na <b>Uzavřít plochu a rozmístit zařízení</b>.</>,
              <>Aplikace se zeptá, jestli je <b>podlaha vodorovná</b>. Když ano, srovná plochu podle podlahy. Jinak klikněte na dva body na něčem vodorovném (polička, linka, okraj obkladu).</>,
              <>Plocha se ukáže narovnaná zepředu ve skutečné velikosti. Přidejte zařízení z nabídky nebo vlastní s rozměry.</>,
              <>Zařízení posouvejte myší nebo šipkami (10 mm, se Shiftem 1 mm). Kóty k okrajům plochy a k sousedním zařízením se přepočítávají, přesah přes okraj je červeně.</>,
              <>Přesnou polohu můžete zapsat do polí „Od levého kraje“ a „Střed nad podlahou“.</>,
            ]}
          />
        </Section>

        <Section id="g-save" title="6. Uložte zakázku">
          <Bullets
            items={[
              <>Vše se průběžně ukládá v prohlížeči tohoto počítače.</>,
              <>
                V Chrome nebo Edge si jednou vyberte <b>složku na počítači</b> (např. Dokumenty\Měření) a zadejte název <b>zakázky</b>. Do její
                podsložky se samy ukládají fotky, kóty i plochy jako soubory – jako záloha nebo pro předání kolegovi.
              </>,
              <>Smazání v aplikaci soubory ve složce nemaže.</>,
            ]}
          />
        </Section>

        <Section id="g-theory" title="Jak to funguje (trocha teorie)">
          <p>
            Terč je čtverec známé velikosti s kódem (ArUco). Podle toho, jak je na fotce zkreslený perspektivou, aplikace spočítá, jak byla fotka
            pořízena, a body v rovině terče přepočítá na skutečné milimetry (tzv. homografie). Proto se dá měřit i z fotky focené trochu z boku.
          </p>
          <p>
            Přesnost je kolem 2 mm na 100 mm, když je terč celý, ostrý a dost velký. Nejvíc pomůže fotit zepředu, terč dát blízko měřeného místa a na
            velkou plochu použít víc terčů. Rozměr daleko od terče je méně přesný než rozměr hned u něj.
          </p>
        </Section>

        <Section id="g-problems" title="Časté problémy">
          <Bullets
            items={[
              <><b>Telefon se nespojí:</b> je stránka na počítači otevřená a mají počítač i telefon internet? Zkuste znovu naskenovat QR kód. Některé firemní sítě přímé spojení blokují – pak zkuste mobilní data.</>,
              <><b>Rozměry nesedí:</b> zkontrolujte pravítkem, že černý čtverec terče má 180 mm (tisk na 100 %), a měřte jen v rovině terče.</>,
              <><b>Fotky zmizely:</b> neotevíráte aplikaci v anonymním okně nebo v jiném prohlížeči? Fotky jsou jen v prohlížeči, kam dorazily (a ve vybrané složce).</>,
              <><b>Fotku z iPhonu nejde načíst:</b> v iPhonu zvolte při posílání „Nejkompatibilnější“ (JPG), nebo fotku pošlete přímo z telefonu přes QR kód.</>,
            ]}
          />
          <p className="text-mist">Fotky se neposílají na žádný server – jdou šifrovaně přímo z telefonu do počítače a zůstávají jen u vás.</p>
        </Section>
      </main>
    </div>
  );
}

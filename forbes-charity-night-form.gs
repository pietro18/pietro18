// Forbes Charity Night 2026 – dotazník spokojnosti
// Použitie: script.google.com -> Nový projekt -> vložiť -> Spustiť funkciu buildForm -> povoliť prístup.
// POZOR: funkcia najprv zmaže všetky existujúce otázky vo formulári.

const FORM_ID = '1_nIhtkn5lJAsDPeljkqwkzR7-C7QwsvpWKuWojejXHM';

function buildForm() {
  const f = FormApp.openById(FORM_ID);
  f.getItems().forEach(i => f.deleteItem(i));
  f.setTitle('Dotazník spokojnosti pre hostí Forbes Charity Night 2026');
  f.setDescription('Ďakujeme, že ste boli súčasťou večera. Vyplnenie zaberie približne 3 minúty.');

  let n = 0;
  const t = s => `${++n}. ${s}`;
  const choice = (title, opts, req) => f.addMultipleChoiceItem().setTitle(t(title)).setChoiceValues(opts).setRequired(req);
  const scale = (title, lo, hi, req, l1, l2) => {
    const i = f.addScaleItem().setTitle(t(title)).setBounds(lo, hi).setRequired(req);
    if (l1) i.setLabels(l1, l2);
  };
  const grid = (title, rows, cols) =>
    f.addGridItem().setTitle(t(title)).setRows(rows).setColumns(cols).setRequired(true);
  const text = (title, req) => f.addParagraphTextItem().setTitle(t(title)).setRequired(req);
  const section = s => f.addSectionHeaderItem().setTitle(s);

  section('A. Celkový dojem');
  scale('Na stupnici od 1 do 10, ako by ste ohodnotili Forbes Charity Night 2026 ako celok?', 1, 10, true);
  choice('Do akej miery večer splnil vaše očakávania?',
    ['Výrazne pod očakávaniami', 'Skôr pod očakávaniami', 'Splnil očakávania', 'Predčil očakávania'], true);
  scale('Odporučili by ste Forbes Charity Night kolegovi alebo známemu?', 0, 10, true, 'Určite nie', 'Určite áno');
  choice('Už ste o večere niekomu povedali alebo napísali (napr. kolegovi alebo na LinkedIn)?',
    ['(Ešte) Nie', 'Áno'], true);
  choice('Čo bolo pre vás NAJHODNOTNEJŠIE? (vyberte jedno)', [
    '🎯 Stretnutie s konkrétnymi ľuďmi', '🤝 Nové obchodné kontakty',
    '🏆 Slávnostná časť večera a dražba', '💛 Pocit, že som prispel/a na dobrú vec',
    '🎭 Sprievodný program a vystúpenia', '🍽️ Gastronómia, servis a prostredie',
    '✨ Atmosféra a zážitok ako celok'], true);

  f.addPageBreakItem().setTitle('B. Program večera a dražba');
  grid('Ako hodnotíte jednotlivé časti večera? (1 = slabé, 5 = výborné)', [
    'Príchod, welcome drink a usadenie', 'Predstavenie podporených organizácií', 'Galavečera',
    'Hlavný moment večera: charitatívna dražba', 'Sprievodný program a vystúpenia', 'Moderovanie', 'Afterparty'],
    ['1', '2', '3', '4', '5', 'Nezúčastnil/a som sa']);
  choice('Ako na vás pôsobila charitatívna dražba?', [
    'Nezaujala ma', 'V poriadku, ale príliš dlhá', 'Chýbal mi príbeh, komu výťažok pomôže',
    'Dôstojná a dobre odmoderovaná'], true);
  choice('Ktorú z podporených organizácií by ste podporili najradšej?', [
    '[Organizácia 1]', '[Organizácia 2]', '[Organizácia 3]', '[Organizácia 4]',
    'Neviem posúdiť, nepoznám ich dostatočne'], true);
  choice('Ktorý dražobný predmet alebo zážitok sa vám páčil najviac?', [
    '[Dražobný predmet 1]', '[Dražobný predmet 2]', '[Dražobný predmet 3]', '[Dražobný predmet 4]',
    'Žiadny ma neoslovil'], false);
  text('Zapojili ste sa do dražby alebo prispeli inak? Čo by vás motivovalo prispieť viac?', false);
  text('Ktorý moment večera si najviac zapamätáte?', false);
  choice('Ako vám vyhovovala dĺžka a tempo večera?', [
    'Celý večer bol príliš dlhý', 'Slávnostná časť a dražba boli príliš dlhé',
    'Sprievodný program bol príliš dlhý', 'Tak akurát', 'Mohlo to byť dlhšie'], true);

  f.addPageBreakItem().setTitle('C. Networking');
  scale('Ako hodnotíte networking?', 1, 5, true);
  choice('Pomohol vám večer stretnúť tých správnych ľudí?', ['Skôr nie', 'Čiastočne', 'Áno, presne target'], true);
  choice('Vznikla vám vďaka večeru konkrétna príležitosť?', [
    'Nie (zatiaľ)', 'Nový kontakt s potenciálom', 'Biznis spolupráca', 'Investícia',
    'Spolupráca s podporenou organizáciou'], true);
  f.addCheckboxItem().setTitle(t('Čo by vám pomohlo lepšie sa prepojiť s ostatnými hosťami? (môžete vybrať viac možností)'))
    .setChoiceValues([
      'Zasadací poriadok podľa odboru alebo záujmu', 'Zoznam hostí vopred',
      'Viac času na networking pred večerou', 'Vyhradený priestor na rozhovory mimo sály',
      'Tichšia hudba počas networkingu', 'Predstavenie pri príchode hosťom, ktorých nepoznám',
      'Nič, prepojenie fungovalo']).setRequired(false);

  f.addPageBreakItem().setTitle('D. Organizácia');
  grid('Ako hodnotíte organizáciu? (1 = slabé, 5 = výborné)', [
    'Priestor: Design Factory', 'Zvuk a akustika', 'Gastronómia a nápoje', 'Obsluha a servis',
    'Registrácia a orientácia na mieste', 'Komunikácia pred eventom (pozvánka, dress code, program)',
    'Dodržanie časového harmonogramu'], ['1', '2', '3', '4', '5']);

  f.addPageBreakItem().setTitle('E. Nabudúce a profil');
  choice('Zúčastnili by ste sa budúceho ročníka, ak by ste dostali pozvanie alebo možnosť kúpiť vstupenku?',
    ['Nie', 'Skôr nie', 'Skôr áno', 'Určite áno'], true);
  text('Keby ste mohli zmeniť jednu vec na budúcom ročníku, čo by to bolo?', false);
  choice('V akej úlohe ste sa večera zúčastnili?', [
    'Hosť na pozvanie', 'Partner alebo zástupca partnera', 'Dražiteľ alebo darca',
    'Zástupca podporenej organizácie', 'Sprievod', 'Iné'], true);
  choice('Aká je vaša pozícia / profesijná rola?', [
    'CEO / Founder / Owner', 'C-level (CFO, COO, CMO…)', 'Senior manažér', 'Špecialista / Expert',
    'Podnikateľ (bez tímu / freelancer)', 'Investor', 'Politika / verejná správa',
    'Kultúra, médiá, neziskový sektor', 'Iné'], true);
  f.addTextItem().setTitle('E-mail (nepovinné), ak chcete dostať fotografie z večera alebo prednostnú informáciu o budúcom ročníku')
    .setRequired(false);
}

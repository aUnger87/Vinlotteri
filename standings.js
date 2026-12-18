function openStandings() {
  if ($('reveal').open) $('reveal').close();
  const grouped = new Map(state.names.map(name => [name, []]));
  for (const {person, wine} of state.history) {
    if (!grouped.has(person)) grouped.set(person, []);
    grouped.get(person).push(wine);
  }
  const count = state.history.length;
  $('standingSummary').textContent = (count === 1 ? '1 flaska utdelad' : count + ' flaskor utdelade') +
    ' · ' + state.wines.length + ' kvar att vinna';
  const rows = $('scoreRows');
  rows.replaceChildren();
  for (const [person, wines] of [...grouped].sort((a,b) => b[1].length - a[1].length)) {
    const row = rows.insertRow();
    const name = document.createElement('th');
    name.scope = 'row';
    name.textContent = person;
    row.append(name);
    const bottles = row.insertCell();
    bottles.className = 'score-bottles';
    bottles.setAttribute('aria-label', wines.length === 1 ? '1 vunnen flaska' : wines.length + ' vunna flaskor');
    for (const wine of wines) {
      const icon = document.createElement('span');
      icon.className = 'bottle-token';
      icon.setAttribute('aria-hidden', 'true');
      bottles.append(icon);
    }
    if (!wines.length) bottles.textContent = '—';
    row.insertCell().textContent = wines.map(name=>wineProfiles[name]?.title||name).join(' · ') || '—';
  }
  $('standings').classList.toggle('compact', grouped.size > 10);
  $('continueDraw').textContent = state.wines.length ? 'Nästa dragning' : 'Avsluta kvällen';
  $('standings').showModal();
}
function continueFromStandings() {
  $('standings').close();
  next();
}
$('continueDraw').onclick = continueFromStandings;
$('standings').addEventListener('cancel', e => { e.preventDefault(); continueFromStandings(); });
$('next').onclick = openStandings;
$('closeReveal').onclick = openStandings;
$('reveal').addEventListener('cancel', e => {
  e.preventDefault();
  e.stopImmediatePropagation();
  openStandings();
}, true);

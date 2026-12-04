function calculateIRC() {
  const input = document.getElementById('irc-amount');
  const noteEl = document.getElementById('irc-note');
  const feeEl = document.getElementById('irc-fee');
  const vatEl = document.getElementById('irc-vat');
  const grandEl = document.getElementById('irc-grand');
  const rows = document.querySelectorAll('#irc-table tbody tr');

  rows.forEach(r => r.classList.remove('active-tier'));
  noteEl.textContent = '';

  const amount = parseFloat(input.value);
  if (isNaN(amount) || amount <= 0) {
    feeEl.textContent = '৳0.00';
    vatEl.textContent = '৳0.00';
    grandEl.textContent = '৳0.00 + SERVICE CHARGE';
    return;
  }

  const tiers = [
    { max: 500000, fee: 5000 },
    { max: 2500000, fee: 10000 },
    { max: 5000000, fee: 24000 },
    { max: 10000000, fee: 40000 },
    { max: 50000000, fee: 50000 },
    { max: 200000000, fee: 60000 },
    { max: 500000000, fee: 70000 },
    { max: Infinity, fee: 80000 }
  ];

  const matchedIndex = tiers.findIndex(t => amount <= t.max);

  const fee = tiers[matchedIndex].fee;
  const vat = fee * 0.15;
  const total = fee + vat;
  const fmt = n => '৳' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  if (rows[matchedIndex]) rows[matchedIndex].classList.add('active-tier');
  feeEl.textContent = fmt(fee);
  vatEl.textContent = fmt(vat);
  grandEl.textContent = fmt(total) + ' + SERVICE CHARGE';
}
calculateIRC();

(function () {
  var overlay = document.getElementById('disclaimerOverlay');
  var btn     = document.getElementById('disclaimerAgree');
  var KEY     = 'lsa_disclaimer_accepted';

  // already accepted in this browser session? → skip the popup
  var accepted = false;
  try { accepted = sessionStorage.getItem(KEY) === '1'; } catch (e) {}

  if (accepted) {
    overlay.classList.add('hide');
  } else {
    document.body.classList.add('disclaimer-open');   // lock page scroll
    btn.focus();
  }

  btn.addEventListener('click', function () {
    overlay.classList.add('hide');
    document.body.classList.remove('disclaimer-open');
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
  });
})();

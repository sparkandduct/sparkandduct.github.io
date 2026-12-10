// Bender take-up (deduct) in inches, from the Klein Tools and Gardner Bender hand bender guides.
// Where the two makers disagree (1 in. rigid, 1-1/4 in. EMT) both values are offered.
const TAKEUP = {
  'emt-1/2': 5,
  'emt-3/4': 6,
  'emt-1': 8,
  'emt-1-1/4-klein': 11,
  'emt-1-1/4-gb': 12,
  'rigid-1/2': 6,
  'rigid-3/4': 8,
  'rigid-1-klein': 11,
  'rigid-1-gb': 12,
};

// Inches as a whole number and a fraction to the nearest 1/16, e.g. 5 5/8 in.
function inches(n) {
  if (!Number.isFinite(n)) return fmt(NaN);
  let whole = Math.floor(n);
  let top = Math.round((n - whole) * 16);
  let bottom = 16;
  if (top === 16) { whole += 1; top = 0; }
  while (top > 0 && top % 2 === 0) { top /= 2; bottom /= 2; }
  const parts = [];
  if (whole > 0 || top === 0) parts.push(whole.toLocaleString('en-US'));
  if (top > 0) parts.push(top + '/' + bottom);
  return parts.join(' ') + ' in.';
}

function calculate() {
  const status = $('status');
  const height = num('height');
  const takeup = num('takeup');
  const ids = ['outMark', 'outCheck'];
  if (!(height > 0) || !(takeup >= 0)) {
    ids.forEach((id) => ($(id).textContent = fmt(NaN)));
    clearStatus(status);
    return;
  }
  const mark = height - takeup;
  if (mark < 0) {
    ids.forEach((id) => ($(id).textContent = fmt(NaN)));
    setStatus(status, false, 'A stub shorter than the take-up cannot be made with this bender. The shortest stub is ' + inches(takeup).replace(/\.$/, '') + '.');
    return;
  }
  $('outMark').textContent = inches(mark);
  $('outCheck').textContent = inches(mark + takeup);
  clearStatus(status);
}

$('size').addEventListener('change', () => {
  const v = $('size').value;
  if (v !== 'custom') $('takeup').value = TAKEUP[v];
  calculate();
});
$('takeup').addEventListener('input', () => {
  $('size').value = 'custom';
});
$('calc').addEventListener('input', calculate);
calculate();

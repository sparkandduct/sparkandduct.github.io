// 4 to 20 mA loop scaling: linear, 4 mA = bottom of range, 20 mA = top of range.
const MA_LOW = 4;
const MA_SPAN = 16;
const SHUNT_OHMS = 250;

// Process value for a loop current.
function valueFromMa(ma, lo, hi) {
  return lo + ((ma - MA_LOW) / MA_SPAN) * (hi - lo);
}

// Loop current for a process value.
function maFromValue(v, lo, hi) {
  return MA_LOW + ((v - lo) / (hi - lo)) * MA_SPAN;
}

function calculate() {
  const status = $('status');
  const mode = $('mode').value;
  const lo = num('lo');
  const hi = num('hi');
  const x = num('input');
  const ids = ['outValue', 'outPct', 'outMa', 'outVolts'];
  const blank = () => ids.forEach((id) => ($(id).textContent = fmt(NaN)));
  $('inputLabel').firstChild.textContent = mode === 'ma' ? 'Loop current (mA)' : 'Process value';
  if (!Number.isFinite(lo) || !Number.isFinite(hi) || !Number.isFinite(x)) {
    blank();
    clearStatus(status);
    return;
  }
  if (hi === lo) {
    blank();
    setStatus(status, false, 'The top and bottom of the range must be different numbers.');
    return;
  }
  const ma = mode === 'ma' ? x : maFromValue(x, lo, hi);
  const value = mode === 'ma' ? valueFromMa(x, lo, hi) : x;
  $('outValue').textContent = fmt(value);
  $('outPct').textContent = fmt(((ma - MA_LOW) / MA_SPAN) * 100, 1) + '%';
  $('outMa').textContent = fmt(ma) + ' mA';
  $('outVolts').textContent = fmt((ma / 1000) * SHUNT_OHMS) + ' V';
  if (ma <= 0.05) {
    setStatus(status, false, '0 mA is an open loop, not a 0% reading: a broken wire, a dead supply or a dead transmitter.');
  } else if (ma < MA_LOW) {
    setStatus(status, false, 'Below 4 mA is outside the normal signal. Check the wiring, the supply and the transmitter before trusting it.');
  } else if (ma > 20) {
    setStatus(status, false, 'Above 20 mA is out of range: the process is over the top of the range, or the transmitter is faulty or miswired.');
  } else {
    clearStatus(status);
  }
}

$('calc').addEventListener('input', calculate);
$('mode').addEventListener('change', () => {
  $('input').value = $('mode').value === 'ma' ? '12' : '50';
  calculate();
});
calculate();

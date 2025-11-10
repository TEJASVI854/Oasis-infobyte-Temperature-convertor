// script.js - temperature conversion logic
// Save as script.js and include in HTML (already linked in index.html)

(() => {
  const cInput = document.getElementById('celsius');
  const fInput = document.getElementById('fahrenheit');
  const kInput = document.getElementById('kelvin');
  const resetBtn = document.getElementById('resetBtn');
  const roundBtn = document.getElementById('roundBtn');
  const precisionLabel = document.getElementById('precisionLabel');

  // Prevent circular updates
  let isUpdating = false;
  // precision state: null => full precision, otherwise number of decimals
  let precision = 2;
  precisionLabel.textContent = String(precision);

  // helper: format number with optional rounding
  function fmt(n) {
    if (!isFinite(n)) return '';
    if (precision === null) {
      // show up to 12 significant digits but trim trailing zeros
      return Number(n).toString();
    }
    return Number(n).toFixed(precision);
  }

  // conversion functions
  function cToF(c) { return (c * 9/5) + 32; }
  function cToK(c) { return Number(c) + 273.15; }
  function fToC(f) { return (f - 32) * 5/9; }
  function kToC(k) { return Number(k) - 273.15; }

  // main update function: source is 'c', 'f', or 'k'
  function updateFrom(source) {
    if (isUpdating) return;
    isUpdating = true;

    const cVal = cInput.value.trim();
    const fVal = fInput.value.trim();
    const kVal = kInput.value.trim();

    try {
      if (source === 'c') {
        if (cVal === '') {
          fInput.value = '';
          kInput.value = '';
        } else {
          const c = Number(cVal);
          if (isNaN(c)) throw new Error('Invalid number');
          fInput.value = fmt(cToF(c));
          kInput.value = fmt(cToK(c));
        }
      } else if (source === 'f') {
        if (fVal === '') {
          cInput.value = '';
          kInput.value = '';
        } else {
          const f = Number(fVal);
          if (isNaN(f)) throw new Error('Invalid number');
          const c = fToC(f);
          cInput.value = fmt(c);
          kInput.value = fmt(cToK(c));
        }
      } else if (source === 'k') {
        if (kVal === '') {
          cInput.value = '';
          fInput.value = '';
        } else {
          const k = Number(kVal);
          if (isNaN(k)) throw new Error('Invalid number');
          const c = kToC(k);
          cInput.value = fmt(c);
          fInput.value = fmt(cToF(c));
        }
      }
    } finally {
      // release lock
      isUpdating = false;
    }
  }

  // Event listeners: input events for live conversion
  cInput.addEventListener('input', () => updateFrom('c'));
  fInput.addEventListener('input', () => updateFrom('f'));
  kInput.addEventListener('input', () => updateFrom('k'));

  // Reset button behaviour
  resetBtn.addEventListener('click', () => {
    cInput.value = '';
    fInput.value = '';
    kInput.value = '';
    cInput.focus();
  });

  // Toggle rounding: null => full precision; else 2 decimals (toggle)
  roundBtn.addEventListener('click', () => {
    if (precision === null) {
      precision = 2;
    } else {
      precision = null;
    }
    precisionLabel.textContent = precision === null ? 'full' : String(precision);
    // re-run a conversion to apply new format if fields have values
    if (cInput.value.trim() !== '') updateFrom('c');
    else if (fInput.value.trim() !== '') updateFrom('f');
    else if (kInput.value.trim() !== '') updateFrom('k');
  });

  // Optional: convert on page load if there's initial values in HTML
  if (cInput.value) updateFrom('c');
  else if (fInput.value) updateFrom('f');
  else if (kInput.value) updateFrom('k');

})();
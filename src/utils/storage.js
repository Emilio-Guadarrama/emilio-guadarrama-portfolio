// localStorage and sessionStorage throw when the visitor blocks site data.
// These fall back to "nothing stored", so the site still works without memory.
export function readStored(area, key) {
  try { return window[area].getItem(key) } catch { return null }
}

export function writeStored(area, key, value) {
  try { window[area].setItem(key, value) } catch { /* storage blocked */ }
}

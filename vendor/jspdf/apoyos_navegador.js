// Sustitutos mínimos de las dependencias de jsPDF que no hacen falta empaquetar (ver herramientas/jspdf_navegador.mjs).
// _typeof y _slicedToArray hacen lo mismo que los ayudantes de @babel/runtime (MIT); decode (fast-png) no se usa:
// CADreel solo añade imágenes JPEG al PDF.

export function _typeof(o) {
  return typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol'
    ? typeof o
    : o && typeof Symbol === 'function' && o.constructor === Symbol && o !== Symbol.prototype ? 'symbol' : typeof o;
}

export function _slicedToArray(arr, i) {
  if (Array.isArray(arr)) return i === undefined ? arr : arr.slice(0, i);
  if (arr != null && typeof Symbol !== 'undefined' && arr[Symbol.iterator]) {
    const out = [];
    for (const x of arr) { if (i !== undefined && out.length >= i) break; out.push(x); }
    return out;
  }
  throw new TypeError('Invalid attempt to destructure non-iterable instance.');
}

export function decode() {
  throw new Error('PNG no disponible en esta copia de jsPDF: usa imágenes JPEG');
}

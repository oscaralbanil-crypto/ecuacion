(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Moneda = factory();
})(typeof self !== "undefined" ? self : globalThis, function () {
  const areaTotal = (r, h) => 2 * Math.PI * r * r + 2 * Math.PI * r * h; // cm²
  const volumen = (r, h) => Math.PI * r * r * h; // cm³

  // cv = material + mano de obra + energía + empaque
  const costoVariable = (p) =>
    volumen(p.r, p.h) * p.d * p.pm + p.mo + p.en + p.empaque;

  const costoTotal = (x, p) => p.cf + costoVariable(p) * x; // C(x) = CF + cv·x
  const ingreso = (x, p) => p.pv * x;
  const utilidad = (x, p) => ingreso(x, p) - costoTotal(x, p);

  const equilibrio = (p) => {
    const margen = p.pv - costoVariable(p);
    return margen > 0 ? Math.ceil(p.cf / margen) : Infinity;
  };

  return { areaTotal, volumen, costoVariable, costoTotal, ingreso, utilidad, equilibrio };
});

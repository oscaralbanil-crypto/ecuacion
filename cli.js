const M = require("./moneda");

const base = {
  r: 1.5,        // radio (cm)
  h: 0.3,        // espesor (cm)
  d: 8.8,        // densidad bronce (g/cm³)
  pm: 30,        // precio material (COP/g)
  mo: 150,       // mano de obra (COP/moneda)
  en: 80,        // energía (COP/moneda)
  pv: 5000,      // precio de venta (COP)
  cf: 8500000,   // gastos fijos mensuales (COP)
};

const x = 3000; // monedas por mes
const opciones = [
  { nombre: "A - Estuche de metacrilato", empaque: 900 },
  { nombre: "B - Blíster cartón + PET", empaque: 350 },
];

console.log("Área total:", M.areaTotal(base.r, base.h).toFixed(2), "cm²\n");

for (const o of opciones) {
  const p = { ...base, empaque: o.empaque };
  console.log(o.nombre);
  console.log("  Costo variable unitario:", M.costoVariable(p).toFixed(0));
  console.log(`  C(${x}):`, M.costoTotal(x, p).toFixed(0));
  console.log("  Utilidad:", M.utilidad(x, p).toFixed(0));
  console.log("  Punto de equilibrio:", M.equilibrio(p), "monedas\n");
}

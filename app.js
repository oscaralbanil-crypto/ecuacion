const $ = (id) => document.getElementById(id);
const num = (id) => parseFloat($(id).value) || 0;
const fmt = (v) => Math.round(v).toLocaleString("es-CO");

function params(empaqueId) {
  return {
    r: num("r"), h: num("h"), d: num("d"), pm: num("pm"),
    mo: num("mo"), en: num("en"), pv: num("pv"), cf: num("cf"),
    empaque: num(empaqueId),
  };
}

function graficar(A, B, xmax) {
  const c = $("grafica"), g = c.getContext("2d"), W = c.width, H = c.height;
  g.clearRect(0, 0, W, H);
  const ymax = Math.max(Moneda.costoTotal(xmax, A), Moneda.costoTotal(xmax, B), Moneda.ingreso(xmax, A)) * 1.05;
  const X = (x) => 40 + (x / xmax) * (W - 50);
  const Y = (y) => H - 25 - (y / ymax) * (H - 40);

  g.strokeStyle = "#999";
  g.beginPath(); g.moveTo(40, 10); g.lineTo(40, H - 25); g.lineTo(W - 10, H - 25); g.stroke();

  const linea = (fn, color, dash = []) => {
    g.strokeStyle = color; g.setLineDash(dash); g.lineWidth = 2;
    g.beginPath(); g.moveTo(X(0), Y(fn(0))); g.lineTo(X(xmax), Y(fn(xmax))); g.stroke();
  };
  linea((x) => Moneda.costoTotal(x, A), "#2a6f97");
  linea((x) => Moneda.costoTotal(x, B), "#b8860b");
  linea((x) => Moneda.ingreso(x, A), "#333", [6, 4]);
  g.setLineDash([]);

  g.fillStyle = "#333"; g.font = "13px system-ui";
  g.fillText("C(x) A (azul)", 50, 20);
  g.fillText("C(x) B (dorado)", 150, 20);
  g.fillText("Ingreso (discontinua)", 270, 20);
}

function calcular() {
  const A = params("ea"), B = params("eb"), x = num("x");
  $("xv").textContent = fmt(x);

  const fila = (t, p) =>
    `<p><b>${t}</b>: cv = $${fmt(Moneda.costoVariable(p))} · C(${fmt(x)}) = $${fmt(Moneda.costoTotal(x, p))}
     · utilidad = $${fmt(Moneda.utilidad(x, p))} · equilibrio = ${fmt(Moneda.equilibrio(p))} monedas</p>`;

  const mejor = Moneda.utilidad(x, B) > Moneda.utilidad(x, A) ? "B (blíster)" : "A (metacrilato)";

  $("resultado").innerHTML =
    `<p>Área total: <b>${Moneda.areaTotal(A.r, A.h).toFixed(2)} cm²</b> · Volumen: ${Moneda.volumen(A.r, A.h).toFixed(2)} cm³</p>` +
    fila("Opción A", A) + fila("Opción B", B) +
    `<p>Opción más rentable: <b>${mejor}</b></p>`;

  graficar(A, B, Math.max(10000, x));
}

document.querySelectorAll("input").forEach((i) => i.addEventListener("input", calcular));
calcular();

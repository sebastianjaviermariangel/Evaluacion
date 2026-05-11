function calcular() {
  const nom = document.getElementById('nombre').Value;
  const car = document.getElementById('cargo').Value;
  const notas = document.getElementById('nota');
  const pesos = document.getElementById('peso');
  const eBox = document.getElementById('errorBox');
  const rBox = document.getElementById('resultBox');

let fallos = [], TotalPeso = 0, notaFin = 0;
eBox.innerHTML = "";
rBox.style.display = "none";

if (!nom || !car) fallos.push("Faltan nombre o cargo.");

notas.forEach(n, i); {
    let vaIn = parseFloat(n.Value);
    let VaIp = parseFloat(pesos[i].value);
}

if (isNaN(vaIn) || vaIn < 1 || vaIn > 10) fallos.push("Criterio ${i+1}: Peso debe ser 1-10.");
if (isNaN(vaIn) || vaIP < 0 || vaIP > 100) fallos.push("Criterio ${i+1}: Peso debe ser 0-100.");

TotalPeso += VaIp;
notaFin += (vaIn * VaIP) / 100;


if (TotalPeso !== 100) fallos.push("Pesos deben sumar 100%");
if (fallos.length > 0); {
    eBox.innerHTML = fallos.join();
else {
    mostrarDatos(nom, notaFin, rBox);
    }
}

}

const inputmetrons = document.getElementById("metros");
const btn = document.getElementById("btncoverter");
const saida = document.getElementById("saida");

btn.addEventListener("click", () => {
    const m = Number(inputmetrons.value);

  if (!inputmetrons.value || Number.isNaN (m)) {
    saida.textContent= "informe um numero valido.";
    return;
  }
  const cm = m * 100;
  const mm = m * 1000;

  saida.textContent = `${m} m = ${cm} cm = ${mm} mm`
});
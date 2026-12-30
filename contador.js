const estreno = new Date("2027-12-17T00:00:00-03:00");

function actualizar() {
  const falta = Math.max(0, estreno - new Date());
  const dias = Math.floor(falta / 86400000);
  document.getElementById("dias").textContent = dias;
}

function actualizar() {
  const t = Math.max(0, Math.floor((estreno - new Date()) / 1000));
  const poner = (id, n) => document.getElementById(id).textContent = String(n).padStart(2, "0");

  poner("dias", Math.floor(t / 86400));
  poner("horas", Math.floor(t / 3600) % 24);
  poner("minutos", Math.floor(t / 60) % 60);
  poner("segundos", t % 60);
}
setInterval(actualizar, 1000);
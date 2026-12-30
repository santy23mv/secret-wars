const estreno = new Date("2027-12-17T00:00:00-03:00");

function actualizar() {
  const falta = estreno - new Date(); // en milisegundos

  if (falta <= 0) {
    document.getElementById("contador").hidden = true;
    document.getElementById("final").hidden = false;
    return;
  }

  const total = Math.floor(falta / 1000); // en segundos
  mostrar("dias", Math.floor(total / 86400));
  mostrar("horas", Math.floor(total / 3600) % 24);
  mostrar("minutos", Math.floor(total / 60) % 60);
  mostrar("segundos", total % 60);
}

function mostrar(id, numero) {
  document.getElementById(id).textContent = String(numero).padStart(2, "0");
}

actualizar();
setInterval(actualizar, 1000);

const entrada = document.getElementById("entrada");

entrada.addEventListener("click", () => {
  entrada.classList.add("oculta");
  document.body.classList.add("adentro");
});
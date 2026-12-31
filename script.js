const estreno = new Date("2027-12-17T00:00:00-03:00");

function actualizar() {
  const falta = estreno - new Date();

  if (falta <= 0) {
    document.getElementById("contador").hidden = true;
    document.getElementById("final").hidden = false;
    return;
  }

  const total = Math.floor(falta / 1000);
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

// ---------- Audio en bucle ----------
const botonSonido = document.getElementById("sonido");
let audio, volumen;

entrada.addEventListener("click", async () => {
  // El audio se crea dentro del toque, si no el navegador lo bloquea
  audio = new AudioContext();
  volumen = audio.createGain();
  volumen.gain.value = 0.8;
  volumen.connect(audio.destination);

  const respuesta = await fetch("assets/tictac.wav");
  const bucle = audio.createBufferSource();
  bucle.buffer = await audio.decodeAudioData(await respuesta.arrayBuffer());
  bucle.loop = true;
  bucle.connect(volumen);
  bucle.start();
  botonSonido.hidden = false;
}, { once: true });

botonSonido.addEventListener("click", () => {
  const silenciado = volumen.gain.value === 0;
  volumen.gain.value = silenciado ? 0.8 : 0;
  botonSonido.textContent = silenciado ? "🔊" : "🔇";
});

// ---------- Partículas verdes ----------
const lienzo = document.getElementById("particulas");
const pincel = lienzo.getContext("2d");

function ajustarLienzo() {
  lienzo.width = innerWidth;
  lienzo.height = innerHeight;
}
ajustarLienzo();
addEventListener("resize", ajustarLienzo);

const particulas = Array.from({ length: 60 }, () => ({
  x: Math.random(),
  y: Math.random(),
  radio: Math.random() * 2 + 0.5,
  velocidad: Math.random() * 0.0008 + 0.0002,
}));

function animar() {
  pincel.clearRect(0, 0, lienzo.width, lienzo.height);
  pincel.fillStyle = "rgba(77, 255, 106, 0.7)";
  for (const p of particulas) {
    p.y -= p.velocidad;
    if (p.y < 0) p.y = 1; // vuelve a salir por abajo
    pincel.beginPath();
    pincel.arc(p.x * lienzo.width, p.y * lienzo.height, p.radio, 0, Math.PI * 2);
    pincel.fill();
  }
  requestAnimationFrame(animar);
}
animar();
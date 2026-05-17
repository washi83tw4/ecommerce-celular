const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

let tempoRestante = {
  dias: 1,
  horas: 10,
  minutos: 14,
  segundos: 43
};

function atualizarContador() {
  if (!daysElement) return;

  tempoRestante.segundos--;

  if (tempoRestante.segundos < 0) {
    tempoRestante.segundos = 59;
    tempoRestante.minutos--;
  }

  if (tempoRestante.minutos < 0) {
    tempoRestante.minutos = 59;
    tempoRestante.horas--;
  }

  if (tempoRestante.horas < 0) {
    tempoRestante.horas = 23;
    tempoRestante.dias--;
  }

  if (tempoRestante.dias < 0) {
    tempoRestante = {
      dias: 1,
      horas: 10,
      minutos: 14,
      segundos: 43
    };
  }

  daysElement.textContent = String(tempoRestante.dias).padStart(2, "0");
  hoursElement.textContent = String(tempoRestante.horas).padStart(2, "0");
  minutesElement.textContent = String(tempoRestante.minutos).padStart(2, "0");
  secondsElement.textContent = String(tempoRestante.segundos).padStart(2, "0");
}

setInterval(atualizarContador, 1000);
let tempo = 0;
let intervalo = null;

const display = document.getElementById("display");
const inputTempo = document.getElementById("inputTempo");

function atualizarDisplay() {
    display.textContent = tempo;
}

function iniciar() {
    if (intervalo !== null) return;

    if (tempo === 0) {
        tempo = Number(inputTempo.value);
        if (tempo <= 0) return;
    }

    atualizarDisplay();

    intervalo = setInterval(() => {
        if (tempo > 0) {
            tempo--;
            atualizarDisplay();
        } else {
            clearInterval(intervalo);
            intervalo = null;
        }
    }, 1000);
}

function pausar() {
    clearInterval(intervalo);
    intervalo = null;
}

function reiniciar() {
    pausar();
    tempo = 0;
    atualizarDisplay();
    inputTempo.value = "";
}

function mais30() {
    tempo += 30;
    atualizarDisplay();
}

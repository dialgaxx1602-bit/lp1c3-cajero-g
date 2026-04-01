
let saldo = 1;
let oculto = true;

const balanceText = document.getElementById('balance-text');
const toggleBtn = document.getElementById('toggle-btn');
const amountInput = document.getElementById('amount-input');
const messageDisplay = document.getElementById('message');

function actualizarPantalla() {
    if (oculto) {
        balanceText.innerText = "";
    } else {
        balanceText.innerText = `S/${saldo}`;
    }
}
toggleBtn.addEventListener('click', () => {
    oculto = !oculto;
    actualizarPantalla();
    toggleBtn.innerText = oculto ? "Mostrar" : "Ocultar";
});
function depositar() {
    const monto = parseFloat(amountInput.value);
    if (monto > 0) {
        saldo += monto;
        actualizarMensaje(`Has depositado S/${monto}`, "green");
        actualizarPantalla();
    } else {
        actualizarMensaje("Ingresa un monto valido", "red");
    }
    amountInput.value = "";
}


function retirar() {
    const monto = parseFloat(amountInput.value);
    if (monto > 0 && monto <= saldo) {
        saldo -= monto;
        actualizarMensaje(`Has retirado S/${monto}`, "green");
        actualizarPantalla();
    } else {
        actualizarMensaje("Saldo insuficiente", "red");
    }
    amountInput.value = "";
}

function actualizarMensaje(texto, color) {
    messageDisplay.innerText = texto;
    messageDisplay.style.color = color;
}
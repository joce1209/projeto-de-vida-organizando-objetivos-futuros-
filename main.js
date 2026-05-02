// trocar abas
function trocarAba(id) {
    document.querySelectorAll(".conteudo").forEach(div => {
        div.classList.remove("ativo");
    });

    document.getElementById(id).classList.add("ativo");
}

// contador (defina a data aqui)
const dataFinal = new Date("2026-01-01 00:00:00").getTime();

function atualizarContador() {
    const agora = new Date().getTime();
    const diferenca = dataFinal - agora;

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
    const segundos = Math.floor((diferenca / 1000) % 60);

    document.getElementById("dias").innerText = dias;
    document.getElementById("horas").innerText = horas;
    document.getElementById("min").innerText = minutos;
    document.getElementById("seg").innerText = segundos;
}

setInterval(atualizarContador, 1000);
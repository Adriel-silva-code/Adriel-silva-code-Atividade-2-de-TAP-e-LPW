function house() {
    let preco = Number(document.getElementById("valor15min").value);
    let tempo = Number(document.getElementById("tempoUso").value);

    let minutos = Math.ceil(tempo / 15);
    let valorPagar = minutos * preco;

    document.getElementById("valorPagar").innerText = "Valor a ser pago: R$ " + valorPagar.toFixed(2);
}
let botao = document.getElementById("botao");
botao.addEventListener("click", house);
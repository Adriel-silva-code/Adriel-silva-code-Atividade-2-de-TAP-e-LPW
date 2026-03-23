function calcular() {
    let medicamento = document.getElementById("medicamento").value;
    let preco = Number(document.getElementById("preco").value);

    let valorTotal = preco * 2;
    let desconto = valorTotal - Math.floor(valorTotal); 
    let valorPromocao = valorTotal - desconto;

    document.getElementById("descricao").innerText = "Promoção: " + medicamento;
    document.getElementById("valorPromocao").textContent = "Valor na promoção: R$ " + valorPromocao.toFixed(2);
}
let botao = document.getElementById("botao");
botao.addEventListener("click", calcular);
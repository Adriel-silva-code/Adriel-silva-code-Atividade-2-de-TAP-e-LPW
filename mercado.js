function promocao() {

let descricao = document.getElementById("inputProduto").value;
let preco = Number(document.getElementById("inputPreco").value);

let desconto = preco * 0.5;
let precoFinal = preco - desconto;

document.getElementById("outProduto").textContent = "Produto: " + descricao;
document.getElementById("outPreco").textContent = "Preço original: R$ " + preco.toFixed(2);
document.getElementById("outDesconto").textContent = "Desconto: R$ " + desconto.toFixed(2);
document.getElementById("outPrecoFinal").textContent = "Preço com desconto: R$ " + precoFinal.toFixed(2);
}

let botao = document.getElementById("botao");
botao.addEventListener("click", promocao);
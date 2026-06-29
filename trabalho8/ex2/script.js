// Função chamada toda vez que o valor do campo select é alterado
function mostrarEstado() {
  // Obtém o elemento select pelo seu id
  var select = document.getElementById("estado");

  // Lê o valor (sigla) da opção atualmente selecionada
  var valorSelecionado = select.value;

  // Obtém o parágrafo onde o resultado será exibido
  var paragrafo = document.getElementById("resultado");

  // Atualiza o conteúdo do parágrafo com a sigla selecionada
  paragrafo.textContent = "Você selecionou: " + valorSelecionado;
}

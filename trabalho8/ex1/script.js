// Função responsável por adicionar um novo item à lista ordenada
function adicionarItem() {
  // Obtém o campo de texto pelo seu id
  var campo = document.getElementById("interesse");

  // Lê o valor digitado pelo usuário e remove espaços extras
  var texto = campo.value.trim();

  // Verifica se o campo não está vazio antes de adicionar
  if (texto === "") {
    alert("Por favor, digite um interesse.");
    return;
  }

  // Obtém o elemento da lista ordenada pelo seu id
  var lista = document.getElementById("lista");

  // Cria um novo elemento <li> para representar o item
  var novoItem = document.createElement("li");

  // Define o texto do novo item com o valor digitado pelo usuário
  novoItem.textContent = texto;

  // Adiciona um evento de clique ao item para permitir sua remoção
  // Ao clicar no item, a função removerItem é chamada passando o próprio elemento
  novoItem.onclick = function() {
    removerItem(this);
  };

  // Insere o novo <li> como último filho da lista <ol>
  lista.appendChild(novoItem);

  // Limpa o campo de texto após adicionar o item
  campo.value = "";

  // Retorna o foco ao campo para facilitar a inserção de novos itens
  campo.focus();
}

// Função responsável por remover um item da lista ao ser clicado
function removerItem(item) {
  // Obtém o elemento pai do item (a lista <ol>)
  var lista = item.parentNode;

  // Remove o item clicado da lista
  lista.removeChild(item);
}

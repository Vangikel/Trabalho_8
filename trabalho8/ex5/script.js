// Função chamada ao clicar UMA vez no subtítulo
// Oculta o conteúdo do elemento imediatamente seguinte ao subtítulo
function ocultarConteudo(titulo) {
  // Acessa o elemento irmão seguinte ao subtítulo clicado (o <div> com o conteúdo)
  var conteudo = titulo.nextElementSibling;

  // Adiciona a classe CSS "oculto" que aplica display:none ao elemento
  conteudo.classList.add("oculto");
}

// Função chamada ao clicar DUAS vezes no subtítulo
// Remove a ocultação do conteúdo do elemento seguinte ao subtítulo
function mostrarConteudo(titulo) {
  // Acessa o elemento irmão seguinte ao subtítulo clicado
  var conteudo = titulo.nextElementSibling;

  // Remove a classe CSS "oculto" para tornar o elemento visível novamente
  conteudo.classList.remove("oculto");
}

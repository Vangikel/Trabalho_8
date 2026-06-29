// Função responsável por validar o formulário de cadastro
function validarFormulario() {
  // Variável que controla se o formulário está válido
  var valido = true;

  // Obtém o valor do campo Usuário e remove espaços extras
  var usuario = document.getElementById("usuario").value.trim();

  // Obtém o parágrafo de erro do campo Usuário
  var erroUsuario = document.getElementById("erroUsuario");

  // Verifica se o campo Usuário está vazio
  if (usuario === "") {
    // Exibe a mensagem de erro próxima ao campo
    erroUsuario.textContent = "O usuário deve ser preenchido";
    valido = false;
  } else {
    // Limpa a mensagem de erro caso o campo esteja preenchido
    erroUsuario.textContent = "";
  }

  // Obtém o valor do campo Senha
  var senha = document.getElementById("senha").value.trim();

  // Obtém o parágrafo de erro do campo Senha
  var erroSenha = document.getElementById("erroSenha");

  // Verifica se o campo Senha está vazio
  if (senha === "") {
    erroSenha.textContent = "A senha deve ser preenchida";
    valido = false;
  } else {
    erroSenha.textContent = "";
  }

  // Obtém o valor do campo Email
  var email = document.getElementById("email").value.trim();

  // Obtém o parágrafo de erro do campo Email
  var erroEmail = document.getElementById("erroEmail");

  // Verifica se o campo Email está vazio
  if (email === "") {
    erroEmail.textContent = "O email deve ser preenchido";
    valido = false;
  } else {
    erroEmail.textContent = "";
  }

  // Se todos os campos estão preenchidos, confirma o cadastro
  if (valido) {
    alert("Cadastro realizado com sucesso!");
  }
}

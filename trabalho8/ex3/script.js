// Obtém todas as imagens presentes na galeria
var imagens = document.querySelectorAll("#galeria img");

// Percorre cada imagem e adiciona os eventos de mouse
for (var i = 0; i < imagens.length; i++) {
  // Quando o ponteiro do mouse entra na imagem, adiciona sombra vermelha
  imagens[i].onmouseover = function() {
    this.style.boxShadow = "0 0 12px 6px red";
  };

  // Quando o ponteiro do mouse sai da imagem, remove a sombra
  imagens[i].onmouseout = function() {
    this.style.boxShadow = "none";
  };
}

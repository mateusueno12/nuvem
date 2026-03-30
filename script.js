const statusTexto = document.getElementById("status");

function uploadArquivo() {
  statusTexto.textContent = "Status: Arquivo enviado para a nuvem com sucesso!";
}

function salvarNuvem() {
  statusTexto.textContent = "Status: Dados salvos na nuvem!";
}

function sincronizar() {
  statusTexto.textContent = "Status: Sincronização concluída!";
}

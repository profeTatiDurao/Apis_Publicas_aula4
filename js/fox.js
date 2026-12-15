// 1. Selecionando os elementos do HTML
const btnBuscarFox = document.getElementById('btn-buscar-fox');
const fotoFox = document.getElementById('foto-fox');
const statusFox = document.getElementById('status-fox');


// 2. Função assíncrona para buscar dados na API
async function buscarRaposa() {
  // Feedback visual de carregamento
  statusFox.style.display = 'block';
  statusFox.textContent = 'Procurando uma raposa na floresta...';
  fotoFox.style.display = 'none';

  try {
    // Fazendo a requisição HTTP GET
    const resposta = await fetch('https://randomfox.ca/floof/');
    
    // Convertendo a resposta para JSON
    const dados = await resposta.json();

    
    // Note que aqui a propriedade da foto se chama "image" (diferente da Dog API que era "message")
    fotoFox.src = dados.image;
    fotoFox.style.display = 'block';
    statusFox.style.display = 'none';

   

  } catch (erro) {
    statusFox.textContent = 'Erro ao carregar a raposa. Tente novamente.';
    console.error('Erro na requisição Random Fox:', erro);
  }
}

// 3. Adicionando o evento de clique no botão
btnBuscarFox.addEventListener('click', buscarRaposa);

// 4. Carrega uma raposa automaticamente ao abrir a página
buscarRaposa();

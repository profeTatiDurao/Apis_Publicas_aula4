// 1. Selecionando os elementos do HTML
const btnSortearMeme = document.getElementById('btn-sortear-meme');
const btnCompartilharMeme = document.getElementById('btn-compartilhar-meme');
const fotoMeme = document.getElementById('foto-meme');
const statusMeme = document.getElementById('status-meme');
const nomeMeme = document.getElementById('nome-meme');
const dimensaoMeme = document.getElementById('dimensao-meme');

// Variável para guardar a lista com os 100 memes retornados pela API
let listaDeMemes = [];

// 2. Busca o catálogo de memes uma única vez na API
async function carregarCatalogoMemes() {
  try {
    const resposta = await fetch('https://api.imgflip.com/get_memes');
    const dados = await resposta.json();

    // Estrutura do retorno: { "success": true, "data": { "memes": [ ... ] } }
    if (dados.success) {
      listaDeMemes = dados.data.memes;
      sortearMeme(); // Já exibe o primeiro meme assim que carrega
    }
  } catch (erro) {
    statusMeme.textContent = 'Erro ao carregar os memes da API.';
    console.error('Erro na requisição Imgflip:', erro);
  }
}

// 3. Sorteia um meme aleatório da lista já carregada
function sortearMeme() {
  if (listaDeMemes.length === 0) return;

  // Gera um índice aleatório entre 0 e o tamanho da lista (99)
  const indiceAleatorio = Math.floor(Math.random() * listaDeMemes.length);
  const memeEscolhido = listaDeMemes[indiceAleatorio];

  // Atualiza a imagem e as informações na tela
  fotoMeme.src = memeEscolhido.url;
  fotoMeme.style.display = 'block';
  statusMeme.style.display = 'none';
  btnCompartilharMeme.disabled = false;

  nomeMeme.textContent = memeEscolhido.name;
  dimensaoMeme.textContent = `${memeEscolhido.width} x ${memeEscolhido.height} px`;
}

async function compartilharMeme() {
  const dadosCompartilhamento = {
    title: `Meme: ${nomeMeme.textContent}`,
    text: 'Olha esse meme!',
    url: fotoMeme.src
  };

  try {
    if (navigator.share) {
      await navigator.share(dadosCompartilhamento);
      return;
    }

    await navigator.clipboard.writeText(fotoMeme.src);
    btnCompartilharMeme.textContent = 'Link copiado!';
    setTimeout(() => {
      btnCompartilharMeme.textContent = 'Compartilhar Meme';
    }, 2000);
  } catch (erro) {
    if (erro.name !== 'AbortError') {
      window.prompt('Copie o link do meme:', fotoMeme.src);
    }
  }
}

// 4. Evento de clique e inicialização
btnSortearMeme.addEventListener('click', sortearMeme);
btnCompartilharMeme.addEventListener('click', compartilharMeme);
carregarCatalogoMemes();

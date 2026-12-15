// 1. Selecionando os elementos do HTML
const formBuscaLivros = document.getElementById('form-busca-livros');
const inputTermo = document.getElementById('input-termo');
const statusLivros = document.getElementById('status-livros');
const catalogoLivros = document.getElementById('catalogo-livros');

// 2. Função assíncrona para pesquisar livros por termo
async function buscarLivros(termo) {
  

  try {
    // encodeURIComponent garante que espaços e acentos funcionem na URL
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(termo)}&limit=8`;
    const resposta = await fetch(url);
    const dados = await resposta.json();

    // A lista de livros vem dentro de "dados.docs"
    const listaLivros = dados.docs;

    if (listaLivros.length === 0) {
      statusLivros.textContent = 'Nenhum livro encontrado para esse termo.';
      return;
    }

   

    // 3. Usando .map() para transformar cada livro do array em um bloco HTML
    
      // Monta a URL da capa se o livro tiver um cover_i, senão usa imagem padrão
    // 4. .join('') junta todos os itens do array em uma única string HTML
    

  } catch (erro) {
    statusLivros.textContent = 'Erro ao buscar livros na API. Tente novamente.';
    console.error('Erro na Open Library:', erro);
  }
}

// Evento de envio do formulário


// Faz uma busca inicial automática ao abrir a página


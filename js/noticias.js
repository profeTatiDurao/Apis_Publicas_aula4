// 1. Selecionando os elementos do HTML
const btnNovaNoticia = document.getElementById('btn-nova-noticia');
const dataNoticia = document.getElementById('data-noticia');
const tituloNoticia = document.getElementById('titulo-noticia');
const resumoNoticia = document.getElementById('resumo-noticia');
const fotoNoticia = document.getElementById('foto-noticia');
const statusImgNoticia = document.getElementById('status-img-noticia');
const linkNoticia = document.getElementById('link-noticia');
const siteNoticia = document.getElementById('site-noticia');
// Elemento e textos originais usados pelo botão de tradução.
const btnTraduzirNoticia = document.getElementById('btn-traduzir-noticia');
let tituloOriginal = '';
let resumoOriginal = '';
let noticiaTraduzida = false;

// 2. Função assíncrona para buscar notícias reais
async function buscarNoticia() {
  tituloNoticia.textContent = 'Buscando notícia espacial...';
  resumoNoticia.textContent = '';
  dataNoticia.textContent = 'Aguarde...';
  fotoNoticia.style.display = 'none';
  statusImgNoticia.style.display = 'block';
  linkNoticia.style.display = 'none';
  noticiaTraduzida = false;
  btnTraduzirNoticia.textContent = 'Traduzir notícia';
  btnTraduzirNoticia.disabled = false;

  try {
    // Gera um deslocamento (offset) aleatório entre 0 e 200 para variar as notícias
    const offsetAleatorio = Math.floor(Math.random() * 200);
    const url = `https://api.spaceflightnewsapi.net/v4/articles/?limit=1&offset=${offsetAleatorio}`;

    const resposta = await fetch(url);
    const dados = await resposta.json();

    // A API retorna { count: ..., results: [ { title, summary, image_url, url, news_site, published_at } ] }
    const noticia = dados.results[0];

    // Formatando a data para o padrão brasileiro (DD/MM/AAAA)
    const dataFormatada = new Date(noticia.published_at).toLocaleDateString('pt-BR');

    tituloNoticia.textContent = noticia.title;
    resumoNoticia.textContent = noticia.summary;
    tituloOriginal = noticia.title;
    resumoOriginal = noticia.summary;
    dataNoticia.textContent = `Publicado em ${dataFormatada}`;
    siteNoticia.textContent = noticia.news_site;

    // Exibindo a foto da matéria
    if (noticia.image_url) {
      fotoNoticia.src = noticia.image_url;
      fotoNoticia.style.display = 'block';
      statusImgNoticia.style.display = 'none';
    }

    linkNoticia.href = noticia.url;
    linkNoticia.style.display = 'inline-block';

  } catch (erro) {
    tituloNoticia.textContent = 'Erro ao conectar com a API de notícias.';
    dataNoticia.textContent = 'Falha na requisição';
    console.error('Erro na requisição Spaceflight News:', erro);
  }
}

// Traduz o título e o resumo usando o serviço público MyMemory.
async function traduzirNoticia() {
  if (noticiaTraduzida) {
    tituloNoticia.textContent = tituloOriginal;
    resumoNoticia.textContent = resumoOriginal;
    noticiaTraduzida = false;
    btnTraduzirNoticia.textContent = 'Traduzir notícia';
    return;
  }

  btnTraduzirNoticia.disabled = true;
  btnTraduzirNoticia.textContent = 'Traduzindo...';

  try {
    const traduzirTexto = async (texto) => {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=en|pt-BR`;
      const resposta = await fetch(url);
      const dados = await resposta.json();
      return dados.responseData.translatedText;
    };

    tituloNoticia.textContent = await traduzirTexto(tituloOriginal);
    resumoNoticia.textContent = await traduzirTexto(resumoOriginal);
    noticiaTraduzida = true;
    btnTraduzirNoticia.textContent = 'Ver original';
  } catch (erro) {
    alert('Não foi possível traduzir a notícia. Tente novamente.');
    btnTraduzirNoticia.textContent = 'Traduzir notícia';
    console.error('Erro ao traduzir notícia:', erro);
  } finally {
    btnTraduzirNoticia.disabled = false;
  }
}

// 3. Evento de clique e carregamento inicial
btnNovaNoticia.addEventListener('click', buscarNoticia);
btnTraduzirNoticia.addEventListener('click', traduzirNoticia);
buscarNoticia();

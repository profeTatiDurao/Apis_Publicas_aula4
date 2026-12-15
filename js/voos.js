// 1. Selecionando os elementos do HTML
const btnAtualizarVoos = document.getElementById('btn-atualizar-voos');
const statusVoos = document.getElementById('status-voos');
const painelVoos = document.getElementById('painel-voos');
const totalVoos = document.getElementById('total-voos');

// 2. Função assíncrona para buscar voos ativos no mundo
async function buscarVoos() {


  try {
    // Filtramos pela área aproximada da América do Sul/Brasil (lamin, lomin, lamax, lomax)
    // Isso deixa a resposta muito mais rápida do que baixar o planeta inteiro!
    const url = 'https://opensky-network.org/api/states/all?lamin=-34.0&lomin=-74.0&lamax=5.0&lomax=-34.0';
    const resposta = await fetch(url);
    const dados = await resposta.json();

    // A OpenSky retorna um array de arrays em "dados.states"
    

    // Pegamos apenas os 8 primeiros voos para montar nosso painel

    // 3. Usando .map() para ler as posições fixas de cada voo
    // Na OpenSky: [1] = Código do voo (Callsign), [2] = País de origem, [7] = Altitude (m), [9] = Velocidade (m/s)
    

    // 4. Exibindo todos os cards na tela
    

  } catch (erro) {
    statusVoos.textContent = 'A API OpenSky atingiu o limite temporário de consultas. Aguarde alguns segundos e tente novamente.';
    console.error('Erro na OpenSky:', erro);
  }
}

// Evento de clique e carregamento inicial


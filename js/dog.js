const btnBuscarDog = document.getElementById('btn-buscar-dog')
const fotoDog = document.getElementById('foto-dog')
const statusDog = document.getElementById('status-dog')

async function buscarCachorro() {
    statusDog.style.display = 'block';
    statusDog.textContent = 'Buscando cachorro na API...';
    fotoDog.style.display = 'none';

    try {
        const resposta = await fetch('https://dog.ceo/api/breeds/image/random')

        const dados = await resposta.json()

        fotoDog.src = dados.message;
        fotoDog.style.display = 'block';
        statusDog.style.display = 'none';

    } catch (erro) {
        statusDog.textContent = "Erro ao se conetar, tente novamente"
    }

}

btnBuscarDog.addEventListener("click", buscarCachorro)

buscarCachorro()
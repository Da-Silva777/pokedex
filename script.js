const container = document.getElementById('pokemon-list');

function buscarPokemons(qtd) {
  for (let i = 1; i <= qtd; i++) {
    pegarPokemon(i);
  }
}

function pegarPokemon(id) {
  fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(resposta => resposta.json())
    .then(pokemon => mostrarPokemon(pokemon))
    .catch(erro => console.log('Erro ao buscar Pokémon:', erro));
}

function mostrarPokemon(pokemon) {
  const card = document.createElement('div');
  card.classList.add('pokemon-card');

  card.innerHTML = `
    <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
    <p class="pokemon-name">${pokemon.name}</p>
    <p class="pokemon-id">ID: ${pokemon.id}</p>
    <p class="pokemon-type">Tipo: ${pokemon.types[0].type.name}</p>
  `;

  container.appendChild(card);
}

// Buscar os 25 primeiros pokémons
buscarPokemons(25);
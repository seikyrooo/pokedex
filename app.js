// https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png

const baseImageUrl = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'
const container = document.querySelector('.container');

for (let i = 1; i < 500; i++) {
    const div = document.createElement('div');
    const pokemon = document.createElement('img');
    pokemon.src = `${baseImageUrl}${i}.png`;
    div.appendChild(pokemon);
    container.appendChild(div);
}
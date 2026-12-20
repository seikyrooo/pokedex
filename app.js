const TOTAL = 493; // Generasi 1 sampai 4
const SPRITE_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';
const NAMES_URL = `https://pokeapi.co/api/v2/pokemon-species?limit=${TOTAL}`;

// PokeAPI menulis semua nama dengan huruf kecil dan tanpa tanda baca.
const SPECIAL_NAMES = {
    'nidoran-f': 'Nidoran♀',
    'nidoran-m': 'Nidoran♂',
    'farfetchd': "Farfetch'd",
    'mr-mime': 'Mr. Mime',
    'ho-oh': 'Ho-Oh',
    'mime-jr': 'Mime Jr.',
    'porygon-z': 'Porygon-Z',
};

const grid = document.querySelector('main');
const search = document.querySelector('#search');
const count = document.querySelector('#count');

function createCard(id) {
    const card = document.createElement('figure');
    const number = document.createElement('span');
    const sprite = document.createElement('img');
    const name = document.createElement('figcaption');

    number.textContent = `#${String(id).padStart(3, '0')}`;
    sprite.loading = 'lazy';
    sprite.width = 96;
    sprite.height = 96;
    sprite.alt = '';
    sprite.src = `${SPRITE_URL}/${id}.png`;

    card.append(number, sprite, name);
    return card;
}

// Supaya "#025", "mr mime", dan "farfetchd" tetap ketemu.
function simplify(text) {
    return text.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function filterCards() {
    const query = simplify(search.value);
    let visible = 0;
    for (const card of cards) {
        card.hidden = !simplify(card.textContent).includes(query);
        if (!card.hidden) visible++;
    }
    count.textContent = visible ? `${visible} Pokémon` : 'Tidak ada yang cocok';
}

async function loadNames() {
    const response = await fetch(NAMES_URL);
    if (!response.ok) throw new Error(`PokeAPI menjawab ${response.status}`);
    const { results } = await response.json();
    results.forEach(({ name }, i) => {
        cards[i].querySelector('figcaption').textContent =
            SPECIAL_NAMES[name] ?? name[0].toUpperCase() + name.slice(1);
    });
}

const cards = Array.from({ length: TOTAL }, (_, i) => createCard(i + 1));
grid.append(...cards);
filterCards();
search.addEventListener('input', filterCards);

loadNames().then(filterCards, (error) => {
    console.error(error);
    count.textContent = 'Nama gagal dimuat, cari lewat nomor';
});

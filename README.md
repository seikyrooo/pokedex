# Pokédex

Latihan DOM JavaScript: 493 Pokémon dari Generasi 1 sampai 4, bisa dicari lewat nama atau nomor. Gambar dan namanya diambil langsung dari [PokeAPI](https://pokeapi.co), jadi butuh koneksi internet.

Buka `index.html` langsung di browser, atau jalankan lewat Docker:

```sh
docker build -t pokedex .
docker run -d --name pokedex -p 8082:80 pokedex
```

Halamannya ada di http://localhost:8082.

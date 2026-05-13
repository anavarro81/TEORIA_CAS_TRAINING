# Componente PokeApi

```js
import { useState, useEffect } from "react";

export default function RandomPokemons() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemons = async () => {
      const ids = Array.from({ length: 10 }, () => Math.floor(Math.random() * 151) + 1);

      const results = await Promise.all(
        ids.map((id) => fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((r) => r.json()))
      );

      setPokemons(results);
      setLoading(false);
    };

    fetchPokemons();
  }, []);

  if (loading) return <p>Cargando...</p>;

  return (
    <div>
      <h2>10 Pokémon Aleatorios</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {pokemons.map((pokemon) => (
          <div key={pokemon.id} style={{ textAlign: "center" }}>
            <img src={pokemon.sprites.front_default} alt={pokemon.name} />
            <p>{pokemon.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function PokemonList() {
  const [pokemon, setPokemon] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then((data) => {
        setPokemon(data.results);
      });
  }, []);

  return (
    <div>
      <h2>Lista de Pokémon</h2>

      {pokemon.map((p, index) => (
        <div key={index}>
          <Link to={`/pokemon/${index + 1}`}>{p.name}</Link>
        </div>
      ))}
    </div>
  );
}

export default PokemonList;

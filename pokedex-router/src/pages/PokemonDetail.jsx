import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function PokemonDetail() {
  const { id } = useParams();

  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPokemon(data);
      });
  }, [id]);

  if (!pokemon) return <p>Cargando...</p>;

  return (
    <div>
      <h2>{pokemon.name}</h2>

      <img src={pokemon.sprites.front_default} />

      <p>Altura: {pokemon.height}</p>
      <p>Peso: {pokemon.weight}</p>
    </div>
  );
}

export default PokemonDetail;

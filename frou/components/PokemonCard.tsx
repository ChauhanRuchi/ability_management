'use client';

import Image from 'next/image';
import PokemonTable from './PokemonTable';

interface PokemonProps {
  name: string;
  image: string;
  abilities: any[];
}

export default function PokemonCard({
  name,
  image,
  abilities,
}: PokemonProps) {
  return (
    <div className="border border-pink-300 rounded-2xl p-8 text-center">

      <h2 className="text-3xl font-bold mb-4">
        {name}
      </h2>

      <div className="border border-pink-200 rounded-xl p-4 w-56 mx-auto">
        <Image
          src={`http://localhost:4000/${image}`}
          width={200}
          height={200}
          alt="Pokemon"
        />

      </div>

      <PokemonTable abilities={abilities} />
    </div>
  );
}

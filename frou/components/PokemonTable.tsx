'use client';

interface Ability {
  ability: string;
  type: string;
  damage: number;
}

interface Props {
  abilities: Ability[];
}

export default function PokemonTable({ abilities }: Props) {
  return (
    <table className="w-full mt-6 border-t text-center">
      <thead>
        <tr className="border-b font-semibold">
          <th className="py-2">Ability</th>
          <th>Type</th>
          <th>Damage</th>
        </tr>
      </thead>

      <tbody>
        {abilities.map((a, index) => (
          <tr key={index} className="border-b">
            <td className="py-2">{a.ability}</td>
            <td>{a.type}</td>
            <td>{a.damage}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

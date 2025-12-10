import type { Character } from "@/features/types/character";

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  const { name, level, race, className } = character;

  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm dark:bg-neutral-900">
      <h2 className="text-xl font-semibold">{name}</h2>
      <p className="text-sm text-gray-500">
        Level {level} • {race} • {className}{" "}
      </p>
    </div>
  );
}

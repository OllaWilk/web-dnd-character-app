import { CharacterCard } from "@/features/components/CharacterCard";
import { Character } from "@/features/types/character";

const mockCharacter: Character = {
  id: "1",
  name: "Lia Shadowstep",
  level: 1,
  className: "Rogue",
  race: "Elf",
  abilityScores: {
    STR: 8,
    DEX: 16,
    CON: 12,
    INT: 14,
    WIS: 10,
    CHA: 13,
  },
};

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold text-red-500">D&D Character App 🚀</h1>
      <CharacterCard character={mockCharacter} />
    </main>
  );
}

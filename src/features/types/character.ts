export type AbilityScoreName = "STR" | "DEX" | "CON" | "INT" | "WIS" | "CHA";

export type AbilityScores = Record<AbilityScoreName, number>;

export interface Character {
  id: string;
  name: string;
  level: number;
  className: string;
  race: string;
  abilityScores: AbilityScores;
}

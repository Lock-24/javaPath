import type { VisualizationScenario } from "@/types";
import { VISUALIZATIONS_PART_1 } from "./part1";
import { VISUALIZATIONS_PART_2 } from "./part2";

export const ALL_VISUALIZATIONS: VisualizationScenario[] = [
  ...VISUALIZATIONS_PART_1,
  ...VISUALIZATIONS_PART_2,
];

export function getVisualizationById(id: string): VisualizationScenario | undefined {
  return ALL_VISUALIZATIONS.find((v) => v.id === id);
}

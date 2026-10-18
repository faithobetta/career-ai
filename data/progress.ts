
import {
  getCompletedStages as getSupabaseCompletedStages,
  saveCompletedStage,
} from "@/lib/supabase/career";

export function getProgressKey(careerId: string) {
  return `careerAIProgress-${careerId}`;
}

export async function getCompletedStages(
  careerId: string
): Promise<number[]> {
  return getSupabaseCompletedStages(careerId);
}

export async function completeStage(
  careerId: string,
  stageNumber: number
): Promise<void> {
  await saveCompletedStage(careerId, stageNumber);
}

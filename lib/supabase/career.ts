
import { createClient } from "@/lib/supabase/client";

export type LessonProgress = {
  activeSection: number;
  reviewedSections: number[];
};

export async function saveSelectedCareer(careerId: string) {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    throw userError;
  }

  if (!user) {
    throw new Error("Please log in to save your selected career.");
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      selected_career: careerId,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (error) {
    throw error;
  }
}

export async function saveCompletedStage(
  careerId: string,
  stageNumber: number
) {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    throw userError;
  }

  if (!user) {
    throw new Error("Please log in to save your learning progress.");
  }

  const { error } = await supabase
    .from("learning_progress")
    .upsert(
      {
        user_id: user.id,
        career_id: careerId,
        stage_number: stageNumber,
      },
      {
        onConflict: "user_id,career_id,stage_number",
        ignoreDuplicates: true,
      }
    );

  if (error) {
    throw error;
  }
}

export async function getCompletedStages(
  careerId: string
): Promise<number[]> {
  const supabase = createClient();

  let user;

  try {
    const {
      data: { user: authenticatedUser },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      if (userError.name === "AuthSessionMissingError") {
        return [];
      }

      throw userError;
    }

    user = authenticatedUser;
  } catch (error) {
    if (
      error instanceof Error &&
      error.name === "AuthSessionMissingError"
    ) {
      return [];
    }

    throw error;
  }

  if (!user) {
    return [];
  }

  const { data, error } = await supabase
    .from("learning_progress")
    .select("stage_number")
    .eq("user_id", user.id)
    .eq("career_id", careerId);

  if (error) {
    throw error;
  }

  return (data ?? []).map((item) => item.stage_number);
}

export async function saveQuizResult(
  careerId: string,
  stageNumber: number,
  score: number,
  totalQuestions: number,
  answers: {
    question: string;
    selectedAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }[],
  weakTopics: string[]
) {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    throw userError;
  }

  if (!user) {
    throw new Error("Please log in to save your quiz results.");
  }

  const { error } = await supabase
    .from("quiz_results")
    .insert({
      user_id: user.id,
      career_id: careerId,
      stage_number: stageNumber,
      score,
      total_questions: totalQuestions,
      answers,
      weak_topics: weakTopics,
    });

  if (error) {
    throw error;
  }
}

export async function getLessonProgress(
  careerId: string,
  stageNumber: number
): Promise<LessonProgress | null> {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    if (userError.name === "AuthSessionMissingError") {
      return null;
    }

    throw userError;
  }

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("lesson_progress")
    .select("active_section, reviewed_sections")
    .eq("user_id", user.id)
    .eq("career_id", careerId)
    .eq("stage_number", stageNumber)
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!data) {
    return null;
  }

  return {
    activeSection: data.active_section,
    reviewedSections: data.reviewed_sections ?? [],
  };
}

export async function saveLessonProgress(
  careerId: string,
  stageNumber: number,
  activeSection: number,
  reviewedSections: number[]
): Promise<void> {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    throw userError;
  }

  if (!user) {
    throw new Error("Please log in to save your lesson progress.");
  }

  const { error } = await supabase
    .from("lesson_progress")
    .upsert(
      {
        user_id: user.id,
        career_id: careerId,
        stage_number: stageNumber,
        active_section: activeSection,
        reviewed_sections: reviewedSections,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: "user_id,career_id,stage_number",
      }
    );

  if (error) {
    throw error;
  }
}

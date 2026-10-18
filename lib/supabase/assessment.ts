
import { createClient } from "@/lib/supabase/client";

type SaveAssessmentResult = {
  answers: string[];
  recommendedCareers: string[];
};

export async function saveAssessmentResults({
  answers,
  recommendedCareers,
}: SaveAssessmentResult) {
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) {
    throw userError;
  }

  if (!user) {
    throw new Error("Please log in to save your assessment results.");
  }

  const { error } = await supabase.from("assessment_results").insert({
    user_id: user.id,
    answers,
    recommended_careers: recommendedCareers,
  });

  if (error) {
    throw error;
  }
}

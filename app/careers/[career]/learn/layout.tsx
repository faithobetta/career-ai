
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { createClient } from "@/lib/supabase/server";

type LearningLayoutProps = {
  children: ReactNode;
};

export default async function LearningLayout({
  children,
}: LearningLayoutProps) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: assessment, error: assessmentError } =
    await supabase
      .from("assessment_results")
      .select("id")
      .eq("user_id", user.id)
      .limit(1)
      .maybeSingle();

  if (assessmentError) {
    throw new Error(
      "We could not verify your assessment. Please try again later."
    );
  }

  if (!assessment) {
    redirect("/assessment");
  }

  return <>{children}</>;
}

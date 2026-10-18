import { careerCategories } from "@/data/careers";
import { getLessonForStage } from "@/data/lessonHelpers";
import { getCompletedStages } from "@/data/progress";

export type LearningContext = {
  career: {
    id: string;
    name: string;
    overview: string;
    skills: string[];
    responsibilities: string[];
  };
  currentStage: {
    number: number;
    title: string;
  };
  lesson: {
    title: string;
    introduction: string;
    sections: {
      heading: string;
      content: string;
    }[];
  };
  completedStages: number[];
};

export async function getLearningContext(
  careerId: string,
  stageNumber: number
): Promise<LearningContext | null> {
  const career = careerCategories.find(
    (item) => item.id === careerId
  );

  if (!career) {
    return null;
  }

  const lesson = getLessonForStage(careerId, stageNumber);

  if (!lesson) {
    return null;
  }

  const completedStages = await getCompletedStages(careerId);

  return {
    career: {
      id: career.id,
      name: career.name,
      overview: career.overview,
      skills: career.skills,
      responsibilities: career.responsibilities,
    },
    currentStage: {
      number: stageNumber,
      title: career.learning[stageNumber - 1],
    },
    lesson: {
      title: lesson.title,
      introduction: lesson.introduction,
      sections: lesson.sections,
    },
    completedStages,
  };
}
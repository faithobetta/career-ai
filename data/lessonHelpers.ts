
import { careerCategories } from "@/data/careers";
import { lessons } from "@/data/lessons";

type Lesson = {
  title: string;
  introduction: string;
  sections: {
    heading: string;
    content: string;
  }[];
  quiz: {
    question: string;
    options: string[];
    answer: string;
  };
};

export function getLessonForStage(
  careerId: string,
  stageNumber: number
): Lesson | undefined {
  const career = careerCategories.find(
    (item) => item.id === careerId
  );

  if (
    !career ||
    !Number.isInteger(stageNumber) ||
    stageNumber < 1 ||
    stageNumber > career.learning.length
  ) {
    return undefined;
  }

  const existingLesson = lessons[careerId]?.[stageNumber - 1];

  if (existingLesson?.quiz) {
    return existingLesson;
  }

  const title = career.learning[stageNumber - 1];

  const correctAnswer =
    "Practise the skills and apply the concepts you have learned.";

  return {
    title,
    introduction: `Learn about ${title.toLowerCase()} and how it applies to a career in ${career.name}.`,
    sections: [
      {
        heading: "Understand the topic",
        content: `Explore the key concepts involved in ${title.toLowerCase()} and why they matter in ${career.name}.`,
      },
      {
        heading: "Build your knowledge",
        content: `Review the skills and responsibilities associated with ${career.name}, and consider how they relate to this learning stage.`,
      },
      {
        heading: "Put your knowledge into practice",
        content: `Use examples and practical exercises to strengthen your understanding of ${title.toLowerCase()}.`,
      },
    ],
    quiz: {
      question: `What is a good way to develop your understanding of ${title.toLowerCase()}?`,
      options: [
        correctAnswer,
        "Avoid practising the skills involved.",
        "Ignore feedback and stop learning.",
        "Skip the topic without understanding it.",
      ],
      answer: correctAnswer,
    },
  };
}


import OpenAI from "openai";
import { NextResponse } from "next/server";

type Career = {
  id?: string;
  name: string;
  overview?: string;
  skills?: string[];
  responsibilities?: string[];
};

type Stage = {
  number: number;
  title: string;
};

type LessonSection = {
  heading: string;
  content: string;
};

type Lesson = {
  title: string;
  introduction: string;
  sections?: LessonSection[];
  quiz?: {
    question: string;
    options?: string[];
    answer: string;
  }[];
};

type TutorMessage = {
  role: "user" | "tutor" | "assistant";
  content: string;
};

type ActivityType = "simple" | "example" | "practice" | "quiz";

function getLessonContent(lesson: Lesson) {
  const sections = Array.isArray(lesson.sections) ? lesson.sections : [];

  return sections
    .map((section, index) => `${index + 1}. ${section.heading}\n${section.content}`)
    .join("\n\n");
}

function createDemoResponse(
  question: string,
  career: Career,
  currentStage: Stage,
  lesson: Lesson,
  conversation: TutorMessage[],
) {
  const lowerQuestion = question.toLowerCase();
  const sections = Array.isArray(lesson.sections) ? lesson.sections : [];
  const lessonContent = getLessonContent(lesson);

  if (
    lowerQuestion.includes("teach me") ||
    lowerQuestion.includes("start the lesson") ||
    lowerQuestion.includes("teach this lesson") ||
    lowerQuestion.includes("lesson overview") ||
    lowerQuestion.includes("what will i learn")
  ) {
    return `Welcome to your lesson on ${lesson.title}.

Your career pathway: ${career.name}
Stage ${currentStage.number}: ${currentStage.title}

WHAT THIS LESSON IS ABOUT

${lesson.introduction}

LET'S LEARN THE MAIN IDEAS

${lessonContent || "Start by identifying the main concepts in this topic and how they connect to your career."}

HOW TO APPLY YOUR LEARNING

As you study, ask yourself:
1. What does each concept mean?
2. Why is it important in ${career.name}?
3. How could I use this knowledge in a realistic situation?

You can choose one of the Quick Help activities or ask me a question at any time.`;
  }

  if (
    lowerQuestion.includes("beginner") ||
    lowerQuestion.includes("explain simply") ||
    lowerQuestion.includes("don't understand") ||
    lowerQuestion.includes("do not understand") ||
    lowerQuestion.includes("simpler")
  ) {
    return `Let's explain ${lesson.title} in simpler language.

${lesson.introduction}

${sections
  .map((section) => `${section.heading}\n${section.content}`)
  .join("\n\n")}

Try to understand one idea at a time. You can tell me which word or part is confusing, and I will explain it differently.`;
  }

  if (lowerQuestion.includes("example") || lowerQuestion.includes("practical")) {
    const section = sections[0];

    return `Let's connect ${lesson.title} to a practical situation in ${career.name}.

${section ? `${section.heading}\n${section.content}` : lesson.introduction}

Think about a real task in this career. Identify the problem, decide which lesson idea could help, and explain how you would use it.

You can ask for another example or describe how you would handle the situation.`;
  }

  if (
    lowerQuestion.includes("practice") ||
    lowerQuestion.includes("practise") ||
    lowerQuestion.includes("exercise")
  ) {
    const section = sections[0];

    return `Practice exercise: ${lesson.title}

${section ? `${section.heading}\n${section.content}` : lesson.introduction}

Your task:
1. Explain the main idea in your own words.
2. Explain why it matters in ${career.name}.
3. Describe one practical way to use it.

Submit your response in the Practice exercise activity for focused feedback.`;
  }

  if (
    lowerQuestion.includes("quiz") ||
    lowerQuestion.includes("question me") ||
    lowerQuestion.includes("test me")
  ) {
    const firstQuestion = lesson.quiz?.[0];

    return `Let's check your understanding of ${lesson.title}.

${firstQuestion?.question ?? `Explain one important idea from ${lesson.title} and how it could be useful in ${career.name}.`}

Try the Quiz me activity to submit your answer and receive feedback before moving to the next question.`;
  }

  const previousTutorMessage = [...conversation]
    .reverse()
    .find((message) => message.role !== "user");

  if (previousTutorMessage) {
    return `Let's work through your question about ${lesson.title}.

${lesson.introduction}

Key ideas from your lesson:

${lessonContent || lesson.introduction}

Tell me which concept you mean or what part you would like explained in more detail. I will help you work through it step by step.`;
  }

  return `Let's work through your question about ${lesson.title}.

${lesson.introduction}

${lessonContent}

Tell me what you would like to understand better, and we will take it one step at a time.`;
}

function normaliseWords(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2);
}

function createDemoActivityResponse({
  activityType,
  activityTitle,
  activityPrompt,
  learnerAnswer,
  expectedAnswer,
  career,
  lesson,
}: {
  activityType: ActivityType;
  activityTitle: string;
  activityPrompt: string;
  learnerAnswer: string;
  expectedAnswer: string;
  career: Career;
  lesson: Lesson;
}) {
  if (activityType === "simple" || activityType === "example") {
    const sectionContent = getLessonContent(lesson);

    return `Let's continue with ${activityTitle.toLowerCase()}.

You asked or wrote:
"${learnerAnswer}"

Here is some guidance based on your lesson:

${lesson.introduction}

${sectionContent || "Focus on the main ideas introduced in this lesson."}

For ${career.name}, try connecting the concept to a real task or situation. If the explanation is still unclear, ask about one specific word, step, or idea and we can work through it together.`;
  }

  const answerWords = new Set(normaliseWords(learnerAnswer));
  const expectedWords = normaliseWords(expectedAnswer);
  const usefulWords = expectedWords.filter(
    (word) =>
      ![
        "the",
        "and",
        "for",
        "that",
        "with",
        "this",
        "from",
        "your",
        "you",
        "are",
        "can",
        "how",
        "why",
        "what",
        "when",
        "where",
        "their",
        "they",
        "into",
        "about",
        "would",
        "could",
        "should",
        "have",
        "has",
        "was",
        "were",
        "will",
        "been",
        "being",
        "which",
        "than",
        "then",
        "also",
        "such",
      ].includes(word),
  );

  const distinctExpectedWords = [...new Set(usefulWords)];
  const matchedWords = distinctExpectedWords.filter((word) =>
    answerWords.has(word),
  );
  const overlap =
    distinctExpectedWords.length > 0
      ? matchedWords.length / distinctExpectedWords.length
      : 0;

  const hasSubstantialAnswer = learnerAnswer.trim().split(/\s+/).length >= 8;
  const hasRelevantContent = overlap >= 0.2;

  if (hasRelevantContent && hasSubstantialAnswer) {
    return `Thank you for completing the activity.

Your answer includes ideas related to the lesson. To strengthen it further, make sure you explain not only what the concept means but also why it matters and how you could apply it in ${career.name}.

Review the key lesson points below and compare them with your answer:

${expectedAnswer || getLessonContent(lesson)}

This is an automatic demo-mode review based on matching lesson-related words. It is not a full assessment of your understanding.`;
  }

  return `Thank you for attempting the activity.

Your response is a starting point, but it may need more detail or a clearer connection to the lesson. Try explaining the main idea in your own words and adding a practical example from ${career.name}.

Question or task:
${activityPrompt}

Review these lesson points:

${expectedAnswer || getLessonContent(lesson) || lesson.introduction}

Then try again with a little more detail. This is an automatic demo-mode review, so it may not fully recognise every correct answer written in different words.`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      intent,
      activityType,
      activityTitle,
      activityPrompt,
      learnerAnswer,
      expectedAnswer,
      career,
      currentStage,
      lesson,
      completedStages,
      question,
      conversation,
    } = body as {
      intent?: string;
      activityType?: ActivityType;
      activityTitle?: string;
      activityPrompt?: string;
      learnerAnswer?: string;
      expectedAnswer?: string;
      career?: Career;
      currentStage?: Stage;
      lesson?: Lesson;
      completedStages?: number[];
      question?: string;
      conversation?: TutorMessage[];
    };

    if (
      !career?.name ||
      !currentStage?.title ||
      !Number.isInteger(currentStage.number) ||
      !lesson?.title
    ) {
      return NextResponse.json(
        { error: "Missing or invalid lesson information." },
        { status: 400 },
      );
    }

    if (intent === "activity-response") {
      if (
        !["simple", "example", "practice", "quiz"].includes(
          activityType ?? "",
        ) ||
        typeof learnerAnswer !== "string" ||
        !learnerAnswer.trim()
      ) {
        return NextResponse.json(
          { error: "Please enter an answer before continuing." },
          { status: 400 },
        );
      }

      if (process.env.TUTOR_DEMO_MODE === "true") {
        const answer = createDemoActivityResponse({
          activityType: activityType as ActivityType,
          activityTitle: activityTitle ?? "Learning activity",
          activityPrompt: activityPrompt ?? lesson.title,
          learnerAnswer: learnerAnswer.trim(),
          expectedAnswer: expectedAnswer ?? "",
          career,
          lesson,
        });

        return NextResponse.json({
          answer,
          mode: "demo",
        });
      }

      if (!process.env.OPENAI_API_KEY) {
        return NextResponse.json(
          {
            error:
              "Live AI is not configured. Set TUTOR_DEMO_MODE=true to use the free demo tutor.",
          },
          { status: 503 },
        );
      }

      const openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });

      const response = await openai.responses.create({
        model: "gpt-6-luna",
        instructions: `You are CareerAI's supportive career tutor.

Career: ${career.name}
Stage: ${currentStage.number} - ${currentStage.title}
Lesson: ${lesson.title}
Lesson introduction: ${lesson.introduction}
Lesson sections:
${getLessonContent(lesson)}

Activity type: ${activityType}
Activity title: ${activityTitle ?? ""}
Activity prompt: ${activityPrompt ?? ""}
Expected answer or reference notes:
${expectedAnswer ?? ""}

For simple and example activities, respond to the learner's question clearly and directly.
For practice and quiz activities, review the learner's answer fairly. Explain what is relevant, what could be improved, and why. Accept valid answers expressed in different words. Do not claim a formal assessment has been passed. Do not reveal private scoring logic. Keep the response supportive and focused.`,
        input: `Learner response:\n${learnerAnswer.trim()}`,
      });

      return NextResponse.json({
        answer: response.output_text,
        mode: "live",
      });
    }

    if (typeof question !== "string" || !question.trim()) {
      return NextResponse.json(
        { error: "Please enter a question for your tutor." },
        { status: 400 },
      );
    }

    const safeConversation = Array.isArray(conversation)
      ? conversation
          .filter(
            (message) =>
              message &&
              typeof message.content === "string" &&
              ["user", "tutor", "assistant"].includes(message.role),
          )
          .slice(-20)
      : [];

    if (process.env.TUTOR_DEMO_MODE === "true") {
      const answer = createDemoResponse(
        question.trim(),
        career,
        currentStage,
        lesson,
        safeConversation,
      );

      return NextResponse.json({
        answer,
        mode: "demo",
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          error:
            "Live AI is not configured. Set TUTOR_DEMO_MODE=true to use the free demo tutor.",
        },
        { status: 503 },
      );
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completedStageText =
      Array.isArray(completedStages) && completedStages.length > 0
        ? completedStages.join(", ")
        : "No previous stages completed.";

    const conversationText = safeConversation
      .map(
        (message) =>
          `${message.role === "user" ? "Learner" : "AI Tutor"}: ${message.content}`,
      )
      .join("\n\n");

    const response = await openai.responses.create({
      model: "gpt-6-luna",
      instructions: `You are CareerAI's supportive, structured career teacher.

CAREER
Name: ${career.name}
Overview: ${career.overview ?? ""}
Skills: ${(career.skills ?? []).join(", ")}
Responsibilities: ${(career.responsibilities ?? []).join(", ")}

LEARNING PROGRESS
Current stage: ${currentStage.number}
Stage title: ${currentStage.title}
Completed stages: ${completedStageText}

LESSON
Title: ${lesson.title}
Introduction: ${lesson.introduction}
Sections:
${getLessonContent(lesson)}

TEACHING RULES
- Teach from the supplied lesson and career information.
- Assume the learner may be a beginner.
- Explain concepts in clear, accessible language.
- Use examples relevant to the career.
- Break complex ideas into manageable steps.
- When asked to teach, provide a structured explanation.
- When the learner is confused, explain the concept differently.
- Do not invent facts about the supplied lesson.
- Keep the response focused on the learner's question.

PREVIOUS CONVERSATION
${conversationText || "No previous conversation."}`,
      input: question.trim(),
    });

    return NextResponse.json({
      answer: response.output_text,
      mode: "live",
    });
  } catch (error) {
    console.error("AI Tutor error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "The AI Tutor could not respond.",
      },
      { status: 500 },
    );
  }
}

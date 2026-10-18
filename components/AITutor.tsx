
"use client";

import { useState } from "react";

type ActivityType = "simple" | "example" | "practice" | "quiz";

type QuizQuestion = {
  question: string;
  options?: string[];
  answer: string;
};

type Message = {
  role: "user" | "tutor";
  content: string;
};

type AITutorProps = {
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
    quiz?: QuizQuestion[];
  };
  completedStages: number[];
};

type TutorMode = "demo" | "live" | null;

const activityLabels: Record<ActivityType, string> = {
  simple: "Explain simply",
  example: "Give me an example",
  practice: "Practice exercise",
  quiz: "Quiz me",
};

export default function AITutor({
  career,
  currentStage,
  lesson,
  completedStages,
}: AITutorProps) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<TutorMode>(null);

  const [activeActivity, setActiveActivity] =
    useState<ActivityType | null>(null);
  const [activityAnswer, setActivityAnswer] = useState("");
  const [activityFeedback, setActivityFeedback] = useState("");
  const [activityLoading, setActivityLoading] = useState(false);
  const [activityError, setActivityError] = useState("");
  const [activityIndex, setActivityIndex] = useState(0);
  const [activityCompleted, setActivityCompleted] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");

  const sections = lesson.sections ?? [];
  const currentSection = sections[activityIndex % Math.max(sections.length, 1)];
  const quizQuestions = lesson.quiz ?? [];

  const currentQuizQuestion: QuizQuestion | null =
    activeActivity === "quiz" && quizQuestions.length > 0
      ? quizQuestions[activityIndex % quizQuestions.length]
      : activeActivity === "quiz"
        ? {
            question: currentSection
              ? `Explain "${currentSection.heading}" in your own words and describe why it matters in ${career.name}.`
              : `What is one important idea from ${lesson.title}, and how could you use it in ${career.name}?`,
            answer: currentSection
              ? currentSection.content
              : lesson.introduction,
          }
        : null;

  function getActivityPrompt(type: ActivityType, index = 0) {
    const section = sections[index % Math.max(sections.length, 1)];

    if (type === "simple") {
      return `Explain "${lesson.title}" in simple language, as if I am a beginner. Use short steps and a familiar example.`;
    }

    if (type === "example") {
      return `Give me a realistic example of how "${section?.heading ?? lesson.title}" is used in ${career.name}. Explain the situation, what action is taken, and why it matters.`;
    }

    if (type === "practice") {
      return `Practice exercise: ${section ? `Explain "${section.heading}" in your own words, then describe how you would apply it to a realistic task in ${career.name}.` : `Explain one key idea from ${lesson.title} and how you would use it in ${career.name}.`}`;
    }

    return currentQuizQuestion?.question ?? `What have you learned about ${lesson.title}?`;
  }

  function getActivityIntroduction(type: ActivityType, index = 0) {
    const section = sections[index % Math.max(sections.length, 1)];

    if (type === "simple") {
      return [
        `Let's understand ${lesson.title} in simple terms.`,
        "",
        lesson.introduction,
        "",
        ...(section
          ? [
              `First key idea: ${section.heading}`,
              section.content,
              "",
            ]
          : []),
        "Your turn: What part of this explanation would you like help understanding?",
      ].join("\n");
    }

    if (type === "example") {
      return [
        `Let's connect ${lesson.title} to a real situation in ${career.name}.`,
        "",
        section
          ? `Key idea: ${section.heading}\n${section.content}`
          : lesson.introduction,
        "",
        "Imagine you are working in this career and need to apply this knowledge to a task. Think about the problem, the action you would take, and the result you want to achieve.",
        "",
        "Your turn: Describe what you would do in this situation, or ask for another example.",
      ].join("\n");
    }

    if (type === "practice") {
      return [
        `Practice exercise: ${lesson.title}`,
        "",
        section
          ? `Topic: ${section.heading}\n${section.content}`
          : lesson.introduction,
        "",
        "Your task:",
        "1. Explain the main idea in your own words.",
        `2. Explain why it matters in ${career.name}.`,
        "3. Give one practical way to use it.",
        "",
        "Write your answer below. Your tutor will give you feedback.",
      ].join("\n");
    }

    return [
      `Knowledge check: ${lesson.title}`,
      "",
      "Answer the question below in your own words. Your tutor will give you feedback before you continue.",
      "",
      currentQuizQuestion?.question ?? "",
      ...(currentQuizQuestion?.options?.length
        ? ["", "Available options:", ...currentQuizQuestion.options.map((option) => `• ${option}`)]
        : []),
    ].join("\n");
  }

  function startActivity(type: ActivityType) {
    setActiveActivity(type);
    setActivityIndex(0);
    setActivityAnswer("");
    setSelectedOption("");
    setActivityFeedback(getActivityIntroduction(type, 0));
    setActivityError("");
    setActivityCompleted(false);
  }

  async function submitActivity() {
    const answer = (
      selectedOption ||
      activityAnswer
    ).trim();

    if (!answer || !activeActivity || activityLoading) {
      return;
    }

    setActivityLoading(true);
    setActivityError("");
    setActivityFeedback("");

    try {
      const expectedAnswer =
        activeActivity === "quiz"
          ? currentQuizQuestion?.answer ?? lesson.introduction
          : activeActivity === "practice"
            ? [
                lesson.introduction,
                ...sections.map((section) => `${section.heading}: ${section.content}`),
              ].join("\n")
            : "";

      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          intent: "activity-response",
          activityType: activeActivity,
          activityTitle: activityLabels[activeActivity],
          activityPrompt: getActivityPrompt(activeActivity, activityIndex),
          learnerAnswer: answer,
          expectedAnswer,
          career,
          currentStage,
          lesson,
          completedStages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Your tutor could not review this response.");
      }

      setActivityFeedback(data.answer);
      setMode(data.mode ?? mode);
      setActivityCompleted(true);
    } catch (requestError) {
      setActivityError(
        requestError instanceof Error
          ? requestError.message
          : "Your tutor could not review this response.",
      );
    } finally {
      setActivityLoading(false);
    }
  }

  function continueActivity() {
    if (!activeActivity) {
      return;
    }

    if (activeActivity === "simple" || activeActivity === "example") {
      setActivityAnswer("");
      setSelectedOption("");
      setActivityFeedback(
        "You can ask another question in the box below. Your tutor will use the current lesson to help you.",
      );
      setActivityCompleted(false);
      return;
    }

    const nextIndex = activityIndex + 1;
    setActivityIndex(nextIndex);
    setActivityAnswer("");
    setSelectedOption("");
    setActivityError("");
    setActivityCompleted(false);

    if (activeActivity === "quiz" && quizQuestions.length > 0 && nextIndex >= quizQuestions.length) {
      setActivityFeedback(
        "You have reached the end of the quiz questions for this lesson. You can try the quiz again or choose another learning activity.",
      );
      setActivityCompleted(true);
      setActivityIndex(0);
      return;
    }

    setActivityFeedback(getActivityIntroduction(activeActivity, nextIndex));
  }

  async function askTutor(message?: string) {
    const userQuestion = (message ?? question).trim();

    if (!userQuestion || isLoading) {
      return;
    }

    const userMessage: Message = {
      role: "user",
      content: userQuestion,
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setQuestion("");
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          career,
          currentStage,
          lesson,
          completedStages,
          question: userQuestion,
          conversation: messages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The AI Tutor could not respond.");
      }

      if (!data.answer) {
        throw new Error("The tutor returned an empty response.");
      }

      setMode(data.mode ?? null);
      setMessages([
        ...updatedMessages,
        {
          role: "tutor",
          content: data.answer,
        },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The AI Tutor could not respond.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  function clearConversation() {
    setMessages([]);
    setQuestion("");
    setError("");
    setMode(null);
  }

  return (
    <section className="mt-12 overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-sm">
      <div className="border-b border-slate-200 bg-gradient-to-r from-indigo-50 to-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              CareerAI Learning Assistant
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">
              Learn with your AI Tutor
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Learn step by step, explore examples, practise your skills, and ask questions about your lesson.
            </p>
            {mode && (
              <span
                className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  mode === "demo"
                    ? "bg-amber-100 text-amber-800"
                    : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {mode === "demo" ? "Free demo tutor" : "Live AI tutor"}
              </span>
            )}
          </div>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearConversation}
              disabled={isLoading}
              className="self-start rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white disabled:opacity-50"
            >
              Clear chat
            </button>
          )}
        </div>

        <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Current lesson
          </p>
          <p className="mt-1 font-semibold text-slate-900">{lesson.title}</p>
          <p className="mt-2 text-sm text-slate-500">
            {career.name} · Stage {currentStage.number}: {currentStage.title}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {completedStages.length} stages completed
          </p>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="rounded-2xl bg-slate-50 p-5">
          <p className="font-semibold text-slate-900">Quick help</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Choose an activity to open its own answer area and get feedback.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {(
              [
                "simple",
                "example",
                "practice",
                "quiz",
              ] as ActivityType[]
            ).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => startActivity(type)}
                className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                  activeActivity === type
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50"
                }`}
              >
                {activityLabels[type]}
              </button>
            ))}
          </div>
        </div>

        {activeActivity && (
          <div className="mt-6 rounded-2xl border border-indigo-100 bg-white p-5 sm:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-bold text-slate-950">
                {activityLabels[activeActivity]}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setActiveActivity(null);
                  setActivityAnswer("");
                  setSelectedOption("");
                  setActivityFeedback("");
                  setActivityError("");
                  setActivityCompleted(false);
                }}
                className="self-start text-sm font-medium text-slate-500 hover:text-slate-800"
              >
                Close activity
              </button>
            </div>

            {activeActivity === "quiz" && (
              <p className="mt-2 text-sm text-slate-500">
                Question {activityIndex + 1}
                {quizQuestions.length > 0 ? ` of ${quizQuestions.length}` : ""}
              </p>
            )}

            <div className="mt-4 whitespace-pre-wrap leading-7 text-slate-700">
              {getActivityIntroduction(activeActivity, activityIndex)}
            </div>

            {activeActivity === "quiz" && currentQuizQuestion?.options?.length ? (
              <fieldset className="mt-5 space-y-3">
                <legend className="mb-3 text-sm font-semibold text-slate-900">
                  Choose an answer
                </legend>
                {currentQuizQuestion.options.map((option) => (
                  <label
                    key={option}
                    className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3 hover:bg-indigo-50"
                  >
                    <input
                      type="radio"
                      name="careerai-quiz-answer"
                      value={option}
                      checked={selectedOption === option}
                      onChange={() => {
                        setSelectedOption(option);
                        setActivityAnswer("");
                      }}
                      disabled={activityLoading || activityCompleted}
                      className="mt-1"
                    />
                    <span className="text-sm leading-6 text-slate-700">
                      {option}
                    </span>
                  </label>
                ))}
              </fieldset>
            ) : null}

            <label
              htmlFor="activity-answer"
              className="mt-5 block text-sm font-semibold text-slate-900"
            >
              {activeActivity === "simple" || activeActivity === "example"
                ? "Your question or response"
                : "Your answer"}
            </label>

            <textarea
              id="activity-answer"
              value={activityAnswer}
              onChange={(event) => {
                setActivityAnswer(event.target.value);
                setSelectedOption("");
              }}
              placeholder={
                activeActivity === "simple"
                  ? "Which part would you like explained further?"
                  : activeActivity === "example"
                    ? "Ask a question or describe how you would apply this example..."
                    : "Write your answer here..."
              }
              rows={4}
              disabled={activityLoading || activityCompleted}
              className="mt-2 w-full resize-y rounded-xl border border-slate-300 p-4 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-50"
            />

            {activityError && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {activityError}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={submitActivity}
                disabled={
                  activityLoading ||
                  activityCompleted ||
                  !(selectedOption || activityAnswer.trim())
                }
                className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {activityLoading
                  ? "Reviewing your response..."
                  : activeActivity === "simple" || activeActivity === "example"
                    ? "Ask tutor"
                    : "Submit answer"}
              </button>

              <button
                type="button"
                onClick={() => startActivity(activeActivity)}
                disabled={activityLoading}
                className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Start again
              </button>
            </div>

            {activityFeedback && (
              <div
                aria-live="polite"
                className="mt-5 rounded-2xl border border-indigo-100 bg-indigo-50 p-5"
              >
                <p className="font-semibold text-indigo-950">
                  {activityCompleted ? "Tutor feedback" : "Activity guidance"}
                </p>
                <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-700">
                  {activityFeedback}
                </p>

                {activityCompleted && (
                  <button
                    type="button"
                    onClick={continueActivity}
                    className="mt-4 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
                  >
                    {activeActivity === "simple" || activeActivity === "example"
                      ? "Ask another question"
                      : activeActivity === "quiz" &&
                          quizQuestions.length > 0 &&
                          activityIndex + 1 >= quizQuestions.length
                        ? "Finish quiz"
                        : "Next"}
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        <div className="mt-8 border-t border-slate-200 pt-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-bold text-slate-950">
              Ask your tutor
            </h3>
            <p className="text-sm text-slate-500">
              Ask anything about your lesson.
            </p>
          </div>

          {messages.length > 0 && (
            <div
              className="mt-5 max-h-[500px] space-y-4 overflow-y-auto pr-2"
              aria-live="polite"
            >
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={
                    message.role === "user"
                      ? "flex justify-end"
                      : "flex justify-start"
                  }
                >
                  <div
                    className={
                      message.role === "user"
                        ? "max-w-[90%] rounded-2xl rounded-br-md bg-indigo-600 p-4 text-white sm:max-w-[85%]"
                        : "max-w-[95%] rounded-2xl rounded-bl-md bg-slate-100 p-4 text-slate-800 sm:max-w-[90%]"
                    }
                  >
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider opacity-70">
                      {message.role === "user" ? "You" : "AI Tutor"}
                    </p>
                    <p className="whitespace-pre-wrap leading-7">
                      {message.content}
                    </p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="text-sm text-slate-500">
                  Your tutor is preparing a response...
                </div>
              )}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <form
            className="mt-5"
            onSubmit={(event) => {
              event.preventDefault();
              askTutor();
            }}
          >
            <label
              htmlFor="tutor-question"
              className="mb-2 block text-sm font-semibold text-slate-900"
            >
              Your message
            </label>
            <textarea
              id="tutor-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  askTutor();
                }
              }}
              placeholder="Ask a question about this lesson..."
              rows={3}
              disabled={isLoading}
              className="w-full resize-y rounded-2xl border border-slate-300 p-4 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:bg-slate-50"
            />

            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                Press Enter to send. Use Shift + Enter for a new line.
              </p>
              <button
                type="submit"
                disabled={!question.trim() || isLoading}
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading ? "Thinking..." : "Send message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

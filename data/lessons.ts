
import { careerCategories } from "@/data/careers";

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

const existingLessons: Record<string, Lesson[]> = {
  technology: [
    {
      title: "Technology Fundamentals",
      introduction:
        "Technology careers involve using digital tools, systems and technical knowledge to solve problems and create useful solutions.",
      sections: [
        {
          heading: "What is technology?",
          content:
            "Technology involves tools, systems and processes that help people solve problems, communicate, work efficiently and create new products and services.",
        },
        {
          heading: "Technology career areas",
          content:
            "Technology includes software development, cybersecurity, data analysis, cloud computing, artificial intelligence, IT support and many other areas.",
        },
        {
          heading: "Problem solving",
          content:
            "A strong technology professional learns how to break complex problems into smaller parts, understand the requirements and develop practical solutions.",
        },
      ],
      quiz: {
        question: "Which skill is important across many technology careers?",
        options: ["Problem solving", "Cooking", "Driving", "Painting"],
        answer: "Problem solving",
      },
    },
    {
      title: "Choose a Technology Specialisation",
      introduction:
        "Technology is a large field. Choosing a specialisation helps you focus your learning and develop relevant skills.",
      sections: [
        {
          heading: "Software development",
          content:
            "Software developers build websites, applications and other digital systems using programming languages and development tools.",
        },
        {
          heading: "Data",
          content:
            "Data careers involve collecting, analysing and interpreting information to help organisations make decisions.",
        },
        {
          heading: "Cybersecurity",
          content:
            "Cybersecurity focuses on protecting systems, networks and information from security threats.",
        },
      ],
      quiz: {
        question: "Why is choosing a specialisation useful?",
        options: [
          "It helps focus your learning",
          "It removes the need to learn anything",
          "It guarantees a job",
          "It prevents you from gaining experience",
        ],
        answer: "It helps focus your learning",
      },
    },
    {
      title: "Build Technical Skills",
      introduction:
        "Once you understand your chosen area, you can begin developing practical technical skills.",
      sections: [
        {
          heading: "Learn the fundamentals",
          content:
            "Start with the basic concepts and tools used in your chosen technology field before moving into advanced topics.",
        },
        {
          heading: "Practise regularly",
          content:
            "Practical exercises help turn theoretical knowledge into usable skills.",
        },
        {
          heading: "Build projects",
          content:
            "Projects give you opportunities to apply what you have learned and demonstrate your abilities.",
        },
      ],
      quiz: {
        question:
          "What helps turn technical knowledge into practical ability?",
        options: [
          "Regular practice",
          "Avoiding projects",
          "Only watching videos",
          "Ignoring feedback",
        ],
        answer: "Regular practice",
      },
    },
    {
      title: "Complete Practical Projects",
      introduction:
        "Projects allow you to apply your knowledge to realistic problems and build evidence of your skills.",
      sections: [
        {
          heading: "Start small",
          content:
            "Begin with manageable projects that allow you to practise one or two important skills.",
        },
        {
          heading: "Solve a real problem",
          content:
            "The strongest projects usually have a clear purpose and demonstrate how your skills can be applied.",
        },
        {
          heading: "Document your work",
          content:
            "Documenting your projects helps others understand what you built, how you built it and what you learned.",
        },
      ],
      quiz: {
        question: "Why are practical projects valuable?",
        options: [
          "They demonstrate applied skills",
          "They replace all learning",
          "They guarantee employment",
          "They remove the need for practice",
        ],
        answer: "They demonstrate applied skills",
      },
    },
    {
      title: "Create a Portfolio",
      introduction:
        "A portfolio brings your strongest projects and achievements together so that you can demonstrate your skills.",
      sections: [
        {
          heading: "Choose your strongest work",
          content:
            "Select projects that demonstrate different skills and show how you approach problems.",
        },
        {
          heading: "Explain your projects",
          content:
            "Describe the problem, your approach, the tools you used and the outcome.",
        },
        {
          heading: "Keep improving",
          content:
            "Your portfolio should evolve as you develop new skills and complete stronger projects.",
        },
      ],
      quiz: {
        question: "What should a strong portfolio demonstrate?",
        options: [
          "Your skills and practical work",
          "Only your hobbies",
          "Only your personal information",
          "Nothing about your experience",
        ],
        answer: "Your skills and practical work",
      },
    },
  ],
  "business-management": [
    {
      title: "Business Fundamentals",
      introduction:
        "Business involves creating, delivering and managing products or services while achieving organisational goals.",
      sections: [
        {
          heading: "How businesses operate",
          content:
            "Businesses use people, processes, technology and resources to create value for customers and achieve their objectives.",
        },
        {
          heading: "Business functions",
          content:
            "Common business functions include finance, marketing, operations, human resources, sales and management.",
        },
        {
          heading: "Decision making",
          content:
            "Business professionals use information, analysis and judgement to make decisions and solve organisational problems.",
        },
      ],
      quiz: {
        question: "Which is a common business function?",
        options: ["Marketing", "Astrology", "Weather", "Geography"],
        answer: "Marketing",
      },
    },
  ],
  education: [
    {
      title: "Foundations of Education",
      introduction:
        "Education focuses on helping people develop knowledge, skills and understanding.",
      sections: [
        {
          heading: "Learning",
          content:
            "People learn in different ways and effective education considers learners' needs, abilities and circumstances.",
        },
        {
          heading: "Communication",
          content:
            "Clear communication is essential when explaining ideas, giving feedback and supporting learners.",
        },
        {
          heading: "Supporting learners",
          content:
            "Education professionals help learners overcome challenges and develop confidence in their abilities.",
        },
      ],
      quiz: {
        question: "Why is communication important in education?",
        options: [
          "It helps explain ideas clearly",
          "It prevents learning",
          "It removes the need for teaching",
          "It replaces all assessment",
        ],
        answer: "It helps explain ideas clearly",
      },
    },
  ],
};

function createLesson(
  career: (typeof careerCategories)[number],
  stageIndex: number,
  title: string
): Lesson {
  const skill =
    career.skills[stageIndex % career.skills.length] ||
    "Problem solving";

  const responsibility =
    career.responsibilities[
      stageIndex % career.responsibilities.length
    ] || "Complete relevant tasks";

  const stageContent = [
    {
      introduction: `Discover the foundations of ${career.name} and understand how this career area contributes to organisations and communities.`,
      heading: "Understanding the career area",
      content: career.overview,
      question: `What is a useful starting point for learning about ${career.name}?`,
      options: [
        `Understanding the foundations of ${career.name}`,
        "Avoiding new knowledge",
        "Ignoring industry practices",
        "Skipping all preparation",
      ],
      answer: `Understanding the foundations of ${career.name}`,
    },
    {
      introduction: `Explore the knowledge and abilities needed to progress in ${career.name}.`,
      heading: "Developing relevant skills",
      content: `A useful skill for ${career.name} is ${skill}. Developing this skill can help you prepare for tasks and responsibilities in this career area.`,
      question: `Which skill is relevant to ${career.name}?`,
      options: [
        skill,
        "Ignoring feedback",
        "Avoiding responsibility",
        "Refusing to learn",
      ],
      answer: skill,
    },
    {
      introduction: `Learn how to build your capabilities in ${career.name} through structured learning and regular practice.`,
      heading: "Learning through practice",
      content: `Build your understanding of ${career.name} by studying relevant concepts, practising new skills, seeking feedback and learning from mistakes.`,
      question: `What is a helpful way to develop skills for ${career.name}?`,
      options: [
        "Regular practice and feedback",
        "Avoiding all practical exercises",
        "Ignoring mistakes",
        "Stopping learning after one lesson",
      ],
      answer: "Regular practice and feedback",
    },
    {
      introduction: `Connect your learning to the practical tasks and responsibilities involved in ${career.name}.`,
      heading: "Applying your knowledge",
      content: `One responsibility in ${career.name} is to ${responsibility.charAt(0).toLowerCase()}${responsibility.slice(1)}. Learning through realistic exercises can help you understand how to approach this work.`,
      question: `Which is a responsibility associated with ${career.name}?`,
      options: [
        responsibility,
        "Ignoring the needs of others",
        "Avoiding all work-related tasks",
        "Refusing to follow relevant procedures",
      ],
      answer: responsibility,
    },
    {
      introduction: `Prepare to demonstrate what you have learned and identify your next steps in ${career.name}.`,
      heading: "Demonstrating your skills",
      content: `Build evidence of your learning through relevant projects, practical exercises, work experience or other suitable examples. Review your progress and identify skills you still need to develop.`,
      question: `How can you demonstrate what you have learned in ${career.name}?`,
      options: [
        "Show relevant practical work and experience",
        "Avoid demonstrating your abilities",
        "Ignore opportunities to practise",
        "Claim skills without learning them",
      ],
      answer: "Show relevant practical work and experience",
    },
  ];

  const stage = stageContent[stageIndex];

  return {
    title,
    introduction: stage.introduction,
    sections: [
      {
        heading: stage.heading,
        content: stage.content,
      },
      {
        heading: "Skills to develop",
        content: `Focus on developing ${skill}. Break this skill into manageable learning goals and practise applying it to realistic situations.`,
      },
      {
        heading: "Putting learning into practice",
        content: `Explore how ${career.name} professionals approach their work. Practise relevant tasks, reflect on what you learn and seek feedback when possible.`,
      },
    ],
    quiz: {
      question: stage.question,
      options: stage.options,
      answer: stage.answer,
    },
  };
}

export const lessons: Record<string, Lesson[]> = Object.fromEntries(
  careerCategories.map((career) => [
    career.id,
    career.learning.map(
      (title, stageIndex) =>
        existingLessons[career.id]?.[stageIndex] ??
        createLesson(career, stageIndex, title)
    ),
  ])
);

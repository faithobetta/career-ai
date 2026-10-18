
export type PracticalProject = {
  title: string;
  scenario: string;
  objective: string;
  exampleOutput: string;
  deliverables: string[];
  successCriteria: string[];
};

const practicalProjects: Record<string, PracticalProject> = {
  healthcare: {
    title: "Improve a patient support experience",
    scenario:
      "A healthcare service has received feedback that patients sometimes feel confused about appointment arrangements and where to find general service information.",
    objective:
      "Create a clear, respectful patient-support plan that improves communication, protects confidentiality, and directs clinical questions to qualified healthcare professionals.",
    exampleOutput:
      "A patient information checklist, a sample appointment reminder, and a short process for referring clinical questions to the appropriate professional.",
    deliverables: [
      "Describe the communication problem and who is affected.",
      "Create a clear patient information checklist.",
      "Explain how you would protect confidential information.",
      "Describe how you would evaluate whether communication improved.",
    ],
    successCriteria: [
      "Information is clear, respectful, and accessible.",
      "Confidential information is handled appropriately.",
      "Clinical questions are referred to qualified professionals.",
      "The proposed improvement can be evaluated.",
    ],
  },

  "business-management": {
    title: "Plan a small business improvement project",
    scenario:
      "A small business is struggling to complete customer orders on time because tasks, responsibilities, and deadlines are not clearly organised.",
    objective:
      "Develop a practical project plan that improves coordination, assigns responsibilities, and tracks results.",
    exampleOutput:
      "A project brief with objectives, a task schedule, assigned roles, a simple budget, and measures of success.",
    deliverables: [
      "Define the business problem and project objective.",
      "Create a task list with owners and deadlines.",
      "Identify likely risks and how to manage them.",
      "Choose measurable indicators of success.",
    ],
    successCriteria: [
      "The objective is specific and realistic.",
      "Tasks, responsibilities, and deadlines are clear.",
      "Risks and resources are considered.",
      "Success can be measured.",
    ],
  },

  "finance-accounting": {
    title: "Prepare a simple monthly budget",
    scenario:
      "A small business wants to understand where its money is going and whether it can afford a planned purchase.",
    objective:
      "Prepare a basic budget that organises income and expenses, calculates the remaining balance, and explains the financial decision.",
    exampleOutput:
      "A spreadsheet-style budget showing opening funds, income, expenses, the closing balance, and a short recommendation.",
    deliverables: [
      "List the example income and expense figures you will use.",
      "Organise the figures into sensible categories.",
      "Calculate the total income, total expenses, and remaining balance.",
      "Explain whether the planned purchase appears affordable using your assumptions.",
    ],
    successCriteria: [
      "Calculations are accurate and easy to check.",
      "Income and expenses are categorised clearly.",
      "Assumptions are stated rather than presented as facts.",
      "The recommendation follows from the figures.",
    ],
  },

  education: {
    title: "Design an engaging lesson plan",
    scenario:
      "A teacher needs to introduce a new topic to a mixed-ability class and wants every learner to understand the main ideas and participate.",
    objective:
      "Create a structured lesson with clear learning objectives, inclusive activities, and a way to check understanding.",
    exampleOutput:
      "A lesson plan with objectives, an introduction, teaching activities, learning resources, differentiation, and a short assessment.",
    deliverables: [
      "Write two or three measurable learning objectives.",
      "Plan an introduction and at least two learning activities.",
      "Explain how you would support learners with different needs.",
      "Create a short assessment to check understanding.",
    ],
    successCriteria: [
      "Objectives are clear and measurable.",
      "Activities connect to the objectives.",
      "Learner needs and participation are considered.",
      "The assessment checks what learners were meant to learn.",
    ],
  },

  technology: {
    title: "Design a digital solution for a small organisation",
    scenario:
      "A small organisation relies on scattered messages and spreadsheets to manage requests, making it difficult to find information and track progress.",
    objective:
      "Design a digital solution that organises requests, presents useful information, and gives users a clear workflow.",
    exampleOutput:
      "A wireframe or prototype, a list of features, a simple data structure, and an explanation of how users would complete the main task.",
    deliverables: [
      "Identify the users and the problem they need to solve.",
      "Sketch the main screens or describe the system workflow.",
      "List the essential features and information to store.",
      "Explain how you would test usability, reliability, and data protection.",
    ],
    successCriteria: [
      "The design addresses a real user need.",
      "The main workflow is understandable.",
      "Features are prioritised sensibly.",
      "Testing and data protection are considered.",
    ],
  },

  engineering: {
    title: "Develop an engineering design proposal",
    scenario:
      "A community facility wants to improve a practical process, such as reducing water waste or making equipment easier to maintain.",
    objective:
      "Prepare a preliminary design proposal that compares possible solutions and considers constraints, testing, and safety.",
    exampleOutput:
      "A design brief, labelled concept sketch, comparison of two possible approaches, and a plan for evaluation by a qualified person.",
    deliverables: [
      "Define the problem and the requirements.",
      "Describe or sketch two possible concepts.",
      "Compare the concepts against cost, practicality, and constraints.",
      "Outline testing, risks, and required professional review.",
    ],
    successCriteria: [
      "Requirements and assumptions are explicit.",
      "Alternatives are compared fairly.",
      "Constraints and risks are acknowledged.",
      "Testing and appropriate professional review are included.",
    ],
  },

  science: {
    title: "Plan a small scientific investigation",
    scenario:
      "A research team wants to investigate a question and needs a clear plan for gathering evidence and recording observations.",
    objective:
      "Develop a basic investigation plan that distinguishes a research question, a hypothesis, a method, and an approach to analysing results.",
    exampleOutput:
      "A short research proposal with a question, hypothesis, variables where relevant, data-recording table, and analysis plan.",
    deliverables: [
      "Write a focused research question and testable hypothesis where appropriate.",
      "Describe a suitable method and what information you would collect.",
      "Create a sample table for recording observations.",
      "Explain how you would analyse results and recognise limitations.",
    ],
    successCriteria: [
      "The question and method are aligned.",
      "Observations can be recorded consistently.",
      "The analysis plan matches the information collected.",
      "Limitations and ethical or safety considerations are recognised.",
    ],
  },

  "creative-media": {
    title: "Create a content campaign",
    scenario:
      "A community organisation wants to promote an upcoming event but has limited time and needs content that reaches its intended audience.",
    objective:
      "Develop a creative campaign with a consistent message, appropriate formats, and a way to evaluate audience response.",
    exampleOutput:
      "A campaign concept, audience profile, sample social post, visual direction, publishing schedule, and a simple measurement plan.",
    deliverables: [
      "Define the target audience and campaign goal.",
      "Write the main message and a sample piece of content.",
      "Describe the visual style and suitable publishing channels.",
      "Choose metrics to evaluate audience response.",
    ],
    successCriteria: [
      "The message suits the audience and goal.",
      "Content is clear, original, and appropriate.",
      "Visual and channel choices have a reason.",
      "Evaluation measures connect to the campaign goal.",
    ],
  },

  "law-government": {
    title: "Organise a public-service case file",
    scenario:
      "A public-service team receives a request that requires accurate records, clear communication, and a consistent process for handling documents.",
    objective:
      "Design an administrative workflow that organises information, protects confidential records, and makes the next steps clear.",
    exampleOutput:
      "A document checklist, a case-tracking template, a neutral acknowledgement message, and a proposed record-handling workflow.",
    deliverables: [
      "List the information and documents needed to process the request.",
      "Create a simple case-tracking template.",
      "Draft a clear and neutral acknowledgement message.",
      "Explain how you would protect records and escalate complex questions.",
    ],
    successCriteria: [
      "The process is organised and traceable.",
      "Communication is clear and impartial.",
      "Confidentiality and access controls are considered.",
      "Legal or policy questions are referred to the appropriate authority.",
    ],
  },

  "social-community": {
    title: "Plan a community support initiative",
    scenario:
      "A local community group wants to help residents access information about available support services, but many people do not know where to start.",
    objective:
      "Create an inclusive outreach plan that identifies community needs, shares reliable information, and explains how the initiative will be evaluated.",
    exampleOutput:
      "A simple needs assessment, a directory structure for services, an outreach schedule, and feedback questions for participants.",
    deliverables: [
      "Identify the intended community and the need being addressed.",
      "Explain how you would gather feedback respectfully.",
      "Create an outline for a reliable service directory or information resource.",
      "Plan outreach activities and measures of impact.",
    ],
    successCriteria: [
      "The initiative responds to an identified need.",
      "Participation and accessibility are considered.",
      "Information sources can be checked for reliability.",
      "Feedback and outcomes will be reviewed.",
    ],
  },

  "hospitality-tourism": {
    title: "Improve the guest experience",
    scenario:
      "A small hotel or tourism business receives complaints about slow responses to guest questions and inconsistent information about its services.",
    objective:
      "Design a guest-service process that improves response consistency, handles complaints professionally, and measures satisfaction.",
    exampleOutput:
      "A guest enquiry checklist, sample response templates, a complaint-handling flow, and a short customer feedback survey.",
    deliverables: [
      "Identify common guest questions and service problems.",
      "Create a checklist for handling enquiries consistently.",
      "Draft a professional response to a guest complaint.",
      "Choose measures for service quality and guest satisfaction.",
    ],
    successCriteria: [
      "Responses are clear, polite, and consistent.",
      "Complaints are acknowledged and handled professionally.",
      "Escalation steps are clear when needed.",
      "Feedback is used to identify improvements.",
    ],
  },

  agriculture: {
    title: "Plan a small sustainable growing project",
    scenario:
      "A small farm or community garden wants to plan a growing cycle while making sensible use of water, space, labour, and other resources.",
    objective:
      "Prepare a basic growing-project plan that identifies requirements, schedules activities, tracks resource use, and considers sustainability.",
    exampleOutput:
      "A crop-planning sheet, activity schedule, resource list, observation log, and outline of how results will be reviewed.",
    deliverables: [
      "Choose a suitable example crop and state your assumptions.",
      "List the space, materials, water, and labour requirements.",
      "Create a schedule for key activities and observations.",
      "Explain how you would monitor resource use and evaluate results.",
    ],
    successCriteria: [
      "The plan reflects the stated growing context.",
      "Resources and activities are organised realistically.",
      "Observations are recorded consistently.",
      "Environmental constraints and sustainability are considered.",
    ],
  },

  "skilled-trades": {
    title: "Prepare a maintenance work plan",
    scenario:
      "A facilities team needs to plan routine maintenance for a piece of equipment or a building system and ensure that work is documented and appropriately supervised.",
    objective:
      "Create a maintenance-planning document that identifies the task, required checks, resources, hazards, and verification steps without carrying out hazardous work.",
    exampleOutput:
      "A maintenance request, planning checklist, list of required tools and authorised personnel, risk-review prompts, and completion record.",
    deliverables: [
      "Describe the equipment or system and the maintenance need.",
      "List the planning checks and resources required.",
      "Identify hazards and the need for authorised supervision.",
      "Create a record for inspection, sign-off, and follow-up.",
    ],
    successCriteria: [
      "The task and scope are clearly defined.",
      "Hazards and appropriate controls are considered.",
      "Qualified personnel and applicable procedures are respected.",
      "Inspection and documentation are included.",
    ],
  },

  "sales-marketing": {
    title: "Build a customer-focused marketing campaign",
    scenario:
      "A small business wants to promote a product to a clearly defined audience but has a limited marketing budget and needs to understand which activities work best.",
    objective:
      "Develop a targeted campaign with a clear value proposition, channel choices, a realistic budget, and measurable outcomes.",
    exampleOutput:
      "A customer profile, campaign message, content calendar, budget allocation, and performance dashboard outline.",
    deliverables: [
      "Describe the target customer and their likely needs.",
      "Write a value proposition and sample campaign message.",
      "Choose channels and allocate an example budget.",
      "Select metrics to compare campaign performance.",
    ],
    successCriteria: [
      "The audience and value proposition are clear.",
      "Channel choices match the audience and objective.",
      "The budget and assumptions are transparent.",
      "Performance measures support useful decisions.",
    ],
  },
};

export function getPracticalProject(
  careerId: string
): PracticalProject | null {
  return practicalProjects[careerId] ?? null;
}

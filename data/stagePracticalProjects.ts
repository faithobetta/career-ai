
import {
  getPracticalProject,
  type PracticalProject,
} from "@/data/practicalProjects";

type StageProject = Pick<
  PracticalProject,
  "title" | "scenario" | "objective" | "exampleOutput"
>;

const stageProjects: Record<string, StageProject[]> = {
  healthcare: [
    {
      title: "Map a healthcare service",
      scenario: "A new service user needs to understand how to access a healthcare service and what information to prepare before an appointment.",
      objective: "Map the user journey and identify opportunities to make the process clearer and more accessible.",
      exampleOutput: "A simple service journey, an information checklist, and three proposed improvements.",
    },
    {
      title: "Practise supportive communication",
      scenario: "A service user is confused about an appointment and needs clear, respectful information.",
      objective: "Prepare a communication plan that demonstrates empathy, active listening, and appropriate referral of clinical questions.",
      exampleOutput: "A sample conversation, a plain-language explanation, and an escalation checklist.",
    },
    {
      title: "Design a safe information workflow",
      scenario: "A healthcare team needs a consistent process for recording and sharing non-clinical appointment information.",
      objective: "Design a record-handling workflow that prioritises accuracy, confidentiality, and authorised access.",
      exampleOutput: "A process diagram, a sample checklist, and privacy safeguards.",
    },
    {
      title: "Improve a patient support process",
      scenario: "Feedback shows that people often miss important appointment instructions.",
      objective: "Propose and evaluate a practical change to improve communication and follow-up.",
      exampleOutput: "An improvement plan, sample reminder, and measures for evaluating the change.",
    },
    {
      title: "Build a healthcare support portfolio",
      scenario: "You are preparing examples that demonstrate your readiness for an entry-level healthcare support or administrative role.",
      objective: "Assemble a portfolio of practice documents and reflect on the limits of your role and the training you still need.",
      exampleOutput: "A portfolio containing a service map, communication example, workflow, improvement plan, and development goals.",
    },
  ],

  "business-management": [
    {
      title: "Understand a business operation",
      scenario: "A small business owner wants to understand why customer orders sometimes take longer than expected.",
      objective: "Describe the current process and identify where delays or confusion occur.",
      exampleOutput: "A process map, a list of bottlenecks, and three improvement opportunities.",
    },
    {
      title: "Coordinate a team task",
      scenario: "A team must organise a customer event but responsibilities are unclear.",
      objective: "Create a coordination plan with roles, communication methods, and deadlines.",
      exampleOutput: "A responsibility matrix, meeting agenda, and task schedule.",
    },
    {
      title: "Manage a small project",
      scenario: "A business wants to introduce a new customer booking process within a limited budget.",
      objective: "Plan the project scope, schedule, resources, risks, and success measures.",
      exampleOutput: "A project brief, timeline, example budget, and risk register.",
    },
    {
      title: "Recommend a business strategy",
      scenario: "A small business has received fewer repeat orders and wants to improve customer retention.",
      objective: "Use available example information to compare options and recommend a measurable strategy.",
      exampleOutput: "A short strategy report with assumptions, options, recommendation, and KPIs.",
    },
    {
      title: "Present a complete business improvement",
      scenario: "Management asks you to present a proposal to improve one business process from problem identification to evaluation.",
      objective: "Combine analysis, planning, implementation, and measurement into a professional proposal.",
      exampleOutput: "A portfolio-ready proposal and a short presentation outline.",
    },
  ],

  "finance-accounting": [
    {
      title: "Organise basic financial records",
      scenario: "A small business has a collection of example transactions that need to be organised into income and expense categories.",
      objective: "Create a clear transaction record and explain why accurate documentation matters.",
      exampleOutput: "A transaction table with dates, descriptions, categories, and amounts.",
    },
    {
      title: "Read a simple financial summary",
      scenario: "A business owner wants to understand a basic summary of income, expenses, and profit or loss.",
      objective: "Explain the figures and identify what they suggest without making unsupported assumptions.",
      exampleOutput: "A worked financial summary with calculations and a plain-language explanation.",
    },
    {
      title: "Build a budget spreadsheet",
      scenario: "A small organisation wants to plan spending for an upcoming month.",
      objective: "Prepare a budget with formulas, categories, and a method for comparing actual spending with the plan.",
      exampleOutput: "A spreadsheet layout with totals, remaining balance, and budget variance fields.",
    },
    {
      title: "Analyse a financial decision",
      scenario: "A business is considering two possible purchases and needs to compare their estimated costs and benefits.",
      objective: "Compare the options using transparent assumptions and relevant financial calculations.",
      exampleOutput: "A comparison table, calculations, and a reasoned recommendation.",
    },
    {
      title: "Present a finance portfolio project",
      scenario: "You need to demonstrate basic financial organisation, budgeting, and analysis using a fictional business.",
      objective: "Combine financial records, a budget, and a short analysis into one coherent project.",
      exampleOutput: "A portfolio report containing a transaction table, budget, analysis, and limitations.",
    },
  ],

  education: [
    {
      title: "Explore how learners learn",
      scenario: "A group of learners respond differently to the same learning activity.",
      objective: "Identify possible learning needs and plan ways to make learning instructions clearer and more accessible.",
      exampleOutput: "A learner-needs summary and a plan for adapting one learning activity.",
    },
    {
      title: "Explain a topic clearly",
      scenario: "Learners find a topic difficult because the explanations contain unfamiliar terms.",
      objective: "Rewrite an explanation in accessible language and plan how to check learner understanding.",
      exampleOutput: "A simplified explanation, examples, and three check-for-understanding questions.",
    },
    {
      title: "Design a structured lesson",
      scenario: "A teacher needs a lesson with clear objectives, suitable activities, and a way to assess learning.",
      objective: "Create a lesson plan that connects learning objectives, teaching activities, and assessment.",
      exampleOutput: "A lesson plan with objectives, timings, resources, activities, and an assessment.",
    },
    {
      title: "Evaluate a learning activity",
      scenario: "A lesson activity received mixed feedback, and the teacher wants to improve it.",
      objective: "Use fictional feedback to identify strengths, limitations, and realistic improvements.",
      exampleOutput: "A feedback summary, revised activity, and evaluation plan.",
    },
    {
      title: "Build a teaching portfolio",
      scenario: "You want to present examples of your planning, communication, and reflective practice.",
      objective: "Assemble educational work samples and identify further training or supervised experience needed.",
      exampleOutput: "A portfolio with a lesson plan, learning resource, assessment example, and reflection.",
    },
  ],

  technology: [
    {
      title: "Investigate a digital problem",
      scenario: "A small organisation tracks requests through messages and scattered spreadsheets, making it hard to find updates.",
      objective: "Define the user problem, gather requirements, and describe what a successful digital solution should do.",
      exampleOutput: "A problem statement, user profile, requirements list, and success measures.",
    },
    {
      title: "Choose a technology specialisation",
      scenario: "You are exploring different technology roles and need to compare the skills and tools they use.",
      objective: "Compare two technology specialisations and select one for a focused learning plan.",
      exampleOutput: "A comparison matrix, a chosen specialisation, and a list of skills to practise.",
    },
    {
      title: "Build a technical prototype",
      scenario: "Users need a simple way to submit requests and see their current status.",
      objective: "Create or design a small prototype with a clear user flow, sensible data fields, and basic validation.",
      exampleOutput: "A working prototype or wireframe, a data outline, and a short testing checklist.",
    },
    {
      title: "Test and improve a digital product",
      scenario: "A prototype works in some situations but users report confusing navigation and inconsistent results.",
      objective: "Plan and carry out suitable tests, document issues, and prioritise improvements.",
      exampleOutput: "Test cases, a bug or issue log, proposed fixes, and retest results.",
    },
    {
      title: "Publish a technology portfolio case study",
      scenario: "You need to demonstrate how you identified a problem, designed a solution, and tested your work.",
      objective: "Document a project so another person can understand the problem, your decisions, the result, and its limitations.",
      exampleOutput: "A portfolio case study with screenshots or diagrams, implementation notes, testing evidence, and lessons learned.",
    },
  ],

  engineering: [
    {
      title: "Define an engineering problem",
      scenario: "A facility reports a recurring practical problem and wants to understand its requirements before selecting a solution.",
      objective: "Write a problem statement and identify constraints, stakeholders, and measurable requirements.",
      exampleOutput: "A design brief with requirements, constraints, assumptions, and questions for further investigation.",
    },
    {
      title: "Compare engineering disciplines",
      scenario: "You are exploring engineering pathways and want to understand the differences between two disciplines.",
      objective: "Compare typical problems, tools, foundational knowledge, and qualification routes.",
      exampleOutput: "A comparison table and a learning plan for a chosen discipline.",
    },
    {
      title: "Create a preliminary design",
      scenario: "A client needs a concept for a simple, low-risk improvement to an existing process.",
      objective: "Produce a preliminary concept and explain the trade-offs between practicality, resources, and constraints.",
      exampleOutput: "A labelled concept sketch, options comparison, and design rationale.",
    },
    {
      title: "Plan a design evaluation",
      scenario: "A proposed design needs to be evaluated before anyone considers implementation.",
      objective: "Define suitable tests, acceptance criteria, risks, and the need for qualified review.",
      exampleOutput: "A test plan, risk checklist, and evaluation record template.",
    },
    {
      title: "Present an engineering case study",
      scenario: "You need to explain the development of a concept from initial requirements through design and evaluation.",
      objective: "Present a traceable design process and explain the limitations of the proposal.",
      exampleOutput: "A portfolio case study with requirements, concept sketches, trade-offs, test plan, and reflection.",
    },
  ],

  science: [
    {
      title: "Turn an observation into a question",
      scenario: "You notice a pattern in a natural or everyday setting and want to investigate it scientifically.",
      objective: "Formulate a focused research question and identify what evidence would help answer it.",
      exampleOutput: "An observation, research question, hypothesis where appropriate, and list of variables or factors.",
    },
    {
      title: "Compare scientific methods",
      scenario: "Two proposed methods could be used to investigate the same research question.",
      objective: "Compare their suitability, reliability, limitations, and resource requirements.",
      exampleOutput: "A method comparison table and a justified choice.",
    },
    {
      title: "Organise and analyse sample data",
      scenario: "A research team provides a small fictional dataset that needs to be checked, organised, and summarised.",
      objective: "Present the data clearly and choose appropriate basic analysis methods.",
      exampleOutput: "A clean data table, a suitable chart or summary, and a cautious interpretation.",
    },
    {
      title: "Review the strength of evidence",
      scenario: "A preliminary investigation produced results that may have limitations or alternative explanations.",
      objective: "Evaluate uncertainty, limitations, possible bias, and what further evidence is needed.",
      exampleOutput: "An evidence review, limitations list, and proposed follow-up investigation.",
    },
    {
      title: "Prepare a research portfolio",
      scenario: "You need to demonstrate how you developed a question, selected a method, analysed evidence, and reflected on the findings.",
      objective: "Present the investigation as a clear and transparent scientific case study.",
      exampleOutput: "A research report with question, method, results, interpretation, limitations, and next steps.",
    },
  ],

  "creative-media": [
    {
      title: "Identify an audience and message",
      scenario: "A community organisation wants to communicate an upcoming event but is unsure which audience to prioritise.",
      objective: "Define the audience, communication goal, and central message.",
      exampleOutput: "An audience profile, campaign objective, and message statement.",
    },
    {
      title: "Develop a creative concept",
      scenario: "The organisation needs a consistent visual and written style for its event promotion.",
      objective: "Develop a concept and explain how its visual and verbal elements support the message.",
      exampleOutput: "A creative brief, mood-board description, sample headline, and visual direction.",
    },
    {
      title: "Produce a campaign asset",
      scenario: "The campaign needs one piece of content that can be adapted for a selected digital channel.",
      objective: "Create a content asset that follows the brief and considers accessibility and channel requirements.",
      exampleOutput: "A sample post, graphic concept or storyboard, caption, and accessibility notes.",
    },
    {
      title: "Evaluate a content campaign",
      scenario: "A campaign has been published, but the team needs to understand which content attracted attention and encouraged action.",
      objective: "Review fictional performance data and recommend evidence-based improvements.",
      exampleOutput: "A performance summary, interpretation of metrics, and revised content plan.",
    },
    {
      title: "Present a creative portfolio case study",
      scenario: "You want to showcase a creative project from its initial brief through production and evaluation.",
      objective: "Document the creative process, final outputs, design decisions, and learning.",
      exampleOutput: "A portfolio case study with the brief, concept, sample assets, evaluation, and reflection.",
    },
  ],

  "law-government": [
    {
      title: "Understand a public-service request",
      scenario: "A resident submits a request to a public-service office and the administrative team needs to identify the information required to route it correctly.",
      objective: "Map the intake process and distinguish routine administrative steps from questions requiring authorised advice.",
      exampleOutput: "An intake checklist, routing flow, and acknowledgement template.",
    },
    {
      title: "Research a public issue",
      scenario: "A team needs a balanced summary of a public issue before deciding what information to gather next.",
      objective: "Plan structured research and distinguish source material from interpretation.",
      exampleOutput: "A research question, source log, summary structure, and outstanding questions.",
    },
    {
      title: "Design an administrative workflow",
      scenario: "A department wants to reduce delays caused by incomplete forms and unclear handovers.",
      objective: "Create a workflow that improves completeness, accountability, and record management.",
      exampleOutput: "A workflow diagram, document checklist, and case-tracking template.",
    },
    {
      title: "Prepare a policy briefing",
      scenario: "A team leader needs a concise briefing that summarises an issue, available evidence, options, and questions for decision-makers.",
      objective: "Structure a neutral briefing and clearly separate evidence, assumptions, and recommendations.",
      exampleOutput: "A short briefing with background, evidence, options, limitations, and next steps.",
    },
    {
      title: "Build a public-administration portfolio",
      scenario: "You want to demonstrate research, records organisation, communication, and neutral analysis for an administrative role.",
      objective: "Bring together sample work while respecting confidentiality and recognising where specialist advice is required.",
      exampleOutput: "A portfolio containing a workflow, research summary, briefing, and reflection.",
    },
  ],

  "social-community": [
    {
      title: "Identify a community need",
      scenario: "A local group wants to understand why some residents are not accessing an available support service.",
      objective: "Plan a respectful, accessible way to understand barriers and gather community feedback.",
      exampleOutput: "A needs-assessment plan, sample questions, and an outline of possible barriers.",
    },
    {
      title: "Communicate support information",
      scenario: "Residents need clear information about available community services and how to contact them.",
      objective: "Create an accessible information resource using reliable sources and plain language.",
      exampleOutput: "A service directory outline, a plain-language notice, and a source-checking list.",
    },
    {
      title: "Coordinate a community activity",
      scenario: "A community group wants to run a small information event with limited volunteers and resources.",
      objective: "Plan tasks, responsibilities, access needs, communication, and safeguarding considerations.",
      exampleOutput: "An event plan, volunteer schedule, resource list, and risk prompts.",
    },
    {
      title: "Evaluate a support initiative",
      scenario: "A community activity has finished and organisers want to learn what worked and what should change.",
      objective: "Use fictional feedback and attendance information to assess outcomes and recommend improvements.",
      exampleOutput: "An evaluation summary, feedback themes, and an improvement plan.",
    },
    {
      title: "Present a community project portfolio",
      scenario: "You need to demonstrate how you identified a need, planned an activity, communicated information, and evaluated results.",
      objective: "Document a community initiative while protecting participants' privacy and reflecting on limitations.",
      exampleOutput: "A portfolio with needs assessment, outreach material, activity plan, evaluation, and reflection.",
    },
  ],

  "hospitality-tourism": [
    {
      title: "Map the guest journey",
      scenario: "A small hotel wants to understand how guests experience enquiry, booking, arrival, their stay, and departure.",
      objective: "Map the guest journey and identify points where clear information could improve the experience.",
      exampleOutput: "A guest journey map, common questions, and three service improvements.",
    },
    {
      title: "Practise customer communication",
      scenario: "A guest asks for information and later raises a complaint about a service misunderstanding.",
      objective: "Prepare consistent, professional responses that acknowledge the issue and explain appropriate next steps.",
      exampleOutput: "Sample enquiry and complaint responses with an escalation checklist.",
    },
    {
      title: "Plan hospitality operations",
      scenario: "A venue is preparing for a busy service period and needs to coordinate tasks, supplies, and staff communication.",
      objective: "Create an operational plan that clarifies responsibilities and anticipates likely service issues.",
      exampleOutput: "A service checklist, task schedule, resource list, and contingency plan.",
    },
    {
      title: "Measure service quality",
      scenario: "Guest feedback suggests that response times and information consistency need improvement.",
      objective: "Review fictional feedback and define measures that can guide service improvements.",
      exampleOutput: "A feedback summary, service metrics, and improvement recommendations.",
    },
    {
      title: "Build a hospitality portfolio",
      scenario: "You want to demonstrate guest communication, operational planning, and service improvement skills.",
      objective: "Present sample work that shows how you would contribute to a consistent guest experience.",
      exampleOutput: "A portfolio containing a guest journey, response templates, operational plan, and evaluation.",
    },
  ],

  agriculture: [
    {
      title: "Assess a growing project",
      scenario: "A community garden is considering growing a crop and needs to assess space, climate, water, and resource requirements.",
      objective: "Identify the information needed before choosing a growing plan and state any assumptions.",
      exampleOutput: "A crop-planning brief, requirements list, and questions for local expert advice.",
    },
    {
      title: "Compare agricultural methods",
      scenario: "A grower is considering two approaches to managing a crop and wants to compare resource use and practical constraints.",
      objective: "Compare the approaches using clearly stated criteria and reliable information.",
      exampleOutput: "A comparison table covering resource needs, constraints, sustainability, and questions to investigate.",
    },
    {
      title: "Create a farm activity schedule",
      scenario: "A small growing operation needs to coordinate routine activities and keep records of observations and resource use.",
      objective: "Prepare a schedule and record-keeping method suited to the example growing context.",
      exampleOutput: "An activity calendar, input log, and crop observation template.",
    },
    {
      title: "Evaluate growing results",
      scenario: "A growing cycle has finished and the team wants to review example records to identify opportunities for improvement.",
      objective: "Compare planned and recorded outcomes while considering environmental and operational factors.",
      exampleOutput: "A results summary, resource-use comparison, and proposed changes for the next cycle.",
    },
    {
      title: "Present an agriculture project",
      scenario: "You need to present a growing project from initial planning through resource management and evaluation.",
      objective: "Document the process, results, constraints, and sustainability lessons in a coherent case study.",
      exampleOutput: "A portfolio report containing the plan, schedule, records, evaluation, and next steps.",
    },
  ],

  "skilled-trades": [
    {
      title: "Identify a maintenance task",
      scenario: "A facilities team reports a maintenance issue and needs to document it before assigning the work to an authorised person.",
      objective: "Describe the issue, gather relevant information, and identify when specialist assessment is needed.",
      exampleOutput: "A maintenance request with location, symptoms, urgency, and information still required.",
    },
    {
      title: "Understand safety requirements",
      scenario: "A planned maintenance task may involve hazards and requires the correct training, equipment, and work procedures.",
      objective: "Prepare a preliminary hazard checklist and identify the need to follow applicable safety procedures and supervision.",
      exampleOutput: "A hazard-identification sheet and a list of checks for an authorised supervisor.",
    },
    {
      title: "Plan a maintenance job",
      scenario: "A routine maintenance job needs to be scheduled with suitable resources and a clear record of completion.",
      objective: "Organise the job plan, resource requirements, checks, and documentation without undertaking hazardous work.",
      exampleOutput: "A work plan, resource checklist, schedule, and completion-record template.",
    },
    {
      title: "Inspect and document sample work",
      scenario: "A fictional maintenance record contains missing details and unclear sign-off information.",
      objective: "Identify documentation gaps and create a better inspection and handover record.",
      exampleOutput: "A record-review checklist, corrected sample form, and follow-up process.",
    },
    {
      title: "Build a trade-skills portfolio",
      scenario: "You want to demonstrate your understanding of planning, safety awareness, documentation, and supervised practice.",
      objective: "Assemble planning documents and identify the practical training and authorised assessment needed for the chosen trade.",
      exampleOutput: "A portfolio with a maintenance request, hazard checklist, work plan, inspection record, and learning goals.",
    },
  ],

  "sales-marketing": [
    {
      title: "Understand a target customer",
      scenario: "A small business wants to promote a product but has not clearly identified who is most likely to benefit from it.",
      objective: "Develop an evidence-aware customer profile and identify the questions needed to validate assumptions.",
      exampleOutput: "A customer profile, needs summary, and a list of research questions.",
    },
    {
      title: "Develop a persuasive value proposition",
      scenario: "Customers struggle to understand how a product differs from alternatives.",
      objective: "Write a clear value proposition and adapt it to the needs of a selected audience.",
      exampleOutput: "A value proposition, headline options, and a sample customer conversation.",
    },
    {
      title: "Plan a digital campaign",
      scenario: "A small business wants to promote a product through selected digital channels with a limited budget.",
      objective: "Create a campaign plan with content, timing, channel choices, budget assumptions, and success measures.",
      exampleOutput: "A content calendar, sample post, budget outline, and measurement plan.",
    },
    {
      title: "Analyse campaign performance",
      scenario: "A campaign has produced different results across channels, and the business needs to decide what to change.",
      objective: "Interpret fictional performance data and recommend next steps without confusing correlation with causation.",
      exampleOutput: "A KPI summary, comparison of channels, and prioritised recommendations.",
    },
    {
      title: "Present a marketing case study",
      scenario: "You need to demonstrate how you researched an audience, developed a campaign, and evaluated its performance.",
      objective: "Present a complete campaign case study with transparent assumptions and evidence-based reflection.",
      exampleOutput: "A portfolio case study containing customer research, campaign assets, schedule, metrics, and recommendations.",
    },
  ],
};

export function getPracticalProjectForStage(
  careerId: string,
  stageNumber: number
): PracticalProject | null {
  const baseProject = getPracticalProject(careerId);
  const careerStages = stageProjects[careerId];
  const stageProject = careerStages?.[stageNumber - 1];

  if (!baseProject || !stageProject) {
    return null;
  }

  return {
    ...baseProject,
    ...stageProject,
  };
}

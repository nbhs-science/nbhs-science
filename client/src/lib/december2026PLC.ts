import type { PLCSession, Resource } from "./plcData";
import paths from "./december2026Resources.json";

const asset = (filename: string) =>
  import.meta.env.BASE_URL === "/nbhs-science/"
    ? `assets/plc/${filename}`
    : paths[filename as keyof typeof paths];

const protocolAsset = (filename: string, storagePath: string) =>
  import.meta.env.BASE_URL === "/nbhs-science/"
    ? `assets/plc/${filename}`
    : storagePath;

const lessonTool: Resource = {
  title: "Lesson Internalization Tool (2026–27)",
  description:
    "Connect learning criteria, student assets and language demands, anticipated responses, access, feedback, pacing, and after-lesson reflection.",
  url: protocolAsset(
    "LessonInternalizationTool_2026-27.pdf",
    "/manus-storage/LessonInternalizationTool_2026-27_377e44bf.pdf",
  ),
  type: "pdf",
};

const preLesson: Resource = {
  title: "Pre-Lesson Sharing Guide",
  description:
    "Share the teaching and learning focus; colleagues examine the task and anticipated responses before the teacher chooses one feasible change.",
  url: protocolAsset(
    "PLC_Pre_Lesson_Sharing.pdf",
    "/manus-storage/PLC_Pre_Lesson_Sharing_dc352c2e.pdf",
  ),
  type: "pdf",
};

const postLesson: Resource = {
  title: "Post-Lesson Sharing Guide",
  description:
    "What Happened → What Does the Evidence Tell Us → What’s Next. Describe actual student work before choosing a response.",
  url: protocolAsset(
    "PLC_Post_Lesson_Sharing.pdf",
    "/manus-storage/PLC_Post_Lesson_Sharing_1d0305bc.pdf",
  ),
  type: "pdf",
};

const weeklyOverviewPdf: Resource = {
  title: "December 7–11 PLC Weekly Overview (PDF)",
  description:
    "The three-session arc: plan one evidence-linked response, rehearse feedback and a comparable check, then review the follow-up and choose what comes next.",
  url: asset("NBHS_Science_PLC_Weekly_Overview_2026-12-07_to_11.pdf"),
  type: "pdf",
};

const weeklyOverviewDocx: Resource = {
  title: "December 7–11 PLC Weekly Overview (Word)",
  description:
    "Editable weekly overview for the December 7, 8, and 11 PLC sessions.",
  url: asset("NBHS_Science_PLC_Weekly_Overview_2026-12-07_to_11.docx"),
  type: "doc",
};

const completePackage: Resource = {
  title: "December 7, 8 & 11 — Complete PLC Package",
  description:
    "Eleven files organized by session: three editable PowerPoints, three agendas in Word and PDF, and the weekly overview in Word and PDF.",
  url: asset("NBHS_Science_PLC_Complete_Package_Dec7_8_11_2026.zip"),
  type: "archive",
};

const agendaResource = (filename: string, date: "07" | "08" | "11", format: "pdf" | "doc"): Resource => {
  return {
    title: `December ${Number(date)}, 2026 — ${format === "pdf" ? "Printable Agenda (PDF)" : "Editable Agenda (Word)"}`,
    description:
      format === "pdf"
        ? "The provided printable December 2026 PLC agenda with the five timed meeting blocks."
        : "The provided editable December 2026 PLC agenda with the five timed meeting blocks.",
    url: asset(filename),
    type: format === "pdf" ? "pdf" : "doc",
  };
};

const deckResource = (filename: string, title: string): Resource => ({
  title,
  description: "The provided editable six-slide PLC presentation for this session.",
  url: asset(filename),
  type: "slides",
});

const audience = "Grades 9–12 Science Teachers — All Science Courses (OSE + non-OSE)";
const duration = "46 Minutes";
const agendaVersion = "Provided December 2026 agenda in PDF and Word";

export const december2026PLCSessions: PLCSession[] = [
  {
    id: "plc-2026-12-07-plan-next-lesson",
    date: "2026-12-07",
    displayDate: "Monday, December 7, 2026",
    title: "Plan the Next Lesson from Student Evidence",
    subtitle: "Carry Friday’s finding into one focused response.",
    duration,
    audience,
    alignment:
      "Lesson Internalization Tool (2026–27): Every Day Q1–Q2 and After the Lesson, p. 4; Pre-Lesson Sharing.",
    objectives: [
      "Cite a specific response against the criterion and separate an observation from a prediction.",
      "Work the next task as a student and clarify its content objective, language objective, relevance, and observable criterion.",
      "Choose one evidence-linked lesson adjustment that preserves the learning demand and required supports.",
      "Plan a brief individual check, teaching date, evidence date, and later review when the move remains untested.",
    ],
    whatToBring: [
      "Friday’s finding, task, and criterion; bring 3–5 anonymized responses if available.",
      "One upcoming science lesson and its existing notes or materials.",
      "If Friday evidence is missing, aligned recent work; keep the interpretation tentative and label the move untested.",
    ],
    agenda: [
      {
        time: "0:00",
        duration: "4 min",
        activity: "Return to Friday’s finding",
        description:
          "Cite a specific response and what it shows against the criterion. Name what remains uncertain. Distinguish observation from prediction. Without aligned work, plan the check rather than claim a finding.",
        lead: "all",
      },
      {
        time: "4:00",
        duration: "6 min",
        activity: "Work the next task as a student",
        description:
          "Answer the key question and locate the reasoning gap. Clarify content and language objectives, relevance, and one observable criterion. Consider identities, home language, and access barriers. If no exemplar exists, write one for comparison.",
        lead: "all",
      },
      {
        time: "10:00",
        duration: "18 min",
        activity: "Pre-lesson sharing in pairs or triads",
        description:
          "Pairs take two 9-minute turns: context (2), colleague questions (4), teacher decision (3). Triads take three 6-minute turns: 1/3/2. Examine the task, thinking, and supports that preserve demand. Ask questions before advice; the teacher chooses an adjustment or explains why the plan holds.",
        lead: "all",
      },
      {
        time: "28:00",
        duration: "12 min",
        activity: "Plan one response and the check",
        description:
          "Choose re-engagement through a sharper question, data, or model; adjust access with a diagram, frame, glossary, or home-language resource; or extend secure reasoning to a new context. Preserve demand. Name the evidence students revisit, the prompt, and a brief individual check on the same criterion.",
        lead: "all",
      },
      {
        time: "40:00",
        duration: "6 min",
        activity: "Record the next step",
        description:
          "Record one evidence-linked adjustment, the individual check, teaching and evidence dates, and the lesson, task, and criterion to bring Tuesday. If untaught, label the move untested, keep a realistic teaching date, and set a later review; predictions are not results.",
        lead: "all",
      },
    ],
    facilitatorNotes: [
      {
        slide: "Slides 1–6",
        role: "all",
        note:
          "Use the six-slide deck with the provided agenda. Keep the teacher’s decision central, preserve required accommodations, language and home-language supports, models, and lab safety, and keep student work anonymized.",
      },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-12-07_Plan_Next_Lesson_Professional.pptx"),
    slidesDownloads: [
      {
        label: "December 7 PLC — Editable PowerPoint",
        filename: "2026-12-07_Plan_Next_Lesson_Professional.pptx",
        url: asset("2026-12-07_Plan_Next_Lesson_Professional.pptx"),
        type: "pptx",
      },
    ],
    agendaPdf: {
      label: "December 7 PLC — Printable Agenda",
      filename: "NBHS_Science_PLC_Agenda_2026-12-07.pdf",
      url: asset("NBHS_Science_PLC_Agenda_2026-12-07.pdf"),
      type: "pdf",
    },
    agendaVersion,
    resources: [
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-07.pdf", "07", "pdf"),
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-07.docx", "07", "doc"),
      deckResource(
        "2026-12-07_Plan_Next_Lesson_Professional.pptx",
        "December 7 PLC — Original Editable PowerPoint",
      ),
      lessonTool,
      preLesson,
      weeklyOverviewPdf,
      weeklyOverviewDocx,
      completePackage,
    ],
    sessionInfo: {
      overview:
        "Teachers carry Friday’s finding into one upcoming science lesson. They read a specific response against the criterion, work the next task as a student, and clarify the content, language, and access demands before choosing one focused adjustment.\n\nPre-lesson sharing gives each teacher a chance to test the task and anticipated thinking with colleagues. The teacher chooses the adjustment, keeps required supports, and plans a brief individual check. When aligned evidence is missing, the plan remains a prediction and the move remains untested.",
      whyItMatters:
        "A specific response can guide a useful lesson change when the criterion and uncertainty are visible. Working the task first helps keep the scientific reasoning with students.",
      learningArc:
        "December 7 plans one evidence-linked response and individual check → December 8 rehearses feedback, revision, and a comparable check → December 11 reviews the follow-up evidence and chooses what comes next.",
      teacherTakeaways: [
        "One supported finding or a clearly labeled evidence gap.",
        "An annotated task and observable criterion.",
        "One chosen lesson adjustment that preserves demand.",
        "A dated individual check and later review plan when needed.",
      ],
    },
  },
  {
    id: "plc-2026-12-08-rehearse-feedback",
    date: "2026-12-08",
    displayDate: "Tuesday, December 8, 2026",
    title: "Rehearse Feedback and Plan the Learning Check",
    subtitle: "Make the student action after feedback clear.",
    duration,
    audience,
    alignment:
      "Lesson Internalization Tool (2026–27): Every Day Q1 and Q3–Q4; Pre-Lesson Sharing and feedback-to-revision planning.",
    objectives: [
      "Return to Monday’s same lesson, adjustment, objectives, task, and criterion.",
      "Identify the reasoning gap in actual work or a clearly labeled anticipated response.",
      "Rehearse one prompt that names the gap, points to evidence, and names the student action.",
      "Plan a revision and a new comparable individual check while retaining required supports and recording an honest review plan.",
    ],
    whatToBring: [
      "Monday’s lesson, task, criterion, and selected adjustment.",
      "One actual response or one clearly labeled anticipated response.",
      "Existing lesson notes; keep the instructional focus unchanged.",
    ],
    agenda: [
      {
        time: "0:00",
        duration: "4 min",
        activity: "Return to Monday’s focus",
        description:
          "Revisit the same lesson, adjustment, content and language objectives, task, and criterion. Use actual work if taught. If untaught, label the move untested and distinguish actual work from anticipated responses. Keep the focus unchanged.",
        lead: "all",
      },
      {
        time: "4:00",
        duration: "6 min",
        activity: "Locate the reasoning gap",
        description:
          "Use one actual or clearly labeled anticipated response. Name what is missing against the criterion; point to the text, data, model, or step to revisit. Specify the student’s next action, not just ‘explain more.’ A practice response is not a result.",
        lead: "all",
      },
      {
        time: "10:00",
        duration: "18 min",
        activity: "Rehearse the feedback move",
        description:
          "Pairs take two 9-minute turns: context (2), rehearsal (4), refinement (3). Triads take three 6-minute turns: 1/3/2. A partner plays the student honestly: partial, mistaken, or thin. Rehearse ‘name the gap, point to evidence, name the action’; refine one thing—wording, wait time, evidence, or follow-up.",
        lead: "all",
      },
      {
        time: "28:00",
        duration: "12 min",
        activity: "Plan revision and a new check",
        description:
          "Plan revision of the initial response after feedback, then a new comparable individual task on the same criterion. Revision shows feedback use; the new check shows application, not just correction. Use new text, data, or context as appropriate, with no further corrective prompt. Protect thinking time and required supports.",
        lead: "all",
      },
      {
        time: "40:00",
        duration: "6 min",
        activity: "Prepare Friday’s evidence",
        description:
          "Record realistic teaching and review dates. Choose 3–5 anonymized new-check responses across a range, linked by anonymous ID to initial responses and revisions if completed. Record supports and prompts actually used and uncertainty. If untaught, keep the move untested and schedule a later review.",
        lead: "all",
      },
    ],
    facilitatorNotes: [
      {
        slide: "Slides 1–6",
        role: "all",
        note:
          "Use the six-slide deck with the provided agenda. Keep the same instructional focus, rehearse the student action after feedback, retain required accommodations and language supports, and keep all work anonymous.",
      },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-12-08_Rehearse_Feedback_Professional.pptx"),
    slidesDownloads: [
      {
        label: "December 8 PLC — Editable PowerPoint",
        filename: "2026-12-08_Rehearse_Feedback_Professional.pptx",
        url: asset("2026-12-08_Rehearse_Feedback_Professional.pptx"),
        type: "pptx",
      },
    ],
    agendaPdf: {
      label: "December 8 PLC — Printable Agenda",
      filename: "NBHS_Science_PLC_Agenda_2026-12-08.pdf",
      url: asset("NBHS_Science_PLC_Agenda_2026-12-08.pdf"),
      type: "pdf",
    },
    agendaVersion,
    resources: [
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-08.pdf", "08", "pdf"),
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-08.docx", "08", "doc"),
      deckResource(
        "2026-12-08_Rehearse_Feedback_Professional.pptx",
        "December 8 PLC — Original Editable PowerPoint",
      ),
      lessonTool,
      preLesson,
      weeklyOverviewPdf,
      weeklyOverviewDocx,
      completePackage,
    ],
    sessionInfo: {
      overview:
        "Teachers return to Monday’s same lesson, adjustment, task, and criterion. They locate a reasoning gap in actual work or in a clearly labeled anticipated response, then rehearse feedback that points to evidence and names the student’s next action.\n\nThe session plans revision of the initial response and a new comparable individual check on the same criterion. Required accommodations, language and home-language supports, models, safety, and thinking time remain in place. Preparation is not implementation, so an untaught move stays untested and receives a later review date.",
      whyItMatters:
        "Feedback has a clear purpose when the student can act on a named gap and revisit evidence. A new comparable check separates feedback use from application of the same reasoning.",
      learningArc:
        "December 7 plans one evidence-linked response and individual check → December 8 rehearses the feedback-to-revision routine and new comparable check → December 11 reviews initial work, revision, and application evidence.",
      teacherTakeaways: [
        "One identified reasoning gap and student next action.",
        "One rehearsed feedback prompt.",
        "A planned revision and new comparable individual task.",
        "An evidence plan that keeps actual, anticipated, and untested distinctions clear.",
      ],
    },
  },
  {
    id: "plc-2026-12-11-review-follow-up",
    date: "2026-12-11",
    displayDate: "Friday, December 11, 2026",
    title: "Review the Follow-Up and Choose What Comes Next",
    subtitle: "Compare what students showed before deciding what to change.",
    duration,
    audience,
    alignment:
      "Lesson Internalization Tool (2026–27), p. 4: After the Lesson—Reflection and Forward Planning; Post-Lesson Sharing.",
    objectives: [
      "Name the actual lesson, teaching date, task, criterion, supports, and prompts used.",
      "Read initial responses, revisions, and new individual checks separately against the same criterion.",
      "Separate observation from inference, identify one limitation or unanswered question, and avoid class-wide or causal claims.",
      "Choose one next task and follow-up check with a teaching date and review date.",
    ],
    whatToBring: [
      "The criterion and task from the December 7–8 plan.",
      "Three to five linked anonymized responses, including revisions and new comparable individual checks when completed.",
      "Notes on supports and prompts actually used and the teaching date.",
    ],
    agenda: [
      {
        time: "0:00",
        duration: "4 min",
        activity: "Name what was taught",
        description:
          "Name the actual lesson, teaching date, task, criterion, and supports or prompts. State whether the planned move was used. Describe instruction rather than preparation; if untaught, label the move untested.",
        lead: "all",
      },
      {
        time: "4:00",
        duration: "6 min",
        activity: "Read the evidence first",
        description:
          "Read silently against the same criterion. Separate initial response, revision for feedback use, and new individual check for application. Mark a strength, remaining gap, and unanswered question. Participation is context, not mastery; a small sample is not classwide or causal proof.",
        lead: "all",
      },
      {
        time: "10:00",
        duration: "18 min",
        activity: "Post-lesson sharing",
        description:
          "Pairs take two 9-minute turns: actual context (2), evidence and questions (4), teacher decision (3). Triads take three 6-minute turns: 1/3/2. Cite responses against the criterion, prior instruction, prompts, and supports. Separate observation from inference and name uncertainty. Evidence comes before advice; the teacher decides.",
        lead: "all",
      },
      {
        time: "28:00",
        duration: "12 min",
        activity: "Choose what comes next",
        description:
          "Retain provisionally when the new check shows target reasoning and keep checking beyond the sample. Refine a remaining gap without lowering demand, or extend secure reasoning into a new context. Record one next task, the same criterion, and a follow-up check. If evidence is missing, use actual recent work and keep the planned move’s effect untested.",
        lead: "all",
      },
      {
        time: "40:00",
        duration: "6 min",
        activity: "Record the finding and the revisit",
        description:
          "In existing notes, cite a response, what it shows, and one limitation or open question. Record the next action, teaching date, follow-up check, and review date. If untaught or incomplete, keep realistic teaching and later review dates; do not invent a result.",
        lead: "all",
      },
    ],
    facilitatorNotes: [
      {
        slide: "Slides 1–6",
        role: "all",
        note:
          "Use the six-slide deck with the provided agenda. Read actual work before advice, distinguish revision from new-check application, retain required supports, and keep findings limited to the available anonymized sample.",
      },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-12-11_Review_Follow_Up_Professional.pptx"),
    slidesDownloads: [
      {
        label: "December 11 PLC — Editable PowerPoint",
        filename: "2026-12-11_Review_Follow_Up_Professional.pptx",
        url: asset("2026-12-11_Review_Follow_Up_Professional.pptx"),
        type: "pptx",
      },
    ],
    agendaPdf: {
      label: "December 11 PLC — Printable Agenda",
      filename: "NBHS_Science_PLC_Agenda_2026-12-11.pdf",
      url: asset("NBHS_Science_PLC_Agenda_2026-12-11.pdf"),
      type: "pdf",
    },
    agendaVersion,
    resources: [
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-11.pdf", "11", "pdf"),
      agendaResource("NBHS_Science_PLC_Agenda_2026-12-11.docx", "11", "doc"),
      deckResource(
        "2026-12-11_Review_Follow_Up_Professional.pptx",
        "December 11 PLC — Original Editable PowerPoint",
      ),
      lessonTool,
      postLesson,
      weeklyOverviewPdf,
      weeklyOverviewDocx,
      completePackage,
    ],
    sessionInfo: {
      overview:
        "Teachers name what was actually taught and read the evidence against the same criterion. Initial responses, revisions, and new comparable individual checks remain separate so feedback use is not confused with application. Each interpretation cites a response and identifies a remaining gap or unanswered question.\n\nPost-lesson sharing moves from actual context to evidence and then to the teacher’s decision. The next task keeps the criterion and learning demand in view. When evidence is missing or the planned move was not used, the effect remains untested and the follow-up receives a realistic review date.",
      whyItMatters:
        "Separating the response types makes the instructional decision more precise. A supported finding with a stated limitation is more useful than a broad claim from participation or a small sample.",
      learningArc:
        "December 7 plans one evidence-linked response and individual check → December 8 rehearses feedback, revision, and a comparable check → December 11 reviews what was taught and what the separate samples show before choosing the next action.",
      teacherTakeaways: [
        "An actual context and supported finding.",
        "A marked strength, remaining gap, and unanswered question.",
        "One next instructional action that preserves the criterion.",
        "A follow-up check, teaching date, limitation, and review date.",
      ],
    },
  },
];

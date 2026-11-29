import type { PLCSession, Resource } from "./plcData";

// Same resources on both published sites; only their hosting paths differ.
const asset = (filename: string, storagePath: string) =>
  import.meta.env.BASE_URL === "/nbhs-science/" ? `assets/plc/${filename}` : storagePath;

const cycleResources: Resource[] = [
  {
    title: "November 23, 24 & 30 — PowerPoints and Agendas ZIP",
    description: "Six files organized by PLC day: one editable PowerPoint and one printable agenda for each session.",
    url: asset("Science_PLC_Nov23_Nov24_Nov30_PowerPoints_and_Agendas.zip", "/manus-storage/Science_PLC_Nov23_Nov24_Nov30_PowerPoints_and_Agendas_4e904f31.zip"),
    type: "archive",
  },
  {
    title: "Lesson Internalization Tool (2026–27)",
    description: "Connect learning criteria, student assets and language demands, anticipated responses, access, feedback, pacing, and after-lesson reflection.",
    url: asset("LessonInternalizationTool_2026-27.pdf", "/manus-storage/LessonInternalizationTool_2026-27_377e44bf.pdf"),
    type: "pdf",
  },
];
const newCycleResources: Resource[] = [
  {
    title: "November 30, December 1 & 4 — Complete PLC Packet",
    description: "Eleven files organized by day: the three approved PowerPoints, three agendas in Word and PDF, and the cycle overview in Word and PDF.",
    url: asset("Science_PLC_Nov30_Dec1_Dec4_Final_Packet.zip", "/manus-storage/Science_PLC_Nov30_Dec1_Dec4_Final_Packet_8db47af6.zip"),
    type: "archive",
  },
  cycleResources[1],
  {
    title: "November 30, December 1 & 4 — Cycle Overview",
    description: "Three connected 46-minute sessions: internalize one lesson, refine and rehearse it, then review student learning and choose the next step.",
    url: asset("04_Cycle_Overview_Nov30_Dec1_Dec4_2026.pdf", "/manus-storage/04_Cycle_Overview_Nov30_Dec1_Dec4_2026_85657d79.pdf"),
    type: "pdf",
  },
];
const preLesson: Resource = {
  title: "Pre-Lesson Sharing Guide",
  description: "Share the teaching and learning focus; colleagues examine the task and anticipated responses before the teacher chooses one feasible change.",
  url: asset("PLC_Pre_Lesson_Sharing.pdf", "/manus-storage/PLC_Pre_Lesson_Sharing_dc352c2e.pdf"),
  type: "pdf",
};
const postLesson: Resource = {
  title: "Post-Lesson Sharing Guide",
  description: "What Happened → What Does the Evidence Tell Us → What’s Next. Describe actual student work before choosing a response.",
  url: asset("PLC_Post_Lesson_Sharing.pdf", "/manus-storage/PLC_Post_Lesson_Sharing_1d0305bc.pdf"),
  type: "pdf",
};

export const novemberFollowThroughSessions: PLCSession[] = [
  {
    id: "plc-2026-11-23-success-criteria",
    date: "2026-11-23",
    displayDate: "Monday, November 23, 2026",
    title: "Make Success Criteria Useful to Students",
    subtitle: "From Feedback to Independent Scientific Thinking — Student Self-Check",
    duration: "46 Minutes",
    audience: "Grades 9–12 Science Teachers — All Science Courses (OSE + non-OSE)",
    alignment: "Lesson Internalization Tool: After the Lesson → Deep Dive 1; Every Day Q1–Q2; Deep Dive 2–3; pre-lesson teaching and learning focus",
    objectives: [
      "Carry forward a learning need and the selected November 20 next step, if that evidence is available.",
      "Select one scientific-reasoning criterion and a targeted language demand students can locate in their own work.",
      "Embed a student self-check and revision opportunity while preserving required access supports.",
      "Set a realistic teaching date and a plan to collect initial and revised student responses.",
    ],
    whatToBring: [
      "An existing upcoming lesson and its student task, exemplar, and success criteria",
      "Actual November 20 evidence and the selected next step, if available",
      "The existing lesson planning tool or notes; no additional paperwork is required",
    ],
    agenda: [
      { time: "0:00", duration: "4 min", activity: "Reconnect to the Next Step", description: "Use actual November 20 evidence and the selected adjustment, if available. Identify the lesson and evidence source; name the learning need being carried forward.", lead: "all" },
      { time: "4:00", duration: "6 min", activity: "Choose One Useful Criterion", description: "Select one content or scientific-reasoning criterion and targeted language demand. Name relevant student assets, prior knowledge or home-language resources, and an access need.", lead: "all" },
      { time: "10:00", duration: "18 min", activity: "Pre-Lesson Sharing: Strengthen the Plan", description: "Pairs take two 9-minute turns: teaching/learning focus (2), peer examination of the task, exemplar, and self-check (4), teacher selection of one change (3). Triads take three 6-minute turns: share (1), questions (3), decision (2).", lead: "all" },
      { time: "28:00", duration: "12 min", activity: "Write and Rehearse the Student Self-Check", description: "Students find evidence of the criterion in their response, model, or calculation; name what is present or missing; revise one part; and explain why the revision better meets the criterion. Choose an access support without giving away the reasoning and protect thinking and revision time.", lead: "all" },
      { time: "40:00", duration: "6 min", activity: "Commit and Carry the Same Plan to Tuesday", description: "Record the change, teaching date before or after recess, criterion, and collection plan for 3–5 students’ actual initial and revised samples with support-use notes. Keep the same plan, task, exemplar, and self-check for Tuesday.", lead: "all" },
    ],
    facilitatorNotes: [
      { slide: "Reconnect and choose the criterion", role: "all", note: "Use confirmed evidence rather than assume November 20 outcomes. Ask: Can a student locate this criterion in their own work? Does the self-check reveal scientific reasoning or only completion?" },
      { slide: "Pre-lesson sharing and rehearsal", role: "all", note: "The teacher chooses one feasible change. Ask which access support preserves the grade-level demand. Independent means student reasoning, not unsupported work; retain accommodations, language supports, modeling, relevant prior knowledge, and laboratory safety." },
      { slide: "Commitment", role: "all", note: "Record the teaching date and evidence plan in the existing lesson/tool. This is preparation, not a claim of completed learning gains. Carry the same focus into November 24." },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-11-23_Make_Success_Criteria_Useful_to_Students.pptx", "/manus-storage/2026-11-23_Make_Success_Criteria_Useful_to_Students_9c421bf0.pptx"),
    slidesDownloads: [{ label: "November 23 PLC — Editable PowerPoint", filename: "2026-11-23_Make_Success_Criteria_Useful_to_Students.pptx", url: asset("2026-11-23_Make_Success_Criteria_Useful_to_Students.pptx", "/manus-storage/2026-11-23_Make_Success_Criteria_Useful_to_Students_9c421bf0.pptx"), type: "pptx" }],
    agendaPdf: { label: "November 23 PLC — Printable Agenda", filename: "2026-11-23_PLC_Agenda_Make_Success_Criteria_Useful.pdf", url: asset("2026-11-23_PLC_Agenda_Make_Success_Criteria_Useful.pdf", "/manus-storage/2026-11-23_PLC_Agenda_Make_Success_Criteria_Useful_347f17c7.pdf"), type: "pdf" },
    agendaVersion: "Both",
    resources: [...cycleResources, preLesson],
    sessionInfo: {
      overview: "This session continues the November 16–20 lesson-improvement cycle by making one success criterion useful to students. Teachers use an existing lesson to plan a self-check that asks students to find evidence in their work, revise one part, and explain the improvement.\n\nPeer examination helps refine the task and access supports. Teachers leave with one feasible change and an evidence plan, then carry the same lesson into Tuesday’s feedback rehearsal.",
      whyItMatters: "A visible criterion becomes useful when students apply it to their own scientific reasoning, not simply check that work is complete.",
      learningArc: "November 23: criterion and student self-check → November 24: feedback, revision, and a new comparable check. November 30 begins a new post-break cycle by internalizing a lesson for that week; any evidence from this routine, if it was taught, carries into that cycle. No PLC is scheduled during Thanksgiving recess, November 25–27.",
      teacherTakeaways: ["One student-facing self-check tied to scientific reasoning.", "An access support that preserves rigor.", "One revision to an existing lesson.", "A teaching date and plan for initial and revised samples."],
    },
  },
  {
    id: "plc-2026-11-24-feedback-revision-check",
    date: "2026-11-24",
    displayDate: "Tuesday, November 24, 2026",
    title: "Plan Feedback, Revision, and an Independent Check",
    subtitle: "From Feedback to Independent Scientific Thinking — Rehearse and Plan",
    duration: "46 Minutes",
    audience: "Grades 9–12 Science Teachers — All Science Courses (OSE + non-OSE)",
    alignment: "Lesson Internalization Tool: Every Day Q3–Q4; Deep Dive 4–5; pre-lesson teaching and learning focus",
    objectives: [
      "Rehearse concise feedback that returns the reasoning to students and leads to a specific revision.",
      "Prepare a short new comparable task that checks the same criterion without copying the previous answer.",
      "Finalize access supports, pacing, materials, and collection timing in the same lesson sequence.",
      "Set a realistic teaching and evidence-review plan around Thanksgiving recess.",
    ],
    whatToBring: ["Monday’s revised lesson plan and student task", "The same learning criterion, exemplar, and student self-check", "An actual response if the lesson has already been taught"],
    agenda: [
      { time: "0:00", duration: "4 min", activity: "Keep Monday’s Focus", description: "Return to the same criterion and self-check. If the lesson was taught before this PLC, use an actual response to plan the next opportunity.", lead: "all" },
      { time: "4:00", duration: "6 min", activity: "Specify Revision and a Fresh Task", description: "Name what students will revise after feedback. Draft a short fresh task with changed data, model, or context that checks the same reasoning at the same demand—not a more difficult new topic.", lead: "all" },
      { time: "10:00", duration: "18 min", activity: "Rehearse Feedback That Returns the Thinking", description: "Pairs take two 9-minute turns: explain the initial response/task (2), partner plays a student while the teacher rehearses feedback and self-check (4), revise the plan (3). Triads take three 6-minute turns: context (1), rehearsal (3), revision (2).", lead: "all" },
      { time: "28:00", duration: "12 min", activity: "Finalize the Individual Check and Access Plan", description: "Prepare the fresh check, exemplar, and criterion. Students apply the criterion individually without an additional corrective teacher prompt. Retain required supports; decide pacing, materials/setup, and collection timing. Protect student thinking and revision time.", lead: "all" },
      { time: "40:00", duration: "6 min", activity: "Set a Realistic Teaching and Evidence Plan", description: "Record a teaching date before or after recess. If this routine is taught before recess, keep the task/criterion and 3–5 students’ de-identified initial, revised, and new-check responses for review in the next cycle. The November 30 PLC begins a new lesson cycle. No PLC during Thanksgiving recess, November 25–27.", lead: "all" },
    ],
    facilitatorNotes: [
      { slide: "Keep the same criterion", role: "all", note: "Ask: What will students actually revise after feedback? The new task should reveal the same reasoning at the same demand, not introduce a harder topic." },
      { slide: "Feedback rehearsal", role: "all", note: "Rehearse accurate, partial, or mistaken responses. Ask: What prompt returns reasoning to the student? Keep feedback concise and leave space for the student to act." },
      { slide: "Independent check and implementation", role: "all", note: "Independent reasoning does not mean removing access. Retain accommodations, language supports, prior-knowledge/home-language resources, modeling, and safety. Record an honest date; if teaching occurs after recess, set a later evidence review rather than imply November 30 evidence exists." },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-11-24_Plan_Feedback_Revision_Independent_Check.pptx", "/manus-storage/2026-11-24_Plan_Feedback_Revision_Independent_Check_98c1a15a.pptx"),
    slidesDownloads: [{ label: "November 24 PLC — Editable PowerPoint", filename: "2026-11-24_Plan_Feedback_Revision_Independent_Check.pptx", url: asset("2026-11-24_Plan_Feedback_Revision_Independent_Check.pptx", "/manus-storage/2026-11-24_Plan_Feedback_Revision_Independent_Check_98c1a15a.pptx"), type: "pptx" }],
    agendaPdf: { label: "November 24 PLC — Printable Agenda", filename: "2026-11-24_PLC_Agenda_Plan_Feedback_and_Independent_Check.pdf", url: asset("2026-11-24_PLC_Agenda_Plan_Feedback_and_Independent_Check.pdf", "/manus-storage/2026-11-24_PLC_Agenda_Plan_Feedback_and_Independent_Check_0bad0aa9.pdf"), type: "pdf" },
    agendaVersion: "Both",
    resources: [...cycleResources, preLesson],
    sessionInfo: {
      overview: "Teachers return to Monday’s lesson and rehearse the feedback-to-revision routine with a colleague. They then design a short new comparable task that checks whether students can apply the same reasoning individually, with required supports retained.\n\nThe session closes with a realistic teaching date and plan for initial, revised, and new-check responses. Existing lesson plans and working tools are sufficient.",
      whyItMatters: "A revised answer shows how students used feedback. A new comparable task provides a separate opportunity to examine whether they can apply the same reasoning without an additional corrective prompt.",
      learningArc: "The November 23 self-check becomes a rehearsed feedback, revision, and individual-check routine on November 24. Any actual work from this routine, if it was taught, is reviewed in the next cycle; November 30 begins a new post-break lesson cycle. Thanksgiving recess is November 25–27.",
      teacherTakeaways: ["A rehearsed feedback prompt and student revision action.", "A fresh comparable individual check.", "An access, pacing, and materials plan.", "A realistic teaching date and evidence collection plan."],
    },
  },
  {
    id: "plc-2026-11-30-independent-reasoning",
    date: "2026-11-30",
    displayDate: "Monday, November 30, 2026",
    title: "Internalize This Week’s Science Lesson",
    subtitle: "Clarify the Learning and Anticipate Student Thinking",
    duration: "46 Minutes",
    audience: "Grades 9–12 Science Teachers — All Science Courses (OSE + non-OSE)",
    alignment: "Lesson Internalization Tool: Every Day Q1–Q4, pp. 1–2; Team Deep Dive Steps 1–5 as targeted prompts; Pre-Lesson Sharing.",
    objectives: [
      "Review one lesson scheduled for this week and clarify the content, reasoning, and language students will demonstrate.",
      "Complete the key student task and annotate an exemplar or clear success criterion.",
      "Use knowledge of students to anticipate one important challenge and plan an access support.",
      "Choose one teaching move and a student-work check to carry into Tuesday and Friday.",
    ],
    whatToBring: [
      "One existing science lesson you will teach this week, including its student task and materials",
      "An exemplar, success criteria, or exit ticket if already available",
      "Your existing lesson planning notes; recent student work is optional",
    ],
    agenda: [
      { time: "0:00", duration: "4 min", activity: "Select This Week’s Lesson", description: "Name the lesson and intended teaching date. Carry forward one useful learning need from earlier PLC work or recent evidence, if available. Keep the focus on this week’s lesson, not a recap of the whole pre-break cycle.", lead: "all", slides: "Slides 1–2" },
      { time: "4:00", duration: "6 min", activity: "Do the Key Task and Clarify the Learning", description: "Work through the key question as a student. Identify the content and language objective, why the learning matters, and one observable success criterion. Note relevant prior knowledge, student experiences or home-language resources, and a likely barrier.", lead: "all", slides: "Slide 3" },
      { time: "10:00", duration: "18 min", activity: "Pre-Lesson Sharing: Examine the Plan", description: "Pairs: two 9-minute turns—teaching and learning focus (2), peer questions about the task, exemplar, anticipated thinking, and evidence (4), teacher selects one adjustment (3). Triads: three 6-minute turns—share (1), questions (3), decision (2).", lead: "all", slides: "Slide 4" },
      { time: "28:00", duration: "12 min", activity: "Plan One Key Thinking Moment", description: "Anticipate an accurate response, a partial response, and a likely misconception at one important point. Write one response that returns the reasoning to students. Plan a relevant access support or purposeful discussion opportunity without lowering the learning demand.", lead: "all", slides: "Slide 5" },
      { time: "40:00", duration: "6 min", activity: "Set the Teaching and Evidence Plan", description: "Confirm the teaching date, pacing, materials, required supports, and individual check. Record one chosen adjustment in the existing lesson notes. Bring the same task, criterion, and plan Tuesday; plan to collect a small range of student responses for Friday.", lead: "all", slides: "Slide 6" },
    ],
    facilitatorNotes: [
      { slide: "Slides 1–2", role: "all", note: "Monday starts a new post-break cycle while retaining earlier routines: a visible criterion, student reasoning, useful feedback, and a practical evidence check. Do not require evidence of an untaught pre-break routine." },
      { slide: "Slides 3–4", role: "all", note: "Ask where the scientific thinking happens and what students must say, write, model, or calculate. Use the attached tool’s Every Day questions; do not require a complete Deep Dive form in 46 minutes." },
      { slide: "Slides 5–6", role: "all", note: "Student assets and access are part of internalization, not an add-on. Keep required accommodations, language supports, and laboratory safety; choose one feasible change rather than several new goals." },
      { slide: "Slide 6 — Fallback", role: "all", note: "If no recent student work is available, internalize the upcoming task using the curriculum and known student needs. Mark anticipated responses as predictions, not observed outcomes." },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-11-30_Internalize_Science_Lesson_Professional.pptx", "/manus-storage/2026-11-30_Internalize_Science_Lesson_Professional_cc29bede.pptx"),
    slidesDownloads: [{ label: "November 30 PLC — Editable PowerPoint", filename: "2026-11-30_Internalize_Science_Lesson_Professional.pptx", url: asset("2026-11-30_Internalize_Science_Lesson_Professional.pptx", "/manus-storage/2026-11-30_Internalize_Science_Lesson_Professional_cc29bede.pptx"), type: "pptx" }],
    agendaPdf: { label: "November 30 PLC — Printable Agenda", filename: "01_Agenda_Mon_Nov30_2026.pdf", url: asset("01_Agenda_Mon_Nov30_2026.pdf", "/manus-storage/01_Agenda_Mon_Nov30_2026_d45fc4db.pdf"), type: "pdf" },
    agendaVersion: "Both",
    resources: [...newCycleResources, preLesson, {
      title: "November 30 PLC — Editable Agenda (Word)",
      description: "The matching agenda with timed meeting rows, protocol connection, and space to record decisions together.",
      url: asset("01_Agenda_Mon_Nov30_2026.docx", "/manus-storage/01_Agenda_Mon_Nov30_2026_1adeb2af.docx"),
      type: "doc",
    }],
    sessionInfo: {
      overview: "This session starts a new planning-and-review cycle after Thanksgiving, carrying forward earlier work on success criteria, scientific reasoning, purposeful discussion, and feedback students use. Teachers internalize one science lesson scheduled for this week, complete its key task, and clarify the content, reasoning, and language students will demonstrate. The pre-break plan is not assumed to have been taught.\n\nPre-lesson sharing helps each teacher choose one practical teaching move, anticipate an important challenge, and plan an access support and individual evidence check. Use existing curriculum and lesson notes; no additional planning form is required. If no recent student work is available, use the upcoming task and known student needs, labeling anticipated responses as predictions rather than observed outcomes.",
      whyItMatters: "Working through the key task before instruction makes the scientific thinking and learning criterion visible. Anticipating student responses and planning access helps teachers respond without taking the reasoning away from students.",
      learningArc: "November 30: internalize this week’s lesson → December 1: refine and rehearse the same lesson → December 4: review actual student learning and choose the next step. Carry forward useful earlier routines, but do not assume the pre-break plan was taught. One lesson, one key thinking moment, one practical teaching move.",
      teacherTakeaways: ["An annotated key task and learning criterion", "One anticipated challenge and teaching response", "An access, pacing, and materials plan", "A teaching date and individual evidence check"],
    },
  },
  {
    id: "plc-2026-12-01-refine-rehearse",
    date: "2026-12-01",
    displayDate: "Tuesday, December 1, 2026",
    title: "Refine and Rehearse This Week’s Lesson",
    subtitle: "Keep the Thinking with Students",
    duration: "46 Minutes",
    audience: "Grades 9–12 Science Teachers — All Science Courses (OSE + non-OSE)",
    alignment: "Lesson Internalization Tool: Every Day Q3–Q4, p. 2; revisit Q1–Q2 as needed; Team Deep Dive Steps 4–5; Pre-Lesson Sharing.",
    objectives: [
      "Keep Monday’s lesson and learning criterion, using actual evidence if the lesson has already been taught.",
      "Rehearse one targeted question or feedback move for anticipated or actual student thinking.",
      "Refine the student task, participation opportunity, access supports, and pacing without adding new goals.",
      "Finalize a brief individual check and the evidence to review Friday.",
    ],
    whatToBring: [
      "Monday’s lesson, key task, exemplar or criterion, and selected adjustment",
      "Any actual student response collected since Monday, if available",
      "The existing lesson notes and planned check for understanding",
    ],
    agenda: [
      { time: "0:00", duration: "4 min", activity: "Return to Monday’s Lesson", description: "Confirm the same content and language objective, key thinking moment, and selected adjustment. If the lesson has already been taught, use an actual response to plan its next segment or a closely connected follow-up task.", lead: "all", slides: "Slides 1–2" },
      { time: "4:00", duration: "6 min", activity: "Choose the Response to Rehearse", description: "Examine an actual or anticipated partial response or misconception. Identify exactly where the reasoning breaks down and what evidence, model, data, or text the student should reconsider. Label anticipated responses clearly.", lead: "all", slides: "Slide 3" },
      { time: "10:00", duration: "18 min", activity: "Rehearse the Teaching Move", description: "Pairs: two 9-minute turns—explain the task and learning focus (2), partner plays a student while the teacher rehearses a prompt and student action (4), refine the move (3). Triads: three 6-minute turns—context (1), rehearsal (3), revision (2).", lead: "all", slides: "Slide 4" },
      { time: "28:00", duration: "12 min", activity: "Finalize Access, Pacing, and the Check", description: "Protect time for individual thinking, purposeful partner discussion, and revision where useful. Retain required supports and safety. Finalize one brief response that reveals the learning criterion; decide what to look and listen for during instruction.", lead: "all", slides: "Slide 5" },
      { time: "40:00", duration: "6 min", activity: "Prepare Friday’s Evidence", description: "Confirm the teaching or follow-up date. Bring the task, criterion, and 3–5 anonymized responses showing a range of understanding, plus concise notes on supports and prompts used. Initial and revised responses are useful if revision occurs; a new comparable check is optional when appropriate.", lead: "all", slides: "Slide 6" },
    ],
    facilitatorNotes: [
      { slide: "Slides 1–2", role: "all", note: "Keep the same lesson and focus rather than begin a second unrelated plan. If Monday’s lesson was already taught, refine a related next task using actual evidence." },
      { slide: "Slides 3–4", role: "all", note: "Ask what the student will do after the teacher’s prompt. Avoid replacing student reasoning with a teacher explanation or adding several strategies at once." },
      { slide: "Slides 5–6", role: "all", note: "The December 2 close-reading PD may strengthen a text-based lesson, but it is not a prerequisite or an extra PLC assignment. Record only supports and teaching actions actually used." },
      { slide: "Slide 6 — Fallback", role: "all", note: "If the lesson has not yet been taught, rehearse anticipated responses and keep the teaching date realistic. If no individual response can be collected by Friday, identify the gap and set a later review." },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-12-01_Refine_and_Rehearse_Lesson_Professional.pptx", "/manus-storage/2026-12-01_Refine_and_Rehearse_Lesson_Professional_88b315f6.pptx"),
    slidesDownloads: [{ label: "December 1 PLC — Editable PowerPoint", filename: "2026-12-01_Refine_and_Rehearse_Lesson_Professional.pptx", url: asset("2026-12-01_Refine_and_Rehearse_Lesson_Professional.pptx", "/manus-storage/2026-12-01_Refine_and_Rehearse_Lesson_Professional_88b315f6.pptx"), type: "pptx" }],
    agendaPdf: { label: "December 1 PLC — Printable Agenda", filename: "02_Agenda_Tue_Dec1_2026.pdf", url: asset("02_Agenda_Tue_Dec1_2026.pdf", "/manus-storage/02_Agenda_Tue_Dec1_2026_c95f9780.pdf"), type: "pdf" },
    agendaVersion: "Both",
    resources: [...newCycleResources, preLesson, {
      title: "December 1 PLC — Editable Agenda (Word)",
      description: "The matching agenda with timed meeting rows, protocol connection, and space to record decisions together.",
      url: asset("02_Agenda_Tue_Dec1_2026.docx", "/manus-storage/02_Agenda_Tue_Dec1_2026_46d702b4.docx"),
      type: "doc",
    }],
    sessionInfo: {
      overview: "Teachers return to Monday’s lesson, learning criterion, and selected adjustment rather than start an unrelated plan. They examine an actual or anticipated student response and rehearse one targeted question or feedback move that keeps the thinking with students. If the lesson was already taught, use actual evidence to refine its next segment or a closely connected follow-up task.\n\nThe session finalizes participation, access, pacing, and a brief individual learning check in existing lesson notes. Teachers plan to bring the task, criterion, and 3–5 anonymized responses Friday. If the lesson is still untaught, label anticipated responses clearly and keep the teaching date realistic; if individual evidence cannot be collected by Friday, identify the gap and set a later review.",
      whyItMatters: "Rehearsing a specific prompt makes it easier to respond to partial understanding without replacing student reasoning with a teacher explanation. A brief individual check reveals learning that participation alone cannot establish.",
      learningArc: "November 30: internalize this week’s lesson → December 1: refine and rehearse the same lesson → December 4: review actual student learning and plan the next step. The December 2 close-reading PD may strengthen a text-based lesson, but it is not a prerequisite or an extra PLC assignment.",
      teacherTakeaways: ["One rehearsed question or feedback move", "A refined participation and access plan", "A brief individual learning check", "A clear student-work collection plan for Friday"],
    },
  },
  {
    id: "plc-2026-12-04-review-student-learning",
    date: "2026-12-04",
    displayDate: "Friday, December 4, 2026",
    title: "Review Student Learning and Plan the Next Step",
    subtitle: "Use Evidence from This Week’s Lesson",
    duration: "46 Minutes",
    audience: "Grades 9–12 Science Teachers — All Science Courses (OSE + non-OSE)",
    alignment: "Lesson Internalization Tool: After the Lesson—Reflection and Forward Planning, p. 4; revisit Every Day Q1, Q3–Q4; Post-Lesson Sharing.",
    objectives: [
      "Describe what was actually taught and examine individual work against the planned learning criterion.",
      "Identify a sample-grounded strength, a misconception or incomplete understanding, and an unanswered question.",
      "Use the post-lesson sharing sequence to choose one targeted response for the next lesson.",
      "Record when the response will occur and what follow-up evidence will be reviewed.",
    ],
    whatToBring: [
      "This week’s actual lesson task and learning criterion",
      "3–5 anonymized student responses showing a range of understanding, if available",
      "Brief implementation notes, including the teaching date and supports or prompts used",
    ],
    agenda: [
      { time: "0:00", duration: "4 min", activity: "Name What Was Taught", description: "Identify the actual lesson, teaching date, criterion, and selected move. Briefly note what changed from the plan, including pacing, participation, and supports. Distinguish planned actions from completed instruction.", lead: "all", slides: "Slides 1–2" },
      { time: "4:00", duration: "6 min", activity: "Read Student Work Before Interpreting", description: "Silently examine individual responses against the content, reasoning, and language criterion. Mark a demonstrated strength, a partial understanding or misconception, and a question. Use individual work to check what group participation cannot show.", lead: "all", slides: "Slide 3" },
      { time: "10:00", duration: "18 min", activity: "Post-Lesson Sharing: Evidence to Next Step", description: "Pairs: two 9-minute turns—What Happened (2), What Does the Evidence Tell Us (4), What’s Next—teacher chooses a response (3). Triads: three 6-minute turns—context (1), evidence (3), next step (2). Cite the response that supports each interpretation.", lead: "all", slides: "Slide 4" },
      { time: "28:00", duration: "12 min", activity: "Plan One Targeted Response", description: "Preserve what worked. Choose re-engagement, an access adjustment, or extension based on the observed need. Refine the next task or question and a brief follow-up check; retain required supports and the intended learning demand.", lead: "all", slides: "Slide 5" },
      { time: "40:00", duration: "6 min", activity: "Record the Next Action and Review Date", description: "Record one action, its teaching date, the learning evidence to collect, and a realistic revisit date. State what the samples show and what remains uncertain. Carry the finding into the next lesson-internalization cycle.", lead: "all", slides: "Slide 6" },
    ],
    facilitatorNotes: [
      { slide: "Slides 3–4", role: "all", note: "Follow What Happened → What Does the Evidence Tell Us → What’s Next. Read and describe the actual work before choosing an instructional response." },
      { slide: "Slides 3–5", role: "all", note: "Participation and task completion do not by themselves establish learning. A revision shows feedback use; a new comparable task can examine application without another corrective prompt, with required supports retained. A small sample does not establish class-wide mastery." },
      { slide: "Slides 1–2 and 6", role: "all", note: "If the planned lesson was not taught or evidence is incomplete, use actual recent work to refine the next lesson, mark the selected move as untested, and set a later review. Do not present predictions or missing work as learning gains." },
      { slide: "Slide 6 — Fallback", role: "all", note: "If this week’s lesson evidence is not available, use actual recent work to plan the next lesson and schedule a later review of the selected move. Do not claim its effect has been demonstrated." },
    ],
    slidesUrl: "",
    slidesDownloadUrl: asset("2026-12-04_Review_Learning_and_Next_Step_Professional.pptx", "/manus-storage/2026-12-04_Review_Learning_and_Next_Step_Professional_7fe2caa5.pptx"),
    slidesDownloads: [{ label: "December 4 PLC — Editable PowerPoint", filename: "2026-12-04_Review_Learning_and_Next_Step_Professional.pptx", url: asset("2026-12-04_Review_Learning_and_Next_Step_Professional.pptx", "/manus-storage/2026-12-04_Review_Learning_and_Next_Step_Professional_7fe2caa5.pptx"), type: "pptx" }],
    agendaPdf: { label: "December 4 PLC — Printable Agenda", filename: "03_Agenda_Fri_Dec4_2026.pdf", url: asset("03_Agenda_Fri_Dec4_2026.pdf", "/manus-storage/03_Agenda_Fri_Dec4_2026_bff79478.pdf"), type: "pdf" },
    agendaVersion: "Both",
    resources: [...newCycleResources, postLesson, {
      title: "December 4 PLC — Editable Agenda (Word)",
      description: "The matching agenda with timed meeting rows, protocol connection, and space to record decisions together.",
      url: asset("03_Agenda_Fri_Dec4_2026.docx", "/manus-storage/03_Agenda_Fri_Dec4_2026_46e4f0e8.docx"),
      type: "doc",
    }],
    sessionInfo: {
      overview: "Teachers describe what was actually taught and read individual student responses against this week’s planned content, reasoning, and language criterion. Post-lesson sharing follows What Happened → What Does the Evidence Tell Us → What’s Next, with each interpretation grounded in a specific response.\n\nEach teacher chooses one targeted next action, a follow-up learning check, a teaching date, and an evidence-review date in existing lesson notes. Participation or completion alone does not establish learning, and a small sample does not establish class-wide mastery. If this week’s lesson evidence is unavailable, use actual recent work to plan the next lesson, mark the selected move as untested, and schedule a later review rather than claim its effect.",
      whyItMatters: "Reading the actual work before choosing a response helps teachers preserve what worked and target the next learning need. Honest, sample-grounded conclusions distinguish observed learning from predictions, feedback use, and unanswered questions.",
      learningArc: "November 30: internalize this week’s lesson → December 1: refine and rehearse → December 4: review student learning and plan the next step. Carry the finding into the next lesson-internalization cycle. If the selected move remains untested or evidence is incomplete, set a realistic later review without claiming learning gains.",
      teacherTakeaways: ["A finding supported by a specific student response", "One targeted next instructional action", "A follow-up learning check", "A teaching date and evidence-review date"],
    },
  },
];

// Preserve the facilitator slide references used on the prior published records.
novemberFollowThroughSessions.filter((session) => session.date === "2026-11-23" || session.date === "2026-11-24").forEach((session) => {
  const slideReferences = ["Slides 1–2", "Slide 3", "Slide 4", "Slide 5", "Slide 6"];
  session.agenda.forEach((item, index) => {
    item.slides = slideReferences[index];
  });
});

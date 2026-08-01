"use strict";

const TEST_SECONDS = 30 * 60;
const STORAGE_KEY = "b1-education-reading-practice-v1";

const passages = [
  {
    id: 1,
    title: "Passage 1: Choosing the Right Educational Path",
    paragraphs: [
      "Choosing the right path after secondary school can shape a student’s future. At Green Valley School, the curriculum combines academic subjects with practical learning. All students must attend classes regularly because education is compulsory until the age of sixteen. They also complete a final assessment at the end of each term.",
      "Students who want to continue their studies can enroll in university and work toward a degree. To enter some programs, they may need a language certificate or another qualification. However, university can be expensive because tuition fees are often high. For this reason, many students apply for a scholarship. The school’s career office is an important resource because it provides information about courses, financial support, and job opportunities.",
      "Not every student chooses university immediately. Some take a gap year to travel, work, or improve their literacy and communication skills. Others prefer vocational education, which prepares them for specific jobs such as electrician, chef, or mechanic. This route can be a practical choice for students who enjoy learning by doing.",
      "Green Valley also gives special support to students who are at risk of becoming a dropout. Each student is matched with a mentor who offers advice and encouragement. Teachers believe that good discipline and active learning are essential. Therefore, students are expected to participate in discussions, group projects, and workshops. They also attend a weekly lecture given by local professionals. Through these activities, students learn that success does not depend on one single path, but on choosing the path that best matches their goals and abilities."
    ],
    questions: [
      {
        n: 1,
        type: "Reference",
        text: "The word “They” in paragraph 1 refers to ________.",
        options: {
          A: "all students at Green Valley School",
          B: "academic subjects",
          C: "secondary schools",
          D: "practical activities"
        },
        answer: "A",
        evidenceRefs: ["0-2", "0-3"],
        evidence: "“All students must attend classes regularly ... They also complete a final assessment at the end of each term.” The pronoun “They” refers to all students."
      },
      {
        n: 2,
        type: "Purpose",
        text: "Why does the writer mention that tuition fees are often high?",
        options: {
          A: "To discourage students from attending university",
          B: "To explain why university courses are difficult",
          C: "To explain why many students apply for scholarships",
          D: "To compare academic and vocational education"
        },
        answer: "C",
        evidenceRefs: ["1-2", "1-3"],
        evidence: "“University can be expensive because tuition fees are often high. For this reason, many students apply for a scholarship.”"
      },
      {
        n: 3,
        type: "Factual",
        text: "What information does the school’s career office provide?",
        options: {
          A: "Only information about university degrees",
          B: "Information about school discipline",
          C: "Information about courses, financial support, and jobs",
          D: "Information about overseas travel"
        },
        answer: "C",
        evidenceRefs: ["1-4"],
        evidence: "The career office “provides information about courses, financial support, and job opportunities.”"
      },
      {
        n: 4,
        type: "Negative factual",
        text: "Which of the following is NOT mentioned as something students may do during a gap year?",
        options: {
          A: "Travel",
          B: "Work",
          C: "Earn a university degree",
          D: "Improve their literacy skills"
        },
        answer: "C",
        evidenceRefs: ["2-1"],
        evidence: "The passage mentions travelling, working, and improving literacy and communication skills, but it does not mention earning a university degree during a gap year."
      },
      {
        n: 5,
        type: "Reference",
        text: "The phrase “This route” in paragraph 3 refers to ________.",
        options: {
          A: "taking a gap year",
          B: "choosing vocational education",
          C: "attending university",
          D: "improving communication skills"
        },
        answer: "B",
        evidenceRefs: ["2-2", "2-3"],
        evidence: "“Others prefer vocational education ... This route can be a practical choice ...” Therefore, “This route” refers to vocational education."
      },
      {
        n: 6,
        type: "Negative factual",
        text: "Which job is NOT mentioned as an example of a vocational career?",
        options: {
          A: "Chef",
          B: "Lawyer",
          C: "Electrician",
          D: "Mechanic"
        },
        answer: "B",
        evidenceRefs: ["2-2"],
        evidence: "The passage lists “electrician, chef, or mechanic.” Lawyer is not mentioned."
      },
      {
        n: 7,
        type: "Factual",
        text: "Who gives the weekly lectures at Green Valley School?",
        options: {
          A: "Local professionals",
          B: "University students",
          C: "School dropouts",
          D: "Parents"
        },
        answer: "A",
        evidenceRefs: ["3-4"],
        evidence: "Students “attend a weekly lecture given by local professionals.”"
      },
      {
        n: 8,
        type: "Main idea",
        text: "What is the main idea of paragraph 4?",
        options: {
          A: "Green Valley supports students through mentoring and active learning.",
          B: "Local professionals want to become teachers.",
          C: "Students with poor discipline must leave school.",
          D: "Weekly lectures are more important than regular classes."
        },
        answer: "A",
        evidenceRefs: ["3-0", "3-1", "3-3", "3-4"],
        evidence: "Paragraph 4 describes support for potential dropouts, mentors, participation in activities, and weekly lectures."
      },
      {
        n: 9,
        type: "Main idea",
        text: "What is the main idea of the passage?",
        options: {
          A: "University is the only successful path after school.",
          B: "Vocational education is easier than academic education.",
          C: "Students should always take a gap year before university.",
          D: "Students can choose different educational paths based on their needs and goals."
        },
        answer: "D",
        evidenceRefs: ["3-5"],
        evidence: "The conclusion states that success depends on “choosing the path that best matches their goals and abilities.”"
      },
      {
        n: 10,
        type: "Purpose",
        text: "Why does the writer describe several different educational paths?",
        options: {
          A: "To show that vocational education is the cheapest option",
          B: "To persuade every student to attend university",
          C: "To explain why students should leave school early",
          D: "To show that students can succeed through different choices"
        },
        answer: "D",
        evidenceRefs: ["3-5"],
        evidence: "The final sentence explains that success does not depend on one single path and that students should choose a path matching their goals and abilities."
      }
    ]
  },
  {
    id: 2,
    title: "Passage 2: Lan’s First Year at University",
    paragraphs: [
      "When Lan started her first year at university, she believed that success depended mainly on intelligence. However, she soon learned that good study habits were just as important. During the first week, her mentor explained that students should attend a class regularly, take clear notes, and ask questions whenever they did not understand something. Missing lessons could make it difficult to follow later topics.",
      "Lan wanted to get a degree in environmental science, so she created a weekly study plan. She reviewed her notes every evening and worked with classmates before tests. Her goal was not simply to do well in a subject or test, but to understand how the knowledge could be used in real life. For one course, students had to do research into something connected with local environmental problems. Lan’s group chose plastic waste in rivers and interviewed people in nearby communities.",
      "At first, Lan found academic writing difficult. She once forgot to hand in an assignment before the deadline and lost several marks. After that experience, she started using a calendar to record important dates. Before she had to take an exam, she divided the material into small sections instead of studying everything in one night. This method helped her feel calmer and remember more information.",
      "Money was another concern. Lan hoped to get a scholarship because her family could not easily pay all her university costs. The scholarship required strong grades, regular attendance, and participation in community projects. Therefore, she volunteered in a recycling campaign and continued to make progress in her courses.",
      "Lan also learned that students should not be absent from class without a good reason. One of her friends missed many lessons because he worked late at a café. He began to fall behind and worried that he might fail a subject or an exam. Lan encouraged him to speak to their mentor, who helped him adjust his work schedule.",
      "By the end of the year, Lan understood that university success was not based on talent alone. Planning, regular effort, asking for support, and learning from mistakes were equally necessary. Her experience showed that small daily actions could lead to both academic achievement and personal growth."
    ],
    questions: [
      {
        n: 1,
        type: "Main idea",
        text: "What is the main idea of paragraph 2?",
        options: {
          A: "Environmental science is easier than other subjects.",
          B: "Lan used planning and practical research to support her studies.",
          C: "Students should avoid working in groups.",
          D: "Lan wanted to change her university degree."
        },
        answer: "B",
        evidenceRefs: ["1-0", "1-2", "1-3", "1-4"],
        evidence: "Paragraph 2 describes Lan’s study plan, her aim to apply knowledge in real life, and her research into plastic waste."
      },
      {
        n: 2,
        type: "Factual",
        text: "What environmental problem did Lan’s group research?",
        options: {
          A: "Air pollution in large cities",
          B: "Plastic waste in rivers",
          C: "Noise near the university",
          D: "The loss of forests"
        },
        answer: "B",
        evidenceRefs: ["1-4"],
        evidence: "“Lan’s group chose plastic waste in rivers.”"
      },
      {
        n: 3,
        type: "Purpose",
        text: "Why does the writer mention Lan’s late assignment?",
        options: {
          A: "To show that university teachers give too much homework",
          B: "To explain why Lan disliked academic writing",
          C: "To suggest that deadlines are not important",
          D: "To show how a mistake encouraged Lan to become better organized"
        },
        answer: "D",
        evidenceRefs: ["2-1", "2-2"],
        evidence: "After losing marks for a late assignment, Lan “started using a calendar to record important dates.”"
      },
      {
        n: 4,
        type: "Reference",
        text: "The phrase “This method” in paragraph 3 refers to ________.",
        options: {
          A: "dividing the material into small sections",
          B: "recording all university costs",
          C: "studying everything in one night",
          D: "working with classmates every evening"
        },
        answer: "A",
        evidenceRefs: ["2-3", "2-4"],
        evidence: "Lan divided the material into small sections, and “This method” helped her feel calmer and remember more."
      },
      {
        n: 5,
        type: "Factual",
        text: "What did Lan need to do to qualify for the scholarship?",
        options: {
          A: "Work at a café every evening",
          B: "Complete an international examination",
          C: "Study environmental science abroad",
          D: "Earn strong grades, attend regularly, and join community projects"
        },
        answer: "D",
        evidenceRefs: ["3-2"],
        evidence: "“The scholarship required strong grades, regular attendance, and participation in community projects.”"
      },
      {
        n: 6,
        type: "Negative factual",
        text: "Which of the following was NOT a scholarship requirement?",
        options: {
          A: "Strong grades",
          B: "Regular attendance",
          C: "Working late at a café",
          D: "Participation in community projects"
        },
        answer: "C",
        evidenceRefs: ["3-2"],
        evidence: "The requirements were strong grades, regular attendance, and participation in community projects. Working at a café was not included."
      },
      {
        n: 7,
        type: "Reference",
        text: "The word “who” in paragraph 5 refers to ________.",
        options: {
          A: "Lan",
          B: "Lan’s friend",
          C: "the mentor",
          D: "the café manager"
        },
        answer: "C",
        evidenceRefs: ["4-3"],
        evidence: "In “their mentor, who helped him,” the relative pronoun “who” refers to the mentor."
      },
      {
        n: 8,
        type: "Purpose",
        text: "Why does the writer include the experience of Lan’s friend?",
        options: {
          A: "To emphasize the importance of regular attendance and seeking help",
          B: "To show that students should never have part-time jobs",
          C: "To explain why working in cafés is difficult",
          D: "To compare two university degree programs"
        },
        answer: "A",
        evidenceRefs: ["4-1", "4-2", "4-3"],
        evidence: "Lan’s friend missed lessons, fell behind, and then received help from the mentor to adjust his work schedule."
      },
      {
        n: 9,
        type: "Negative factual",
        text: "Which statement did Lan NOT believe by the end of the year?",
        options: {
          A: "University success depends only on talent.",
          B: "Regular effort is important.",
          C: "Students should ask for support when necessary.",
          D: "Students can learn from their mistakes."
        },
        answer: "A",
        evidenceRefs: ["5-0", "5-1"],
        evidence: "Lan understood that success “was not based on talent alone” and that planning, effort, support, and learning from mistakes were necessary."
      },
      {
        n: 10,
        type: "Main idea",
        text: "What is the main idea of the passage?",
        options: {
          A: "University students should focus only on examinations.",
          B: "Scholarships are the most important part of university life.",
          C: "Regular habits, effort, and support can help students succeed.",
          D: "Part-time work always causes students to fail."
        },
        answer: "C",
        evidenceRefs: ["5-0", "5-1", "5-2"],
        evidence: "The conclusion emphasizes planning, regular effort, support, learning from mistakes, and small daily actions as keys to success."
      }
    ]
  }
];

const defaultState = () => ({
  activeIndex: 0,
  running: false,
  timeRemaining: TEST_SECONDS,
  readingFontSize: 1.04,
  questionFontSize: 1,
  answers: {},
  checked: {},
  showKey: {},
  highlights: {}
});

let state = loadState();
let timerId = null;
let highlightMode = false;

const elements = {};

document.addEventListener("DOMContentLoaded", init);

function init() {
  cacheElements();
  applyFontSizes();
  attachEvents();
  renderTabs();
  renderActivePassage();
  updateTimerDisplay();
  updateStartPauseLabel();

  if (state.running && state.timeRemaining > 0) {
    startTicker();
  }
}

function cacheElements() {
  elements.tabs = document.getElementById("passageTabs");
  elements.passageTitle = document.getElementById("passageTitle");
  elements.passageText = document.getElementById("passageText");
  elements.questionForm = document.getElementById("questionForm");
  elements.timerDisplay = document.getElementById("timerDisplay");
  elements.startPauseBtn = document.getElementById("startPauseBtn");
  elements.resetTimerBtn = document.getElementById("resetTimerBtn");
  elements.answeredCount = document.getElementById("answeredCount");
  elements.scoreText = document.getElementById("scoreText");
  elements.resultBox = document.getElementById("resultBox");
  elements.highlightToggle = document.getElementById("highlightToggle");
  elements.clearHighlightsBtn = document.getElementById("clearHighlightsBtn");
  elements.checkBtn = document.getElementById("checkBtn");
  elements.prevPassageBtn = document.getElementById("prevPassageBtn");
  elements.nextPassageBtn = document.getElementById("nextPassageBtn");
  elements.resetAllBtn = document.getElementById("resetAllBtn");
  elements.guideBtn = document.getElementById("guideBtn");
  elements.guideDialog = document.getElementById("guideDialog");
  elements.closeGuideBtn = document.getElementById("closeGuideBtn");
  elements.readingFontMinusBtn = document.getElementById("readingFontMinusBtn");
  elements.readingFontResetBtn = document.getElementById("readingFontResetBtn");
  elements.readingFontPlusBtn = document.getElementById("readingFontPlusBtn");
  elements.questionFontMinusBtn = document.getElementById("questionFontMinusBtn");
  elements.questionFontResetBtn = document.getElementById("questionFontResetBtn");
  elements.questionFontPlusBtn = document.getElementById("questionFontPlusBtn");
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = { ...defaultState(), ...JSON.parse(raw) };
    parsed.timeRemaining = clampNumber(parsed.timeRemaining, 0, TEST_SECONDS, TEST_SECONDS);
    parsed.readingFontSize = clampNumber(parsed.readingFontSize, 0.88, 1.34, 1.04);
    parsed.questionFontSize = clampNumber(parsed.questionFontSize, 0.88, 1.28, 1);
    parsed.activeIndex = clampNumber(parsed.activeIndex, 0, passages.length - 1, 0);
    return parsed;
  } catch (error) {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    // The app continues to work when storage is unavailable.
  }
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

function activePassage() {
  return passages[state.activeIndex];
}

function activePassageKey() {
  return `p${activePassage().id}`;
}

function renderTabs() {
  elements.tabs.innerHTML = passages.map((passage, index) => {
    const key = `p${passage.id}`;
    const scoreBadge = state.checked[key] ? ` • ${getScoreForPassage(passage)}/10` : "";
    return `<button class="tab-btn ${index === state.activeIndex ? "active" : ""}" data-index="${index}" type="button">Passage ${passage.id}${scoreBadge}</button>`;
  }).join("");
}

function renderActivePassage() {
  const passage = activePassage();
  const key = activePassageKey();
  const showKey = false;
  const evidenceData = buildEvidenceData(passage, showKey);

  elements.passageTitle.textContent = passage.title;
  elements.passageText.classList.toggle("highlight-mode", highlightMode);
  elements.passageText.innerHTML = `<h3>${escapeHtml(passage.title)}</h3>` + passage.paragraphs.map((paragraph, paragraphIndex) => {
    const sentences = splitSentences(paragraph);
    const sentenceHtml = sentences.map((sentence, sentenceIndex) => {
      const sentenceId = `${paragraphIndex}-${sentenceIndex}`;
      const manualMarked = state.highlights[key]?.includes(sentenceId);
      const evidenceMarked = evidenceData.highlighted.has(sentenceId);
      const classes = ["sentence"];
      if (manualMarked) classes.push("manual-marked");
      if (evidenceMarked) classes.push("evidence-marked");

      const questionBadges = evidenceData.badges.get(sentenceId) || [];
      const badgeHtml = questionBadges.length
        ? `<span class="evidence-badges" aria-label="Evidence for ${questionBadges.map(number => `question ${number}`).join(", ")}">${questionBadges.map(number => `<span class="evidence-badge">Q${number}</span>`).join("")}</span>`
        : "";

      return `<span class="${classes.join(" ")}" data-sentence-id="${sentenceId}">${escapeHtml(sentence)}${badgeHtml}</span> `;
    }).join("");

    return `<p class="passage-paragraph"><span class="paragraph-number" aria-label="Paragraph ${paragraphIndex + 1}">P${paragraphIndex + 1}</span><span class="paragraph-content">${sentenceHtml}</span></p>`;
  }).join("");

  renderQuestions();
  updateProgress();
  renderResultBox();
  renderTabs();
  updateNavigationButtons();
}

function buildEvidenceData(passage, showKey) {
  const highlighted = new Set();
  const badges = new Map();

  if (!showKey) return { highlighted, badges };

  passage.questions.forEach((question) => {
    question.evidenceRefs.forEach((sentenceId) => highlighted.add(sentenceId));
    const finalSentenceId = question.evidenceRefs[question.evidenceRefs.length - 1];
    if (!badges.has(finalSentenceId)) badges.set(finalSentenceId, []);
    badges.get(finalSentenceId).push(question.n);
  });

  badges.forEach((numbers) => numbers.sort((a, b) => a - b));
  return { highlighted, badges };
}

function splitSentences(text) {
  const matches = text.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [text];
  return matches.map((part) => part.trim()).filter(Boolean);
}

function renderQuestions() {
  const passage = activePassage();
  const key = activePassageKey();
  const answers = state.answers[key] || {};
  const isChecked = Boolean(state.checked[key]);
  const showKey = false;

  elements.questionForm.innerHTML = passage.questions.map((question) => {
    const chosen = answers[question.n] || "";

    const optionsHtml = Object.entries(question.options).map(([letter, optionText]) => {
      const isSelected = chosen === letter;
      const selectedCorrect = isChecked && isSelected && letter === question.answer;
      const selectedWrong = isChecked && isSelected && letter !== question.answer;
      const correctKey = showKey && letter === question.answer;
      const classes = ["option-row"];
      if (selectedCorrect) classes.push("selected-correct");
      if (selectedWrong) classes.push("selected-wrong");
      if (correctKey) classes.push("correct-key");

      let stateLabel = "";
      if (selectedCorrect) stateLabel = `<span class="option-state correct">✓ Correct</span>`;
      if (selectedWrong) stateLabel = `<span class="option-state wrong">✕ Incorrect</span>`;
      if (correctKey && !selectedCorrect) stateLabel = `<span class="option-state correct">✓ Answer</span>`;

      return `
        <label class="${classes.join(" ")}">
          <input type="radio" name="q${question.n}" value="${letter}" ${isSelected ? "checked" : ""} />
          <span><strong>${letter}.</strong> ${escapeHtml(optionText)}</span>
          ${stateLabel}
        </label>
      `;
    }).join("");

    let feedbackHtml = "";
    if (isChecked && !showKey) {
      if (!chosen) {
        feedbackHtml = `<div class="check-feedback unanswered" aria-live="polite">Please answer this question.</div>`;
      } else if (chosen === question.answer) {
        feedbackHtml = `<div class="check-feedback correct" aria-live="polite">✓ Correct!</div>`;
      } else {
        feedbackHtml = `<div class="check-feedback wrong" aria-live="polite">✕ Not quite.</div>`;
      }
    }

    if (showKey) {
      feedbackHtml = `
        <div class="answer-feedback" aria-live="polite">
          <p><span class="feedback-label">Answer:</span> <strong>${question.answer}</strong></p>
          <blockquote><span class="feedback-label">Evidence:</span> ${escapeHtml(question.evidence)}</blockquote>
        </div>
      `;
    }

    return `
      <section class="question-card" id="question-${passage.id}-${question.n}">
        <div class="question-number-row">
          <span class="question-number">Question ${question.n} (${getParagraphHint(question)})</span>
          <span class="question-type">${escapeHtml(question.type)}</span>
        </div>
        <div class="question-text">${escapeHtml(question.text)}</div>
        <div class="options">${optionsHtml}</div>
        ${feedbackHtml}
      </section>
    `;
  }).join("");
}

function attachEvents() {
  elements.tabs.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-index]");
    if (!button) return;
    state.activeIndex = Number(button.dataset.index);
    saveState();
    renderActivePassage();
  });

  elements.questionForm.addEventListener("change", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== "radio") return;

    const key = activePassageKey();
    const questionNumber = Number(input.name.replace("q", ""));
    state.answers[key] = state.answers[key] || {};
    state.answers[key][questionNumber] = input.value;
    state.checked[key] = false;
    saveState();
    renderQuestions();
    updateProgress();
    renderTabs();
    renderResultBox();
    renderPassageEvidenceOnly();
  });

  elements.startPauseBtn.addEventListener("click", toggleTimer);
  elements.resetTimerBtn.addEventListener("click", resetTimer);

  elements.highlightToggle.addEventListener("click", () => {
    highlightMode = !highlightMode;
    elements.highlightToggle.textContent = `Highlight: ${highlightMode ? "On" : "Off"}`;
    elements.highlightToggle.classList.toggle("active", highlightMode);
    elements.passageText.classList.toggle("highlight-mode", highlightMode);
  });

  elements.passageText.addEventListener("click", (event) => {
    if (!highlightMode) return;
    const sentence = event.target.closest(".sentence");
    if (!sentence) return;

    const key = activePassageKey();
    const sentenceId = sentence.dataset.sentenceId;
    state.highlights[key] = state.highlights[key] || [];

    if (state.highlights[key].includes(sentenceId)) {
      state.highlights[key] = state.highlights[key].filter((item) => item !== sentenceId);
    } else {
      state.highlights[key].push(sentenceId);
    }

    saveState();
    renderPassageEvidenceOnly();
  });

  elements.clearHighlightsBtn.addEventListener("click", () => {
    state.highlights[activePassageKey()] = [];
    saveState();
    renderPassageEvidenceOnly();
  });

  elements.checkBtn.addEventListener("click", () => {
    const key = activePassageKey();
    state.checked[key] = true;
    saveState();
    renderActivePassage();
    scrollToFirstFeedbackIssue();
  });


  elements.prevPassageBtn.addEventListener("click", () => changePassage(-1));
  elements.nextPassageBtn.addEventListener("click", () => changePassage(1));

  elements.readingFontMinusBtn.addEventListener("click", () => changeReadingFont(-0.06));
  elements.readingFontResetBtn.addEventListener("click", () => setReadingFont(1.04));
  elements.readingFontPlusBtn.addEventListener("click", () => changeReadingFont(0.06));

  elements.questionFontMinusBtn.addEventListener("click", () => changeQuestionFont(-0.06));
  elements.questionFontResetBtn.addEventListener("click", () => setQuestionFont(1));
  elements.questionFontPlusBtn.addEventListener("click", () => changeQuestionFont(0.06));

  elements.resetAllBtn.addEventListener("click", () => {
    const confirmed = window.confirm("Reset all answers, feedback, highlights, font settings, and the timer?");
    if (!confirmed) return;

    stopTicker();
    state = defaultState();
    highlightMode = false;
    saveState();
    applyFontSizes();
    elements.highlightToggle.textContent = "Highlight: Off";
    elements.highlightToggle.classList.remove("active");
    renderActivePassage();
    updateTimerDisplay();
    updateStartPauseLabel();
  });

  elements.guideBtn.addEventListener("click", () => {
    if (typeof elements.guideDialog.showModal === "function") {
      elements.guideDialog.showModal();
    } else {
      elements.guideDialog.setAttribute("open", "");
    }
  });

  elements.closeGuideBtn.addEventListener("click", () => elements.guideDialog.close());
}

function renderPassageEvidenceOnly() {
  const passage = activePassage();
  const key = activePassageKey();
  const showKey = false;
  const evidenceData = buildEvidenceData(passage, showKey);

  elements.passageText.querySelectorAll(".sentence").forEach((sentence) => {
    const sentenceId = sentence.dataset.sentenceId;
    const manualMarked = state.highlights[key]?.includes(sentenceId);
    const evidenceMarked = evidenceData.highlighted.has(sentenceId);
    sentence.classList.toggle("manual-marked", Boolean(manualMarked));
    sentence.classList.toggle("evidence-marked", evidenceMarked);

    const oldBadges = sentence.querySelector(".evidence-badges");
    if (oldBadges) oldBadges.remove();

    const questionBadges = evidenceData.badges.get(sentenceId) || [];
    if (questionBadges.length) {
      const container = document.createElement("span");
      container.className = "evidence-badges";
      container.setAttribute("aria-label", `Evidence for ${questionBadges.map((number) => `question ${number}`).join(", ")}`);
      questionBadges.forEach((number) => {
        const badge = document.createElement("span");
        badge.className = "evidence-badge";
        badge.textContent = `Q${number}`;
        container.appendChild(badge);
      });
      sentence.appendChild(container);
    }
  });
}

function toggleTimer() {
  if (state.timeRemaining <= 0) return;
  state.running = !state.running;

  if (state.running) {
    startTicker();
  } else {
    stopTicker();
  }

  saveState();
  updateStartPauseLabel();
}

function resetTimer() {
  state.timeRemaining = TEST_SECONDS;
  state.running = false;
  stopTicker();
  saveState();
  updateTimerDisplay();
  updateStartPauseLabel();
}

function startTicker() {
  stopTicker();
  timerId = window.setInterval(() => {
    if (state.timeRemaining <= 0) {
      state.timeRemaining = 0;
      state.running = false;
      stopTicker();
      saveState();
      updateTimerDisplay();
      updateStartPauseLabel();
      window.alert("Time is up for the reading test.");
      return;
    }

    state.timeRemaining -= 1;
    updateTimerDisplay();
    saveState();
  }, 1000);
}

function stopTicker() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function updateTimerDisplay() {
  const minutes = Math.floor(state.timeRemaining / 60).toString().padStart(2, "0");
  const seconds = (state.timeRemaining % 60).toString().padStart(2, "0");
  elements.timerDisplay.textContent = `${minutes}:${seconds}`;

  const timerCard = elements.timerDisplay.closest(".timer-card");
  if (timerCard) {
    timerCard.classList.toggle("timer-warning", state.timeRemaining <= 300 && state.timeRemaining > 60);
    timerCard.classList.toggle("timer-danger", state.timeRemaining <= 60);
  }
}

function updateStartPauseLabel() {
  elements.startPauseBtn.textContent = state.running ? "Pause" : "Start";
}

function changePassage(delta) {
  const nextIndex = state.activeIndex + delta;
  if (nextIndex < 0 || nextIndex >= passages.length) return;
  state.activeIndex = nextIndex;
  saveState();
  renderActivePassage();
}

function updateNavigationButtons() {
  elements.prevPassageBtn.disabled = state.activeIndex === 0;
  elements.nextPassageBtn.disabled = state.activeIndex === passages.length - 1;
}

function updateProgress() {
  const passage = activePassage();
  const key = activePassageKey();
  const answers = state.answers[key] || {};
  const answered = passage.questions.filter((question) => answers[question.n]).length;
  elements.answeredCount.textContent = `${answered}/10 answered`;
  elements.scoreText.textContent = state.checked[key] ? `Score: ${getScoreForPassage(passage)}/10` : "Score: --";
}

function getScoreForPassage(passage) {
  const answers = state.answers[`p${passage.id}`] || {};
  return passage.questions.reduce((total, question) => total + (answers[question.n] === question.answer ? 1 : 0), 0);
}

function renderResultBox() {
  const passage = activePassage();
  const key = activePassageKey();
  const isChecked = Boolean(state.checked[key]);
  const showKey = false;

  elements.resultBox.hidden = !isChecked && !showKey;
  if (elements.resultBox.hidden) return;

  const totalChecked = passages.filter((item) => state.checked[`p${item.id}`]).length;
  const totalScore = passages.reduce((total, item) => total + (state.checked[`p${item.id}`] ? getScoreForPassage(item) : 0), 0);
  const possibleScore = totalChecked * 10;

  if (showKey) {
    const answerKey = passage.questions.map((question) => `${question.n}.${question.answer}`).join(" · ");
    elements.resultBox.innerHTML = `<strong>Answer key:</strong> ${answerKey}<br><span>Blue highlights in the passage show the supporting evidence. The Q labels identify the related question numbers.</span>`;
  } else {
    elements.resultBox.innerHTML = `<strong>Passage ${passage.id} score:</strong> ${getScoreForPassage(passage)}/10<br><strong>Checked passages:</strong> ${totalChecked}/2 · <strong>Current checked total:</strong> ${totalScore}/${possibleScore}`;
  }
}

function updateShowKeyButton() {}

function scrollToFirstFeedbackIssue() {
  const firstIssue = elements.questionForm.querySelector(".check-feedback.wrong, .check-feedback.unanswered");
  if (firstIssue) {
    firstIssue.closest(".question-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function changeReadingFont(delta) {
  setReadingFont(Number((state.readingFontSize + delta).toFixed(2)));
}

function setReadingFont(value) {
  state.readingFontSize = clampNumber(value, 0.88, 1.34, 1.04);
  applyFontSizes();
  saveState();
}

function changeQuestionFont(delta) {
  setQuestionFont(Number((state.questionFontSize + delta).toFixed(2)));
}

function setQuestionFont(value) {
  state.questionFontSize = clampNumber(value, 0.88, 1.28, 1);
  applyFontSizes();
  saveState();
}

function applyFontSizes() {
  document.documentElement.style.setProperty("--font-size-reading", `${state.readingFontSize}rem`);
  document.documentElement.style.setProperty("--font-size-question", `${state.questionFontSize}rem`);
}

function getParagraphHint(question) {
  const paragraphNumbers = [...new Set((question.evidenceRefs || [])
    .map((reference) => Number(reference.split("-")[0]) + 1)
    .filter(Number.isFinite))]
    .sort((a, b) => a - b);

  if (paragraphNumbers.length === 1) {
    return `Paragraph ${paragraphNumbers[0]}`;
  }

  if (paragraphNumbers.length > 1) {
    return `Paragraphs ${paragraphNumbers.join(", ")}`;
  }

  return "Passage";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

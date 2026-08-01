# B1 Reading – Education — Learner Practice

A GitHub Pages-ready learner-practice website with two B1 passages on education.

## Files

```text
vstep_education_reading_b1_updated/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Main features

- Two B1 reading passages and 20 four-option multiple-choice questions.
- Questions are arranged according to the order in which their supporting information appears in each passage.
- Each passage contains two questions of each type:
  - Reference
  - Factual
  - Negative factual
  - Main idea
  - Purpose
- Answer distribution in each passage: 3 A, 2 B, 3 C, and 2 D.
- One 30-minute timer for the full test.
- Separate text-size controls for:
  - Reading passage
  - Questions and options
- Manual yellow highlighting for learners.
- **Check this passage**:
  - Shows only whether the learner’s selected option is correct or incorrect.
  - Does not reveal the correct answer or evidence.
- No answer-key, evidence, or explanation display is available in this learner-practice version.
- Saves answers, timer, font sizes, and manual highlights with `localStorage`.
- No framework, build process, or internet connection required.

## Run locally

Keep all four files in the same folder and open `index.html` in a modern browser.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload the four files to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**.
5. Choose the `main` branch and `/root` folder.
6. Save the settings.

## Editing content

- Change the timer in `script.js`:

```js
const TEST_SECONDS = 30 * 60;
```

- Edit passage and question content in the `passages` array.
- Evidence highlighting uses sentence references such as `"2-3"`, meaning paragraph index 2 and sentence index 3, both counted from zero.

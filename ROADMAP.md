# SolviQuest — Pending Roadmap & Memory List

## Pending: Practice Test Question Banks (10 Sets × 50 Real-World Questions per Chapter)

- **UI Status:** Complete & live at `/practice` (`src/app/practice/page.tsx` + `src/components/PracticeTestRunner.tsx`).
- **Pending Content Task:** Prepare full real-world Practice Test banks for **every chapter of every subject (Physics, Chemistry, Mathematics) across Classes 9, 10, 11, and 12**:
  - **10 sets per chapter** (`set-1.json` through `set-10.json`)
  - **50 real-world MCQ questions per set** (500 unique questions per chapter)
  - **Difficulty split:**
    - Sets 1–3: **Basic** (50 Qs, 45 mins)
    - Sets 4–7: **Intermediate** (50 Qs, 50 mins)
    - Sets 8–10: **Advanced** (50 Qs, 60 mins)
- **Target File Path (auto-detected by `/practice` lazy loader):**
  `public/practice-sets/class<9|10|11|12>/<physics|chemistry|mathematics>/<chapter-slug>/set-<1..10>.json`
- **JSON Schema (`PracticeSetData` in `src/lib/practice-types.ts`):**
  - `slug`, `chapterTitle`, `classGrade`, `subject`, `setNumber`, `difficulty`, `durationMinutes`, `questions[]`
  - Each question: `id`, `question`, `options` (4 strings), `correctIndex` (0–3), `explanation`, `difficulty`, `topicTag`.

IGCSE Physics 0972 Paper Builder

PUT IT ON GITHUB
The site comes in several zips (each under 30 MB). Unzip them all into the same folder: parts 2
and later only add files to data/.
1. Unzip all parts into one folder.
2. Upload its contents to your repository, keeping the folders. index.html must be at the top level.
3. In the repository: Settings > Pages > Deploy from a branch > main > / (root).
4. Open the Pages address in Safari or Chrome. To add an icon: Share > Add to Home Screen.
It also works offline: open index.html directly from the unzipped folder.

Question papers and mark schemes are Cambridge (UCLES) copyright: check you are allowed to publish them.
A private repository, or opening the files offline, avoids publishing them.

FILES
index.html, style.css, js/      the website
data/index.js                   list of questions and their subchapters
data/qdata_<session>_<paper>.js question and mark scheme images, one file per paper
data/notes.js, js/fonts.js, js/notespdf.js, js/notesui.js   revision notes and the Export notes PDF maker (fonts are inside the files; works offline)
js/desktop.js                   desktop mode (three columns, fixed header and footer bar, floating buttons)
js/brand.js                     built-in default name and logo (Teachura); each teacher can change them in Page design

CONTENTS
Sessions:
  March 2023 (0625): papers 22, 42, 62.
  June 2023: papers 21, 22, 23, 41, 42, 43, 61, 62, 63 (21, 22, 41, 42, 61, 62 are 0972; 23, 43, 63 are 0625).
  November 2023 (0625): papers 21, 22, 23, 41, 42, 43, 61, 62, 63.
  March 2024 (0625): papers 22, 42, 62.
  June 2024 (0625): papers 21, 22, 23, 41, 42, 43, 61, 62, 63 (Paper 21 Q14 left out: Cambridge discounted it).
  November 2024 (0625): papers 21, 22, 23, 41, 42, 43, 61, 62, 63.
  March 2025 (0625): papers 22, 42, 62.
  June 2025 (0625): papers 21, 22, 23, 41, 42, 43, 61, 62, 63.
  November 2025 (0625): papers 21, 22, 23, 41, 42, 43, 61, 62, 63.
  March 2026 (0625): papers 22, 42, 62.
  June 2026 (0625): papers 21, 22, 23, 41, 42, 43, 61, 62, 63.
Paper 2 = multiple choice, Paper 4 = theory, Paper 6 = alternative to practical.
0625 and 0972 sit the same question papers; only the grading differs.
Papers 1, 3 and 5 are not included.
Subchapters: syllabus 2026-2028, 1.1 to 6.2. Difficulty: from the 0625 examiner report of each session. June 2026 has no report, so its
ratings are estimates and show as "(estimated)".

ADDING SESSIONS LATER
Only the new data/qdata_*.js files and data/index.js change. Upload those into the data folder
(replace index.js). If js/ or index.html changed too, the update note will say so.

SEPARATOR PAGES (Page design > 4. Questions)
Separator pages can go before each chapter or each subchapter, before each difficulty level
(Easy, Medium, Hard), or both. With both on, choose the order: topic first with the difficulty
levels inside each topic, or difficulty first with the topics inside each level.

YOUR NAME AND LOGO
The site starts with the name Teachura and the Teachura logo. They appear in the page header,
the footer and on the front page. To change them: Page design > Your name and logo. Type another
name or clear the box; "Choose logo..." puts in another picture (JPG or PNG); "Remove logo" gives
papers with no logo; "Use Teachura logo" puts the default back. Changes are saved on that device
and browser only.

MY CORRECTIONS
Use it when a question has the wrong subchapter or difficulty.
Tap View on the question, choose the right one underneath: it saves at once,
on that device and browser only. To make it permanent, open My corrections,
tap Copy and send the text.


NEW: SUBCHAPTERS, SUBCHAPTER PAGE, INDEX PAGE, EXPORT NOTES
- The subchapter list now follows the notes: each notes slide is one subchapter (73 rows, grouped by section, for example 1.5.1 A, 1.5.1 B, 1.5.1 C).
- Every question is classified to one main subchapter. A question that also covers other subchapters appears under all of them; separator pages and the index use its main one. Each question in the data/qdata files has an "s" field with its subchapter codes.
- Page design > 4. Questions: "Subchapter page" (a title page before each new subchapter, before the Easy/Medium/Hard pages) and "Index page" (page 2 after the cover, page 1 with no cover; lists each subchapter and level with page numbers).
- Home page > Notes > Export notes: choose chapters or subchapters, dark or light theme, cover, contents, separator pages, headers and footers. The PDF has the fonts of the notes site and the diagrams.
- Corrections and choices saved with the old subchapter codes are converted when the page opens.

- Desktop mode: button in the header (Desktop mode / Phone layout). Three scrolling columns, a fixed footer bar with the totals, floating buttons (Make paper, PDFs, Export notes). It starts on by itself on screens 1200 px wide or more the first time; your choice is saved.
- Page design > 4. Questions: "Start question numbers again at 1 for each" difficulty level, subchapter or chapter (the paper is then ordered by that).
- Export notes has logo controls (Paper Maker logo, a logo chosen there, or none; on the cover and/or small in the header).

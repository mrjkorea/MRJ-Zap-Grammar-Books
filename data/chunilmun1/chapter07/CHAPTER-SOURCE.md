# Chapter 07 — page check

## Pages read

Student book (`data/chunilmun1/_src/chapter07/`, printed page = PDF page + 6):

- p-076.jpg — printed p.82, Unit 1 exercise A–C
- p-077.jpg — printed p.83, Unit 2 Point 5–6 (grammar spread + Check up)
- p-078.jpg — printed p.84, Unit 2 Point 7–8 (grammar spread + Check up)
- p-079.jpg — printed p.85, Unit 2 exercise A–C
- p-080.jpg — printed p.86, Unit 3 Point 9 (grammar spread + Check up 1–14)
- p-081.jpg — printed p.87, Point 9 Check up 15–37 and Point 10
- p-082.jpg — printed p.88, Unit 3 Point 11–12 (grammar spread + Check up)
- p-083.jpg — printed p.89, Unit 3 exercise A–C
- p-084.jpg — printed p.90, Chapter Test 1–9
- p-085.jpg — printed p.91, Chapter Test 10–16

Workbook (`data/chunilmun1/_src/chapter07-wb/`):

- p-201.jpg — printed p.48, Unit 1 A–B
- p-202.jpg — printed p.49, Unit 1 C–D
- p-203.jpg — printed p.50, Unit 2 A–B
- p-204.jpg — printed p.51, Unit 2 C–D
- p-205.jpg — printed p.52, Unit 3 A–B
- p-206.jpg — printed p.53, Unit 3 C–D
- p-207.jpg — printed p.54, Chapter Test 1–8
- p-208.jpg — printed p.55, Chapter Test 9–15

`pages` on every practice file matches the corner of its page. No page number was changed.

## Key pages read

`_keys` holds the end of the student-book key and the workbook key. k-301.jpg (printed p.47) is still the previous chapter. Chapter 07 workbook answers are:

- k-302.jpg — printed key p.48, workbook Unit 1 A–D
- k-303.jpg — printed key p.49, workbook Unit 2, Unit 3, and the Chapter Test answer bar
- k-304.jpg — printed key p.50, Chapter Test explanations, then Chapter 08

The student-book Chapter 07 key is not in this image set. k-285.jpg is student-book Chapter 12.

## Items checked

184 JSON items: student book 67 (A6 + B7 + C5 + A6 + B4 + C5 + A8 + B4 + C5 + test 17), workbook 117 (A10 + B10 + C7 + D6 + A10 + B6 + C9 + D7 + A10 + B10 + C6 + D8 + test 18). Each prompt, choice, label, blank count, and page was compared with the printed page. Every workbook `accept[0]` was compared with k-302.jpg–k-304.jpg.

## Corrections

- `c07-u2-A` A3: the page prints bold **so** in `An elderly couple smiled so gently.` `so` modifies `gently`. The JSON blanked `smiled` and accepted `smiled`.
- `c07-u2-B`: the page badge is POINT 5–6. The JSON said POINT 5.
- `c07-u2-C`: the page badge is POINT 7–8 and each item has one blank for the arranged phrase (`is usually`, `often walks`, `never eats`, `is always`, `can sometimes see`). The JSON said POINT 6·7 and treated that one blank as one word. Marked `phraseBlanks`.
- `c07-u3-B` B1–B4: the page has one blank for `the biggest`, `more than`, `the best room`, `lower than`. Marked `phraseBlanks`.
- `c07-test` 15-1 and 15-2: the page prints two blanks, `________ → ________`, and each blank holds a phrase. Marked `phraseBlanks`.
- `wb-c07-u1-A`: the page badge is POINT 1–2. The JSON said POINT 1.
- `wb-c07-u1-B`: the page badge is POINT 3–4. The JSON said POINT 2·3·4.
- `wb-c07-u1-D` D1: the key is `many signs` across two blanks. The JSON stored `many signs` in one piece.
- `wb-c07-u1-D` D2: the key is `something hot`. The JSON also accepted `hot something`.
- `wb-c07-u1-D` D3: the page prints three blanks and the key is `a little knowledge`. The JSON had two blanks.
- `wb-c07-u1-D` D4: the key is `nothing special` across two blanks. The JSON stored it in one piece.
- `wb-c07-u1-D` D5: the key is `a few members` across three blanks. The JSON stored it in one piece.
- `wb-c07-u1-D` D6: the key is `The young girl is polite` across five blanks. The JSON stored the whole sentence in one piece.
- `wb-c07-u2-A` A7: the key underlines `Tony found his lost cell phone`. The JSON blanked only `found`.
- `wb-c07-u2-A` A10: the key underlines `I heard a scream from outside`. The JSON blanked only `heard`.
- `wb-c07-u2-B` B2: the key is `very expensive` in two blanks. The JSON stored it in one piece.
- `wb-c07-u2-B` B3: the key is `work hard` in two blanks. The JSON stored it in one piece.
- `wb-c07-u2-B` B4: the key is `waited patiently`. The JSON also accepted `wait patiently`.
- `wb-c07-u2-B` B5: the key is `really friendly` in two blanks. The JSON stored it in one piece.
- `wb-c07-u2-B` B6: the key is `opened quietly`. The JSON also accepted `opens quietly`.
- `wb-c07-u2-D` D1–D7: the page has one blank for the arranged phrase. Marked `phraseBlanks`. The answers already matched the key.
- `wb-c07-u3-B` B1: the key is `more handsome`. The JSON had `handsomer` first.
- `wb-c07-u3-C` C1–C6: the page has one blank and the key is `more patient than`, `the closest supermarket`, `thicker than`, `the deepest lake`, `the best result`, `worse than`. The JSON showed two blanks and asked for three boxes on C1, C2, C4, and C5.
- `wb-c07-test` 6: the key is ① `month — monthly`. The JSON accepted ④ `new — newly`.
- `wb-c07-test` 7: the key is ② (ⓑ, `will never`). The JSON accepted ① (ⓐ).
- `wb-c07-test` 14-1, 14-2, 15-1, 15-2, 15-3: the page has one blank for a phrase (`never goes out at night`, `is usually with her friends`, `more expensive than`, `larger than`, `the most popular`). Marked `phraseBlanks`. The answers already matched the key.

## Unsettled

- The student-book answer key is not in `_keys`, so student-book answers were not changed except `c07-u2-A` A3, which the printed sentence itself proves. `c07-u2-A` A6 still blanks `stopped` and also accepts `my father's car stopped on the road`. The same exercise in the workbook underlines the whole clause after `Suddenly` / `Finally`. Left as it was.
- Printed Check up drills are not in any practice file and were not added: p.83 (4 sentences), p.84 (3 frequency-adverb sentences and 9 position choices), p.86–87 (comparative forms 1–37 and the irregular set), p.88 (4 comparative sentences and 4 superlative sentences). There is no student-book key in the image set to take the answers from.
- `wb-c07-u1-A` prints full sentences to underline and circle, with no blank. The JSON keeps two boxes (the adjective and the word it modifies), which matches the key. The blank check warns `boxes-without-blank`. The page has no blank to add.

## Settled page facts (JSON already matched)

- Workbook Unit 2 C O/X answers and rewrites match k-303.jpg, including 4 O, 5 O, and 8 O.
- Workbook Chapter Test items other than 6 and 7 match the answer bar on k-303.jpg. Item 2's correction is `something useful` (the bar also names the error `useful something`).
- Student-book exercise sentences, choices, and labels on pp.82, 85, 89, 90, and 91 match the JSON aside from the corrections above.

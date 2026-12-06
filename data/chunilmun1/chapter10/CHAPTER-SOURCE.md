# Chapter 10 — page check

Block: chunilmun1 chapter10.

## Pages read

Student book `data/chunilmun1/_src/chapter10/` (PDF page = file name; printed page is the corner):

- `p-119` printed 125 — Unit 1 exercise A–C
- `p-120` printed 126 — Unit 2 grammar, check up 1–2
- `p-121` printed 127 — check up 3, Point 5, check up
- `p-122` printed 128 — Unit 2 exercise A–C
- `p-123` printed 129 — Unit 3 Points 6–7
- `p-124` printed 130 — Point 8
- `p-125` printed 131 — Points 9–10
- `p-126` printed 132 — Unit 3 exercise A–C
- `p-127` printed 133 — Chapter Test 1–7
- `p-128` printed 134 — Chapter Test 8–14
- `p-129` printed 135 — Chapter Test 15–20

Workbook `data/chunilmun1/_src/chapter10-wb/`:

- `p-229` printed 76 — Unit 1 A–B
- `p-230` printed 77 — Unit 1 C–D
- `p-231` printed 78 — Unit 2 A–B
- `p-232` printed 79 — Unit 2 C–D
- `p-233` printed 80 — Unit 3 A–B
- `p-234` printed 81 — Unit 3 C–D
- `p-235` printed 82 — Chapter Test 1–8
- `p-236` printed 83 — Chapter Test 9–15

`pages` on every practice file matches those corners (student 125, 128, 132, 133–135; workbook 76–83).

## Key pages read

- `k-285` and `k-286` are the end of the student-book key (Chapter 12, 정답 및 해설 31–32). `k-287` is the workbook key cover.
- Workbook Chapter 10 is `k-311` (정답 57: Unit 1 and Unit 2 A–B), `k-312` (정답 58: Unit 2 C–D, Unit 3, Chapter Test answer line), and `k-313` (정답 59: test explanations, then Chapter 11).
- The student-book key named on the pages (정답 및 해설 p.26 for the unit exercises, p.27 for the chapter test) is not in this folder. The scan starts at `k-285`.

## Items checked

176 items (student book 66, workbook 110). Every practice item was compared with the page that holds it. Workbook `accept[0]` was compared with `k-311`–`k-313`.

`CHECK-FINDINGS-blank-box.md` rows for this block were settled against the page. Each flagged line is one printed blank filled with a phrase, except test item 15, which is a select-all and was stored as two number boxes.

## Corrections

Print, then what the JSON said:

- `cm1:c10:test` 8: two blanks, `________ → ________`. JSON had one box, accept `getting up`, and told the student not to use the arrow. Now `to get up|getting up`.
- `cm1:c10:test` 12: `She kept ________ (A) no to me.` and `The novel is about ________ (B) happiness.` JSON had no blanks.
- `cm1:c10:test` 13: one blank, `I ________ the piano.` JSON called it one word per blank. Marked `phraseBlanks`.
- `cm1:c10:test` 15: select all of Have / Having / To have / Have had / To having, one blank in the sentence. JSON was a two-box number fill and did not list the choices.
- `cm1:c10:test` 19–20: the page does not say one word per blank. JSON did. The one-word sentence was removed. Answers were left.
- `cm1:c10:u2-C` C1–C3: the page labels `Q:` / `A:` and one blank holds the phrase (`to buy some fruits`, `to enjoy nature`, `sad to be alone`). JSON omitted the labels and required one word.
- `cm1:wb-c10:u1-B` B3: key `to make`. JSON `to meet`.
- `cm1:wb-c10:u1-B` B6: key `to work(working)`. JSON only `to work`.
- `cm1:wb-c10:u1-B` B7: key `to watch(watching)`. JSON only `to watch`.
- `cm1:wb-c10:u1-D` D2: key `I need to be alone`. JSON `Sometimes I need to be alone.`
- `cm1:wb-c10:u1-D` D4: key `He decided to buy some flowers`. JSON included `for his mom's birthday`, which is printed after the blank.
- `cm1:wb-c10:u1-D` D6: the page prints `like his brother` after the blank; key `He wishes to become a lawyer`. JSON omitted those words from the line and put them in the answer.
- `cm1:wb-c10:u2-B` B1–B6: one blank, phrase on the key, lines labeled `Q:` / `A:`. JSON required one word and omitted the labels.
- `cm1:wb-c10:u2-C` C1–C7: `accept[0]` is now the key blank (`to give a presentation`, `to say about it`, `sorry to hear the news`, `to invite to the event`, `to please her`, `happy to buy fresh fish`, `to buy a shirt`). JSON had only the full sentence.
- `cm1:wb-c10:u2-D` D1–D5: `accept[0]` is now the key blank (`to succeed`, `to sell`, `to win the game`, `to lead this country`, `to play soccer`). JSON had only the full sentence.
- `cm1:wb-c10:u2-D` D6: page and key `The plan is to build a house` / `to build a house`. JSON said `to eat out`.
- `cm1:wb-c10:u3-C` C1: key `enjoys trying`. JSON rewrite `trying`.
- `cm1:wb-c10:u3-C` C3: key `suggested taking`. JSON rewrite `taking`.
- `cm1:wb-c10:u3-C` C6: key `at taking`. JSON rewrite `taking`.
- `cm1:wb-c10:u3-C` C7: key `interested in reading`. JSON rewrite `reading`.
- `cm1:wb-c10:u3-C` C10: key `by listening`. JSON rewrite `listening`.
- `cm1:wb-c10:u3-D` D1–D6: one blank holds the key phrase. JSON required one word per blank.
- `cm1:wb-c10:test` 3: key `joining, to join`. JSON `accept[0]` was `decided|decided to join`.
- `cm1:wb-c10:test` 6: key `have a plan to eat out`. JSON had only `They have a plan to eat out.`
- `cm1:wb-c10:test` 7: key `went out to take a walk`. JSON had only the full sentence.
- `cm1:wb-c10:test` 14: key `hates to wear skirts`, and the page prints `→ Jisoo ________` with a four-word condition. JSON was `Jisoo hates wearing skirts.` and did not show the `Jisoo` line.

## Unsettled

- Student-book answers were not checked against a printed key. 정답 및 해설 pp. 26–27 are not in `_keys`.
- Test item 8: the two-part answer uses the ungrammatical span on the page (`to get up`) and the correction the file already had (`getting up`). The student key page that would confirm that span is missing.
- Test item 15 stays ② Having and ③ To have, which the file already had. No student key to confirm.
- Printed check-up drills on pp. 126–127 and 129–131 are not practice items. They were not added.
- Arrangement items print a Korean stem that is not stored in `promptKo`. This book's files do not use that field. The Korean was left on the page and not copied in.

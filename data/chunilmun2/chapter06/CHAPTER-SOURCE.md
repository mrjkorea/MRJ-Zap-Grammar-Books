# Chapter 06 동명사 — page check

Block: chunilmun2 chapter06. 139 JSON items compared with the printed page.

## Pages read

Student book `data/chunilmun2/_src/chapter06/`:

- p-077.jpg printed p. 83 — Unit 1 A, B, C
- p-078.jpg printed p. 84 — POINT 6–7 grammar and Check Up (not a practice file)
- p-079.jpg printed p. 85 — POINT 8 grammar and Check Up (not a practice file)
- p-080.jpg printed p. 86 — Unit 2 A, B, C
- p-081.jpg printed p. 87 — Chapter Test items 1–7
- p-082.jpg printed p. 88 — Chapter Test items 8–14

Workbook `data/chunilmun2/_src/chapter06-wb/`:

- p-205.jpg printed p. 44 — Unit 1 A, B
- p-206.jpg printed p. 45 — Unit 1 C, D
- p-207.jpg printed p. 46 — Unit 2 A, B
- p-208.jpg printed p. 47 — Unit 2 C, D
- p-209.jpg printed p. 48 — Chapter Test items 1–8
- p-210.jpg printed p. 49 — Chapter Test items 9–15

Workbook page numbers in the JSON (44–49 and 87–88) match the printed corners.

## Key pages read

`data/chunilmun2/_src/_keys/` is the workbook key only.

- k-310.jpg — Chapter 06 starts mid-page. Unit 01 p. 44 (A, B, C, D) and the start of Unit 02.
- k-311.jpg — Unit 02 B, C, D and Chapter Test p. 48.
- k-312.jpg — Chapter 07 starts at the top, so the chapter 06 key ends on k-311.

Every workbook `accept[0]` matches the printed key. Where the key also prints a second form (`laughing(to laugh)`, `guiding(to guide)`, and the Unit 2 D rewrites), that form is already a later `accept` or `rewriteAccept` entry.

There is no student-book answer key in `_keys`.

## Corrections

Each line is one item. Print first, then what the JSON had.

- SB U1 A1: underline is `making` only. JSON had `[making a better world]`.
- SB U1 A2: underline is `finding` only. JSON had `[finding your way]`.
- SB U1 A4: underline is `going` only. JSON had `[going for a walk in the park]`.
- SB U1 A5: underline is `wearing` only. JSON had `[wearing sunglasses]`.
- SB U1 A6: underline is `decorating` only. JSON had `[decorating the Christmas tree]`.
- SB U1 A7: underline is `Eating` only. JSON had `[Eating too much sugar]`.
- SB U1 C: the badge is POINT 1·2·5. JSON had POINT 1·2–5.
- SB U1 C5: `나는 종이 위에 만화를 그리는 데 몇 시간을 보냈다. (hours, draw, spend)` / `I ________ cartoons on the paper.` JSON had `그들은 종이에… (spend, hours, draw)` / `They ________`. Answer `spent hours drawing` still fits the printed frame. No student-book key.
- SB U2 B1: `전등을 전부 끄는 것을 잊지 마라.` JSON had `모든 불을 끄는 것을 잊지 마라.`
- SB Test 8: the underline covers the verb and the complement: `[decided living]`, `[need take]`, `[practices to play]`, `[finished to change]`, `[chose to stay]`. JSON underlined only the complement. Answer stays ⑤.
- SB Test 10: choices use an em dash (`taking — learning`). JSON used ` / `.
- SB Test 11: choices use an em dash (`meeting — bringing`). JSON used ` / `.
- WB U1 A1: underline is `Reading` only. JSON had `[Reading someone's mind]`.
- WB U1 A2: underline is `moving` only. JSON had `[moving ahead along the road]`.
- WB U1 A3: underline is `studying` only. JSON had `[studying until late]`.
- WB U1 A4: underline is `swimming` only. JSON had `[swimming in summer]`.
- WB U1 A5: underline is `Learning` only. JSON had `[Learning something new]`.
- WB U1 A6: underline is `playing` only. JSON had `[playing board games together]`.
- WB U1 A7: underline is `treating` only. JSON had `[treating sick animals]`.
- WB U1 A8: underline is `being` only. JSON had `[being late]`.
- WB U1 A9: underline is `Drinking` only. JSON had `[Drinking hot tea before bed]`.
- WB U1 A10: underline is `achieving` only. JSON had `[achieving her goals]`.
- WB U1 C1: `나라를 지키는 것이 군인들의 의무이다.` JSON had `그들의 나라를 지키는 것은 군인들의 의무이다.`
- WB U1 C6: the given words are `(to, look, hear, forward)`. JSON had `(look, forward, to, hear)`.
- WB U2 A: the badge is POINT 6·8. JSON had POINT 6·7·8.
- WB U2 D1: underline is `started to fall`. JSON had `[to fall]`.
- WB U2 D2: underline is `need to thinking`. JSON had `[to thinking]`. Key correction `need to think` is now `rewriteAccept[0]`; `to think` stays as an alternate.
- WB U2 D3: underline is `planning to`. JSON had `[to marry]`.
- WB U2 D4: underline is `give up exercising`. JSON had `[exercising]`.
- WB U2 D5: underline is `expect winning`. JSON had `[winning]`. Key correction `expect to win` is now `rewriteAccept[0]`; `to win` stays as an alternate.
- WB U2 D6: underline is `regret staying up`. JSON had `[staying]`.
- WB U2 D7: underline is `forget going`. JSON had `[going]`. Key correction `forget to go` is now `rewriteAccept[0]`; `to go` stays as an alternate.
- WB U2 D8: underline is `stopped to drink`. JSON had `[to drink]`. Key correction `stopped drinking` is now `rewriteAccept[0]`; `drinking` stays as an alternate.
- WB Test 4: two blanks, `He is good ________ ________ chess.` Answer `at|playing`. JSON had one blank and `at playing`.
- WB Test 7: choices use an em dash (`take — speak`). JSON used ` / `.
- WB Test 12: `I forgot ________ them.` JSON stopped at the blank.
- WB Test 14 (3): `her own travel agency`. JSON had `a travel agency`.

37 corrections.

## Audits

- `node scripts/audit-key-answers.js` — 18803 items, failCount 0. Chapter 06 added none.
- `node scripts/check-blank-count.js` — 0 mismatches. That script walks the Zap books only, so it does not score this chapter. The same blank-vs-box rule run on these 16 files finds no new mismatch. Test item 17 still has two boxes and no printed `________`; its page is missing, so it was left as it was. The script treats that case as a warning, not a failure.

## Unsettled

- Student-book Check Up drills on printed pp. 84–85 are on the page and are not in the practice JSON. They were not added. This book’s catalog does not list them, and `catalog.js` is outside this block.
- Student-book Chapter Test items 15–20 are in `c06-test.json`, but printed p. 89 (PDF p-083 through p-087) is not in `_src/chapter06/`. They were left unchanged.
- No student-book answer key is in `_keys`, so student-book answers were not checked against a key page.

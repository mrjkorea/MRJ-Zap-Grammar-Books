# 총괄평가 1회 — page check

Block `chunilmun1` `review-01`. 32 items in `review-01.json`. No `review-01-wb` folder: the four images under `_src/review-01/` are the workbook review (Chapter 01–04). There is no separate student-book review in this block.

## Pages read

| File | Printed page | Items |
|---|---|---|
| `data/chunilmun1/_src/review-01/p-181.jpg` | 28 | 1–8 |
| `data/chunilmun1/_src/review-01/p-182.jpg` | 29 | 9–16 |
| `data/chunilmun1/_src/review-01/p-183.jpg` | 30 | 17–24 |
| `data/chunilmun1/_src/review-01/p-184.jpg` | 31 | 25–32 |

`pages` stays `181–184` (PDF numbers). Printed corners are 28–31. Each practice page points at 정답 및 해설 p.42.

## Key pages read

| File | Printed page | What it holds |
|---|---|---|
| `data/chunilmun1/_src/_keys/k-296.jpg` | 42 | 총괄평가 1회 answer line for items 1–32, then explanations 1–7 |
| `data/chunilmun1/_src/_keys/k-297.jpg` | 43 | Explanations for items 8–32. The review ends on this page. |

## Items checked

32 of 32, labels 1–32, against the printed stems, choices, labels, blank lines, and `accept[0]`.

`data/CHECK-FINDINGS-blank-box.md`: `review-01.json` multiword-in-one-word-box (blanks shown 0, boxes 4) is item 32. The page prints four blanks, `(1) ____ → ____` and `(2) ____ → ____`. The key puts the phrase `to practice` in the second blank. The prompt now shows those four blanks, `accept[0]` is `practice|to practice|asks|ask`, and `phraseBlanks` keeps the phrase in one box. The old instruction’s “한 칸에 한 단어” is not on the page.

## Corrections

- q03: the page underlines `are` in the 보기 and `is`, `are`, `are`, `is`, `am` in ①–⑤. JSON had no underlines.
- q04: the instruction says `Is[is]`. JSON said `is`.
- q05: the instruction is “다음 중 … 고쳐 쓰세요” and the page shows `____ → ____`. JSON omitted “다음 중” / “쓰” and the arrow blanks. `accept[0]` stays `Does|Do`.
- q06: the page shows `____ → ____` under the sentence. JSON had only the sentence. `accept[0]` stays `wasn't|weren't`.
- q11: the box is only `민호는 어젯밤에 빨래를 하지 않았다.` JSON put `Minho didn't do laundry last night.` in the prompt.
- q12: ⑤ is `Are you going to learning Japanese?` JSON ended it with a period.
- q13: the line ends with a printed `?`. The key is `Does Jason play the guitar in his band`. JSON included the `?` and a form without `the`.
- q14: the line ends with printed `today.` The key is `She is not able to meet Mark`. JSON included `today`.
- q15: the line ends with printed `someday.` The key is `I will live in Paris`. JSON included `someday`.
- q13–15: the instruction adds `(필요시 단어의 형태를 바꿀 것)`. JSON told students to write through the final period.
- q17: choices are `Am[am]`, `Is[is]`, `Are[are]`, `Was[was]`, `Were[were]`. JSON had `Am`, `Is`, `Are`, `Was`, `Were`. Answer stays ②.
- q18: the page prints two lines. JSON joined them with ` / `. The words were already the same.
- q22: the key is `Visitors may not eat snacks here.` JSON also accepted `cannot`.
- q23: the page prints two lines. JSON joined them with ` / `. The words were already the same.
- q24: the page continues `He is sick.` JSON stopped after `doctor.`
- q31: the page has four blanks. The key is `(1) weren't, wasn't (2) have, had`. JSON had three boxes and `weren't|wasn't|had`.
- q32: the key is `(1) practice, to practice (2) asks, ask`. JSON `accept[0]` was `to practice|going to practice|ask|asks`.

Items 1–2, 6–10, 16, 19–21, and 25–30 already matched the page and the key.

## Unsettled

- q05 still has a second accept `Does students|Do students`, and q06 still has `wasn't|were not`. The key line prints only `Does, Do` and `wasn't, weren't`. `accept[0]` matches that line. The extras were left.
- Choice instructions still add the app line “보기 중에서 알맞은 것을 하나 골라 누르세요.” That line is not printed.

## Audits

- `node scripts/audit-key-answers.js`: failCount 0.
- `node scripts/check-blank-count.js`: `review-01.json` adds 0 failures and 0 warnings. Other chapters still fail; they were not part of this block.

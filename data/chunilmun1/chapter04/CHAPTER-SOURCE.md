# Chapter 04 — page check

Block: chunilmun1 chapter04 (조동사). 16 JSON files, 133 items.

## Pages read

None. These paths are not in the repo:

- `data/chunilmun1/_src/chapter04/` (student book)
- `data/chunilmun1/_src/chapter04-wb/` (workbook)
- `data/chunilmun1/_src/_keys/` (answer keys)
- `data/CHECK-BRIEF.md`
- `data/CHECK-FINDINGS-blank-box.md`

The scan on Drive, `천일문grammar중1.pdf` (file id `1J6WQyi-EIdciqEnd-8vYstd4_E5Wt4qO`, 220,896,493 bytes), could not be opened here. The Drive download cap is 10 MB, the OIDC fetch returns 401, and the Drive preview asks for Google sign-in. No page image was read, so no JSON item was compared with print.

## Key pages read

None.

## Items checked

0 of 133 against the printed page.

## Corrections

None. Nothing was changed in the JSON. A printed page did not prove any line, choice, label, blank count, answer, extra item, missing item, or page number wrong.

## Earlier page map (not re-read this pass)

Rebuilt from scan PDF slice `uploads/ch02-04-sb.pdf` (original PDF pp. 36–45) and `uploads/ch02-05-wb.pdf` (original PDF pp. 175–180).

| Content | Printed SB/WB page | PDF (full book) |
|--------|-------------------|-----------------|
| SB Unit 1–2 exercises + test | 47–51 | SB 36–45 |
| WB Unit 1–2 + test | 22–27 | WB 175–180 |

Generator: `scripts/chunilmun/_extracted_ch04_ch05wb.py` → `build_ch04()`.

## Unsettled

The whole chapter is unsettled until those page images and key pages are readable.

`node scripts/check-blank-count.js` does not walk `data/chunilmun1`, so this block adds 0 failures there. Applying the same blank rule locally (not a printed-page proof) flags 21 items. Left unchanged:

- `c04-test.json` 11-1, 11-2, 12-1, 12-2, 14-1, 14-2, 16-1, 16-2, 16-3: one box holds a multi-word `accept[0]` while the section text says one word per blank. 12-1 and 12-2 show 2 blanks; the others show 1.
- `c04-u2-A.json` A1–A4 and `wb-c04-u2-A.json` A1–A6: prompt shows 3 blanks, `accept[0]` is three words with no `|` parts (`has to see`, and the same pattern).
- `wb-c04-test.json` 13-1, 13-2: `accept[0]` is a phrase (`should use both sides`, `shouldn't leave food waste`) and the prompt shows 0 underscores.

`node scripts/audit-key-answers.js`: 0 failures in this block (the engine still grades the unpiped three-word keys by splitting on spaces).

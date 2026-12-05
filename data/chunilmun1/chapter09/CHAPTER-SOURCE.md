# Chapter 09 — page check

Block: chunilmun1 chapter09. 166 practice items checked (student book 68, workbook 98).

## Pages read

Student book `data/chunilmun1/_src/chapter09/` (printed page = PDF page + 6):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-105.jpg | 111 | Unit 1 Unit Exercise A, B, C |
| p-106.jpg | 112 | Unit 2 grammar (POINT 3) and check up, 4 items |
| p-107.jpg | 113 | Unit 2 grammar (POINT 4) and check up 1–2 |
| p-108.jpg | 114 | Unit 2 Unit Exercise A, B, C |
| p-109.jpg | 115 | Unit 3 grammar (POINT 5·6) and check ups |
| p-110.jpg | 116 | Unit 3 Unit Exercise A, B, C |
| p-111.jpg | 117 | Chapter Test 1–8 |
| p-112.jpg | 118 | Chapter Test 9–16 |
| p-113.jpg | 119 | Chapter Test 17–25 |

Workbook `data/chunilmun1/_src/chapter09-wb/` (printed page = PDF page − 153):

| Image | Printed page | What is on it |
| --- | --- | --- |
| p-221.jpg | 68 | Unit 1 A, B |
| p-222.jpg | 69 | Unit 1 C, D |
| p-223.jpg | 70 | Unit 2 A, B |
| p-224.jpg | 71 | Unit 2 C, D |
| p-225.jpg | 72 | Unit 3 A, B |
| p-226.jpg | 73 | Unit 3 C, D |
| p-227.jpg | 74 | Chapter Test 1–9 |
| p-228.jpg | 75 | Chapter Test 10–17 |

Printed page numbers already matched `pages` on every practice file.

## Key pages read

| Image | Printed page | What is on it |
| --- | --- | --- |
| k-309.jpg | 55 | Workbook Chapter 09 Unit 1 A–D and Unit 2 A–D |
| k-310.jpg | 56 | Workbook Chapter 09 Unit 3 A–D and the Chapter Test answer bar, then explanations |
| k-311.jpg | 57 | Workbook Chapter 09 Chapter Test explanations 14–17, then Chapter 10 |

`data/chunilmun1/_src/_keys/` starts at k-285.jpg, printed booklet p. 31, which is still the student-book Chapter 12 key. The student-book Chapter 09 key is booklet pp. 23–24 (the exercise headers say 정답 및 해설 p.23 and p.24). Those two pages were read from `chunilmun/redo/attach/keys-sb-slice/p-23.png` and `p-24.png`.

- p-23.png: student-book Unit 1 (p. 111) and Unit 2 (p. 114), plus the grammar check ups.
- p-24.png: student-book Unit 3 (p. 116) and the Chapter Test answer bar (p. 117).

## Corrections

- c09-u1-B B1: the key is `sounds`. JSON accept[0] was `sound`.
- c09-u1-C C1: the key is `felt warm`. JSON also accepted `feel warm`.
- c09-u1-C C4: the key is `became[got] famous`. JSON had only `became famous`.
- c09-u2-A A1: the key also prints `some food to the cat`. JSON had only `the cat some food`.
- c09-u2-A A2: the key also prints `some magic tricks to him`. JSON had only `him some magic tricks`.
- c09-u2-A A3: the key also prints `a bike for me`. JSON had only `me a bike`.
- c09-u2-B B2: the key is `cooked dinner for us`. JSON accept[0] was `Mr. Jones cooked us dinner.`
- c09-u2-B B4: the key is `tells interesting stories to children`. JSON also accepted the sentence that drops `to`.
- c09-u2-C C1: the page prints `<보기> Mr. Green teaches us music. → Mr. Green teaches music to us.` JSON had no example.
- c09-u3-A A1: the page prints `그 노래는 나를 항상 슬프게 만든다.` JSON had only the English.
- c09-u3-A A2: the page prints `나는 그의 이야기가 재미있다는 걸 알게 되었다.` JSON had only the English.
- c09-u3-A A3: the page prints `그 자리들은 노인들을 위해 비워진 채로 두세요.` JSON had only the English.
- c09-u3-A A4: the page prints `이 치약은 당신의 치아를 하얗게 유지해줍니다.` JSON had only the English.
- c09-u3-B B1: the page prints `그녀는 자신의 아들을 야구 선수로 만들었다.` JSON had only the word list.
- c09-u3-B B2: the page prints `나는 내 햄스터를 Jerry라고 이름 지었다.` JSON had only the word list.
- c09-u3-B B3: the page prints `사람들은 그들의 반려동물을 친구라고 부른다.` JSON had only the word list.
- c09-u3-C: the page prints `틀리면 X하고`. JSON had `X 하고`.
- c09-test 7: the page prints a Korean line above each English choice. JSON had only the English.
- c09-test 13: the key requires both `He cooked potato soup for me.` and `We had a good time and felt happy.` The page prints two answer lines. JSON accepted either sentence alone.
- c09-test 14: the page prints a blank after `(A)` and `(B)`. JSON had bare `(A)` and `(B)`.
- c09-test 15: the page prints a blank after `(A)` and `(B)`. JSON had bare `(A)` and `(B)`.
- c09-test 18: the page prints `그 초콜릿 케이크는 너무 단맛이 난다.` JSON had only the word list.
- c09-test 19: the key is `Did you send a gift box to me?` JSON also accepted the sentence that drops `to`. The page prints `네가 나에게 선물 상자를 보냈니?`
- c09-test 20: the page prints `우리 반 친구들은 나를 최고의 농구 선수라고 부른다.` JSON had only the word list.
- c09-test 21: the page prints the five sentences. JSON said `다음 보기에서 고르세요.`
- c09-test 22: the page prints the five sentences. JSON said `다음 보기에서 고르세요.`
- c09-test 23: the key is `health, healthy`. The page prints `________ → ________`. JSON accepted only `healthy` in one box.
- c09-test 24: the key is `calmly, calm`. The page prints `________ → ________`. JSON accepted only `calm` in one box.
- c09-test 25: the page prints three condition bullets and asks for two sentences. JSON shortened the condition and accepted either sentence alone.
- wb-c09-u1-A A4: the key is `my best friend`. JSON rewrite was `is my best friend`.
- wb-c09-u1-A A7: the page underlines only `looks`. The key is `looks like`. JSON underlined `looks a real girl` and accepted `looks like a real girl`.
- wb-c09-u1-B B1: the key is `tastes like, tastes`. JSON also accepted `taste`. The page's 보기 puts `feel like` in one blank.
- wb-c09-u1-B B2: the key is `smells, smells like`. JSON also accepted `smell like`.
- wb-c09-u1-B B4: the key is `sounds like, sounds`. JSON also accepted `sounds, sounds`.
- wb-c09-u1-B: the app rule said 한 칸에 한 단어. The printed instruction does not, and the key puts a phrase in one blank.
- wb-c09-u1-B B1: the page prints the `(feel)` 보기. JSON had no example.
- wb-c09-u1-C C2: the key is `became[got] rich`. JSON had only `became|rich`.
- wb-c09-u1-D D1–D7: the page prints a Korean line above each word list. JSON had only the word list.
- wb-c09-u2-A A6: the key is `history to students` (①). JSON accept[0] was ② `students to history`.
- wb-c09-u2-B B1–B7: the page prints a Korean line above each word list. JSON had only the word list.
- wb-c09-u2-C C1: the key is `for the bird`. JSON rewrite was `the bird a cage`.
- wb-c09-u2-C C3: the key is `a storybook to us[us a storybook]`. JSON had only `us a storybook`.
- wb-c09-u2-C C4: the key is `to his friends`. JSON rewrite was `his friends his plan`.
- wb-c09-u2-D D1: the page prints `<보기> I'll send her a New Year's card. → I'll send a New Year's card to her.` JSON had no example.
- wb-c09-u3-B B1–B5: the page prints a Korean line above each sentence. JSON had only the English.
- wb-c09-u3-B B4: the key is `call, a top model`. The page prints two blanks, and the second blank is the phrase `a top model`.
- wb-c09-u3-C C1–C6: the page prints a Korean line above each word list. JSON had only the word list.
- wb-c09-test 1: the page prints the five sentences. JSON said `다음 보기에서 고르세요.`
- wb-c09-test 2: the page prints the five sentences. JSON said `다음 보기에서 고르세요.`
- wb-c09-test 5: the page prints `<보기> She gave me a few books. → She gave a few books to me.` JSON had no example.
- wb-c09-test 6: the page prints `<보기> He told the news to me. → He told me the news.` JSON had no example.
- wb-c09-test 7: the page prints a blank after `(A)` and `(B)`. JSON had bare `(A)` and `(B)`.
- wb-c09-test 10: JSON appended `번호 → 교정문` onto sentence ⑤ and onto that choice. The page prints `It tasted like very good.` The key is `⑤, It tasted very good.`
- wb-c09-test 12: the key is `Can you pass the salt to me?` JSON also accepted the sentence that drops `to`. The page prints `나에게 소금을 건네줄래?`
- wb-c09-test 13: the page prints `우리 할머니는 그녀의 정원을 아름다운 상태로 유지하신다.` JSON had only the word list.
- wb-c09-test 15: the key is `Ben showed his cat to us[Ben showed us his cat]`. JSON accept[0] was the bracket form.
- wb-c09-test 17: the page prints three condition bullets. JSON shortened them to `(make, this soap, dirty shirt — 일곱 단어)`.

## Blank-box findings

- wb-c09-u1-B B1, B2, B3: the page prints one blank on each sentence (two blanks). The key puts `tastes like`, `smells like`, and `looks like` in one of those blanks. The 보기 underlines `feel like` as one unit. The one box stays, and the item is marked so a box may hold more than one word. B4 is the same shape (`sounds like`, `sounds`) and was kept the same way.
- wb-c09-u3-B B4: the page prints two blanks, and the printed hint and the key put `a top model` in the second blank. The one box stays.

## Unsettled

- Student-book pp. 112, 113, and 115 print lesson check-ups (p. 112: 4 items; p. 113: check up 1 has 3 items and check up 2 has 3 items; p. 115: POINT 5 has 3 items and POINT 6 has 4 items). They are not Unit Exercise or Chapter Test items, and this chapter has no practice file for them. They were not added.
- wb-c09-u1-A A4: the page underlines `is my best friendly` and the key prints `my best friend`. The key is accept rewrite[0]. `is my best friend` is still accepted, because that is the underlined span with `friendly` corrected.

## Audits

- `node scripts/audit-key-answers.js`: failCount 0. Chapter 09 adds 0 failures.
- `node scripts/check-blank-count.js`: chapter 09 adds 0 mismatches. The script still reports mismatches in other chapters. The four blank-box rows above no longer fail.

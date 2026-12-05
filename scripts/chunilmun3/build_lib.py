#!/usr/bin/env python3
"""Helpers to write 천일문 Grammar 3 practice JSON in the house format.

The shape must match data/chunilmun2 exactly: same keys, same section fields,
same item fields, same Korean rule lines.
"""
from __future__ import annotations

import json
from pathlib import Path

REPO = Path("/Users/andreclouthier/OpenBot/Agents/agent-87cc44fa-7b1f-4abd-b6dc-92b3abb33053/work/MRJ-Zap-Grammar-Books")
BOOK = {
    "bookId": "chunilmun-grammar-3",
    "bookTitle": "천일문 GRAMMAR LEVEL 3",
    "appName": "천일문 Grammar 3",
}

TAG = {
    "choice": "Choose · 고르기",
    "words": "Words only · 빈칸 말만",
    "sentence": "Full sentence · 문장 전체",
    "ox": "O/X · 맞으면 O, 틀리면 고친 말",
    "parts": "Each blank · 칸마다 쓰기",
    "multi": "Choose all · 모두 고르기",
}

RULE = {
    "choice": "보기 중에서 알맞은 것을 하나 골라 누르세요. (직접 쓰지 않아요.)",
    "words": "빈칸에 들어갈 말만 쓰세요. (문장 전체를 쓰지 마세요.)",
    "sentence": "문장 전체를 쓰세요. (첫 단어부터 마침표까지 완전한 문장으로 쓰세요.)",
    "ox": "O 또는 X를 누르세요. X이면 틀린 부분만 바르게 고친 말을 쓰세요. X, 쉼표, 문장 전체를 붙이지 마세요. O이면 고친 말을 쓰지 않습니다.",
    "parts": "빈칸마다 들어갈 말을 한 칸에 한 단어씩 각각 쓰세요. (문장 전체를 쓰지 마세요.)",
    "multi": "보기 중에서 알맞은 것을 모두 골라 누르세요. (직접 쓰지 않아요.)",
}

KIND = {"choice": "고르기", "words": "빈칸 말만 쓰기", "sentence": "문장 전체 쓰기",
        "ox": "O/X 고르고 고치기", "parts": "칸마다 쓰기", "multi": "모두 고르기"}

CIRCLED = "①②③④⑤⑥⑦⑧⑨⑩"


def section(sid: str, direction_ko: str, mode: str, labels: list[str], extra_rule: str = "") -> dict:
    rule = RULE[mode] + ((" " + extra_rule) if extra_rule else "")
    return {
        "id": sid,
        "title": f"Section {sid}",
        "instructionKo": f"{direction_ko} {rule}",
        "directionKo": direction_ko,
        "ruleKo": rule,
        "answerMode": mode,
        "answerModeTag": TAG[mode],
        "itemCount": len(labels),
        "exampleCount": 0,
        "labels": labels,
    }


def base_item(it: dict, sec: dict) -> dict:
    return {
        "id": it["id"],
        "section": sec["id"],
        "sectionTitle": sec["title"],
        "sectionInstructionKo": sec["instructionKo"],
        "answerMode": sec["answerMode"],
        "answerModeTag": sec["answerModeTag"],
        "label": it["label"],
        "type": it["type"],
    }


def mc(it, sec, choices, answer, prompt=None, prompt_ko=None) -> dict:
    """answer is the 1-based index of the right choice."""
    d = base_item(it, sec)
    acc = [str(answer), CIRCLED[answer - 1]]
    if isinstance(choices[answer - 1], str):
        acc.append(choices[answer - 1])
    d.update({
        "promptEn": prompt if prompt is not None else it["promptEn"],
        "accept": acc,
        "choices": choices,
    })
    if prompt_ko:
        d["promptKo"] = prompt_ko
    d["hintKo"] = RULE["choice"]
    return d


def multi(it, sec, choices, answers, prompt=None) -> dict:
    d = base_item(it, sec)
    acc = ["|".join(str(a) for a in sorted(answers))]
    acc.append("|".join(CIRCLED[a - 1] for a in sorted(answers)))
    d.update({
        "promptEn": prompt if prompt is not None else it["promptEn"],
        "accept": acc,
        "choices": choices,
        "select": "multi",
    })
    d["hintKo"] = RULE["multi"]
    return d


def fill(it, sec, answers, blanks=1, prompt=None, prompt_ko=None) -> dict:
    d = base_item(it, sec)
    d.update({
        "promptEn": prompt if prompt is not None else it["promptEn"],
        "accept": answers if isinstance(answers, list) else [answers],
        "blanks": blanks,
    })
    if prompt_ko:
        d["promptKo"] = prompt_ko
    d["hintKo"] = RULE["words"] if sec["answerMode"] == "words" else RULE[sec["answerMode"]]
    return d


def sentence(it, sec, answers, prompt=None, prompt_ko=None) -> dict:
    d = fill(it, sec, answers, blanks=1, prompt=prompt, prompt_ko=prompt_ko)
    d["hintKo"] = RULE["sentence"]
    return d


def ox(it, sec, answer, fix=None, prompt=None, prompt_ko=None) -> dict:
    d = base_item(it, sec)
    d.update({
        "promptEn": prompt if prompt is not None else it["promptEn"],
        "accept": [answer],
        "choices": ["O", "X"],
    })
    if fix:
        d["rewriteAccept"] = fix if isinstance(fix, list) else [fix]
    if prompt_ko:
        d["promptKo"] = prompt_ko
    d["hintKo"] = RULE["ox"]
    return d


def practice(*, practice_id, number, section_id, subtitle, pages, unit_id, unit_title,
             sections, items, timer=20, test=False, title_suffix="Unit Exercise", extra=None) -> dict:
    kind = "".join(s["id"] for s in sections)
    if test:
        title = "Chapter Test"
    else:
        title = f"{title_suffix} — Section {kind}" if len(sections) == 1 else title_suffix
    parts = ", ".join(f"{s['title']} {s['itemCount']}문항({KIND[s['answerMode']]})" for s in sections)
    doc = {
        **BOOK,
        "practiceId": practice_id,
        "title": title,
        "subtitle": subtitle,
        "pages": pages,
        "timerMinutes": timer,
        "unitId": unit_id,
        "unitTitle": unit_title,
        "sectionsVersion": 3,
        "introKo": "이 연습은 " + parts + "으로 되어 있어요.",
        "sections": sections,
        "items": items,
    }
    if test:
        doc.update({
            "testId": f"c{number:02d}-test",
            "testTitle": "Chapter Test",
            "passPct": 80,
            "retryBelowPct": 50,
            "showAnswersToStudent": False,
        })
    if extra:
        doc.update(extra)
    return doc


def write(rel: str, doc: dict) -> None:
    p = REPO / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(doc, ensure_ascii=False, indent=1) + "\n")
    n = len(doc.get("items", []))
    print(f"{rel}  items={n}")

# Translation Audit

- Generated at: `2026-12-07T15:59:23Z`
- Paper count: `25`
- Glossary version: `econ-zh-v7-f0ad525007`
- Suspect translation hits: `0`
- Preferred-term misses: `0`
- Failed or skipped fields: `1`
- Translation quality warnings: `1`

## Review Workflow

1. 先看 `High-Priority Suspect Terms`，这些通常是已知错译再次出现。
2. 再看 `Preferred-Term Misses`，这里是英文原文命中了术语表，但中文译文没有出现推荐译法，可能有误报。
3. 最后扫 `English Fragments`，确认保留英文是否合理；合理的缩写可以加入 `allowed_english_terms`。
4. 只有通用问题才写入 `scripts/translation_glossary.json`，不要为单篇做过拟合规则。

## High-Priority Suspect Terms

No known high-priority suspect terms were found.

## Preferred-Term Misses

No preferred-term misses were found.

## Failed Or Skipped Fields

| Paper | Field | Status | Error |
| --- | --- | --- | --- |
| w36106 | abstract | skipped_empty |  |

## Translation Quality Warnings

| Paper | Field | Issue | Current output |
| --- | --- | --- | --- |
| w36106 | abstract | empty translation |  |

## English Fragments

| Fragment | Papers |
| --- | --- |
| Mincer | w36094, w36101 |
| Competition Bureau | w36092 |
| CPS | w36101 |
| Employment and Wages | w36093 |
| FAST | w36109 |
| Firearm Assault Shoot | w36109 |
| HCEF | w36101 |
| HCV | w36097 |
| K-12 | w36095 |
| Master Equation | w36091 |
| Mirrlees | w36090 |
| Occupational Employment and | w36093 |
| PAYG | w36100 |
| Quarterly Census | w36093 |
| Team | w36109 |
| VAMs | w36107 |
| Wage Statistics | w36093 |

## Maintenance Notes

- 新术语优先加到 `prompt_terms`，让模型以后主动使用。
- 已知错译再加到 `replacement_rules`，保证缓存命中和模型偶发输出都能被修正。
- 如果只是需要人工关注但不能确定替换，加入 `audit.suspect_translations` 或 `audit.source_terms`。
- 修改术语表会自动改变 `translation_prompt_version` 指纹，下一次更新会重新翻译。

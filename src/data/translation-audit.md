# Translation Audit

- Generated at: `2026-12-14T21:25:22Z`
- Paper count: `37`
- Glossary version: `econ-zh-v7-f0ad525007`
- Suspect translation hits: `0`
- Preferred-term misses: `0`
- Failed or skipped fields: `0`
- Translation quality warnings: `0`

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

No failed or skipped translation fields were found.

## Translation Quality Warnings

No structural translation quality warnings were found.

## English Fragments

| Fragment | Papers |
| --- | --- |
| ACS | w36118 |
| AFQT | w36128 |
| Amazon | w36129 |
| American Community Survey | w36141 |
| ASEC | w36141 |
| Census | w36118 |
| CPS | w36141 |
| Current Population Survey | w36115 |
| dose stretching | w36111 |
| doula | w36142 |
| DPE | w36120 |
| EEG | w36113 |
| elicits | w36124 |
| ENDS | w36134 |
| fVAR | w36131 |
| GPA | w36140 |
| H-1B | w36141 |
| Income and Program | w36141 |
| K-12 | w36146 |
| Kaplan and | w36114 |
| LEHD | w36118 |
| LinkedIn | w36116 |
| MVPF | w36128 |
| National Compensation Survey | w36115 |
| National Provider Identifiers | w36142 |
| NET | w36136 |
| ORG | w36141 |
| Participation | w36141 |
| PFML | w36115 |
| RML | w36134 |
| RMLs | w36134 |
| Shephard | w36145 |
| SIAB | w36131 |
| Survey | w36141 |
| VAR | w36131 |
| VCs | w36114 |
| WFH | w36132 |

## Maintenance Notes

- 新术语优先加到 `prompt_terms`，让模型以后主动使用。
- 已知错译再加到 `replacement_rules`，保证缓存命中和模型偶发输出都能被修正。
- 如果只是需要人工关注但不能确定替换，加入 `audit.suspect_translations` 或 `audit.source_terms`。
- 修改术语表会自动改变 `translation_prompt_version` 指纹，下一次更新会重新翻译。

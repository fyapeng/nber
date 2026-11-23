# Translation Audit

- Generated at: `2026-11-23T22:08:35Z`
- Paper count: `24`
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
| AEA | w36044 |
| AlphaFold2 | w36045 |
| bang-bang | w36037 |
| CFO | w36057 |
| Duke | w36057 |
| Federal Reserve CFO | w36057 |
| LARC | w36059 |
| LED | w36060 |
| LEZ | w36037 |
| LEZs | w36037 |
| LLM | w36057 |
| Medicare | w36042 |
| Medicare Advantage | w36042 |
| movers design | w36059 |
| OCs | w36059 |
| OPEC | w36058 |
| RCT Registry | w36044 |
| Survey | w36057 |
| Tether | w36056 |
| UIP | w36052 |
| wealth-to-dividend ratio | w36046 |

## Maintenance Notes

- 新术语优先加到 `prompt_terms`，让模型以后主动使用。
- 已知错译再加到 `replacement_rules`，保证缓存命中和模型偶发输出都能被修正。
- 如果只是需要人工关注但不能确定替换，加入 `audit.suspect_translations` 或 `audit.source_terms`。
- 修改术语表会自动改变 `translation_prompt_version` 指纹，下一次更新会重新翻译。

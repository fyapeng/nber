# Translation Audit

- Generated at: `2026-11-16T13:02:50Z`
- Paper count: `31`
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
| ACA | w36020 |
| alpha-gal syndrome | w36025 |
| Bill Act | w36034 |
| boll weevil | w36031 |
| CSLs | w36015 |
| DSGE | w36016 |
| feppml | w36017 |
| fereg | w36017 |
| FixedEffectModels.jl | w36017 |
| fixest | w36017 |
| Friedman-Savage | w36010 |
| GLFixedEffectModels.jl | w36017 |
| HRS | w36020 |
| HRSA | w36006 |
| ICE | w36026 |
| IFC | w36022 |
| Julia | w36017 |
| Krylov | w36017 |
| LMIC | w36029 |
| LMICs | w36029 |
| Lucas | w36022 |
| Lyft | w36013 |
| MDPNP | w36006 |
| Medicare | w36006 |
| NGOs | w36012 |
| OBBBA | w36034 |
| One Big Beautiful | w36034 |
| Phelps | w36008 |
| Phelps-Winter | w36008 |
| ppmlhdfe | w36017 |
| private foreign hurdle | w36022 |
| PyFixest | w36017 |
| Python | w36017 |
| Reading First | w36018 |
| reghdfe | w36017 |
| RMP | w36006 |
| Social Security Administration | w36031 |
| Stata | w36017 |
| Winter | w36008 |

## Maintenance Notes

- 新术语优先加到 `prompt_terms`，让模型以后主动使用。
- 已知错译再加到 `replacement_rules`，保证缓存命中和模型偶发输出都能被修正。
- 如果只是需要人工关注但不能确定替换，加入 `audit.suspect_translations` 或 `audit.source_terms`。
- 修改术语表会自动改变 `translation_prompt_version` 指纹，下一次更新会重新翻译。

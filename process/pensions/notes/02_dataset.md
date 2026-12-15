# Dataset Description: RevolutionCrossroads/nara_revolutionary_war_pension_files

Source: Hugging Face Datasets Server API (downloaded 2026-11-26, no token used)

## Overview

- **Dataset name**: RevolutionCrossroads/nara_revolutionary_war_pension_files
- **Config**: default
- **Split**: train
- **License**: CC0 (per DECISIONS.md)
- **Total rows**: 2,195,663 (pages)
- **Total parquet files**: 12
- **Download size (original files)**: 2,446,390,532 bytes (~2.45 GB)
- **Parquet size**: 2,446,390,532 bytes
- **Memory size**: 4,996,754,923 bytes (~5 GB)
- **Number of columns**: 21

## Columns and Types

| Column | Type | Description |
|--------|------|-------------|
| NAID | large_string | National Archives Identifier (file ID) — **one file = one person/pension case** |
| naraURL | large_string | NARA catalog URL |
| title | large_string | Title of the page/file (contains state, name, pension number) |
| logicalDate | large_string | Logical date (empty per DECISIONS.md) |
| variantControlNumbers | large_string | Control numbers |
| levelOfDescription | large_string | Archival description level |
| pdfObjectId | large_string | PDF object ID |
| pdfURL | large_string | PDF URL |
| pageObjectId | large_string | Page object ID |
| pageNumber | int64 | Page number within the file |
| pageLink | large_string | Page link |
| pageImageURL | large_string | **Image URL for the page** |
| pageImageType | large_string | Image type |
| extractedNames | large_string | Extracted names from the page |
| transcriptionIngestDate | timestamp[ns] | Date transcription was ingested |
| transcriptionID | large_string | Transcription ID |
| transcriptionText | large_string | **Human transcription (preferred source)** |
| fs_extractedTextID | large_string | FamilySearch AI extraction ID |
| fs_extractedText | large_string | **FamilySearch AI draft transcription** |
| fs_extractedTextDate | large_string | FamilySearch extraction date |
| RevX_OCR_text | large_string | **Chandra OCR 2 transcription** |

**Three text columns** (per AGENT.md):
1. `transcriptionText` — human transcription, preferred
2. `fs_extractedText` — FamilySearch AI draft
3. `RevX_OCR_text` — Chandra OCR 2

Always record which column a value came from. Numbers and dates in machine columns are often wrong.

## Parquet Files (12 files)

| File | Size (bytes) | Size (MB) |
|------|-------------|-----------|
| 0000.parquet | 265,767,796 | 253.5 |
| 0001.parquet | 282,316,208 | 269.3 |
| 0002.parquet | 271,246,174 | 258.7 |
| 0003.parquet | 266,654,985 | 254.3 |
| 0004.parquet | 253,486,415 | 241.7 |
| 0005.parquet | 158,012,236 | 150.7 |
| 0006.parquet | 156,925,956 | 149.7 |
| 0007.parquet | 157,221,394 | 150.0 |
| 0008.parquet | 158,643,648 | 151.3 |
| 0009.parquet | 157,030,001 | 149.8 |
| 0010.parquet | 158,720,985 | 151.4 |
| 0011.parquet | 160,364,734 | 152.9 |
| **TOTAL** | **2,446,390,532** | **2,333.3** |

Files 0000–0004 are larger (~250-280 MB each); files 0005–0011 are smaller (~150-160 MB each).

## Notes from DECISIONS.md

- ~82,000 files (unique NAIDs)
- No date column (logicalDate is empty)
- State is only inside `title`
- "To what pension entitled" in 1794–95 invalid lists is a FRACTION of full pension (e.g., "One third"), not dollars
- Pages with "schedule" in transcriptionText: 11,202
- Pages with "invalid pension" in transcriptionText: 1,220 (pages, not people)
- Example schedule: Joseph Brockman, Va., S. 40,031 (1821): "a set of Shoemakers Tools", total certified Five Dollars
- Human transcription covers only SOME pages of a file (Joseph Brockman S. 40,031: 12 pages, only page 4 transcribed). Other pages need OCR text + image check.

## Files Saved

Raw JSON responses saved to:
- `pensions/raw_search/00_info.json`
- `pensions/raw_search/00_size.json`
- `pensions/raw_search/00_parquet.json`
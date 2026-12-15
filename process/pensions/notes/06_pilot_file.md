# Pilot File Check: 0006.parquet

Downloaded: 2026-11-26
Source URL: https://huggingface.co/datasets/RevolutionCrossroads/nara_revolutionary_war_pension_files/resolve/refs%2Fconvert%2Fparquet/default/train/0006.parquet
Local path: ../../hf_data/nara_pension_files/0006.parquet (= PROJECT2/hf_data/nara_pension_files/)

## File Size Check

| Expected | Actual | Match |
|----------|--------|-------|
| 156,925,956 bytes | 156,925,956 bytes | ✅ YES |

## Parquet Metadata (read-only, pyarrow)

| Property | Value |
|----------|-------|
| Number of rows (pages) | 182,972 |
| Number of columns | 21 |
| Distinct NAIDs (files/people) | 7,108 |

## Column Names (21)

1. NAID
2. naraURL
3. title
4. logicalDate
5. variantControlNumbers
6. levelOfDescription
7. pdfObjectId
8. pdfURL
9. pageObjectId
10. pageNumber
11. pageLink
12. pageImageURL
13. pageImageType
14. extractedNames
15. transcriptionIngestDate
16. transcriptionID
17. transcriptionText
18. fs_extractedTextID
19. fs_extractedText
20. fs_extractedTextDate
21. RevX_OCR_text

## First Row Title

```
Revolutionary War Pension and Bounty Land Warrant Application File S 39705, William Horder, Penn.
```

## Last Row Title

```
Revolutionary War Pension and Bounty Land Warrant Application File R. 6703, for Ephraim Mc Farland, Massachusetts
```

## First 5 Titles (shows pagination within files)

```
[0] Revolutionary War Pension and Bounty Land Warrant Application File S 39705, William Horder, Penn.
[1] Revolutionary War Pension and Bounty Land Warrant Application File S 39705, William Horder, Penn.
[2] Revolutionary War Pension and Bounty Land Warrant Application File R. 5224, Rew Hopson, Conn.
[3] Revolutionary War Pension and Bounty Land Warrant Application File R. 5224, Rew Hopson, Conn.
[4] Revolutionary War Pension and Bounty Land Warrant Application File R. 5224, Rew Hopson, Conn.
```

## Last 5 Titles

```
[182967] Revolutionary War Pension and Bounty Land Warrant Application File W. 23948, for Elijah Mc Farland, Massachusetts
[182968] Revolutionary War Pension and Bounty Land Warrant Application File R. 6703, for Ephraim Mc Farland, Massachusetts
[182969] Revolutionary War Pension and Bounty Land Warrant Application File R. 6703, for Ephraim Mc Farland, Massachusetts
[182970] Revolutionary War Pension and Bounty Land Warrant Application File R. 6703, for Ephraim Mc Farland, Massachusetts
[182971] Revolutionary War Pension and Bounty Land Warrant Application File R. 6703, for Ephraim Mc Farland, Massachusetts
```

## Notes

- File size matches exactly (156,925,956 bytes)
- Contains 7,108 distinct pension files (NAIDs) across 182,972 pages
- Average ~25.7 pages per file
- States visible in titles: Penn. (Pennsylvania), Conn. (Connecticut), Massachusetts
- No text columns were opened or analysed (per instructions)
- logicalDate column exists but is expected to be empty (per DECISIONS.md)
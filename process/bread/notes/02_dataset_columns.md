# Chronicling America Dataset Structure

**Date:** 2026-11-19
**Source:** Hugging Face datasets-server API
**Dataset:** RevolutionCrossroads/loc_chronicling_america_1770-1810
**Config:** default
**Split:** train

---

## Dataset Overview

- **Total rows:** 77,793 (num_examples in train split)
- **Total size:** ~2.86 GB (dataset_size bytes)
- **Download size:** ~1.86 GB
- **Format:** Parquet
- **Config name:** default
- **Split name:** train

---

## Columns (Features)

| # | Column Name | Type | Description |
|---|-------------|------|-------------|
| 0 | `Web_URL` | large_string | Link to the Chronicling America page for this newspaper issue |
| 1 | `newspaper_title` | large_string | **Newspaper title** (e.g., "The Delaware gazette") |
| 2 | `place_of_publication` | large_string | **Place of publication** (e.g., "Wilmington [Del.]") |
| 3 | `lccn` | large_string | Library of Congress Control Number |
| 4 | `issue_date` | timestamp[ns] | **Issue date** (ISO format, e.g., "1809-07-08T00:00:00") |
| 5 | `edition_order` | int64 | Edition number for that date |
| 6 | `Page` | int64 | **Page number** within the issue |
| 7 | `thumbnail_url` | large_string | URL to thumbnail image |
| 8 | `jpeg2000_url` | large_string | URL to JPEG2000 image |
| 9 | `pdf_url` | large_string | **Page link** — URL to PDF of the page |
| 10 | `source_record_creation_date` | timestamp[ns] | When the record was created in the dataset |
| 11 | `ca_ocr_url` | large_string | URL to Chronicling America OCR text file |
| 12 | `ca_ocr_text` | large_string | **Page text** — OCR text from Chronicling America |
| 13 | `RevX_OCR_text` | large_string | **Page text** — Revolution Crossroads enhanced OCR text |

---

## Key Columns for Assize Search

| Purpose | Column(s) |
|---------|-----------|
| **Newspaper title** | `newspaper_title` |
| **Place (city/state)** | `place_of_publication` |
| **Date** | `issue_date` |
| **Page link (PDF)** | `pdf_url` (also `Web_URL` for the issue page) |
| **Page text (OCR)** | `ca_ocr_text` (Chronicling America), `RevX_OCR_text` (enhanced) |

---

## Notes

- The `RevX_OCR_text` column likely has better OCR quality for 18th-century text (long-s handling).
- Each row = one newspaper page. Multiple pages per issue (edition_order + Page).
- The dataset covers 1770–1810 as per the name.
- No authentication token required for these public endpoints.
# Bread Observations Extraction Report v3

**Date:** 2026-11-20
**Total pages processed:** 638 assize
**Total observations extracted:** 737

## Rows by Type (v1 vs v2 vs v3)

| Type | v1 | v2 | v3 |
|------|-----|-----|-----|
| assize_weight | 10 | 468 | 447 |
| assize_price | 29 | 42 | 288 |
| price_ceiling | 2 | 5 | 1 |
| market_price | 1007 | 1416 | 1 |
| ship_bread | 378 | 1103 | 0 |

## First Appearances by Place × Type

| Place | assize_weight | assize_price | price_ceiling | market_price | ship_bread | Total |
|-------|-------|-------|-------|-------|-------|-------|
| Alexandria | 1 | 16 | 1 | 0 | 0 | 18 |
| Lancaster, .;Philadelphia, . | 0 | 1 | 0 | 0 | 0 | 1 |
| New York | 65 | 10 | 0 | 1 | 0 | 76 |
| Newport, . | 0 | 1 | 0 | 0 | 0 | 1 |
| Philadelphia | 0 | 1 | 0 | 0 | 0 | 1 |
| Richmond, . | 4 | 5 | 0 | 0 | 0 | 9 |
| Washington City | 0 | 2 | 0 | 0 | 0 | 2 |

## New York Distinct Notices per Year (first appearances)

| Year | Count |
|------|-------|
| 1775 | 10 |
| 1776 | 12 |
| 1777 | 3 |
| 1778 | 8 |
| 1779 | 5 |
| 1780 | 11 |
| 1781 | 2 |
| 1787 | 24 |
| 1788 | 1 |

## New York 1777: Distinct Notices (repeat_group)

| repeat_group | Published Date | Bread Type | Price | Weight | Total Oz | First Issue | Last Issue |
|--------------|----------------|------------|-------|--------|----------|-------------|------------|
| REP_15120 | January 10, 1777 | white | 30.0 shilling | 3lb 4oz | 52 | 1777-02-03 00:00:00 | 1777-02-03 00:00:00 |
| REP_38146 |  | white | 30.0 shilling | 3lb 4oz | 52 | 1777-03-24 00:00:00 | 1777-03-24 00:00:00 |
|  | January 10, 1777 | white | 10.0 shilling | 3lb 4oz | 52 | 1777-12-29 00:00:00 | 1777-12-29 00:00:00 |

## New York 1790, 1791, 1792: Full Notices


## Needs Review: 2 rows

| Reason | Count |
|--------|-------|
| oz_part_next_to_lb >= 16 | 2 |

## 15 Random Rows (seed=42)

| # | obs_id | Place | Type | Bread | Price | Weight | oz/unit | Notice |
|---|--------|-------|------|-------|-------|--------|---------|--------|
| 1 | OBS_00655 | Alexandria | assize_price | bread |  | 8lb 0oz |  | it the Devil's Sonata, but it was so far inferior to what his sleep had produced, that he declared he had broken his instrument, and abandoned music forever, if he could have found any other means of  |
| 2 | OBS_00115 | New York | assize_weight | white | 30.0 shilling | 3lb 4oz | 1.73 | NEW-YORK AND WEEKLY GAZETTE: THE MERCURY. Containing the earliest Advertisements Foreign and Domestic. PRINTED BY HUGH GAINES, AT THE BIBLE AND CROWN, IN HANOVER-SQUARE. ASSIZE OF BREAD. Flour at 30s. |
| 3 | OBS_00026 | New York | assize_weight | white | 16.0 shilling | 1lb 13oz | 1.81 | ERCURY. Containing the freshest Advertisements Foreign and Domestic. PRINTED BY HUGH GAINES, PRINTER, BOOKSELLER, and STATIONER, at the BIBLE and CROWN, in HANOVER-SQUARE. ASSIZE OF BREAD. Flour at 16 |
| 4 | OBS_00282 | New York | assize_weight | white | 16.0 copper | 2lb 0oz | 2.0 | NEW-YORK THE GAZETTE: AND WEEKLY THE MERCURY. Containing the earliest Annices Foreign and Domestic. PRINTED BY HUGH GAINES, AT THE BIBLE AND CROWN, IN HANOVER-SQUARE. ASSIZE OF BREAD. Flour at 4l. per |
| 5 | OBS_00251 | New York | assize_weight | white | 14.0 copper | 2lb 0oz | 2.29 | NEW-YORK AND WEEKLY GAZETTE: THE MERCURY. Containing the earliest Advertisements Foreign and Domestic. PRINTED BY HUGH GAINES, AT THE BIBLE AND CROWN, IN HANOVER-SQUARE. ASSIZE OF BREAD. Flour at 3l.  |
| 6 | OBS_00229 | New York | assize_weight | white | 14.0 copper | 2lb 0oz | 2.29 | nts Foreign and Domestic. PRINTED BY HUGH GAINES, AT THE BIBLE AND CROWN, IN HANOVER-SQUARE. ASSIZE of BREAD. Flour at 3l. 10s. per Cent. Published July 7, 1779. HIGH-WATER at NEW-YORK, this WEEK. PRI |
| 7 | OBS_00143 | New York | assize_weight | white | 30.0 shilling | 3lb 4oz | 1.73 | NEW-YORK AND WEEKLY GAZETTE: THE MERCURY. Containing the earliest Advertisements Foreign and Domestic. PRINTED BY HUGH GAINES, AT THE BIBLE AND CROWN, IN HANOVER-SQUARE. ASSIZE of BREAD. Flour at 30s. |
| 8 | OBS_00105 | New York | assize_weight | white | 30.0 shilling | 3lb 4oz | 1.73 | NEW-YORK AND WEEKLY GAZETTE: THE MERCURY. Containing the earliest Advertisements Foreign and Domestic. PRINTED BY HUGH GAINES, AT THE BIBLE AND CROWN, IN HANOVER-SQUARE. ASSIZE of BREAD. Flour at 30s. |
| 9 | OBS_00693 | Richmond, . | assize_price | superfine flour |  | 50lb 0oz |  | foresaid property in me as trustee. MARTIN DAWSON, Trustee. Milton, July 19. (3w) A SIZZE OF BREAD, for the city of Richmond from the ninth instant until further notice. Superfine flour being five dol |
| 10 | OBS_00559 | Alexandria | assize_price | bread |  | 14lb 0oz |  | or into any of the docks, streets, lanes, alleys, or other parts of the town the offals of any fish as aforesaid shall for every such offence forfeit and pay fifty cents; and moreover be compelled to  |
| 11 | OBS_00090 | New York | assize_weight | wheaten | 17.0 shilling | 1lb 0oz | 0.94 | New York AND AMERICAN THURSDAY, Packet THE ADVERTISER. JUNE 27th, 1776. PRINTED BY SAMUEL LOUDON, in WATER-STREET, between the COFFEE-HOUSE and the OLD SLIP. ASSIZE of BREAD. Flour at 17 s. per Ct. A  |
| 12 | OBS_00605 | Alexandria | assize_price | superfine flour |  | 5lb 0oz |  | in the occupancy of Mr. Lowell; where he intends carrying on the Bread-Baking business extensively, and flatters himself from his knowledge and experience in the above business, to render general sati |
| 13 | OBS_00433 | New York | assize_weight | wheaten | 7.0 shilling | 2lb 4oz | 5.14 | The New-York Packet. TROS TYRIUSQUE NOBIS NULLO DISCRIMINE AGETUR. Virg. T U E S D A Y, J U N E 26, 1787. [Nº 709.] ASSIZE OF BREAD. A Wheaten Loaf, of fine Flour to weigh 2lb. 4oz. for seven coppers: |
| 14 | OBS_00033 | New York | assize_weight | white | 12.0 shilling | 1lb 10oz | 2.17 | NEW-YORK AND WEEKLY GAZETTE: THE MERCURY. Containing the freshest Advices Foreign and Domestick. PRINTED BY HUGH GAINES, PRINTER, BOOKSELLER, and STATIONER, at the BIBLE and CROWN, in HANOVER-SQUARE.  |
| 15 | OBS_00031 | New York | assize_weight | white | 18.0 shilling | 1lb 10oz | 1.44 | NEW-YORK AND WEEKLY GAZETTE: THE MERCURY. Containing the freshest Advertisements Foreign and Domestic. PRINTED BY HUGH GAINES, PRINTER, BOOKSELLER, and STATIONER, at the BIBLE and CROWN, in HANOVER-SQ |

---
Total observations: 737

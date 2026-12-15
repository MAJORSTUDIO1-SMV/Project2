# Bread Observations Extraction Report v2

**Date:** 2026-11-20
**Total pages processed:** 8245
**Total observations extracted:** 3034

## Rows by Type (v1 vs v2)

| Type | v1 | v2 |
|------|-----|-----|
| assize_weight | 10 | 468 |
| assize_price | 29 | 42 |
| price_ceiling | 2 | 5 |
| market_price | 1007 | 1416 |
| ship_bread | 378 | 1103 |

## First Appearances by Place × Type

| Place | assize_weight | assize_price | price_ceiling | market_price | ship_bread | Total |
|-------|-------|-------|-------|-------|-------|-------|
| . | 0 | 0 | 0 | 5 | 12 | 17 |
| Alexandria | 1 | 1 | 1 | 96 | 54 | 153 |
| Boston | 0 | 0 | 0 | 19 | 4 | 23 |
| Burlington | 0 | 0 | 0 | 2 | 1 | 3 |
| Charles Town | 0 | 0 | 0 | 7 | 5 | 12 |
| Charles Town, . | 0 | 0 | 0 | 0 | 1 | 1 |
| Charlestown | 0 | 0 | 0 | 2 | 3 | 5 |
| Chatham, . | 0 | 0 | 0 | 1 | 0 | 1 |
| Concord, . | 0 | 0 | 0 | 5 | 1 | 6 |
| Dover | 0 | 0 | 0 | 0 | 1 | 1 |
| Exeter, . | 0 | 1 | 0 | 2 | 2 | 5 |
| Hartford | 0 | 0 | 0 | 3 | 0 | 3 |
| Hartford, Conn. | 0 | 0 | 0 | 1 | 0 | 1 |
| Keene, . | 0 | 0 | 0 | 1 | 0 | 1 |
| Lancaster, .;Philadelphia, . | 0 | 0 | 0 | 15 | 16 | 31 |
| Lexington | 0 | 0 | 0 | 27 | 10 | 37 |
| Lynchburg | 0 | 0 | 0 | 0 | 1 | 1 |
| Martinsburg, . | 0 | 0 | 0 | 6 | 4 | 10 |
| New York | 69 | 11 | 1 | 52 | 82 | 215 |
| Newport | 0 | 0 | 0 | 0 | 3 | 3 |
| Newport, . | 0 | 1 | 0 | 7 | 20 | 28 |
| Norfolk | 1 | 0 | 0 | 30 | 68 | 99 |
| Philadelphia | 6 | 1 | 0 | 68 | 79 | 154 |
| Philadelphia, . | 2 | 5 | 0 | 10 | 13 | 30 |
| Portland | 0 | 0 | 0 | 9 | 10 | 19 |
| Portland, . | 0 | 0 | 1 | 47 | 47 | 95 |
| Portsmouth | 0 | 0 | 0 | 34 | 55 | 89 |
| Portsmouth, . | 1 | 0 | 0 | 25 | 36 | 62 |
| Providence | 0 | 0 | 0 | 5 | 5 | 10 |
| Richmond, . | 4 | 2 | 2 | 76 | 59 | 143 |
| Shepherdstown, . | 0 | 0 | 0 | 3 | 3 | 6 |
| Unknown | 0 | 0 | 0 | 10 | 2 | 12 |
| Warren, . | 0 | 0 | 0 | 2 | 6 | 8 |
| Washington City | 0 | 0 | 0 | 47 | 58 | 105 |
| Williamsburg | 1 | 0 | 0 | 18 | 9 | 28 |
| Williamsburg, . | 0 | 1 | 0 | 12 | 4 | 17 |
| Wilmington | 0 | 0 | 0 | 0 | 1 | 1 |

## New York Distinct Notices per Year (first appearances)

| Year | Count |
|------|-------|
| 1775 | 21 |
| 1776 | 15 |
| 1777 | 17 |
| 1778 | 12 |
| 1779 | 16 |
| 1780 | 18 |
| 1781 | 9 |
| 1787 | 43 |
| 1788 | 57 |
| 1790 | 1 |
| 1791 | 5 |
| 1792 | 1 |

## Needs Review: 2632 rows

| Reason | Count |
|--------|-------|
| bread type missing | 1095 |
| oz >= 16 | 2032 |
| oz_per_money outlier | 92 |

## 20 Random Rows (seed=42)

| # | obs_id | Place | Type | Bread | Price | Weight | oz/unit | Notice |
|---|--------|-------|------|-------|-------|--------|---------|--------|
| 1 | OBS_02620 | Unknown | market_price |  | 9.0 pence | 6000lb 0oz | 10666.67 | POETRY. VARIETY. A SONG. ASK you who is finging there, Who so blythe can thus appear? I'm the friend of mirth and glee, And my name's VARIETY. Never have I a cloudy face, Swift I change from place to  |
| 2 | OBS_00457 | New York | market_price | wheaten |  | 2lb 10oz |  | The New-York Packet. TROS TYRIUSQUE NOBIS NULLO DISCRIMINE AGETUR. Virg. FRIDAY, AUGUST 3, 1787. [Nº 720.] ASSIZE OF BREAD. A Wheaten Loaf, of fine Flour to weigh 2lb. 10oz. for six pence: a loaf of l |
| 3 | OBS_00103 | New York | assize_weight | white | 30.0 shilling | 3lb 4oz | 1.73 | NEW-YORK AND WEEKLY GAZETTE: THE MERCURY. Containing the earliest Advertisements Foreign and Domestic. PRINTED BY HUGH GAINES, AT THE BIBLE AND CROWN, IN HANOVER-SQUARE. ASSIZE of BREAD. Flour at 30s. |
| 4 | OBS_01127 | Washington City | ship_bread | loaf |  | 12000lb 0oz |  | the gentleman from Massachusetts should have taken a previous step before he brought forward his motion; and that was, to declare the island of St. Domingo independent. If we were ready for that, the  |
| 5 | OBS_01004 | Richmond, . | market_price |  |  | 112lb 0oz |  | Virginia Legislature. HOUSE OF DELEGATES. Monday, Jan. 30, 1804. A communication from the senate by their clerk: The senate agree to the free conference proposed by the house of delegates upon the sub |
| 6 | OBS_00915 | Washington City | market_price |  | 40.0 shilling |  |  | WASHINGTON CITY. WEDNESDAY, OCTOBER 7, 1801. Some misconception of the provisions of the post-office law existing, the Editor informs his subscribers, that the mode of stating his accounts was not ado |
| 7 | OBS_00572 | Alexandria | market_price | bread |  | 11lb 0oz |  | nto bond and giving security in the penalty of one thousand dollars, for the payment of twenty-five dollars tax for said licence, and for the faithful discharge of the duties of the said office. (Test |
| 8 | OBS_03017 | Philadelphia | market_price |  |  |  |  | necessity of the interposition of a vires minority to check the abuses of Presidential power. That class of sham advocates for the public weal to which citizen Nicholas (a member from the goodly state |
| 9 | OBS_00420 | New York | assize_weight | wheaten | 7.0 shilling | 2lb 4oz | 5.14 | The New-York Packet. TROS TYRIUSQUE NOBIS NULLO DISCRIMINE AGETUR. Virg. F R I D A Y, J U N E 1, 1787. [N o 702.] ASSIZE OF BREAD. A Wheaten Loaf, of fine Flour to weigh 2lb. 4oz. for seven coppers: a |
| 10 | OBS_02772 | New York | market_price |  |  | 14lb 0oz |  | The New-York Journal, and Weekly Register. NUMB. 1712, of VOL. XLII.] THURSDAY, August 14, 1788. [Total NUMB. 2361.] HERE TRUTH UNLICENS'D REIGNS; AND DARES ACCOST—E'EN KINGS THEMSELVES, OR RULERS OF  |
| 11 | OBS_03034 | Richmond, . | ship_bread | superfine flour |  | 23lb 0oz |  | _ _ __ m Wiir^xhrii.- - ...4^ J. t. . LJ ^ ___ PUBLISHED EY TIIOMAS RITCHIE, OPPOSITE THE POST-OFFICE^.AT FIVE DC M. ATS PER /A* ARrAUCZ.) Numbeb 106.] RICHMOND, FRIDAY MORNING. APRJL 10 1807. I v CHA |
| 12 | OBS_02234 | New York | ship_bread | bread | 4.0 shilling |  |  | Just imported, and to be sold by JAMES STEWART, At his store at Burling's Slip, opposite Mr. Rhinelander's china shop, the following articles, MEN'S and women's worsted hose of different sorts, Ditto  |
| 13 | OBS_00357 | New York | assize_weight | wheaten | 7.0 shilling | 2lb 2oz | 4.86 | The New-York Packet. TROS TYRIUSQUE NOBIS NULLO DISCRIMINE AGETUR. Virg. T U E S D A Y, F E B R U A R Y 6, 1787. [No. 669.] ASSIZE OF BREAD. A Wheaten Loaf, of fine Flour to weigh 2lb. 2oz. for seven  |
| 14 | OBS_02419 | Richmond, . | market_price | loaf |  | 60lb 0oz |  | The VIRGINIA ARGUS. [Vol. XII.] A FREE PRESS MAINTAINS THE SOVEREIGNTY OF THE PEOPLE. [No. 1151] RICHMOND:—PRINTED (ON WEDNESDAYS AND SATURDAYS) BY SAMUEL PLEASANTS, JUNIOR, PRINTER TO THE COMMONWEALT |
| 15 | OBS_01729 | Richmond, . | market_price |  |  | 128lb 0oz |  | Table with 2 columns: Item, Price. Items include Tobacco, Wheat, Flour, etc. It is reported that a gentleman in the City of Washington, has received a letter from a person of the first respectability  |
| 16 | OBS_00131 | New York | assize_weight | white | 30.0 shilling | 3lb 4oz | 1.73 | NEW-YORK AND WEEKLY GAZETTE: THE MERCURY. Containing the earliest Advertisements Foreign and Domestic. PRINTED BY HUGH GAINES, AT THE BIBLE AND CROWN, IN HANOVER-SQUARE. ASSIZE OF BREAD. Flour at 30s. |
| 17 | OBS_00123 | New York | assize_weight | white | 30.0 shilling | 3lb 4oz | 1.73 | NEW-YORK AND WEEKLY GAZETTE: THE MERCURY. Containing the earliest Advertisements Foreign and Domestic. PRINTED BY HUGH GAINES, AT THE BIBLE AND CROWN, IN HANOVER-SQUARE. ASSIZE OF BREAD. Flour at 30s. |
| 18 | OBS_00384 | New York | assize_weight | wheaten | 7.0 shilling | 2lb 4oz | 5.14 | The New-York Packet. TROS TYRIUSQUE NOBIS NULLO DISCRIMINE AGETUR. Virg. T U E S D A Y, M A R C H 27, 1787. [No. 683.] ASSIZE OF BREAD. A Wheaten Loaf, of fine Flour to weigh 2lb. 4oz. for seven coppe |
| 19 | OBS_00896 | Alexandria | market_price | loaf |  | 500lb 0oz |  | Alexandria Daily Advertiser. Vol. VI.] FRIDAY, DECEMBER 20, 1805. [No. 1477.] Public Sale. On TUESDAY next, at 10 o'clock, will be sold at the Vendue Store, RUM In hds. and bls. French Brandy in pipes |
| 20 | OBS_00953 | Richmond, . | market_price | loaf |  | 25lb 0oz |  | FOR THE ENQUIRER. TO THE PEOPLE OF VIRGINIA. No. XI. The Committee next proceed as follows:— "The manner of keeping the books and accounts of the manufacture of arms, is calculated to involve the conc |

---
Total observations: 3034

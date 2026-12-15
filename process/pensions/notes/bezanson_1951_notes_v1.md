# Bezanson (1951) — what we took and how (2026-12-07)

Source: Anne Bezanson, *Prices and Inflation during the American Revolution: Pennsylvania, 1770–1790* (Univ. of Pennsylvania Press, 1951; JSTOR j.ctv4v3334). Chapters read: II, III, IV, V, VI, VII, Appendix.

## Files (new, pensions/data/)
- `bezanson_1951_t1_prices_v1.csv` — Appendix Table 1 (pp. 332–342): average monthly wholesale prices in Philadelphia, 1770–1790, for corn, wheat, beef, pork, common / middling / superfine flour. Prices exactly as printed (money unit £ or s, per bushel / barrel / cwt). Read from the PDF text layer; every value with an OCR problem (lost decimal point, S/8, O/0) re-read from the page image; `read_method` says which.
- `bezanson_1951_t3_specie_ratios_v1.csv` — Table 3 (p. 65): paper money per 1 of specie, Dec 1775–Apr 1781, three measures (Webster/merchants, specie, commodity). Read from the page image.
- `bezanson_1951_specie_usd_v1.csv` — DERIVED (ours): each Table 1 price in Spanish (US) dollars of specie. Steps: £/s → pence; paper months (1776–Apr 1781) divided by the ratio Bezanson recommends (p. 67: 1776 her composite = specie column; 1777–78 commodity; 1779 onward specie); months without a ratio log-interpolated (`ratio_source`); pence / 90 (Pennsylvania: 7s 6d = 1 dollar); beef and pork per lb with barrel weights from p. 124 n.1 (beef 225 lb, pork 217 lb before March 1789, 200 lb after); flour per lb (cwt = 112 lb).

## Findings
- From May 1781 Philadelphia traded on a hard-money basis (pp. 93–95, 119, 136): no conversion needed for May 1781–1783.
- War-period medians in specie (1776–1783), Philadelphia: corn $0.50/bu, wheat $0.80/bu, beef $0.048/lb (~$10.8/bbl), pork $0.065/lb, common flour $0.021/lb.
- Our database for Mid-Atlantic in the war is almost all **occupied New York** (Royal Gazette), converted at 8s/$ ("basis unverified"): corn $1.25/bu, wheat $3.25/bu, beef $20/bbl = 2–4× Philadelphia in specie. Bezanson shows the same gap inside occupied Philadelphia (Nov 1777: flour £3 per cwt in the city vs 24s 9d outside, ch. V p. 84). So the NY prices are probably real but describe an occupied, besieged city, not the economy a Continental pensioner lived in.
- Context for the page: specie prices only returned to prewar in Aug 1787, "six years after Yorktown" (ch. II p. 15); Congress in March 1780 assumed specie prices ~50% above 1774 (ch. IV p. 68); house rent in specie +50–75% by Dec 1780 (Hollingsworth, p. 68) — our basket's 5% rent understates war years.
- Bezanson has NO soap, candles, lamp oil, beans/peas, butter or firewood series. A Feb 1784 diary says cordwood had nearly doubled (ch. V p. 99, no figure).

## Not done yet
- Cole (1938) Statistical Supplement for Boston / Charleston: soap, candles, oil, beans.
- Decide with Sara: War basket for Mid-Atlantic from Bezanson (maize + meat) + estimated rest.

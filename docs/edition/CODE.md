# How the code of the edition is organized (edition_v45)

The page looks and works exactly like edition_v44. I checked this by comparing screenshots pixel by pixel: every region and period, every *Open* box and every step of the tour. Only the files are organized differently.

```
index.html          the page (text, columns, notices)
css/edition.css     all the styles, in one file
js/                 one script per part of the page
  core.js           the engine: chosen region and period, map, Prices Current, sticky bar, page scaling
  news.js           News of the Times (left column)
  money.js          I · The Money
  bread.js          III · The Assize of Bread
  pension.js        IV · The Pension
  tour.js           welcome card and guided tour
data/               the data, made by the Python scripts in /scripts (not edited by hand)
assets/             pictures: engravings, coins, loaves, basket goods
```

## How it was made

Up to edition_v44 every version added small files on top of the previous ones: 30 stylesheets and 20 scripts. edition_v45 joins them.
- **`css/edition.css`** has the 30 stylesheets **in the same order**, so the later rules still win, as before.
- **`js/`** has the 20 scripts grouped by the part of the page they draw.

Inside each file, a banner (`from money_v41.js`) shows where every part came from. The first lines of that part say what it changed and when. The separate files of every version are kept in my project folder (`viz/assets/`), so the history is not lost.

## Where to look

| To change… | File |
|---|---|
| Fonts, colours, type sizes | `css/edition.css`, first part (`from edition_v16.css`) |
| Any style | `css/edition.css`: search for the class name. The **last** rule for it is the one you see. |
| Region and period, map, receipt, Your Market, the compare chart | `js/core.js` (`EditionState` is the chosen region and period) |
| I · The Money | `js/money.js` |
| II · Prices Current | `js/core.js`, `data/receipts_v2.js`, `data/market_summary_v1.js` |
| III · The Assize of Bread | `js/bread.js`, `data/bread_v2.js`, `data/bread_estimated_v3.js` |
| IV · The Pension | `js/pension.js`, `data/pensions_v4.js` |
| The tour | `js/tour.js` |
| Page size and scaling | the end of `js/core.js` (`from fit_v44.js`) |

## What is still to do

The styles keep their history: some rules are written again further down, and 35 use `!important` to win. A next step is to merge each element's rules into one and remove the `!important`. That takes a check after every change, so it is left for later.

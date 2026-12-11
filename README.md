# Baccarat Rouge 540: Write the Home Recipe

[![make.fun](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![rank](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/cholick0/baccarat-rouge-540-home-recipe/rank.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![reward](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/cholick0/baccarat-rouge-540-home-recipe/reward.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)

A make.fun bounty entry: a short do-it-yourself home recipe inspired by Baccarat Rouge 540, built only from its public notes, written by a small Node 22 program.

## The entry

> Baccarat Rouge 540 at home — original inspired-by blend from the public notes only, not the commercial formula. Materials: perfumery suppliers; plus perfumer's alcohol, 10 ml amber spray.
> 
> Concentrate (10 ml): Ambroxan 2.5, amberwood accord 2.0, Hedione 1.9, cedarwood 1.0, saffron 10% in DPG 0.8, fir balsam 0.6, ethyl maltol 10% 0.6, jasmine 0.5, oakmoss 0.1 ml. Amberwood–ambroxan spine; saffron on top, fir + cedar dry base, ethyl maltol = sugar-cane sweetness.
> 
> Order: dissolve Ambroxan + ethyl maltol in 2 ml alcohol (warm); add base (cedar, fir, oakmoss), heart (amberwood, Hedione), top last (jasmine, saffron).
> 
> Dilute 2 ml concentrate + 8 ml alcohol = 10 ml at 20% (wearable extrait). Macerate concentrate 2 weeks dark, shake daily in week one; rest spray 2 more weeks. Settled when saffron softens and amber turns smooth.
> 
> Patch-test first (oakmoss is strong — keep dose low), then 2–3 sprays on pulse points; it projects hard, stop there. Store upright, cool, dark; use within a year.

## How it works

`main.ts` writes the recipe to `/output/entry.txt`, checks it against the competition gate (UTF-8 text, 1–1000 characters, not only white space), verifies the concentrate proportions sum to 10 ml and the dilution lands at 20%, and reads the file back byte-for-byte.

Run it with Node 22:

```sh
node main.ts
```

## About this entry

Built for the [make.fun](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670) bounty "Baccarat Rouge 540: Write the Home Recipe" — an original inspired-by blend from the public notes (saffron, jasmine, amberwood, ambergris, fir balsam, cedar, sugar cane, ambroxan, oakmoss), not a copy of the commercial formula.

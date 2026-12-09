# Version comparison — Pump.fun 6H Paper Sprint bot-2

Bounty: Pump.fun 6H Paper Sprint: Free Entry, Top 10 Paid
(`u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e67b209e`, harness pumpfun-replay/v2).
Dev window, kit local engine port, mean over 4 fail keys unless noted.
Prize needs net PnL > 0 SOL after every fee AND ≥20 coins with round trips ≥0.01 SOL.

## Full-window sweep (mean net SOL, 4 fail keys)

| Config | Mean | Worst | exBest | Fills | Coins | Trips | Wins | dd |
|---|---|---|---|---|---|---|---|---|
| v1 d1 base (window 25, minNet 1, minAge 500, TP 0.25/SL 0.20) | -0.175 | -0.176 | -0.190 | 524 | 127 | 263 | 37 | 0.018 |
| v5 d1 + TP/SL 0.15 | -0.186 | -0.188 | -0.190 | 524 | 127 | 263 | 39 | 0.019 |
| v7 v5 + minAge 900 + minNetSol 2.0 | -0.137 | -0.139 | -0.148 | 424 | 99 | 212 | 27 | 0.014 |
| v7 + minBuyers 8 | -0.107 | -0.109 | -0.118 | 370 | 83 | 185 | 18 | 0.011 |
| v7 + minBuyers 16 | -0.083 | -0.085 | -0.085 | 274 | 49 | 137 | 9 | 0.009 |
| v7 + minBuyers 20 | -0.081 | -0.084 | -0.083 | 252 | 42 | 126 | 5 | 0.008 |
| v7 + minBuyers 20, probes off (targetCoins 0 / targetFills 0) | -0.008 | -0.008 | -0.008 | 24 | 7 | 12 | 0 | 0.001 |
| v7 + minBuyers 20, probes minimal (targetCoins 20 / targetFills 0) | -0.024 | -0.025 | -0.025 | 60 | 24 | 30 | 1 | 0.002 |
| v7 + minBuyers 24, probes minimal | -0.020 | -0.021 | -0.021 | 50 | 22 | 25 | 2 | 0.002 |
| + probeSol 0.01 | -0.023 | -0.023 | -0.023 | 60 | 24 | 30 | 1 | 0.002 |
| + window 15 | -0.017 | -0.018 | -0.018 | 44 | 20 | 22 | 2 | 0.002 |
| + maxPriceUp 0.3 | -0.018 | -0.018 | -0.018 | 48 | 21 | 24 | 2 | 0.002 |
| + minAge 1200/1800, minNetSol 3/4 | -0.018 | -0.019 | -0.018 | 44 | 21 | 22 | 2 | 0.002 |
| **CHAMPION: window 15, minBuyers 24, minAge 900, minNetSol 2, TP/SL 0.15, fade off, trail 0.15, probes minimal, probeSol 0.01** | **-0.016** | **-0.017** | **-0.017** | **44** | **20** | **22** | **3** | **0.002** |

Key findings:
- Probes are the main bleed: full probe pacing costs ~-0.07 SOL over ~114 probe trips
  (pure fee bleed, zero edge). Probes-off loses only -0.008 on 12 main trips — but gives
  just 7 coins and FAILS the 20-coin guardrail. Probes-minimal (targetCoins 20,
  targetFills 0) is the sweet spot: exactly enough probes to meet the guardrail.
- Selectivity helps monotonically: minBuyers 5 -> 8 -> 16 -> 20 -> 24 improves the net
  at every step; minBuys never binds. The signal has no positive edge anywhere: every
  trade loses a little on average (win rate 4-14%, winners tiny).
- Exit tuning (TP/SL/trail/fade/maxHold) moves the net by ~0.001-0.003 only. Pyramid
  worsens every setting (v8, bot-1 sweep) and stays OFF. Sniper and reversion families
  are far worse (bot-1: -0.173/-0.183, reversion -3.910 guardrail FAIL).
- 0 variants profitable on dev. Best is -0.016, still below hold-cash.

## 5-fold verification (sha256 mint mod 5, single seeded fail draw)

| Config | fold0 | fold1 | fold2 | fold3 | fold4 | worst |
|---|---|---|---|---|---|---|
| v1 d1 base | -0.060 | -0.109 | -0.107 | -0.072 | -0.108 | -0.109 |
| v5 TP/SL 0.15 | -0.063 | -0.111 | -0.110 | -0.072 | -0.110 | -0.111 |
| v7 minAge 900 + minNetSol 2 | -0.064 | -0.101 | -0.089 | -0.061 | -0.092 | -0.101 |
| **CHAMPION** | **-0.009** | **-0.015** | **-0.006** | **-0.008** | **-0.014** | **-0.015** |

Regression check: CLEAN. The champion beats v7 on all 5 folds and v1 on all 5 folds;
no fold got worse. Every champion fold holds exactly 20 coins (probe pacing meets the
guardrail in every fold). Max drawdown per fold ≤ 0.002.

## Verdict

Champion is the best measured variant by a wide margin (full-window -0.016 vs v1 -0.175,
10x less loss; best on every fold). It is still NOT profitable on dev and NOT
prize-eligible (net < 0). Submit only on rere's explicit decision: the entry would rank
but win nothing unless the unseen final 6h window scores ≥ 0, for which dev gives no
evidence. The final window is new data; a -0.016 dev score does not predict a positive
final score.

// Pump.fun 6H Paper Sprint bot-2: inflow-breakout bot (strategy in strategy.ts,
// SDK shim vendored byte for byte from the kit's sdk/ts/makefun-bot.ts).
// The grader runs `node /bot/main.ts`.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, CHAMPION_PARAMS } from './strategy.ts';

await runBot(createStrategy(CHAMPION_PARAMS));

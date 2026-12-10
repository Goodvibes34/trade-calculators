# Trade calculators

Three small, free, client-side calculators for handymen, trades and small service businesses. Plain HTML and JavaScript; no build step, no tracking, nothing leaves the browser.

Live: https://goodvibes34.github.io/trade-calculators/

| Calculator | Formula |
|---|---|
| [Job quote](https://goodvibes34.github.io/trade-calculators/job-quote.html) | labour = hours x rate; materials = cost x (1 + markup%/100); total = max(labour + materials, minimum charge) |
| [Hourly rate](https://goodvibes34.github.io/trade-calculators/hourly-rate.html) | rate = (target income + overhead) / (billable hours per week x working weeks) |
| [Markup and margin](https://goodvibes34.github.io/trade-calculators/markup-margin.html) | price = cost x (1 + markup%/100); margin% = (price - cost) / price x 100; price for margin = cost / (1 - margin%/100) |

Inputs are checked (hours, rate and cost must be greater than 0; nothing may be negative). Money is rounded half-up to the cent (`roundCents` in `calc.js`). These are estimating aids, not tax or legal advice.

Made by [Steady Trades](https://steady-trades.pages.dev/).

License: MIT

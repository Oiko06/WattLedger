# WattLedger

[Open the live app](https://oiko06.github.io/WattLedger/)

Model a household or lab, compare two tariffs and estimate the effect of changing one device.

## Method and example

Compare flat and time-of-use electricity pricing for home appliances, office equipment or lab instruments. Start with the fictional example or clear the devices. Enter local rates using the same currency throughout. No exchange rate conversion. Export before closing the tab.

For each device, active and standby hours add to 24. Multiply average power by hours, quantity and billing days and divide by 1000 for kWh. The off-peak fraction applies to the whole device load. Add fixed fees once per period. The break-even share solves the equality between the two bills while holding energy use constant.

For a 100 W load running 10 hours per day for 30 days with zero standby, expect 30 kWh. At 0.20 per kWh the variable charge is 6.00. The replacement comparison holds standby and usage fixed and uses the flat rate. Real bills may have other charges.

## Local use and tests

Open index.html in a modern browser. No installation, account or data upload is required. Run `node test.cjs` with Node.js 20+ for numerical tests against the embedded functions.

MIT license. Built with AI assistance.

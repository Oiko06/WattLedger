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

## Save and restore a scenario

Finish adding or editing a device, then choose **Export JSON** to download `wattledger.json`. Use **Import JSON** to reopen it offline. Check the device count and currency before confirming. Cancelling or choosing an invalid file leaves your current inputs intact. CSV remains a report for spreadsheets.

Version 1 stores the currency, billing period, tariffs, fees, device list and replacement assumptions. The selected device uses a zero-based index (−1 for an empty list). Blank replacement values use null. Totals are recalculated on import. Files must be UTF-8 JSON, at most 1,000,000 bytes and 1,000 devices. Unknown fields, unsupported versions and out-of-range values are rejected.

# FreshCount

**What it is:** A simple web page that helps warehouse-store staff (for example in a Costco Canada bakery, deli or produce department) keep track of fresh food before its best-before date.

**The challenge it addresses:** Food waste in Canadian grocery retail. 23% of avoidable food waste in Canada is caused by best-before dates, from processing to purchase. Food that isn't caught and marked down in time gets thrown out.

**What it does:**
- Add a batch of product: name, quantity, price, best-before date
- Lists items most urgent first and says what to do: full price, 30% off (1–2 days left), 50% off (best-before day) or pull (date passed)
- Record what happened to each batch: sold, donated or wasted
- Shows totals in dollars and the waste rate, saved in the browser

**How to run it:**
1. Download this repository (green **Code** button → **Download ZIP**) and unzip it.
2. Double-click `index.html` to open it in Chrome, Edge or Firefox. Nothing to install.
3. Click **Load sample data** to try it, or add your own items.

---

## Files

```
index.html        Page layout
css/styles.css    Styles
js/markdown.js    Date handling and markdown rules
js/storage.js     Saving in the browser (localStorage) and sample data
js/app.js         Form, list, Sold/Donated/Wasted buttons, totals
```

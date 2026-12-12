
// Connects the page to the data: add items, show the list,
// record what happened to each item, and show the totals.

let data = loadData();

// Shows text as text, so a product name like "<b>" can't become HTML.
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function showMessage(text, isError) {
  const el = document.getElementById("message");
  el.textContent = text;
  el.className = isError ? "message error" : "message";
}

// add an item

function addItem(event) {
  event.preventDefault();

  const nameBox = document.getElementById("name");
  const qtyBox = document.getElementById("quantity");
  const priceBox = document.getElementById("price");
  const dateBox = document.getElementById("bestBefore");

  const name = nameBox.value.trim();
  const quantity = Number(qtyBox.value);
  const price = Number(priceBox.value);

  // Mark each box that is empty or wrong.
  const checks = [
    [nameBox, name !== ""],
    [qtyBox, Number.isInteger(quantity) && quantity > 0],
    [priceBox, price > 0],
    [dateBox, dateBox.value !== ""]
  ];
  let ok = true;
  checks.forEach(([box, valid]) => {
    box.classList.toggle("invalid", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    showMessage("Please fill in the boxes marked in red.", true);
    return;
  }

  data.items.push({
    id: Date.now().toString(36),
    name,
    quantity,
    price: Math.round(price * 100) / 100,
    bestBefore: dateBox.value
  });
  saveData(data);

  event.target.reset();
  dateBox.value = toIsoDate(todayLocal());
  showMessage("Added " + quantity + " × " + name + ".", false);
  render();
}

// listing most urgent first

function withRule(item) {
  const days = daysLeft(item.bestBefore);
  const rule = ruleFor(days);
  return { ...item, days, rule, newPrice: markdownPrice(item.price, rule) };
}

function priceText(item) {
  if (item.newPrice === null) return "–";
  if (item.rule.percentOff === 0) return money(item.price);
  return '<span class="old-price">' + money(item.price) + "</span>" + money(item.newPrice);
}

function buttonsFor(item) {
  // A pulled item can't be sold, only donated or thrown out.
  const results = item.newPrice === null ? ["Donated", "Wasted"] : ["Sold", "Donated", "Wasted"];
  return results.map(r => '<button data-id="' + item.id + '" data-result="' + r + '">' + r + "</button>").join("");
}

function renderList() {
  const items = data.items.map(withRule).sort((a, b) => a.days - b.days);

  document.querySelector("#item-table tbody").innerHTML = items.map(item =>
    "<tr>" +
      "<td>" + escapeHtml(item.name) + "</td>" +
      "<td>" + item.quantity + "</td>" +
      "<td>" + item.days + "</td>" +
      '<td class="' + item.rule.css + '">' + item.rule.action +
        (item.rule.percentOff ? " " + item.rule.percentOff + "%" : "") + "</td>" +
      "<td>" + priceText(item) + "</td>" +
      '<td style="text-align:right">' + buttonsFor(item) + "</td>" +
    "</tr>"
  ).join("");

  document.getElementById("item-table").style.display = items.length ? "table" : "none";
  document.getElementById("empty").style.display = items.length ? "none" : "block";
}


function recordResult(id, result) {
  const item = data.items.find(i => i.id === id);
  if (!item) return;

  // Sold items count at the markdown price; donated and wasted at full price.
  const unitValue = result === "Sold" ? withRule(item).newPrice : item.price;
  data.totals[result] = Math.round((data.totals[result] + unitValue * item.quantity) * 100) / 100;
  data.items = data.items.filter(i => i.id !== id);
  saveData(data);
  render();
}

// totals

function renderSummary() {
  const t = data.totals;
  const all = t.Sold + t.Donated + t.Wasted;
  document.getElementById("sum-sold").textContent = money(t.Sold);
  document.getElementById("sum-donated").textContent = money(t.Donated);
  document.getElementById("sum-wasted").textContent = money(t.Wasted);
  document.getElementById("sum-rate").textContent =
    (all === 0 ? 0 : (t.Wasted / all) * 100).toFixed(0) + "%";
}

// start up

function render() {
  renderList();
  renderSummary();
}

document.getElementById("item-form").addEventListener("submit", addItem);

// Clear the red outline as soon as a box is typed in.
document.getElementById("item-form").addEventListener("input", event => {
  event.target.classList.remove("invalid");
});

document.getElementById("sample-btn").addEventListener("click", () => {
  data = sampleData();
  saveData(data);
  render();
});

// One listener for every Sold / Donated / Wasted button.
document.querySelector("#item-table tbody").addEventListener("click", event => {
  const button = event.target.closest("button[data-id]");
  if (button) recordResult(button.dataset.id, button.dataset.result);
});

document.getElementById("bestBefore").value = toIsoDate(todayLocal());
render();

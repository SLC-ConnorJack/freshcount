// storage.js
// Saves items and totals in the browser (localStorage) so they are
// still there after the page is closed.

const STORAGE_KEY = "freshcount-v2";

function emptyData() {
  return { items: [], totals: { Sold: 0, Donated: 0, Wasted: 0 } };
}

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.items && saved.totals) {
      return saved;
    }
  } catch (error) {
    console.warn("Could not read saved data.", error);
  }
  return emptyData();
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn("Could not save data.", error);
  }
}

// items with dates relative to today, so every action shows.
function sampleData() {
  const t = todayLocal();
  const inDays = n => toIsoDate(new Date(t.getFullYear(), t.getMonth(), t.getDate() + n));
  const data = emptyData();
  data.items = [
    { name: "Rotisserie chicken",   quantity: 18, price: 7.99,  bestBefore: inDays(0) },
    { name: "Croissants (12 pack)", quantity: 24, price: 6.99,  bestBefore: inDays(1) },
    { name: "Strawberries 2 lb",    quantity: 40, price: 7.49,  bestBefore: inDays(2) },
    { name: "Greek yogurt 1.5 kg",  quantity: 30, price: 8.49,  bestBefore: inDays(9) },
    { name: "Muffins (12 pack)",    quantity: 10, price: 9.99,  bestBefore: inDays(-1) },
    { name: "Sushi platter",        quantity: 4,  price: 19.99, bestBefore: inDays(-1) }
  ].map((item, i) => ({ id: "s" + i, ...item }));
  return data;
}

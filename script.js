let items = [];
let categoryBudget = JSON.parse(localStorage.getItem("categoryBudget")) || {};

// Add Item
function addItem() {
  let name = document.getElementById("item").value;
  let price = document.getElementById("price").value;
  let category = document.getElementById("category").value;
  let type = document.getElementById("type").value;

  if (name === "" || price === "" || category === "") {
    alert("Enter all fields");
    return;
  }

  let item = {
    name,
    price: Number(price),
    category,
    type
  };

  items.push(item);

  displayItems();
  showInsights();
}

// Clear All
function clearAll() {
  items = [];
  localStorage.clear();
  displayItems();
  showInsights();
}

// Set Category Budget
function setCategoryBudget() {
  let cat = document.getElementById("budgetCategory").value;
  let amt = document.getElementById("budgetAmount").value;

  if (cat === "" || amt === "") {
    alert("Enter both fields");
    return;
  }

  categoryBudget[cat] = Number(amt);
  localStorage.setItem("categoryBudget", JSON.stringify(categoryBudget));

  alert("Category budget set!");
  showInsights();
}

// Display Items
function displayItems() {
  let list = document.getElementById("list");

  if (items.length === 0) {
    list.innerHTML = "<p>No items added yet</p>";
    return;
  }

  list.innerHTML = "";

  items.forEach(i => {
    let li = document.createElement("li");
    li.textContent = `${i.name} - ₹${i.price} (${i.category})`;
    list.appendChild(li);
  });
}

// Insights
function showInsights() {
  let total = 0;
  let categoryTotal = {};
  let itemCount = {};
  let wantTotal = 0;

  items.forEach(i => {
    total += i.price;
    categoryTotal[i.category] = (categoryTotal[i.category] || 0) + i.price;
    itemCount[i.name] = (itemCount[i.name] || 0) + 1;
    if (i.type === "Want") wantTotal += i.price;
  });

  let topCategory = "";
  let max = 0;

  for (let cat in categoryTotal) {
    if (categoryTotal[cat] > max) {
      max = categoryTotal[cat];
      topCategory = cat;
    }
  }

  let mostItem = "";
  let maxCount = 0;

  for (let item in itemCount) {
    if (itemCount[item] > maxCount) {
      maxCount = itemCount[item];
      mostItem = item;
    }
  }

  let wantPercent = total ? Math.round((wantTotal / total) * 100) : 0;

  let categoryWarnings = "";

  for (let cat in categoryTotal) {
    let spent = categoryTotal[cat];
    let limit = categoryBudget[cat];

    if (limit) {
      if (spent > limit) {
        categoryWarnings += `🔴 ${cat} budget exceeded<br>`;
      } else if (spent > limit * 0.7) {
        categoryWarnings += `🟡 ${cat} nearing limit<br>`;
      } else {
        categoryWarnings += `🟢 ${cat} within budget<br>`;
      }
    }
  }

  document.getElementById("summary").innerHTML = `
    <p>Total Spent: ₹${total}</p>
    <p>Top Category: ${topCategory}</p>
    <p>Most Frequent Item: ${mostItem}</p>
    <p>Want Spending: ${wantPercent}%</p>
  `;

  let breakdownText = "";

  for (let cat in categoryTotal) {
    let spent = categoryTotal[cat];
    let limit = categoryBudget[cat] || 0;

    breakdownText += `<p><b>${cat}</b>: ₹${spent}`;
    if (limit > 0) breakdownText += ` / ₹${limit}`;
    breakdownText += `</p>`;
  }

  document.getElementById("breakdown").innerHTML = breakdownText;

  let suggestion = "";

  if (mostItem && itemCount[mostItem] > 2) {
    suggestion += `⚠️ You are repeatedly buying ${mostItem}<br>`;
  }

  if (wantPercent > 40) {
    suggestion += `💡 Try reducing non-essential spending<br>`;
  }

  if (wantPercent > 70) {
    suggestion += `🚨 You are overspending on wants<br>`;
  }

  if (topCategory === "Food") {
    suggestion += `💡 Try buying in bulk<br>`;
  }

  suggestion += `<br><b>Category Status:</b><br>${categoryWarnings}`;

  document.getElementById("insights").innerHTML = suggestion;
}

// Theme
function changeTheme() {
  let theme = document.getElementById("theme").value;

  document.body.classList.remove("dark-mode");

  if (theme === "pink") {
    document.body.style.background = "linear-gradient(135deg, #fbc2eb, #a6c1ee)";
  }

  if (theme === "mint") {
    document.body.style.background = "linear-gradient(135deg, #a8edea, #fed6e3)";
  }

  if (theme === "lavender") {
    document.body.style.background = "linear-gradient(135deg, #d4fc79, #96e6a1)";
  }

  if (theme === "default") {
    document.body.style.background = "linear-gradient(135deg, #74b9ff, #a29bfe)";
  }

  if (theme === "dark") {
    document.body.classList.add("dark-mode");
  }

  localStorage.setItem("theme", theme);
}

// Load theme
window.onload = function () {
  let savedTheme = localStorage.getItem("theme");

  if (savedTheme) {
    document.getElementById("theme").value = savedTheme;
    changeTheme();
  }
};
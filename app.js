const stores = [
  { id: "delhi-cp", name: "Connaught Place", city: "Delhi" },
  { id: "mumbai-bandra", name: "Bandra West", city: "Mumbai" },
  { id: "bengaluru-indiranagar", name: "Indiranagar", city: "Bengaluru" },
  { id: "pune-hinjewadi", name: "Hinjewadi", city: "Pune" },
  { id: "lucknow-hazratganj", name: "Hazratganj", city: "Lucknow" },
  { id: "jaipur-cscheme", name: "C-Scheme", city: "Jaipur" },
];

const products = [
  { id: "rice", name: "Premium Basmati Rice 5kg", category: "Grocery", price: 680, cost: 514, reorder: 46 },
  { id: "coffee", name: "Arabica Coffee Pack", category: "Grocery", price: 420, cost: 302, reorder: 34 },
  { id: "snacks", name: "Family Snack Box", category: "Grocery", price: 260, cost: 179, reorder: 58 },
  { id: "earbuds", name: "Wireless Earbuds", category: "Electronics", price: 2499, cost: 1680, reorder: 18 },
  { id: "powerbank", name: "Fast Charge Power Bank", category: "Electronics", price: 1599, cost: 1060, reorder: 22 },
  { id: "speaker", name: "Bluetooth Speaker", category: "Electronics", price: 3199, cost: 2180, reorder: 14 },
  { id: "shirt", name: "Cotton Casual Shirt", category: "Fashion", price: 1299, cost: 728, reorder: 30 },
  { id: "kurta", name: "Printed Kurta Set", category: "Fashion", price: 1899, cost: 1042, reorder: 26 },
  { id: "sneakers", name: "Urban Sneakers", category: "Fashion", price: 2799, cost: 1780, reorder: 20 },
  { id: "cookware", name: "Non-stick Cookware Set", category: "Home", price: 2299, cost: 1500, reorder: 16 },
  { id: "lamp", name: "Study Lamp", category: "Home", price: 899, cost: 540, reorder: 24 },
  { id: "bedsheet", name: "Cotton Bedsheet Set", category: "Home", price: 1499, cost: 890, reorder: 28 },
  { id: "serum", name: "Vitamin C Serum", category: "Beauty", price: 799, cost: 395, reorder: 32 },
  { id: "shampoo", name: "Keratin Shampoo", category: "Beauty", price: 499, cost: 249, reorder: 42 },
  { id: "fragrance", name: "Daily Wear Fragrance", category: "Beauty", price: 1299, cost: 668, reorder: 24 },
  { id: "yogamat", name: "Anti-slip Yoga Mat", category: "Sports", price: 999, cost: 570, reorder: 22 },
  { id: "dumbbells", name: "Adjustable Dumbbell Pair", category: "Sports", price: 3499, cost: 2360, reorder: 12 },
  { id: "backpack", name: "Outdoor Backpack", category: "Sports", price: 1999, cost: 1195, reorder: 18 },
];

const channels = ["In-store", "Online", "Marketplace"];
const palette = ["#0b806c", "#2f68b8", "#d95a40", "#c98318", "#6f57b7", "#229d8d"];
const statusPalette = ["#d95a40", "#c98318", "#0b806c"];
const today = makeDate(2026, 5, 18);

const elements = {
  startDate: document.querySelector("#startDate"),
  endDate: document.querySelector("#endDate"),
  storeFilter: document.querySelector("#storeFilter"),
  categoryFilter: document.querySelector("#categoryFilter"),
  channelFilter: document.querySelector("#channelFilter"),
  resetFilters: document.querySelector("#resetFilters"),
  exportSummary: document.querySelector("#exportSummary"),
  revenueKpi: document.querySelector("#revenueKpi"),
  revenueTrend: document.querySelector("#revenueTrend"),
  ordersKpi: document.querySelector("#ordersKpi"),
  unitsKpi: document.querySelector("#unitsKpi"),
  profitKpi: document.querySelector("#profitKpi"),
  marginKpi: document.querySelector("#marginKpi"),
  aovKpi: document.querySelector("#aovKpi"),
  basketKpi: document.querySelector("#basketKpi"),
  stockRiskKpi: document.querySelector("#stockRiskKpi"),
  stockRiskLabel: document.querySelector("#stockRiskLabel"),
  trendSubtitle: document.querySelector("#trendSubtitle"),
  trendPeak: document.querySelector("#trendPeak"),
  insightsList: document.querySelector("#insightsList"),
  topProductsTable: document.querySelector("#topProductsTable"),
  stockAlertsTable: document.querySelector("#stockAlertsTable"),
  storePerformanceTable: document.querySelector("#storePerformanceTable"),
  revenueChart: document.querySelector("#revenueChart"),
  categoryChart: document.querySelector("#categoryChart"),
  channelChart: document.querySelector("#channelChart"),
  inventoryChart: document.querySelector("#inventoryChart"),
};

const data = buildRetailData();
let currentSummary = null;

function buildRetailData() {
  const transactions = [];
  const inventory = [];
  let orderNumber = 10420;

  stores.forEach((store, storeIndex) => {
    products.forEach((product, productIndex) => {
      const baseStock = 18 + ((storeIndex * 17 + productIndex * 13) % 86);
      const stock = Math.max(2, baseStock - (product.category === "Electronics" ? 5 : 0));
      inventory.push({
        storeId: store.id,
        store: store.name,
        city: store.city,
        productId: product.id,
        product: product.name,
        category: product.category,
        stock,
        reorderLevel: product.reorder,
      });
    });
  });

  for (let dayOffset = 119; dayOffset >= 0; dayOffset -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - dayOffset);
    const dayIndex = 119 - dayOffset;
    const dayOfWeek = date.getDay();
    const weekendBoost = dayOfWeek === 0 || dayOfWeek === 6 ? 1.22 : 1;

    stores.forEach((store, storeIndex) => {
      const storeBoost = 0.92 + storeIndex * 0.045;
      const dailyOrders = 7 + ((dayIndex + storeIndex * 3) % 5);

      for (let order = 0; order < dailyOrders; order += 1) {
        const productIndex = (dayIndex * 5 + storeIndex * 7 + order * 3) % products.length;
        const product = products[productIndex];
        const channel = channels[(dayIndex + order + storeIndex) % channels.length];
        const units = 1 + ((dayIndex + order + productIndex) % (product.price > 2000 ? 3 : 5));
        const seasonal = 1 + Math.sin((dayIndex + productIndex) / 12) * 0.055;
        const channelFactor = channel === "Marketplace" ? 0.96 : channel === "Online" ? 1.03 : 1;
        const price = product.price * seasonal * channelFactor;
        const discount = (dayIndex + order + storeIndex) % 11 === 0 ? 0.9 : 1;
        const revenue = Math.round(price * units * weekendBoost * storeBoost * discount);
        const cost = Math.round(product.cost * units * (0.98 + ((dayIndex + productIndex) % 4) * 0.008));

        transactions.push({
          date: isoDate(date),
          orderId: `ORD-${orderNumber}`,
          productId: product.id,
          product: product.name,
          category: product.category,
          storeId: store.id,
          store: store.name,
          city: store.city,
          channel,
          units,
          revenue,
          cost,
          stock: inventory.find((item) => item.storeId === store.id && item.productId === product.id).stock,
          reorderLevel: product.reorder,
        });
        orderNumber += 1;
      }
    });
  }

  return { transactions, inventory };
}

function isoDate(date) {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function init() {
  populateFilters();
  setDefaultDates();
  bindEvents();
  renderDashboard();
}

function populateFilters() {
  addOptions(elements.storeFilter, "All Stores", stores.map((store) => [store.id, `${store.name}, ${store.city}`]));
  addOptions(elements.categoryFilter, "All Categories", [...new Set(products.map((product) => product.category))].map((category) => [category, category]));
  addOptions(elements.channelFilter, "All Channels", channels.map((channel) => [channel, channel]));
}

function addOptions(select, allLabel, options) {
  select.innerHTML = "";
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = allLabel;
  select.append(all);

  options.forEach(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.append(option);
  });
}

function setDefaultDates() {
  const dates = data.transactions.map((item) => item.date);
  elements.startDate.min = dates[0];
  elements.startDate.max = dates[dates.length - 1];
  elements.endDate.min = dates[0];
  elements.endDate.max = dates[dates.length - 1];

  const start = new Date(today);
  start.setDate(today.getDate() - 59);
  elements.startDate.value = isoDate(start);
  elements.endDate.value = isoDate(today);
}

function bindEvents() {
  [elements.startDate, elements.endDate, elements.storeFilter, elements.categoryFilter, elements.channelFilter].forEach((control) => {
    control.addEventListener("change", renderDashboard);
  });

  elements.resetFilters.addEventListener("click", () => {
    elements.storeFilter.value = "all";
    elements.categoryFilter.value = "all";
    elements.channelFilter.value = "all";
    setDefaultDates();
    renderDashboard();
  });

  elements.exportSummary.addEventListener("click", exportSummary);
  window.addEventListener("resize", () => currentSummary && renderCharts(currentSummary));
}

function activeFilters() {
  const startDate = elements.startDate.value <= elements.endDate.value ? elements.startDate.value : elements.endDate.value;
  const endDate = elements.endDate.value >= elements.startDate.value ? elements.endDate.value : elements.startDate.value;

  return {
    startDate,
    endDate,
    storeId: elements.storeFilter.value,
    category: elements.categoryFilter.value,
    channel: elements.channelFilter.value,
  };
}

function filteredTransactions(filters) {
  return data.transactions.filter((item) => {
    const inDate = item.date >= filters.startDate && item.date <= filters.endDate;
    const inStore = filters.storeId === "all" || item.storeId === filters.storeId;
    const inCategory = filters.category === "all" || item.category === filters.category;
    const inChannel = filters.channel === "all" || item.channel === filters.channel;
    return inDate && inStore && inCategory && inChannel;
  });
}

function filteredInventory(filters) {
  return data.inventory.filter((item) => {
    const inStore = filters.storeId === "all" || item.storeId === filters.storeId;
    const inCategory = filters.category === "all" || item.category === filters.category;
    return inStore && inCategory;
  });
}

function renderDashboard() {
  const filters = activeFilters();
  const transactions = filteredTransactions(filters);
  const inventory = filteredInventory(filters);
  const previous = previousPeriodTransactions(filters);
  const summary = summarize(transactions, inventory, previous, filters);
  currentSummary = summary;

  renderKpis(summary);
  renderCharts(summary);
  renderTables(summary);
  renderInsights(summary);
}

function previousPeriodTransactions(filters) {
  const start = parseDate(filters.startDate);
  const end = parseDate(filters.endDate);
  const days = Math.max(1, Math.round((end - start) / 86400000) + 1);
  const previousEnd = new Date(start);
  previousEnd.setDate(start.getDate() - 1);
  const previousStart = new Date(previousEnd);
  previousStart.setDate(previousEnd.getDate() - days + 1);

  return filteredTransactions({
    ...filters,
    startDate: isoDate(previousStart),
    endDate: isoDate(previousEnd),
  });
}

function parseDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return makeDate(year, month, day);
}

function makeDate(year, month, day) {
  return new Date(Date.UTC(year, month - 1, day));
}

function summarize(transactions, inventory, previous, filters) {
  const totals = transactions.reduce(
    (acc, item) => {
      acc.revenue += item.revenue;
      acc.cost += item.cost;
      acc.units += item.units;
      acc.orders += 1;
      return acc;
    },
    { revenue: 0, cost: 0, units: 0, orders: 0 },
  );

  totals.profit = totals.revenue - totals.cost;
  totals.margin = totals.revenue ? totals.profit / totals.revenue : 0;
  totals.aov = totals.orders ? totals.revenue / totals.orders : 0;
  totals.basket = totals.orders ? totals.units / totals.orders : 0;

  const previousRevenue = sum(previous, "revenue");
  const revenueChange = previousRevenue ? (totals.revenue - previousRevenue) / previousRevenue : 0;
  const stockRisk = inventory.filter((item) => item.stock <= item.reorderLevel).length;

  return {
    filters,
    transactions,
    inventory,
    totals,
    revenueChange,
    stockRisk,
    revenueByDate: groupBy(transactions, "date", ["revenue"]),
    revenueByCategory: groupBy(transactions, "category", ["revenue", "cost", "units"]),
    ordersByChannel: groupBy(transactions, "channel", ["revenue", "orders"]),
    products: groupBy(transactions, "product", ["revenue", "cost", "units", "orders"], "category"),
    stores: groupBy(transactions, "store", ["revenue", "cost", "orders", "units"], "city"),
    stockAlerts: inventory
      .filter((item) => item.stock <= item.reorderLevel)
      .sort((a, b) => a.stock - b.stock)
      .slice(0, 8),
  };
}

function sum(items, key) {
  return items.reduce((total, item) => total + item[key], 0);
}

function groupBy(items, key, metrics, metaKey) {
  const groups = new Map();

  items.forEach((item) => {
    const groupKey = item[key];
    if (!groups.has(groupKey)) {
      const entry = { label: groupKey };
      metrics.forEach((metric) => {
        entry[metric] = metric === "orders" ? 0 : 0;
      });
      if (metaKey) entry.meta = item[metaKey];
      groups.set(groupKey, entry);
    }

    const entry = groups.get(groupKey);
    metrics.forEach((metric) => {
      entry[metric] += metric === "orders" ? 1 : item[metric];
    });
  });

  return [...groups.values()];
}

function renderKpis(summary) {
  const { totals, revenueChange, stockRisk } = summary;
  elements.revenueKpi.textContent = formatCurrency(totals.revenue);
  elements.revenueTrend.textContent = `${formatPercent(revenueChange, true)} vs prior period`;
  elements.ordersKpi.textContent = formatNumber(totals.orders);
  elements.unitsKpi.textContent = `${formatNumber(totals.units)} units sold`;
  elements.profitKpi.textContent = formatCurrency(totals.profit);
  elements.marginKpi.textContent = `${formatPercent(totals.margin)} margin`;
  elements.aovKpi.textContent = formatCurrency(totals.aov);
  elements.basketKpi.textContent = `${totals.basket.toFixed(1)} items per order`;
  elements.stockRiskKpi.textContent = formatNumber(stockRisk);
  elements.stockRiskLabel.textContent = stockRisk === 1 ? "low-stock SKU" : "low-stock SKUs";
  elements.trendSubtitle.textContent = `${summary.filters.startDate} to ${summary.filters.endDate}`;
}

function renderCharts(summary) {
  const revenueByDate = fillDateSeries(summary.revenueByDate, summary.filters.startDate, summary.filters.endDate);
  const categoryData = [...summary.revenueByCategory].sort((a, b) => b.revenue - a.revenue);
  const channelData = [...summary.ordersByChannel].sort((a, b) => b.orders - a.orders);
  const inventoryStatus = inventoryStatusData(summary.inventory);
  const peak = Math.max(0, ...revenueByDate.map((item) => item.revenue));

  elements.trendPeak.textContent = `Peak ${formatCurrency(peak)}`;
  drawLineChart(elements.revenueChart, revenueByDate, "revenue");
  drawBarChart(elements.categoryChart, categoryData, "revenue");
  drawDoughnutChart(elements.channelChart, channelData, "orders");
  drawInventoryChart(elements.inventoryChart, inventoryStatus);
}

function fillDateSeries(groups, startDate, endDate) {
  const map = new Map(groups.map((item) => [item.label, item.revenue]));
  const result = [];
  const cursor = parseDate(startDate);
  const end = parseDate(endDate);

  while (cursor <= end) {
    const label = isoDate(cursor);
    result.push({ label, revenue: map.get(label) || 0 });
    cursor.setDate(cursor.getDate() + 1);
  }

  return result;
}

function inventoryStatusData(inventory) {
  const data = [
    { label: "Critical", value: 0 },
    { label: "Watch", value: 0 },
    { label: "Healthy", value: 0 },
  ];

  inventory.forEach((item) => {
    if (item.stock <= Math.round(item.reorderLevel * 0.55)) {
      data[0].value += 1;
    } else if (item.stock <= item.reorderLevel) {
      data[1].value += 1;
    } else {
      data[2].value += 1;
    }
  });

  return data;
}

function renderTables(summary) {
  renderTopProducts(summary.products);
  renderStockAlerts(summary.stockAlerts);
  renderStorePerformance(summary.stores);
}

function renderTopProducts(productsSummary) {
  const rows = productsSummary
    .map((item) => ({
      ...item,
      profit: item.revenue - item.cost,
      margin: item.revenue ? (item.revenue - item.cost) / item.revenue : 0,
    }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8);

  elements.topProductsTable.innerHTML = rows.length
    ? rows
        .map(
          (row) => `<tr>
            <td>${row.label}</td>
            <td>${row.meta}</td>
            <td>${formatNumber(row.units)}</td>
            <td>${formatCurrency(row.revenue)}</td>
            <td>${formatPercent(row.margin)}</td>
          </tr>`,
        )
        .join("")
    : emptyRow(5);
}

function renderStockAlerts(alerts) {
  elements.stockAlertsTable.innerHTML = alerts.length
    ? alerts
        .map((item) => {
          const status = stockStatus(item);
          return `<tr>
            <td>${item.store}</td>
            <td>${item.product}</td>
            <td>${formatNumber(item.stock)}</td>
            <td>${formatNumber(item.reorderLevel)}</td>
            <td><span class="status-pill ${status.className}">${status.label}</span></td>
          </tr>`;
        })
        .join("")
    : `<tr><td colspan="5"><span class="status-pill status-ok">All clear</span></td></tr>`;
}

function renderStorePerformance(storesSummary) {
  const rows = storesSummary
    .map((item) => ({
      ...item,
      profit: item.revenue - item.cost,
      aov: item.orders ? item.revenue / item.orders : 0,
    }))
    .sort((a, b) => b.revenue - a.revenue);

  elements.storePerformanceTable.innerHTML = rows.length
    ? rows
        .map(
          (row) => `<tr>
            <td>${row.label}</td>
            <td>${row.meta}</td>
            <td>${formatNumber(row.orders)}</td>
            <td>${formatCurrency(row.revenue)}</td>
            <td>${formatCurrency(row.profit)}</td>
            <td>${formatCurrency(row.aov)}</td>
          </tr>`,
        )
        .join("")
    : emptyRow(6);
}

function emptyRow(columns) {
  return `<tr><td colspan="${columns}">No data for the selected filters.</td></tr>`;
}

function stockStatus(item) {
  if (item.stock <= Math.round(item.reorderLevel * 0.55)) {
    return { label: "Critical", className: "status-critical" };
  }
  if (item.stock <= item.reorderLevel) {
    return { label: "Watch", className: "status-watch" };
  }
  return { label: "Healthy", className: "status-ok" };
}

function renderInsights(summary) {
  const bestCategory = [...summary.revenueByCategory].sort((a, b) => b.revenue - a.revenue)[0];
  const bestChannel = [...summary.ordersByChannel].sort((a, b) => b.orders - a.orders)[0];
  const lowStockStore = mostFrequent(summary.stockAlerts.map((item) => item.store));
  const insights = [];

  if (bestCategory) {
    insights.push({
      type: "opportunity",
      text: `${bestCategory.label} leads revenue at ${formatCurrency(bestCategory.revenue)}. Keep campaign spend aligned with this demand cluster.`,
    });
  }

  if (bestChannel) {
    insights.push({
      type: "",
      text: `${bestChannel.label} is driving ${formatNumber(bestChannel.orders)} orders in the selected period.`,
    });
  }

  if (summary.stockRisk > 0) {
    insights.push({
      type: "warning",
      text: `${formatNumber(summary.stockRisk)} SKU-store combinations are at or below reorder level${lowStockStore ? `, with ${lowStockStore} needing the most attention` : ""}.`,
    });
  } else {
    insights.push({
      type: "",
      text: "Inventory is healthy for the current filter set. Replenishment teams can focus on upcoming promotional demand.",
    });
  }

  insights.push({
    type: summary.totals.margin < 0.32 ? "warning" : "",
    text: `Gross margin is ${formatPercent(summary.totals.margin)}. ${summary.totals.margin < 0.32 ? "Review discounting and marketplace mix." : "Pricing is holding well across the selected mix."}`,
  });

  elements.insightsList.innerHTML = insights
    .map((item) => `<li class="${item.type}">${item.text}</li>`)
    .join("");
}

function mostFrequent(items) {
  const counts = new Map();
  items.forEach((item) => counts.set(item, (counts.get(item) || 0) + 1));
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || "";
}

function exportSummary() {
  if (!currentSummary) return;

  const rows = [
    ["Retail Analytics System Summary"],
    [`Period,${currentSummary.filters.startDate} to ${currentSummary.filters.endDate}`],
    [`Revenue,${currentSummary.totals.revenue}`],
    [`Orders,${currentSummary.totals.orders}`],
    [`Profit,${currentSummary.totals.profit}`],
    [`Margin,${(currentSummary.totals.margin * 100).toFixed(1)}%`],
    [`Stock Risk,${currentSummary.stockRisk}`],
  ];

  const blob = new Blob([rows.map((row) => row.join("")).join("\n")], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "retail-analytics-summary.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

function setupCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  const width = Math.max(320, Math.floor(rect.width * scale));
  const height = Math.max(220, Math.floor(Number(canvas.getAttribute("height")) * scale));
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.scale(scale, scale);

  return {
    ctx,
    width: width / scale,
    height: height / scale,
  };
}

function drawLineChart(canvas, dataSet, valueKey) {
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { top: 24, right: 20, bottom: 38, left: 58 };
  const chartWidth = width - pad.left - pad.right;
  const chartHeight = height - pad.top - pad.bottom;
  const max = Math.max(1, ...dataSet.map((item) => item[valueKey]));

  drawChartFrame(ctx, width, height, pad);
  ctx.beginPath();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#0b806c";

  dataSet.forEach((item, index) => {
    const x = pad.left + (dataSet.length === 1 ? chartWidth : (index / (dataSet.length - 1)) * chartWidth);
    const y = pad.top + chartHeight - (item[valueKey] / max) * chartHeight;
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.lineTo(pad.left + chartWidth, pad.top + chartHeight);
  ctx.lineTo(pad.left, pad.top + chartHeight);
  ctx.closePath();
  const fill = ctx.createLinearGradient(0, pad.top, 0, pad.top + chartHeight);
  fill.addColorStop(0, "rgba(11, 128, 108, 0.22)");
  fill.addColorStop(1, "rgba(11, 128, 108, 0.02)");
  ctx.fillStyle = fill;
  ctx.fill();

  drawAxisLabels(ctx, pad, chartWidth, chartHeight, dataSet[0]?.label, dataSet[dataSet.length - 1]?.label, max);
}

function drawBarChart(canvas, dataSet, valueKey) {
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { top: 18, right: 16, bottom: 58, left: 58 };
  const chartWidth = width - pad.left - pad.right;
  const chartHeight = height - pad.top - pad.bottom;
  const max = Math.max(1, ...dataSet.map((item) => item[valueKey]));
  const gap = 10;
  const barWidth = Math.max(18, (chartWidth - gap * (dataSet.length - 1)) / Math.max(1, dataSet.length));

  drawChartFrame(ctx, width, height, pad);
  dataSet.forEach((item, index) => {
    const x = pad.left + index * (barWidth + gap);
    const barHeight = (item[valueKey] / max) * chartHeight;
    const y = pad.top + chartHeight - barHeight;
    ctx.fillStyle = palette[index % palette.length];
    roundRect(ctx, x, y, barWidth, barHeight, 6);
    ctx.fill();

    ctx.save();
    ctx.translate(x + barWidth / 2, height - 12);
    ctx.rotate(-Math.PI / 5);
    ctx.fillStyle = "#64746e";
    ctx.font = "11px ui-sans-serif, system-ui";
    ctx.textAlign = "right";
    ctx.fillText(item.label, 0, 0);
    ctx.restore();
  });
  drawValueLabel(ctx, pad.left, pad.top + 10, formatCurrency(max));
}

function drawDoughnutChart(canvas, dataSet, valueKey) {
  const { ctx, width, height } = setupCanvas(canvas);
  const total = Math.max(1, dataSet.reduce((sumValue, item) => sumValue + item[valueKey], 0));
  const cx = width * 0.38;
  const cy = height * 0.5;
  const radius = Math.min(width, height) * 0.28;
  let angle = -Math.PI / 2;

  ctx.fillStyle = "#fbfdfc";
  ctx.fillRect(0, 0, width, height);

  dataSet.forEach((item, index) => {
    const slice = (item[valueKey] / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + slice);
    ctx.closePath();
    ctx.fillStyle = palette[index % palette.length];
    ctx.fill();
    angle += slice;
  });

  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.fillStyle = "#16211d";
  ctx.font = "800 24px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.fillText(formatNumber(total), cx, cy + 6);

  dataSet.forEach((item, index) => {
    const y = 42 + index * 34;
    ctx.fillStyle = palette[index % palette.length];
    roundRect(ctx, width * 0.64, y - 12, 14, 14, 4);
    ctx.fill();
    ctx.fillStyle = "#16211d";
    ctx.font = "800 13px ui-sans-serif, system-ui";
    ctx.textAlign = "left";
    ctx.fillText(item.label, width * 0.64 + 22, y);
    ctx.fillStyle = "#64746e";
    ctx.font = "12px ui-sans-serif, system-ui";
    ctx.fillText(`${Math.round((item[valueKey] / total) * 100)}%`, width * 0.64 + 22, y + 17);
  });
}

function drawInventoryChart(canvas, dataSet) {
  const { ctx, width, height } = setupCanvas(canvas);
  const total = Math.max(1, dataSet.reduce((sumValue, item) => sumValue + item.value, 0));
  const barX = 34;
  const barY = height * 0.32;
  const barWidth = width - 68;
  const barHeight = 34;
  let offset = 0;

  ctx.fillStyle = "#fbfdfc";
  ctx.fillRect(0, 0, width, height);

  dataSet.forEach((item, index) => {
    const segmentWidth = (item.value / total) * barWidth;
    ctx.fillStyle = statusPalette[index];
    roundRect(ctx, barX + offset, barY, Math.max(4, segmentWidth), barHeight, 8);
    ctx.fill();
    offset += segmentWidth;
  });

  dataSet.forEach((item, index) => {
    const y = barY + 78 + index * 34;
    ctx.fillStyle = statusPalette[index];
    roundRect(ctx, barX, y - 14, 14, 14, 4);
    ctx.fill();
    ctx.fillStyle = "#16211d";
    ctx.font = "800 14px ui-sans-serif, system-ui";
    ctx.fillText(item.label, barX + 24, y - 2);
    ctx.fillStyle = "#64746e";
    ctx.font = "12px ui-sans-serif, system-ui";
    ctx.fillText(`${formatNumber(item.value)} SKUs`, barX + 24, y + 16);
  });

  ctx.fillStyle = "#16211d";
  ctx.font = "800 28px ui-sans-serif, system-ui";
  ctx.textAlign = "right";
  ctx.fillText(formatNumber(total), width - 34, barY - 10);
  ctx.fillStyle = "#64746e";
  ctx.font = "12px ui-sans-serif, system-ui";
  ctx.fillText("SKU-store positions", width - 34, barY + 10);
  ctx.textAlign = "left";
}

function drawChartFrame(ctx, width, height, pad) {
  ctx.fillStyle = "#fbfdfc";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#e3ebe7";
  ctx.lineWidth = 1;
  const chartHeight = height - pad.top - pad.bottom;

  for (let i = 0; i <= 4; i += 1) {
    const y = pad.top + (chartHeight / 4) * i;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
  }
}

function drawAxisLabels(ctx, pad, chartWidth, chartHeight, firstLabel, lastLabel, max) {
  ctx.fillStyle = "#64746e";
  ctx.font = "12px ui-sans-serif, system-ui";
  ctx.textAlign = "left";
  ctx.fillText(shortDate(firstLabel), pad.left, pad.top + chartHeight + 26);
  ctx.textAlign = "right";
  ctx.fillText(shortDate(lastLabel), pad.left + chartWidth, pad.top + chartHeight + 26);
  drawValueLabel(ctx, pad.left, pad.top + 10, formatCurrency(max));
}

function drawValueLabel(ctx, x, y, text) {
  ctx.fillStyle = "#64746e";
  ctx.font = "12px ui-sans-serif, system-ui";
  ctx.textAlign = "left";
  ctx.fillText(text, x, y);
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, Math.abs(width) / 2, Math.abs(height) / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function shortDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short" }).format(parseDate(value));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value);
}

function formatPercent(value, signed = false) {
  const formatted = `${(value * 100).toFixed(1)}%`;
  return signed && value > 0 ? `+${formatted}` : formatted;
}

window.__RAS_TEST__ = {
  data,
  summarize,
  filteredTransactions,
  filteredInventory,
  formatCurrency,
};

init();

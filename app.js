const flockData = [
  { name: "Layer flock A", code: "FL-2025-08", house: "House 01", breed: "ISA Brown", birds: 12480, age: "42 weeks", production: "91.4%", status: "Healthy", mortality: "0.12%" },
  { name: "Layer flock B", code: "FL-2025-11", house: "House 02", breed: "Lohmann Brown", birds: 11820, age: "38 weeks", production: "93.1%", status: "Healthy", mortality: "0.09%" },
  { name: "Broiler flock C", code: "BR-2025-14", house: "House 03", breed: "Ross 308", birds: 8640, age: "24 days", production: "—", status: "Monitor", mortality: "0.38%" },
  { name: "Layer flock D", code: "FL-2025-15", house: "House 04", breed: "Hy-Line Brown", birds: 10950, age: "31 weeks", production: "88.7%", status: "Healthy", mortality: "0.14%" },
  { name: "Broiler flock E", code: "BR-2025-18", house: "House 05", breed: "Cobb 500", birds: 9320, age: "18 days", production: "—", status: "Attention", mortality: "0.52%" },
  { name: "Layer flock F", code: "FL-2025-21", house: "House 06", breed: "ISA Brown", birds: 10140, age: "27 weeks", production: "89.2%", status: "Healthy", mortality: "0.11%" },
  { name: "Pullet flock G", code: "PL-2025-24", house: "House 07", breed: "Lohmann Brown", birds: 7460, age: "11 weeks", production: "—", status: "Healthy", mortality: "0.08%" },
  { name: "Layer flock H", code: "FL-2025-28", house: "House 08", breed: "Hy-Line Brown", birds: 6280, age: "22 weeks", production: "84.6%", status: "Monitor", mortality: "0.19%" },
];

const feedData = [
  { name: "Layer mash · Batch LM-048", category: "Layer feed", stock: "4,800 kg", coverage: "4 days", supplier: "Nourish Mills", status: "Reorder soon" },
  { name: "Broiler finisher · Batch BF-031", category: "Broiler feed", stock: "6,250 kg", coverage: "8 days", supplier: "Farmway Co-op", status: "In stock" },
  { name: "Grower pellets · Batch GP-022", category: "Grower feed", stock: "3,100 kg", coverage: "11 days", supplier: "Nourish Mills", status: "In stock" },
  { name: "Calcium supplement · Batch CS-009", category: "Supplement", stock: "320 kg", coverage: "16 days", supplier: "AgriHealth", status: "In stock" },
  { name: "Vitamin premix · Batch VP-015", category: "Supplement", stock: "42 kg", coverage: "6 days", supplier: "AgriHealth", status: "Reorder soon" },
  { name: "Starter crumble · Batch SC-017", category: "Starter feed", stock: "1,900 kg", coverage: "19 days", supplier: "Farmway Co-op", status: "In stock" },
];

const healthData = [
  { name: "Newcastle booster", flock: "Layer flock A", due: "Overdue · Today 2:00 PM", assigned: "M. Okello", status: "Overdue" },
  { name: "Weekly welfare check", flock: "Broiler flock C", due: "Overdue · Today 3:30 PM", assigned: "J. Miller", status: "Overdue" },
  { name: "Infectious bronchitis", flock: "Layer flock D", due: "Tomorrow · 9:00 AM", assigned: "M. Okello", status: "Scheduled" },
  { name: "Weight sampling", flock: "Broiler flock E", due: "Tomorrow · 11:00 AM", assigned: "A. Njeri", status: "Scheduled" },
  { name: "Water line sanitation", flock: "All layer houses", due: "Dec 17 · 8:00 AM", assigned: "S. Patel", status: "Scheduled" },
  { name: "Marek's booster", flock: "Pullet flock G", due: "Dec 19 · 10:00 AM", assigned: "M. Okello", status: "Scheduled" },
];

const eggData = [
  { name: "Morning collection", flock: "House 01 · Layer flock A", quantity: "5,840 eggs", quantityCount: 5840, quality: "Grade A · 95.2%", recorded: "8:15 AM", status: "Recorded" },
  { name: "Morning collection", flock: "House 02 · Layer flock B", quantity: "5,490 eggs", quantityCount: 5490, quality: "Grade A · 96.1%", recorded: "8:40 AM", status: "Recorded" },
  { name: "Morning collection", flock: "House 04 · Layer flock D", quantity: "4,820 eggs", quantityCount: 4820, quality: "Grade A · 93.8%", recorded: "9:05 AM", status: "Recorded" },
  { name: "Morning collection", flock: "House 06 · Layer flock F", quantity: "4,210 eggs", quantityCount: 4210, quality: "Grade A · 94.4%", recorded: "9:25 AM", status: "Recorded" },
  { name: "Afternoon collection", flock: "House 01 · Layer flock A", quantity: "Pending", quality: "—", recorded: "Due 2:00 PM", status: "Pending" },
];

const teamData = [
  { name: "M. Okello", flock: "Health & vaccination", due: "3 tasks today", assigned: "Senior technician", status: "On duty" },
  { name: "A. Njeri", flock: "House 03, 05 & 07", due: "2 tasks today", assigned: "Poultry technician", status: "On duty" },
  { name: "S. Patel", flock: "Feed & supplies", due: "1 task today", assigned: "Inventory lead", status: "On duty" },
  { name: "J. Miller", flock: "Farm operations", due: "4 tasks today", assigned: "Farm manager", status: "On duty" },
];

const activityData = [
  { icon: "↗", tone: "", title: "Egg collection recorded", detail: "House 02 · 5,490 eggs collected", time: "8:40 AM" },
  { icon: "✓", tone: "", title: "Health check completed", detail: "Layer flock A · No issues found", time: "7:55 AM" },
  { icon: "↓", tone: "amber", title: "Feed stock running low", detail: "Layer mash · 4 days of cover", time: "7:30 AM" },
  { icon: "＋", tone: "rose", title: "Mortality logged", detail: "Broiler flock E · 4 birds", time: "6:50 AM" },
];

const notificationData = [
  { id: "feed-stock", category: "feed", severity: "urgent", title: "Order layer mash today", detail: "About 4 days of feed remain. Your usual supplier needs 5 days to deliver.", time: "Today · 7:30 AM", action: "Review feed stock", read: false },
  { id: "overdue-care", category: "health", severity: "overdue", title: "2 care checks are overdue", detail: "A Newcastle booster and a welfare check were scheduled this afternoon. Confirm completion with the team and update the care records.", time: "Overdue today", action: "Review care schedule", read: false },
  { id: "mortality-review", category: "flocks", severity: "review", title: "Review Broiler flock E", detail: "Recorded mortality is 0.52%. Check the flock record and confirm the latest count with your team.", time: "Today · 6:50 AM", action: "Review flock", read: false },
  { id: "egg-round", category: "eggs", severity: "update", title: "Morning egg collection recorded", detail: "House 02 · 5,490 eggs collected and graded.", time: "Today · 8:40 AM", action: "View egg production", read: true },
];

const moduleMeta = {
  dashboard: { title: "Overview", eyebrow: "MONDAY, DECEMBER 14, 2026", subtitle: "Here’s what’s happening across your farm today." },
  flocks: { title: "Flock management", eyebrow: "LIVESTOCK", subtitle: "Track flock health, growth, production, and placement across every house." },
  feed: { title: "Feed & supplies", eyebrow: "INVENTORY", subtitle: "Keep feed, supplements, and essential supplies in balance." },
  health: { title: "Health & welfare", eyebrow: "CARE & COMPLIANCE", subtitle: "Stay on top of vaccination schedules and daily welfare checks." },
  eggs: { title: "Egg production", eyebrow: "COLLECTIONS", subtitle: "Monitor collection volume, quality, and laying performance." },
  analytics: { title: "Farm analytics", eyebrow: "PERFORMANCE", subtitle: "A clear view of the numbers driving your farm forward." },
  team: { title: "Team & tasks", eyebrow: "PEOPLE & OPERATIONS", subtitle: "Coordinate your farm team and keep daily jobs on track." },
  settings: { title: "Farm settings", eyebrow: "PREFERENCES", subtitle: "Manage your farm profile, houses, and reporting preferences." },
};

const modules = {
  flocks: { title: "Active flocks", cols: ["FLOCK", "HOUSE", "BREED", "BIRDS", "AGE", "PRODUCTION", "STATUS"], stats: [["Active flocks", "8", "Across 8 poultry houses"], ["Total birds", "77,090", "Across all active flocks"], ["Avg. lay rate", "89.4%", "Layer houses only"]], rows: () => flockData.map((f) => [f.name, f.house, f.breed, f.birds.toLocaleString(), f.age, f.production, f.status]) },
  feed: { title: "Inventory on hand", cols: ["ITEM", "CATEGORY", "AVAILABLE STOCK", "COVERAGE", "SUPPLIER", "STATUS"], stats: [["Feed in stock", "16.4 t", "Across 6 feed types"], ["Average coverage", "9 days", "Based on recent usage"], ["Reorder alerts", "2 items", "Plan your next delivery"]], rows: () => feedData.map((f) => [f.name, f.category, f.stock, f.coverage, f.supplier, f.status]) },
  health: { title: "Upcoming care schedule", cols: ["SCHEDULED CARE", "FLOCK / HOUSE", "DUE", "ASSIGNED TO", "STATUS"], stats: [["Overdue care items", "2", "Confirm completion with your team"], ["Vaccinations this week", "4", "Next: Newcastle booster"], ["Welfare score", "96 / 100", "Farm-wide weekly average"]], rows: () => healthData.map((f) => [f.name, f.flock, f.due, f.assigned, f.status]) },
  eggs: { title: "Today’s collections", cols: ["COLLECTION", "FLOCK / HOUSE", "QUANTITY", "QUALITY", "RECORDED", "STATUS"], stats: [["Collected today", "20,360", "Eggs · 4 morning rounds"], ["Average lay rate", "89.4%", "Across active layer flocks"], ["Grade A", "94.9%", "Of today’s graded eggs"]], rows: () => eggData.map((f) => [f.name, f.flock, f.quantity, f.quality, f.recorded, f.status]) },
  team: { title: "Farm team", cols: ["TEAM MEMBER", "AREA", "TODAY", "ROLE", "STATUS"], stats: [["Team members", "12", "4 on shift right now"], ["Tasks completed", "18 / 24", "75% of daily plan"], ["Next shift", "2:00 PM", "4 team members"]], rows: () => teamData.map((f) => [f.name, f.flock, f.due, f.assigned, f.status]) },
};

const iconSvg = {
  bird: '<svg viewBox="0 0 24 24"><path d="M4 14c0-4 3-7 7-7 2 0 4 1 5 3l4 1-2 2c0 3-3 5-6 5-4 0-8-1-8-4Z"/><path d="m10 7 1-3 2 3m6 3 3 1-3 1m-8 8v2m4-2v2"/><circle cx="15" cy="10" r=".7"/></svg>',
  eggs: '<svg viewBox="0 0 24 24"><path d="M19 14c0 4-3 7-7 7s-7-3-7-7 3-11 7-11 7 7 7 11Z"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M3 17 9 11l4 4 8-9M15 6h6v6"/></svg>',
  pulse: '<svg viewBox="0 0 24 24"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>',
  feed: '<svg viewBox="0 0 24 24"><path d="M12 21V10m0 4c-4 0-7-3-7-7 4-.2 7 2 7 7Zm0-3c0-4 3-7 7-7 0 4-3 7-7 7Z"/></svg>',
};

const state = { page: "dashboard", search: "", period: "7D", notificationFilter: "all" };
const mainView = document.querySelector("#mainView");
const formatNumber = (n) => Number(n).toLocaleString("en-US");
const totalBirds = () => flockData.reduce((total, flock) => total + flock.birds, 0);
const totalEggs = () => eggData.reduce((total, collection) => total + (collection.quantityCount || 0), 0);
let notificationTrigger = null;
let modalTrigger = null;
let copilotTrigger = null;

function metricCard(label, value, trend, foot, icon, direction = "up") {
  return `<article class="metric-card"><div class="metric-top"><span class="metric-label">${label}</span><span class="metric-icon">${iconSvg[icon]}</span></div><div class="metric-value">${value}</div><div class="metric-foot"><span class="trend-${direction}">${trend}</span><span>${foot}</span></div></article>`;
}

function chartMarkup(period = "7D") {
  const chartSets = {
    "7D": { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], values: [71, 74, 72, 79, 76, 84, 89], previous: [64, 67, 65, 69, 66, 72, 76], total: "20,360", change: "+3.8%" },
    "30D": { labels: ["Nov 16", "Nov 21", "Nov 26", "Dec 01", "Dec 06", "Dec 11", "Dec 14"], values: [62, 67, 65, 73, 78, 82, 89], previous: [59, 61, 63, 67, 69, 74, 78], total: "82,940", change: "+5.2%" },
    "90D": { labels: ["Sep 16", "Oct 01", "Oct 16", "Nov 01", "Nov 16", "Dec 01", "Dec 14"], values: [51, 57, 55, 68, 64, 79, 89], previous: [48, 51, 54, 59, 61, 66, 71], total: "241,680", change: "+8.6%" },
  };
  const data = chartSets[period] || chartSets["7D"];
  const sessionEggs = eggData.reduce((total, collection) => total + (collection.sessionAdded ? collection.quantityCount || 0 : 0), 0);
  const periodTotal = Number(data.total.replaceAll(",", "")) + sessionEggs;
  const xs = [48, 143, 238, 333, 428, 523, 618];
  const y = (v) => 158 - (v - 40) * 2.15;
  const line = (values) => values.map((v, i) => `${i ? "L" : "M"}${xs[i]},${y(v)}`).join(" ");
  const area = `${line(data.values)} L${xs[6]},166 L${xs[0]},166 Z`;
  return `<div class="chart-wrap"><svg viewBox="0 0 660 185" role="img" aria-label="Egg production trend over ${period}">
    <defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#b6d2b7" stop-opacity=".38"/><stop offset="100%" stop-color="#b6d2b7" stop-opacity="0"/></linearGradient></defs>
    ${[35, 75, 115, 155].map((gy, i) => `<line class="chart-grid" x1="35" y1="${gy}" x2="635" y2="${gy}"/><text class="chart-y" x="5" y="${gy + 3}">${[100, 80, 60, 40][i]}%</text>`).join("")}
    <path class="chart-area" d="${area}"/><path class="chart-line-secondary" d="${line(data.previous)}"/><path class="chart-line" d="${line(data.values)}"/>
    ${data.values.map((v, i) => i === 6 ? `<circle class="chart-marker" cx="${xs[i]}" cy="${y(v)}" r="4"/>` : "").join("")}
    ${data.labels.map((label, i) => `<text class="chart-x" x="${xs[i]}" y="179" text-anchor="middle">${label}</text>`).join("")}
    <rect x="${xs[6] - 33}" y="${y(data.values[6]) - 25}" width="66" height="17" rx="4" fill="#294f3a"/><text x="${xs[6]}" y="${y(data.values[6]) - 14}" text-anchor="middle" fill="#fff" font-family="DM Sans, sans-serif" font-size="8">${data.values[6]}% lay rate</text>
  </svg></div><div class="chart-caption"><span><strong>${formatNumber(periodTotal)}</strong> eggs collected this period</span><span><strong class="trend-up">${data.change}</strong> vs previous period</span></div>`;
}

function dashboardMarkup() {
  const recent = flockData.filter((f) => `${f.name} ${f.house} ${f.breed}`.toLowerCase().includes(state.search.toLowerCase())).slice(0, 4);
  const dateLabels = { "7D": "Dec 08 – Dec 14, 2026", "30D": "Nov 15 – Dec 14, 2026", "90D": "Sep 16 – Dec 14, 2026" };
  const unreadCount = notificationData.filter((notification) => !notification.read).length;
  return `<div class="page-heading"><div><span class="eyebrow">${moduleMeta.dashboard.eyebrow}</span><h1>Good morning, Jordan <span style="font-size:20px">☀</span></h1><p>${moduleMeta.dashboard.subtitle}</p></div><div class="heading-actions"><span class="demo-tag"><i></i>SAMPLE DATA</span><button class="date-button" id="dateButton" aria-label="Change reporting period. Currently showing ${dateLabels[state.period]}"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>${dateLabels[state.period]}</button><button class="copilot-button" id="openCopilot"><span>✳</span> Farm copilot</button></div></div>
  <section class="attention-banner ${unreadCount ? "" : "caught-up"}" id="attentionBanner" aria-label="Farm reminders"><span class="attention-icon" id="attentionIcon">${unreadCount ? "!" : "✓"}</span><div class="attention-copy"><strong id="attentionTitle">${unreadCount ? `${unreadCount} farm reminders to review` : "You’re all caught up"}</strong><span id="attentionDescription">${unreadCount ? "Feed stock, overdue care checks, and a flock review need attention." : "There are no unread farm reminders right now."}</span></div><button class="attention-action" id="openNotificationsBanner" data-open-notifications>${unreadCount ? "Review reminders" : "View updates"} <span>→</span></button></section>
  <section class="metric-grid" aria-label="Farm metrics">
    ${metricCard("Active birds", formatNumber(totalBirds()), "↑ 2.4%", "vs. last month", "bird")}
    ${metricCard("Eggs collected", formatNumber(totalEggs()), "↑ 3.8%", "vs. last week", "eggs")}
    ${metricCard("Average lay rate", "89.4%", "↑ 1.2%", "vs. last week", "chart")}
    ${metricCard("Mortality rate", "0.18%", "↓ 0.03%", "within healthy range", "pulse", "up")}
  </section>
  <section class="dashboard-grid">
    <article class="panel production-panel"><div class="panel-header"><div><h2 class="panel-title">Egg production</h2><p class="panel-subtitle">Daily collection rate across all layer flocks</p></div><div class="period-tabs" role="group" aria-label="Chart period">${["7D", "30D", "90D"].map((p) => `<button type="button" class="${state.period === p ? "active" : ""}" data-period="${p}">${p}</button>`).join("")}</div></div>${chartMarkup(state.period)}</article>
    <article class="panel insights-panel"><div class="panel-header"><div class="insights-heading"><span class="sparkle">✳</span><h2 class="panel-title">Farm intelligence</h2></div><span class="live-pill">2 INSIGHTS</span></div>
      <div class="insight-item"><div class="insight-kicker">INVENTORY · PRIORITY</div><h3>Layer mash running low</h3><p>4 days of feed remain. Your usual 5-day supplier lead time makes this worth reviewing today.</p><button class="insight-link" data-page="feed">Review inventory <span>→</span></button></div>
      <div class="insight-item green"><div class="insight-kicker">PRODUCTION · TREND</div><h3>Output is up this week</h3><p>Egg collection is 3.8% above last week. House 02 is leading the improvement.</p><button class="insight-link" data-page="eggs">Explore production <span>→</span></button></div>
      <div class="insights-foot"><span>ⓘ</span> Recommendations use sample farm records, not live sensor data.</div>
    </article>
  </section>
  <section class="bottom-grid">
    <article class="panel table-panel"><div class="panel-heading"><div><h2>Flock performance</h2><p>A quick look at your active houses</p></div><button class="link-button" data-page="flocks">View all flocks →</button></div>${recent.length ? `<div class="module-table-wrap"><table class="data-table"><thead><tr><th>FLOCK / HOUSE</th><th>BIRDS</th><th>LAY RATE</th><th>HEALTH</th></tr></thead><tbody>${recent.map((f) => `<tr><td><span class="flock-name"><span class="flock-avatar">♧</span><span>${escapeHtml(f.name)}<span class="sub-cell">${escapeHtml(f.house)} · ${escapeHtml(f.code)}</span></span></span></td><td>${formatNumber(f.birds)}</td><td>${escapeHtml(f.production)}</td><td>${statusPill(f.status)}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty-state"><strong>No flocks found</strong>Try a different search term.</div>`}</article>
    <article class="panel activity-panel"><div class="panel-heading"><div><h2>Recent activity</h2><p>Updates from across your farm</p></div><button class="link-button" id="viewActivity">Open notifications →</button></div><div class="activity-list">${activityData.slice(0, 4).map(activityMarkup).join("")}</div></article>
  </section>`;
}

function statusPill(status) {
  const lower = String(status).toLowerCase();
  const cls = /healthy|in stock|recorded|on duty|scheduled/.test(lower) ? "healthy" : /monitor|reorder|due today|pending/.test(lower) ? "watch" : "attention";
  return `<span class="status status-${cls}">${status}</span>`;
}

function activityMarkup(item) {
  return `<div class="activity-item"><span class="activity-symbol ${item.tone}">${escapeHtml(item.icon)}</span><div class="activity-copy"><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.detail)}</p></div><span class="activity-time">${escapeHtml(item.time)}</span></div>`;
}

function genericRows(page) {
  const definition = modules[page];
  if (!definition) return [];
  return definition.rows().filter((row) => row.join(" ").toLowerCase().includes(state.search.toLowerCase()));
}

function moduleMarkup(page) {
  const meta = moduleMeta[page];
  if (page === "settings") return settingsMarkup();
  if (page === "analytics") return analyticsMarkup();
  const module = modules[page];
  const layerFlocks = flockData.filter((flock) => flock.production !== "—");
  const averageLayRate = layerFlocks.reduce((total, flock) => total + Number.parseFloat(flock.production), 0) / layerFlocks.length;
  const stats = page === "flocks"
    ? [["Active flocks", String(flockData.length), "Across active poultry houses"], ["Total birds", formatNumber(totalBirds()), "Across all active flocks"], ["Avg. lay rate", `${averageLayRate.toFixed(1)}%`, "Layer houses only"]]
    : page === "feed"
      ? [["Inventory items", String(feedData.length), "Feed and supplements tracked"], ...module.stats.slice(1)]
      : page === "eggs"
        ? [[module.stats[0][0], formatNumber(totalEggs()), "Eggs recorded in the current session"], ...module.stats.slice(1)]
        : module.stats;
  const rows = genericRows(page);
  return `<div class="page-heading"><div><span class="eyebrow">${meta.eyebrow}</span><h1>${meta.title}</h1><p>${meta.subtitle}</p></div><div class="heading-actions"><span class="demo-tag"><i></i>SAMPLE DATA</span><button class="copilot-button" id="openCopilot"><span>✳</span> Farm copilot</button></div></div>
    <section class="module-summary">${stats.map((s) => `<article class="summary-card"><span>${s[0]}</span><strong>${s[1]}</strong><small>${s[2]}</small></article>`).join("")}</section>
    <section class="panel module-panel"><div class="module-toolbar"><div><h2>${module.title}</h2><p class="panel-subtitle">${rows.length} records shown</p></div><button class="button button-dark" id="addRecordModule"><span>+</span> Add record</button></div>
      ${rows.length ? `<div class="module-table-wrap"><table class="data-table"><thead><tr>${module.cols.map((col) => `<th>${col}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell, index) => `<td>${index === row.length - 1 ? statusPill(cell) : escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : `<div class="empty-state"><strong>No matching records</strong>Try another search, or add a new record.</div>`}
    </section>
    <div class="copilot-note" style="margin-top:14px"><span>ⓘ</span><p>Sample data for demonstration. Connect farm records and sensors for live monitoring and tailored recommendations.</p></div>`;
}

function analyticsMarkup() {
  const bars = [["Eggs collected", formatNumber(totalEggs()), "+3.8%", 82], ["Average lay rate", "89.4%", "+1.2%", 74], ["Feed conversion", "1.82", "-0.04", 65], ["Mortality rate", "0.18%", "-0.03%", 20]];
  return `<div class="page-heading"><div><span class="eyebrow">${moduleMeta.analytics.eyebrow}</span><h1>${moduleMeta.analytics.title}</h1><p>${moduleMeta.analytics.subtitle}</p></div><div class="heading-actions"><span class="demo-tag"><i></i>SAMPLE DATA</span><button class="button button-dark" id="downloadReport">↓ Export report</button></div></div>
    <section class="metric-grid">${metricCard("Eggs collected", formatNumber(totalEggs()), "↑ 3.8%", "vs. last week", "eggs")}${metricCard("Average lay rate", "89.4%", "↑ 1.2%", "vs. last week", "chart")}${metricCard("Feed conversion", "1.82", "↓ 0.04", "improved this month", "feed")}${metricCard("Mortality rate", "0.18%", "↓ 0.03%", "within healthy range", "pulse")}</section>
    <section class="dashboard-grid"><article class="panel production-panel"><div class="panel-header"><div><h2 class="panel-title">Production performance</h2><p class="panel-subtitle">Egg lay rate over selected period</p></div><div class="period-tabs" role="group" aria-label="Chart period">${["7D", "30D", "90D"].map((p) => `<button type="button" class="${state.period === p ? "active" : ""}" data-period="${p}">${p}</button>`).join("")}</div></div>${chartMarkup(state.period)}</article><article class="panel"><div class="panel-heading"><div><h2>Key indicators</h2><p>Week over week performance</p></div></div><div class="activity-list">${bars.map((b) => `<div class="activity-item"><span class="activity-symbol">${b[0].startsWith("Egg") ? "↗" : "·"}</span><div class="activity-copy"><strong>${b[0]}</strong><p>${b[1]} <span class="trend-up">${b[2]}</span></p><div class="mini-progress"><i style="width:${b[3]}%"></i></div></div></div>`).join("")}</div></article></section>
    <div class="copilot-note"><span>ⓘ</span><p>Performance figures are sample data for demonstration purposes.</p></div>`;
}

function settingsMarkup() {
  return `<div class="page-heading"><div><span class="eyebrow">${moduleMeta.settings.eyebrow}</span><h1>${moduleMeta.settings.title}</h1><p>${moduleMeta.settings.subtitle}</p></div><span class="demo-tag"><i></i>SAMPLE DATA</span></div><section class="panel settings-panel"><div class="panel-heading"><div><h2>Farm profile</h2><p>General information about your operation</p></div></div><div class="settings-grid"><div class="setting-row"><div><strong>Farm name</strong><span>Shown across your workspace</span></div><b>Greenacres Farm</b></div><div class="setting-row"><div><strong>Farm location</strong><span>Region and local timezone</span></div><b>Central region · EAT</b></div><div class="setting-row"><div><strong>Active poultry houses</strong><span>Housing capacity is for planning purposes</span></div><b>8 houses</b></div><div class="setting-row"><div><strong>Farm production type</strong><span>Bird types tracked on this farm</span></div><b>Layers & broilers</b></div></div><div class="settings-callout"><span>✳</span><p><strong>Connect your real farm data</strong><br />This interface currently uses demonstration records. Live integrations, accounts, and sensor connections are not configured.</p></div></section>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function render() {
  mainView.innerHTML = state.page === "dashboard" ? dashboardMarkup() : state.page === "search" ? searchMarkup() : moduleMarkup(state.page);
  document.querySelector("#breadcrumbCurrent").textContent = state.page === "search" ? "Search results" : moduleMeta[state.page].title;
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.page === state.page));
  document.querySelector("#globalSearch").value = state.search;
  renderNotifications();
}

function searchMarkup() {
  const query = state.search.toLowerCase();
  const results = [
    ...flockData.map((item) => ({ page: "flocks", type: "Flock", title: item.name, detail: `${item.house} · ${item.breed} · ${formatNumber(item.birds)} birds`, searchable: Object.values(item).join(" ") })),
    ...feedData.map((item) => ({ page: "feed", type: "Feed & supplies", title: item.name, detail: `${item.category} · ${item.stock} available · ${item.coverage} cover`, searchable: Object.values(item).join(" ") })),
    ...healthData.map((item) => ({ page: "health", type: "Health & welfare", title: item.name, detail: `${item.flock} · ${item.due} · ${item.assigned}`, searchable: Object.values(item).join(" ") })),
    ...eggData.map((item) => ({ page: "eggs", type: "Egg production", title: item.name, detail: `${item.flock} · ${item.quantity} · ${item.quality}`, searchable: Object.values(item).join(" ") })),
    ...teamData.map((item) => ({ page: "team", type: "Team member", title: item.name, detail: `${item.assigned} · ${item.flock}`, searchable: Object.values(item).join(" ") })),
  ].filter((item) => item.searchable.toLowerCase().includes(query));
  return `<div class="page-heading"><div><span class="eyebrow">FARM SEARCH</span><h1>Search results</h1><p>${results.length} ${results.length === 1 ? "match" : "matches"} for “${escapeHtml(state.search)}” across flocks, feed, health, eggs, and your team.</p></div><span class="demo-tag"><i></i>SAMPLE DATA</span></div>
    <section class="search-results-panel panel" aria-label="Search results">${results.length ? results.map((item) => `<button class="search-result" data-search-page="${item.page}"><span class="search-result-icon">${item.type === "Flock" ? "♧" : item.type === "Feed & supplies" ? "↟" : item.type === "Health & welfare" ? "♡" : item.type === "Egg production" ? "◯" : "♙"}</span><span class="search-result-copy"><span class="search-result-type">${item.type}</span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.detail)}</small></span><span class="search-result-arrow">→</span></button>`).join("") : `<div class="empty-state"><strong>No matches found</strong>Try a flock name, house number, feed item, care task, or team member.</div>`}</section>
    <p class="search-tip"><span>Tip</span> Select a result to open its section. Your search stays applied so it’s easy to find the record.</p>`;
}

function openRecordModal(type = "flock") {
  modalTrigger = document.activeElement;
  const backdrop = document.querySelector("#modalBackdrop");
  document.querySelector("#recordType").value = type;
  updateRecordFields(type);
  backdrop.hidden = false;
  (type === "flock" ? document.querySelector('[name="name"]') : document.querySelector('#generalFields [name="description"]')).focus();
}

function updateRecordFields(type) {
  const isFlock = type === "flock";
  const flockFields = document.querySelector("#flockFields");
  const generalFields = document.querySelector("#generalFields");
  flockFields.hidden = !isFlock;
  generalFields.hidden = isFlock;
  flockFields.querySelectorAll("input, select").forEach((field) => { field.disabled = !isFlock; });
  generalFields.querySelectorAll("input, select").forEach((field) => { field.disabled = isFlock; });
  const units = type === "eggs" ? ["eggs", "crates"] : type === "health" ? ["checks", "doses", "birds"] : ["kg", "bags", "tonnes"];
  document.querySelector('[name="unit"]').innerHTML = units.map((unit) => `<option>${unit}</option>`).join("");
  const content = {
    flock: { title: "Add a flock", help: "Add the flock details to start tracking its birds and performance.", label: "Flock or house", placeholder: "e.g. Layer house 04" },
    feed: { title: "Log a feed delivery", help: "Record the item and quantity so your team can keep stock up to date.", label: "Feed or supply name", placeholder: "e.g. Layer mash delivery" },
    health: { title: "Add a health check", help: "Add a care task or health note for your team to follow up.", label: "Care activity", placeholder: "e.g. Newcastle booster" },
    eggs: { title: "Record egg collection", help: "Enter the flock or house and the number of eggs collected.", label: "Flock or house", placeholder: "e.g. House 01 morning collection" },
  }[type];
  document.querySelector("#modalTitle").textContent = content.title;
  document.querySelector("#recordHelp").textContent = content.help;
  document.querySelector("#descriptionLabel").textContent = content.label;
  document.querySelector('#generalFields [name="description"]').placeholder = content.placeholder;
}

function renderNotifications() {
  const unreadCount = notificationData.filter((notification) => !notification.read).length;
  const badge = document.querySelector("#notificationCount");
  const trigger = document.querySelector("#openNotifications");
  badge.textContent = unreadCount ? String(unreadCount) : "";
  badge.hidden = unreadCount === 0;
  trigger.setAttribute("aria-label", unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications, all caught up");
  trigger.setAttribute("aria-expanded", String(!document.querySelector("#notificationBackdrop").hidden));
  document.querySelector("#notificationHeaderCount").textContent = unreadCount ? `${unreadCount} new` : "all caught up";
  document.querySelector("#markAllRead").disabled = unreadCount === 0;
  const healthUnread = notificationData.some((notification) => notification.category === "health" && !notification.read);
  document.querySelector("#healthNavDot").hidden = !healthUnread;
  const attentionBanner = document.querySelector("#attentionBanner");
  if (attentionBanner) {
    attentionBanner.classList.toggle("caught-up", unreadCount === 0);
    document.querySelector("#attentionIcon").textContent = unreadCount ? "!" : "✓";
    document.querySelector("#attentionTitle").textContent = unreadCount ? `${unreadCount} farm reminders to review` : "You’re all caught up";
    document.querySelector("#attentionDescription").textContent = unreadCount ? "Feed stock, overdue care checks, and a flock review need attention." : "There are no unread farm reminders right now.";
    document.querySelector("#openNotificationsBanner").innerHTML = `${unreadCount ? "Review reminders" : "View updates"} <span>→</span>`;
  }
  document.querySelectorAll("[data-notification-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.notificationFilter === state.notificationFilter);
  });
  const visible = notificationData.filter((notification) => state.notificationFilter === "all" || !notification.read);
  const list = document.querySelector("#notificationList");
  list.innerHTML = visible.length
    ? visible.map(notificationMarkup).join("")
    : `<div class="notification-empty"><span>✓</span><strong>Nothing to catch up on</strong><p>You’ve read all your farm updates.</p></div>`;
}

function notificationMarkup(notification) {
  const labels = { urgent: "ACTION NEEDED", overdue: "OVERDUE", due: "DUE TODAY", review: "CHECK THIS", update: "UPDATE" };
  const icons = { urgent: "!", overdue: "!", due: "◷", review: "↗", update: "✓" };
  return `<article class="notification-item ${notification.read ? "is-read" : ""} severity-${notification.severity}">
    <span class="notification-symbol" aria-hidden="true">${icons[notification.severity]}</span>
    <div class="notification-body"><div class="notification-meta"><span>${labels[notification.severity]}</span><time>${notification.time}</time></div><h3>${notification.title}</h3><p>${notification.detail}</p>
      <div class="notification-actions"><button class="notification-action-link" data-notification-page="${notification.category}" data-notification-id="${notification.id}">${notification.action} <span>→</span></button>${notification.read ? `<span class="read-label">Read</span>` : `<button class="notification-read" data-notification-read="${notification.id}">Mark read</button>`}</div>
    </div>
  </article>`;
}

function openNotifications() {
  notificationTrigger = document.activeElement;
  state.notificationFilter = "all";
  renderNotifications();
  document.querySelector("#notificationBackdrop").hidden = false;
  document.querySelector("#openNotifications").setAttribute("aria-expanded", "true");
  document.querySelector(".close-notifications").focus();
}

function closeNotifications() {
  document.querySelector("#notificationBackdrop").hidden = true;
  document.querySelector("#openNotifications").setAttribute("aria-expanded", "false");
  notificationTrigger?.focus();
  notificationTrigger = null;
}

function navigateToPage(page) {
  if (!moduleMeta[page]) return;
  state.page = page;
  state.search = "";
  render();
  mainView.focus();
}

function setMobileNavigation(open, returnFocus = true) {
  const sidebar = document.querySelector("#sidebar");
  const menuButton = document.querySelector("#mobileMenu");
  const wasOpen = sidebar.classList.contains("mobile-open");
  sidebar.classList.toggle("mobile-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  if (open) sidebar.querySelector(".nav-item").focus();
  else if (returnFocus && wasOpen && menuButton.getClientRects().length) menuButton.focus();
}

function showToast(message) {
  const region = document.querySelector("#toastRegion");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  region.append(toast);
  setTimeout(() => toast.remove(), 3200);
}

function openCopilot() {
  copilotTrigger = document.activeElement;
  document.querySelector("#drawerBackdrop").hidden = false;
  document.querySelector("#copilotInput").focus();
}

function closeRecordModal() {
  document.querySelector("#modalBackdrop").hidden = true;
  modalTrigger?.focus();
  modalTrigger = null;
}

function closeCopilot() {
  document.querySelector("#drawerBackdrop").hidden = true;
  copilotTrigger?.focus();
  copilotTrigger = null;
}

document.addEventListener("click", (event) => {
  const sidebar = document.querySelector("#sidebar");
  if (sidebar.classList.contains("mobile-open") && !event.target.closest("#sidebar") && !event.target.closest("#mobileMenu")) {
    setMobileNavigation(false, false);
  }
  const searchResult = event.target.closest("[data-search-page]");
  if (searchResult) {
    state.page = searchResult.dataset.searchPage;
    render();
    mainView.focus();
    return;
  }
  const notificationAction = event.target.closest("[data-notification-page]");
  if (notificationAction) {
    const notification = notificationData.find((item) => item.id === notificationAction.dataset.notificationId);
    if (notification) notification.read = true;
    const page = notificationAction.dataset.notificationPage;
    closeNotifications();
    navigateToPage(page);
    return;
  }
  const readButton = event.target.closest("[data-notification-read]");
  if (readButton) {
    const notification = notificationData.find((item) => item.id === readButton.dataset.notificationRead);
    if (notification) notification.read = true;
    renderNotifications();
    if (state.notificationFilter === "unread") {
      document.querySelector('[data-notification-filter="unread"]').focus();
    } else {
      document.querySelector(`.notification-action-link[data-notification-id="${readButton.dataset.notificationRead}"]`)?.focus();
    }
    showToast("Reminder marked as read.");
    return;
  }
  const filterButton = event.target.closest("[data-notification-filter]");
  if (filterButton) {
    state.notificationFilter = filterButton.dataset.notificationFilter;
    renderNotifications();
    document.querySelector(`[data-notification-filter="${state.notificationFilter}"]`).focus();
    return;
  }
  if (event.target.closest("#markAllRead")) {
    notificationData.forEach((notification) => { notification.read = true; });
    renderNotifications();
    document.querySelector('[data-notification-filter="all"]').focus();
    showToast("All reminders marked as read.");
    return;
  }
  if (event.target.closest("#openNotifications") || event.target.closest("[data-open-notifications]")) {
    openNotifications();
    return;
  }
  if (event.target.closest(".close-notifications") || event.target.id === "notificationBackdrop") {
    closeNotifications();
    return;
  }
  const nav = event.target.closest("[data-page]");
  if (nav) {
    event.preventDefault();
    navigateToPage(nav.dataset.page);
    setMobileNavigation(false, false);
    return;
  }
  const period = event.target.closest("[data-period]");
  if (period) {
    state.period = period.dataset.period;
    render();
    return;
  }
  if (event.target.closest("#openCopilot")) openCopilot();
  if (event.target.closest("#addRecordTop") || event.target.closest("#addRecordModule")) openRecordModal(state.page === "feed" ? "feed" : state.page === "health" ? "health" : state.page === "eggs" ? "eggs" : "flock");
  if (event.target.closest(".close-modal") || event.target.id === "modalBackdrop") closeRecordModal();
  if (event.target.closest(".close-drawer") || event.target.id === "drawerBackdrop") closeCopilot();
  if (event.target.closest("#viewActivity")) openNotifications();
  if (event.target.closest("#dateButton")) {
    const periods = ["7D", "30D", "90D"];
    state.period = periods[(periods.indexOf(state.period) + 1) % periods.length];
    render();
    showToast(`Showing the last ${state.period === "7D" ? "7" : state.period === "30D" ? "30" : "90"} days.`);
  }
  if (event.target.closest("#mobileMenu")) setMobileNavigation(!document.querySelector("#sidebar").classList.contains("mobile-open"));
  if (event.target.closest("#downloadReport")) downloadReport();
  if (event.target.closest(".farm-switcher")) showToast("Greenacres Farm is the only farm in this demo.");
  if (event.target.closest(".profile-button")) showToast("Profile management is not connected in this demo.");
});

document.querySelector("#globalSearch").addEventListener("input", (event) => {
  state.search = event.target.value.trim();
  state.page = state.search ? "search" : "dashboard";
  render();
});

document.querySelector("#recordType").addEventListener("change", (event) => {
  const type = event.target.value;
  updateRecordFields(type);
});

document.querySelector("#recordForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const type = document.querySelector("#recordType").value;
  if (type === "flock") {
    const birds = Number(formData.get("birds"));
    const name = String(formData.get("name")).trim();
    if (!name || !Number.isInteger(birds) || birds < 1) {
      showToast("Enter a flock name and a valid bird count.");
      return;
    }
    flockData.unshift({ name, code: `FL-2026-${String(flockData.length + 1).padStart(2, "0")}`, house: String(formData.get("house")), breed: String(formData.get("breed")), birds, age: "New flock", production: "—", status: "Healthy", mortality: "—" });
    document.querySelector(".nav-count")?.replaceChildren(String(flockData.length));
    if (state.page === "flocks" || state.page === "dashboard") render();
    showToast(`${name} added to your flock records.`);
  } else {
    const description = String(formData.get("description") || "").trim();
    if (!description) {
      showToast("Add a short description before saving.");
      return;
    }
    const quantity = Number(formData.get("quantity") || 0);
    const unit = String(formData.get("unit"));
    if (type === "feed") {
      feedData.unshift({ name: description, category: "New delivery", stock: quantity ? `${formatNumber(quantity)} ${unit}` : "Not specified", coverage: "New", supplier: "Manual entry", status: "In stock" });
    } else if (type === "health") {
      healthData.unshift({ name: description, flock: "To be assigned", due: "Not scheduled", assigned: "J. Miller", status: "Scheduled" });
    } else {
      eggData.unshift({ name: "Manual collection", flock: description, quantity: quantity ? `${formatNumber(quantity)} ${unit}` : "Not specified", quantityCount: unit === "eggs" ? quantity : 0, sessionAdded: true, quality: "Pending grading", recorded: "Just now", status: "Recorded" });
    }
    activityData.unshift({ icon: type === "feed" ? "↓" : type === "health" ? "✓" : "↗", tone: type === "feed" ? "amber" : "", title: `${type === "eggs" ? "Egg collection" : type === "health" ? "Health check" : "Feed delivery"} added`, detail: description, time: "Just now" });
    if (state.page === "dashboard" || state.page === type) render();
    showToast(`${type === "eggs" ? "Egg collection" : type === "health" ? "Health check" : "Feed delivery"} saved for this session.`);
  }
  form.reset();
  closeRecordModal();
});

document.querySelector("#copilotForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#copilotInput");
  const question = input.value.trim();
  if (!question) return;
  const lower = question.toLowerCase();
  const answer = /egg|production|lay/.test(lower)
    ? `Your current records show ${formatNumber(totalEggs())} eggs collected. In the demo trend, output is 3.8% above last week, with House 02 as the strongest contributor. Check the Egg production view for collection details.`
    : /feed|stock|supply|inventory/.test(lower)
      ? "Layer mash has an estimated 4 days of cover, compared with a typical 5-day supplier lead time. Consider checking current stock and delivery plans in Feed & supplies."
      : /health|bird|flock|mortal/.test(lower)
        ? `The sample farm has ${formatNumber(totalBirds())} active birds and a reported mortality rate of 0.18%. Two flocks are marked for monitoring or attention. Review Flock management and Health & welfare for more context.`
        : "I can help explore the sample farm’s feed inventory, egg output, flock performance, and care schedule. Try asking about one of those areas. These are demonstration insights, not live farm data.";
  document.querySelector(".chat-reply")?.remove();
  const reply = document.createElement("div");
  reply.className = "chat-reply";
  reply.textContent = answer;
  document.querySelector(".drawer-content").append(reply);
  input.value = "";
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#globalSearch").focus();
  }
  if (event.key === "Tab") {
    const activeDialog = [
      document.querySelector("#notificationBackdrop"),
      document.querySelector("#modalBackdrop"),
      document.querySelector("#drawerBackdrop"),
    ].find((backdrop) => !backdrop.hidden);
    if (activeDialog) {
      const dialog = activeDialog.querySelector('[role="dialog"]');
      const focusable = [...dialog.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')].filter((element) => element.getClientRects().length);
      if (focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    }
  }
  if (event.key === "Escape") {
    closeRecordModal();
    closeCopilot();
    if (!document.querySelector("#notificationBackdrop").hidden) closeNotifications();
    setMobileNavigation(false);
  }
});

function downloadReport() {
  const rows = [["Metric", "Value", "Period"], ["Eggs collected", totalEggs(), "Current records"], ["Active birds", totalBirds(), "Current records"], ["Average lay rate", "89.4%", "Current"], ["Feed conversion", "1.82", "Current"], ["Mortality rate", "0.18%", "Last 7 days"], ...flockData.map((flock) => [`Flock: ${flock.name}`, flock.birds, flock.house])];
  const csv = rows.map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "fieldnest-farm-report.csv";
  anchor.click();
  URL.revokeObjectURL(url);
  showToast("Farm report exported.");
}

render();

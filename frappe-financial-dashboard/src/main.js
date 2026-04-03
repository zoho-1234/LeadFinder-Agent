import { Chart, Heatmap } from 'frappe-charts/dist/frappe-charts.esm.js';

// ============================================
// Color Palette - Harmonized with Morning Haze
// ============================================
const C = {
  indigo:  '#6366f1',
  violet:  '#8b5cf6',
  purple:  '#a855f7',
  pink:    '#ec4899',
  rose:    '#f43f5e',
  red:     '#ef4444',
  orange:  '#f97316',
  amber:   '#f59e0b',
  yellow:  '#eab308',
  emerald: '#10b981',
  teal:    '#14b8a6',
  cyan:    '#06b6d4',
  sky:     '#0ea5e9',
  blue:    '#3b82f6',
  slate:   '#64748b',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const QUARTERS = ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024', 'Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025'];

// ============================================
// 1. LINE CHART - Portfolio NAV
//    Features: spline, regionFill, yMarkers, yRegions, dotSize, xIsSeries
// ============================================
new Chart('#chart-line-nav', {
  data: {
    labels: MONTHS,
    datasets: [
      {
        name: 'Portfolio NAV ($K)',
        type: 'line',
        values: [2420, 2480, 2390, 2550, 2610, 2580, 2670, 2720, 2690, 2780, 2810, 2847],
      },
    ],
    yMarkers: [
      { label: 'Target NAV', value: 2750, options: { labelPos: 'left' } },
    ],
    yRegions: [
      { label: 'Comfort Zone', start: 2600, end: 2900, options: { labelPos: 'right' } },
    ],
  },
  type: 'line',
  height: 280,
  colors: [C.indigo],
  lineOptions: { hideDots: 0, regionFill: 1, spline: 1, dotSize: 5 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipX: (d) => `Month: ${d}`,
    formatTooltipY: (d) => `$${d.toLocaleString()}K`,
  },
});

// ============================================
// 2. STACKED BAR CHART - Quarterly Revenue & Expenses
//    Features: stacked, spaceRatio, multiple datasets
// ============================================
new Chart('#chart-bar-revenue', {
  data: {
    labels: QUARTERS,
    datasets: [
      { name: 'Revenue', type: 'bar', values: [420, 460, 510, 540, 490, 530, 580, 610] },
      { name: 'COGS', type: 'bar', values: [210, 230, 250, 270, 240, 260, 280, 300] },
      { name: 'OpEx', type: 'bar', values: [95, 100, 110, 115, 105, 112, 120, 125] },
    ],
  },
  type: 'bar',
  height: 280,
  colors: [C.emerald, C.amber, C.rose],
  barOptions: { stacked: 1, spaceRatio: 0.4 },
  tooltipOptions: { formatTooltipY: (d) => `$${d}K` },
});

// ============================================
// 3. AXIS-MIXED CHART - Revenue vs Profit Margin
//    Features: bar + line on same chart, custom tooltip
// ============================================
new Chart('#chart-mixed-axis', {
  data: {
    labels: QUARTERS,
    datasets: [
      { name: 'Revenue ($K)', type: 'bar', values: [420, 460, 510, 540, 490, 530, 580, 610] },
      { name: 'Net Income ($K)', type: 'bar', values: [115, 130, 150, 155, 145, 158, 180, 185] },
      { name: 'Profit Margin (%)', type: 'line', values: [27.4, 28.3, 29.4, 28.7, 29.6, 29.8, 31.0, 30.3] },
    ],
  },
  type: 'axis-mixed',
  height: 320,
  colors: [C.indigo, C.emerald, C.pink],
  lineOptions: { regionFill: 1, dotSize: 5, spline: 1 },
  barOptions: { spaceRatio: 0.35 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => d < 50 ? `${d}%` : `$${d}K`,
  },
});

// ============================================
// 4. PIE CHART - Asset Allocation
//    Features: maxSlices, custom colors
// ============================================
new Chart('#chart-pie-allocation', {
  data: {
    labels: ['US Equities', "Int'l Equities", 'Fixed Income', 'Real Estate', 'Commodities', 'Cash'],
    datasets: [{ values: [42, 18, 22, 8, 5, 5] }],
  },
  type: 'pie',
  height: 280,
  colors: [C.indigo, C.emerald, C.amber, C.violet, C.orange, C.slate],
  maxSlices: 6,
  tooltipOptions: {
    formatTooltipX: (d) => d,
    formatTooltipY: (d) => `${d}%`,
  },
});

// ============================================
// 5. DONUT CHART - Sector Exposure
//    Features: donut type, maxSlices
// ============================================
new Chart('#chart-donut-sector', {
  data: {
    labels: ['Technology', 'Healthcare', 'Financials', 'Consumer', 'Energy', 'Industrials', 'Others'],
    datasets: [{ values: [28, 16, 14, 12, 10, 11, 9] }],
  },
  type: 'donut',
  height: 280,
  colors: [C.indigo, C.emerald, C.rose, C.amber, C.teal, C.violet, C.slate],
  maxSlices: 7,
  tooltipOptions: {
    formatTooltipX: (d) => d,
    formatTooltipY: (d) => `${d}%`,
  },
});

// ============================================
// 6. PERCENTAGE CHART - Risk Factor Breakdown
//    Features: percentage type, horizontal bar
// ============================================
new Chart('#chart-percentage-risk', {
  data: {
    labels: ['Market Risk', 'Credit Risk', 'Liquidity Risk', 'Operational', 'Currency Risk'],
    datasets: [{ values: [38, 22, 18, 12, 10] }],
  },
  type: 'percentage',
  height: 280,
  colors: [C.rose, C.amber, C.sky, C.violet, C.teal],
  barOptions: { height: 20 },
});

// ============================================
// 7. HEATMAP CHART - Trading Activity
//    Features: Heatmap class, discreteDomains, countLabel, custom colors
// ============================================
function generateHeatmapData() {
  const dataPoints = {};
  const now = new Date();
  const start = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
  for (let d = new Date(start); d <= now; d.setDate(d.getDate() + 1)) {
    const ts = Math.floor(d.getTime() / 1000);
    const dow = d.getDay();
    dataPoints[ts] = dow === 0 || dow === 6
      ? Math.floor(Math.random() * 3)
      : Math.floor(Math.random() * 25) + 2;
  }
  return dataPoints;
}

new Heatmap('#chart-heatmap-activity', {
  data: {
    dataPoints: generateHeatmapData(),
    start: new Date(new Date().getFullYear() - 1, new Date().getMonth(), new Date().getDate()),
    end: new Date(),
  },
  countLabel: 'Trades',
  discreteDomains: 1,
  radius: 3,
  colors: ['#ebedf0', '#d4e4bc', '#7bc96f', '#239a3b', '#196127'],
});

// ============================================
// 8. AXIS-MIXED - EPS Growth vs P/E Ratio
//    Features: 2 bar + 1 line axis-mixed
// ============================================
new Chart('#chart-eps-pe-mixed', {
  data: {
    labels: QUARTERS,
    datasets: [
      { name: 'EPS ($)', type: 'bar', values: [3.42, 3.68, 3.95, 4.12, 3.89, 4.21, 4.48, 4.65] },
      { name: 'EPS Growth (%)', type: 'bar', values: [8.2, 7.6, 7.3, 4.3, 13.7, 14.4, 13.4, 12.9] },
      { name: 'P/E Ratio', type: 'line', values: [22.1, 23.4, 24.8, 25.2, 21.6, 22.8, 24.1, 25.5] },
    ],
  },
  type: 'axis-mixed',
  height: 280,
  colors: [C.indigo, C.emerald, C.pink],
  lineOptions: { dotSize: 5, spline: 1 },
  barOptions: { spaceRatio: 0.35 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => d > 15 ? `${d}x` : d > 5 ? `${d}%` : `$${d}`,
  },
});

// ============================================
// 9. AXIS-MIXED - Debt vs Interest Coverage
//    Features: bar + line, yMarkers
// ============================================
new Chart('#chart-debt-coverage-mixed', {
  data: {
    labels: QUARTERS,
    datasets: [
      { name: 'Total Debt ($M)', type: 'bar', values: [450, 440, 425, 410, 420, 405, 390, 375] },
      { name: 'Net Debt ($M)', type: 'bar', values: [320, 310, 295, 280, 290, 275, 260, 245] },
      { name: 'Interest Coverage (x)', type: 'line', values: [4.2, 4.5, 4.8, 5.1, 4.7, 5.0, 5.4, 5.8] },
    ],
    yMarkers: [
      { label: 'Min Coverage', value: 3.0, options: { labelPos: 'left' } },
    ],
  },
  type: 'axis-mixed',
  height: 280,
  colors: [C.rose, C.amber, C.sky],
  lineOptions: { dotSize: 5, spline: 1 },
  barOptions: { spaceRatio: 0.35 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => d < 10 ? `${d}x` : `$${d}M`,
  },
});

// ============================================
// 10. AXIS-MIXED - ROIC vs WACC Value Creation
//     Features: 2 bar + 1 line, yRegions, yMarkers
// ============================================
new Chart('#chart-roic-wacc-mixed', {
  data: {
    labels: QUARTERS,
    datasets: [
      { name: 'ROIC (%)', type: 'bar', values: [14.2, 14.8, 15.3, 15.7, 14.9, 15.5, 16.1, 16.8] },
      { name: 'WACC (%)', type: 'bar', values: [9.2, 9.1, 8.9, 8.8, 9.0, 8.7, 8.5, 8.4] },
      { name: 'Value Spread (%)', type: 'line', values: [5.0, 5.7, 6.4, 6.9, 5.9, 6.8, 7.6, 8.4] },
    ],
    yMarkers: [
      { label: 'Breakeven', value: 0, options: { labelPos: 'left' } },
    ],
    yRegions: [
      { label: 'Value Creation', start: 5, end: 10, options: { labelPos: 'right' } },
    ],
  },
  type: 'axis-mixed',
  height: 320,
  colors: [C.emerald, C.rose, C.indigo],
  lineOptions: { dotSize: 6, spline: 1, regionFill: 1 },
  barOptions: { spaceRatio: 0.3 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => `${d}%`,
  },
});

// ============================================
// 11. STACKED BAR - Income Statement Breakdown
//     Features: stacked, 3 datasets
// ============================================
new Chart('#chart-stacked-income', {
  data: {
    labels: QUARTERS,
    datasets: [
      { name: 'Product Revenue', type: 'bar', values: [280, 310, 340, 360, 330, 355, 390, 410] },
      { name: 'Service Revenue', type: 'bar', values: [100, 105, 115, 120, 110, 118, 128, 135] },
      { name: 'Subscription Revenue', type: 'bar', values: [40, 45, 55, 60, 50, 57, 62, 65] },
    ],
  },
  type: 'bar',
  height: 280,
  colors: [C.indigo, C.sky, C.violet],
  barOptions: { stacked: 1, spaceRatio: 0.35 },
  tooltipOptions: { formatTooltipY: (d) => `$${d}K` },
});

// ============================================
// 12. MULTI-LINE - Volatility & Beta
//     Features: 3 lines, yMarkers, yRegions, spline
// ============================================
new Chart('#chart-multiline-volatility', {
  data: {
    labels: MONTHS,
    datasets: [
      { name: 'Portfolio Vol (%)', type: 'line', values: [12.4, 13.1, 15.8, 14.2, 11.9, 12.5, 13.7, 16.2, 14.8, 13.3, 12.1, 11.6] },
      { name: 'Benchmark Vol (%)', type: 'line', values: [14.2, 14.8, 17.3, 15.9, 13.6, 14.1, 15.2, 18.1, 16.3, 14.7, 13.5, 13.0] },
      { name: 'Beta (x10)', type: 'line', values: [8.7, 8.9, 9.1, 8.9, 8.8, 8.9, 9.0, 9.0, 9.1, 9.0, 8.9, 8.9] },
    ],
    yMarkers: [{ label: 'Target Vol', value: 13.0, options: { labelPos: 'left' } }],
    yRegions: [{ label: 'Acceptable', start: 10, end: 15, options: { labelPos: 'right' } }],
  },
  type: 'line',
  height: 280,
  colors: [C.indigo, C.rose, C.amber],
  lineOptions: { hideDots: 0, dotSize: 4, spline: 1, regionFill: 0 },
  axisOptions: { xIsSeries: true },
});

// ============================================
// 13. AXIS-MIXED - Cash Flow Analysis
//     Features: 3 bar + 1 line, axis-mixed
// ============================================
new Chart('#chart-cashflow-mixed', {
  data: {
    labels: QUARTERS,
    datasets: [
      { name: 'Operating CF ($K)', type: 'bar', values: [180, 195, 210, 225, 200, 218, 235, 248] },
      { name: 'Investing CF ($K)', type: 'bar', values: [-85, -95, -110, -90, -100, -120, -105, -115] },
      { name: 'Financing CF ($K)', type: 'bar', values: [-40, -35, -45, -50, -38, -42, -48, -55] },
      { name: 'Free Cash Flow ($K)', type: 'line', values: [95, 100, 100, 135, 100, 98, 130, 133] },
    ],
  },
  type: 'axis-mixed',
  height: 320,
  colors: [C.emerald, C.rose, C.amber, C.indigo],
  barOptions: { spaceRatio: 0.3 },
  lineOptions: { dotSize: 5, spline: 1, regionFill: 1 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: { formatTooltipY: (d) => `$${d}K` },
});

// ============================================
// 14. NAVIGABLE BAR - Top Holdings
//     Features: isNavigable, data-select event
// ============================================
const holdingsData = [
  { name: 'AAPL', ret: 24.5, sector: 'Technology', weight: '8.2%' },
  { name: 'MSFT', ret: 19.8, sector: 'Technology', weight: '7.5%' },
  { name: 'GOOGL', ret: 15.3, sector: 'Technology', weight: '6.1%' },
  { name: 'AMZN', ret: 22.1, sector: 'Consumer', weight: '5.8%' },
  { name: 'JPM', ret: 12.7, sector: 'Financials', weight: '4.9%' },
  { name: 'JNJ', ret: 8.4, sector: 'Healthcare', weight: '4.5%' },
  { name: 'V', ret: 17.6, sector: 'Financials', weight: '4.2%' },
  { name: 'PG', ret: 6.9, sector: 'Consumer', weight: '3.8%' },
  { name: 'UNH', ret: 14.2, sector: 'Healthcare', weight: '3.5%' },
  { name: 'XOM', ret: -3.1, sector: 'Energy', weight: '3.2%' },
];

const navigableChart = new Chart('#chart-navigable-holdings', {
  data: {
    labels: holdingsData.map((h) => h.name),
    datasets: [{ name: 'YTD Return (%)', values: holdingsData.map((h) => h.ret) }],
  },
  type: 'bar',
  height: 260,
  colors: [C.indigo],
  barOptions: { spaceRatio: 0.3 },
  isNavigable: 1,
  tooltipOptions: { formatTooltipY: (d) => `${d}%` },
});

navigableChart.parent.addEventListener('data-select', (e) => {
  const h = holdingsData[e.index];
  const el = document.getElementById('navigable-info');
  if (el && h) {
    const clr = h.ret >= 0 ? '#10b981' : '#ef4444';
    el.innerHTML = `<strong>${h.name}</strong> &nbsp;|&nbsp; ${h.sector} &nbsp;|&nbsp; Weight: ${h.weight} &nbsp;|&nbsp; YTD: <span style="color:${clr};font-weight:700">${h.ret > 0 ? '+' : ''}${h.ret}%</span>`;
  }
});

// ============================================
// 15. DYNAMIC UPDATE CHART - Real-Time P&L
//     Features: addDataPoint, removeDataPoint, update, export
// ============================================
let pnlLabels = ['9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00'];
let pnlValues = [0, 12.4, 8.7, 18.2, 15.6, 22.1, 19.8, 25.3, 23.8, 28.1];

function cumulative(arr) {
  return arr.reduce((a, v, i) => { a.push(i === 0 ? v : a[i - 1] + v); return a; }, []);
}

const realtimeChart = new Chart('#chart-realtime-pnl', {
  data: {
    labels: [...pnlLabels],
    datasets: [
      { name: 'P&L ($K)', type: 'bar', values: [...pnlValues] },
      { name: 'Cumulative ($K)', type: 'line', values: cumulative(pnlValues) },
    ],
  },
  type: 'axis-mixed',
  height: 260,
  colors: [C.emerald, C.indigo],
  lineOptions: { dotSize: 4, regionFill: 1 },
  barOptions: { spaceRatio: 0.3 },
  tooltipOptions: { formatTooltipY: (d) => `$${d.toFixed(1)}K` },
});

document.getElementById('btn-add-data').addEventListener('click', () => {
  const last = pnlLabels[pnlLabels.length - 1];
  const [h, m] = last.split(':').map(Number);
  const nm = m + 30;
  const nh = nm >= 60 ? h + 1 : h;
  const t = `${nh}:${String(nm % 60).padStart(2, '0')}`;
  const v = Math.round((Math.random() * 20 - 5) * 10) / 10;
  pnlLabels.push(t);
  pnlValues.push(v);
  const cum = cumulative(pnlValues);
  realtimeChart.addDataPoint(t, [v, cum[cum.length - 1]]);
});

document.getElementById('btn-remove-data').addEventListener('click', () => {
  if (pnlLabels.length > 3) {
    pnlLabels.shift();
    pnlValues.shift();
    realtimeChart.removeDataPoint(0);
  }
});

document.getElementById('btn-update-data').addEventListener('click', () => {
  const nv = pnlValues.map(() => Math.round((Math.random() * 40 - 10) * 10) / 10);
  realtimeChart.update({
    labels: [...pnlLabels],
    datasets: [
      { name: 'P&L ($K)', type: 'bar', values: nv },
      { name: 'Cumulative ($K)', type: 'line', values: cumulative(nv) },
    ],
  });
  pnlValues = nv;
});

document.getElementById('btn-export').addEventListener('click', () => {
  realtimeChart.export();
});

// ============================================
// 16. MULTI-LINE - Cumulative Returns Comparison
//     Features: 3 lines, yMarkers, yRegions
// ============================================
new Chart('#chart-cumulative-returns', {
  data: {
    labels: MONTHS,
    datasets: [
      { name: 'Portfolio', type: 'line', values: [0, 2.1, 1.4, 5.8, 8.2, 7.6, 10.4, 12.1, 11.3, 14.7, 16.2, 18.4] },
      { name: 'S&P 500', type: 'line', values: [0, 1.8, 0.9, 4.2, 6.1, 5.8, 8.3, 9.7, 9.2, 11.5, 12.8, 14.1] },
      { name: 'NASDAQ', type: 'line', values: [0, 2.5, 1.1, 6.4, 9.1, 7.2, 11.8, 14.2, 12.8, 16.3, 18.1, 20.6] },
    ],
    yMarkers: [{ label: 'Target', value: 15, options: { labelPos: 'left' } }],
    yRegions: [{ label: 'Alpha Zone', start: 14, end: 22, options: { labelPos: 'right' } }],
  },
  type: 'line',
  height: 280,
  colors: [C.indigo, C.emerald, C.amber],
  lineOptions: { hideDots: 0, dotSize: 4, spline: 1, regionFill: 0 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: { formatTooltipY: (d) => `${d}%` },
});

// ============================================
// 17. PERCENTAGE CHART - Expense Categories
//     Features: percentage type
// ============================================
new Chart('#chart-expense-percentage', {
  data: {
    labels: ['Salaries', 'Marketing', 'R&D', 'Infrastructure', 'Legal', 'Admin'],
    datasets: [{ values: [42, 18, 16, 12, 7, 5] }],
  },
  type: 'percentage',
  height: 280,
  colors: [C.indigo, C.emerald, C.sky, C.amber, C.violet, C.slate],
  barOptions: { height: 20 },
});

// ============================================
// 18. AXIS-MIXED - Dividend Yield vs Payout Ratio
//     Features: bar + line axis-mixed
// ============================================
new Chart('#chart-dividend-bar', {
  data: {
    labels: QUARTERS,
    datasets: [
      { name: 'Dividend Yield (%)', type: 'bar', values: [2.4, 2.6, 2.8, 3.1, 2.5, 2.7, 3.0, 3.2] },
      { name: 'Payout Ratio (%)', type: 'line', values: [35, 38, 40, 42, 36, 39, 41, 44] },
    ],
  },
  type: 'axis-mixed',
  height: 280,
  colors: [C.emerald, C.violet],
  barOptions: { spaceRatio: 0.35 },
  lineOptions: { dotSize: 5, spline: 1 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: { formatTooltipY: (d) => `${d}%` },
});

// ============================================
// 19. AXIS-MIXED - Revenue by Geography vs Growth Rate
//     Features: bar (3 regions) + line (growth)
// ============================================
new Chart('#chart-geo-revenue-mixed', {
  data: {
    labels: QUARTERS,
    datasets: [
      { name: 'Americas ($M)', type: 'bar', values: [185, 195, 210, 225, 200, 215, 230, 245] },
      { name: 'EMEA ($M)', type: 'bar', values: [120, 128, 135, 140, 130, 138, 148, 155] },
      { name: 'APAC ($M)', type: 'bar', values: [95, 102, 112, 118, 105, 115, 125, 132] },
      { name: 'YoY Growth (%)', type: 'line', values: [12.4, 14.2, 16.8, 15.3, 8.1, 10.3, 12.5, 14.7] },
    ],
  },
  type: 'axis-mixed',
  height: 280,
  colors: [C.indigo, C.teal, C.amber, C.pink],
  barOptions: { spaceRatio: 0.3 },
  lineOptions: { dotSize: 5, spline: 1, regionFill: 1 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => d < 20 ? `${d}%` : `$${d}M`,
  },
});

// ============================================
// 20. AXIS-MIXED - Capex vs FCF Yield
//     Features: 2 bar + 2 line, yMarkers, axis-mixed
// ============================================
new Chart('#chart-capex-fcf-mixed', {
  data: {
    labels: QUARTERS,
    datasets: [
      { name: 'Growth Capex ($M)', type: 'bar', values: [45, 52, 58, 48, 55, 62, 50, 58] },
      { name: 'Maintenance Capex ($M)', type: 'bar', values: [25, 28, 30, 26, 27, 32, 28, 30] },
      { name: 'FCF Yield (%)', type: 'line', values: [4.2, 4.5, 4.1, 4.8, 4.3, 4.0, 4.9, 5.2] },
      { name: 'Target Yield (%)', type: 'line', values: [4.5, 4.5, 4.5, 4.5, 4.5, 4.5, 4.5, 4.5] },
    ],
    yMarkers: [
      { label: 'Capex Budget', value: 85, options: { labelPos: 'left' } },
    ],
  },
  type: 'axis-mixed',
  height: 320,
  colors: [C.indigo, C.violet, C.emerald, C.amber],
  barOptions: { spaceRatio: 0.3 },
  lineOptions: { dotSize: 5, spline: 0 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => d < 10 ? `${d}%` : `$${d}M`,
  },
});

// ============================================
// FORECASTING CHARTS
// Using line datasets for actual + forecast + CI bands
// yRegions for confidence interval shading
// ============================================

// Helper: null-pad arrays for split actual/forecast lines
function pad(arr, total, front) {
  const p = Array(total - arr.length).fill(0);
  return front ? [...p, ...arr] : [...arr, ...p];
}

const FORECAST_LABELS = [
  'Q1 24', 'Q2 24', 'Q3 24', 'Q4 24',
  'Q1 25', 'Q2 25', 'Q3 25', 'Q4 25',
  'Q1 26*', 'Q2 26*', 'Q3 26*', 'Q4 26*',
];

// 21. REVENUE FORECAST with Confidence Intervals
// Actual data for Q1-Q4 2024/2025, forecast for Q1-Q4 2026
const revActual = [420, 460, 510, 540, 490, 530, 580, 610, 0, 0, 0, 0];
const revForecast = [0, 0, 0, 0, 0, 0, 0, 610, 645, 680, 720, 755];
const revUpper = [0, 0, 0, 0, 0, 0, 0, 610, 690, 740, 800, 860];
const revLower = [0, 0, 0, 0, 0, 0, 0, 610, 600, 620, 645, 660];

new Chart('#chart-revenue-forecast', {
  data: {
    labels: FORECAST_LABELS,
    datasets: [
      { name: 'Actual Revenue ($K)', type: 'line', values: revActual },
      { name: 'Forecast Mean ($K)', type: 'line', values: revForecast },
      { name: '95% CI Upper ($K)', type: 'line', values: revUpper },
      { name: '95% CI Lower ($K)', type: 'line', values: revLower },
    ],
    yMarkers: [
      { label: 'Forecast Start', value: 610, options: { labelPos: 'left' } },
    ],
    yRegions: [
      { label: '95% Confidence', start: 640, end: 870, options: { labelPos: 'right' } },
    ],
  },
  type: 'line',
  height: 340,
  colors: [C.indigo, C.pink, 'rgba(236, 72, 153, 0.35)', 'rgba(99, 102, 241, 0.35)'],
  lineOptions: { hideDots: 0, dotSize: 5, spline: 1, regionFill: 0 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => d === 0 ? '--' : `$${d}K`,
  },
});

// 22. EPS FORECAST with Confidence Bands
const epsActual = [3.42, 3.68, 3.95, 4.12, 3.89, 4.21, 4.48, 4.65, 0, 0, 0, 0];
const epsForecast = [0, 0, 0, 0, 0, 0, 0, 4.65, 4.88, 5.12, 5.35, 5.58];
const epsUpper = [0, 0, 0, 0, 0, 0, 0, 4.65, 5.20, 5.55, 5.90, 6.25];
const epsLower = [0, 0, 0, 0, 0, 0, 0, 4.65, 4.55, 4.70, 4.82, 4.95];

new Chart('#chart-eps-forecast', {
  data: {
    labels: FORECAST_LABELS,
    datasets: [
      { name: 'Actual EPS ($)', type: 'line', values: epsActual },
      { name: 'Forecast EPS ($)', type: 'line', values: epsForecast },
      { name: 'Upper CI ($)', type: 'line', values: epsUpper },
      { name: 'Lower CI ($)', type: 'line', values: epsLower },
    ],
    yRegions: [
      { label: 'CI Band', start: 4.5, end: 6.3, options: { labelPos: 'right' } },
    ],
  },
  type: 'line',
  height: 280,
  colors: [C.indigo, C.pink, 'rgba(236, 72, 153, 0.3)', 'rgba(99, 102, 241, 0.3)'],
  lineOptions: { hideDots: 0, dotSize: 4, spline: 1, regionFill: 0 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => d === 0 ? '--' : `$${d.toFixed(2)}`,
  },
});

// 23. PORTFOLIO NAV PROJECTION (Monte Carlo)
const navMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  'Jan*', 'Feb*', 'Mar*', 'Apr*', 'May*', 'Jun*'];
const navActual = [2420, 2480, 2390, 2550, 2610, 2580, 2670, 2720, 2690, 2780, 2810, 2847, 0, 0, 0, 0, 0, 0];
const navMedian = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2847, 2910, 2975, 3040, 3100, 3165, 3230];
const navP90 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2847, 2980, 3090, 3210, 3340, 3470, 3600];
const navP10 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2847, 2840, 2860, 2870, 2860, 2870, 2880];

new Chart('#chart-nav-forecast', {
  data: {
    labels: navMonths,
    datasets: [
      { name: 'Historical NAV ($K)', type: 'line', values: navActual },
      { name: 'Median Path ($K)', type: 'line', values: navMedian },
      { name: 'P90 ($K)', type: 'line', values: navP90 },
      { name: 'P10 ($K)', type: 'line', values: navP10 },
    ],
    yRegions: [
      { label: 'P10-P90', start: 2850, end: 3600, options: { labelPos: 'right' } },
    ],
  },
  type: 'line',
  height: 280,
  colors: [C.indigo, C.pink, 'rgba(16, 185, 129, 0.35)', 'rgba(239, 68, 68, 0.35)'],
  lineOptions: { hideDots: 0, dotSize: 3, spline: 1, regionFill: 0 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => d === 0 ? '--' : `$${d.toLocaleString()}K`,
  },
});

// 24. OPERATING MARGIN FORECAST (Axis-Mixed)
// Bar = Revenue, Lines = Margin actual + forecast + CI
new Chart('#chart-margin-forecast', {
  data: {
    labels: FORECAST_LABELS,
    datasets: [
      { name: 'Revenue ($K)', type: 'bar', values: [420, 460, 510, 540, 490, 530, 580, 610, 645, 680, 720, 755] },
      { name: 'Op Margin Actual (%)', type: 'line', values: [27.4, 28.3, 29.4, 28.7, 29.6, 29.8, 31.0, 30.3, 0, 0, 0, 0] },
      { name: 'Op Margin Forecast (%)', type: 'line', values: [0, 0, 0, 0, 0, 0, 0, 30.3, 30.8, 31.2, 31.5, 32.0] },
      { name: 'Margin CI Upper (%)', type: 'line', values: [0, 0, 0, 0, 0, 0, 0, 30.3, 32.5, 33.8, 35.0, 36.2] },
    ],
    yRegions: [
      { label: 'Target Band', start: 30, end: 35, options: { labelPos: 'right' } },
    ],
  },
  type: 'axis-mixed',
  height: 300,
  colors: [C.indigo, C.emerald, C.pink, 'rgba(236, 72, 153, 0.3)'],
  barOptions: { spaceRatio: 0.35 },
  lineOptions: { dotSize: 4, spline: 1 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => d === 0 ? '--' : d < 50 ? `${d}%` : `$${d}K`,
  },
});

// 25. FREE CASH FLOW PROJECTION (Axis-Mixed)
new Chart('#chart-fcf-forecast', {
  data: {
    labels: FORECAST_LABELS,
    datasets: [
      { name: 'Operating CF ($K)', type: 'bar', values: [180, 195, 210, 225, 200, 218, 235, 248, 262, 278, 295, 310] },
      { name: 'Capex ($K)', type: 'bar', values: [-70, -80, -88, -74, -82, -94, -78, -88, -95, -102, -108, -115] },
      { name: 'FCF Actual ($K)', type: 'line', values: [110, 115, 122, 151, 118, 124, 157, 160, 0, 0, 0, 0] },
      { name: 'FCF Forecast ($K)', type: 'line', values: [0, 0, 0, 0, 0, 0, 0, 160, 167, 176, 187, 195] },
    ],
    yMarkers: [
      { label: 'FCF Target', value: 180, options: { labelPos: 'left' } },
    ],
    yRegions: [
      { label: 'Forecast Zone', start: 155, end: 210, options: { labelPos: 'right' } },
    ],
  },
  type: 'axis-mixed',
  height: 300,
  colors: [C.emerald, C.rose, C.indigo, C.pink],
  barOptions: { spaceRatio: 0.3 },
  lineOptions: { dotSize: 5, spline: 1, regionFill: 1 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => d === 0 ? '--' : `$${d}K`,
  },
});

// 26. MULTI-SCENARIO FORECAST (Bull / Base / Bear)
const scenarioLabels = [
  'Q1 24', 'Q2 24', 'Q3 24', 'Q4 24',
  'Q1 25', 'Q2 25', 'Q3 25', 'Q4 25',
  'Q1 26*', 'Q2 26*', 'Q3 26*', 'Q4 26*',
];
const historical = [420, 460, 510, 540, 490, 530, 580, 610, 0, 0, 0, 0];
const bullCase = [0, 0, 0, 0, 0, 0, 0, 610, 670, 735, 800, 870];
const baseCase = [0, 0, 0, 0, 0, 0, 0, 610, 645, 680, 720, 755];
const bearCase = [0, 0, 0, 0, 0, 0, 0, 610, 590, 570, 555, 540];

new Chart('#chart-scenario-forecast', {
  data: {
    labels: scenarioLabels,
    datasets: [
      { name: 'Historical ($K)', type: 'line', values: historical },
      { name: 'Bull Case ($K)', type: 'line', values: bullCase },
      { name: 'Base Case ($K)', type: 'line', values: baseCase },
      { name: 'Bear Case ($K)', type: 'line', values: bearCase },
    ],
    yMarkers: [
      { label: 'Current Run Rate', value: 610, options: { labelPos: 'left' } },
    ],
    yRegions: [
      { label: 'Scenario Range', start: 530, end: 880, options: { labelPos: 'right' } },
    ],
  },
  type: 'line',
  height: 340,
  colors: [C.slate, C.emerald, C.indigo, C.rose],
  lineOptions: { hideDots: 0, dotSize: 5, spline: 1, regionFill: 0 },
  axisOptions: { xIsSeries: true },
  tooltipOptions: {
    formatTooltipY: (d) => d === 0 ? '--' : `$${d}K`,
  },
});

// ============================================
// Console branding
// ============================================
console.log(
  '%c Frapp.io %c Financial Portfolio Analytics ',
  'background: linear-gradient(135deg, #6366f1, #ec4899); color: white; font-weight: bold; padding: 4px 8px; border-radius: 4px 0 0 4px;',
  'background: #10b981; color: white; font-weight: bold; padding: 4px 8px; border-radius: 0 4px 4px 0;'
);
console.log('26 charts loaded: Line, Bar, Stacked Bar, Axis-Mixed (x10), Pie, Donut, Percentage (x2), Heatmap, Multi-Line (x2), Navigable, Dynamic Update, Forecast (x6)');

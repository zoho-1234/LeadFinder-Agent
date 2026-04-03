import { Chart, Heatmap } from 'frappe-charts/dist/frappe-charts.esm.js';

// ============================================
// Financial Data Constants
// ============================================

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const QUARTERS = ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024', 'Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025'];
const COLORS = {
  indigo: '#6366f1',
  emerald: '#10b981',
  amber: '#f59e0b',
  rose: '#ef4444',
  violet: '#8b5cf6',
  sky: '#0ea5e9',
  pink: '#ec4899',
  teal: '#14b8a6',
  orange: '#f97316',
  slate: '#64748b',
};

// ============================================
// 1. LINE CHART - Portfolio NAV
// ============================================
const lineChart = new Chart('#chart-line-nav', {
  title: '',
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
      {
        label: 'Target NAV',
        value: 2750,
        options: { labelPos: 'left' },
      },
    ],
    yRegions: [
      {
        label: 'Comfort Zone',
        start: 2600,
        end: 2900,
        options: { labelPos: 'right' },
      },
    ],
  },
  type: 'line',
  height: 280,
  colors: [COLORS.indigo],
  lineOptions: {
    hideDots: 0,
    regionFill: 1,
    spline: 1,
    dotSize: 5,
  },
  axisOptions: {
    xIsSeries: true,
  },
  tooltipOptions: {
    formatTooltipX: (d) => `Month: ${d}`,
    formatTooltipY: (d) => `$${d}K`,
  },
});

// ============================================
// 2. BAR CHART - Quarterly Revenue & Expenses (Stacked)
// ============================================
const barChart = new Chart('#chart-bar-revenue', {
  title: '',
  data: {
    labels: QUARTERS,
    datasets: [
      {
        name: 'Revenue',
        type: 'bar',
        values: [420, 460, 510, 540, 490, 530, 580, 610],
      },
      {
        name: 'COGS',
        type: 'bar',
        values: [210, 230, 250, 270, 240, 260, 280, 300],
      },
      {
        name: 'Operating Expenses',
        type: 'bar',
        values: [95, 100, 110, 115, 105, 112, 120, 125],
      },
    ],
  },
  type: 'bar',
  height: 280,
  colors: [COLORS.emerald, COLORS.amber, COLORS.rose],
  barOptions: {
    stacked: 1,
    spaceRatio: 0.4,
  },
  tooltipOptions: {
    formatTooltipY: (d) => `$${d}K`,
  },
});

// ============================================
// 3. MIXED AXIS CHART - Revenue vs Profit Margin
// ============================================
const mixedAxisChart = new Chart('#chart-mixed-axis', {
  title: '',
  data: {
    labels: QUARTERS,
    datasets: [
      {
        name: 'Revenue ($K)',
        type: 'bar',
        values: [420, 460, 510, 540, 490, 530, 580, 610],
      },
      {
        name: 'Net Income ($K)',
        type: 'bar',
        values: [115, 130, 150, 155, 145, 158, 180, 185],
      },
      {
        name: 'Profit Margin (%)',
        type: 'line',
        values: [27.4, 28.3, 29.4, 28.7, 29.6, 29.8, 31.0, 30.3],
      },
    ],
  },
  type: 'axis-mixed',
  height: 300,
  colors: [COLORS.indigo, COLORS.emerald, COLORS.rose],
  lineOptions: {
    regionFill: 1,
    dotSize: 5,
  },
  barOptions: {
    spaceRatio: 0.35,
  },
  axisOptions: {
    xIsSeries: true,
  },
  tooltipOptions: {
    formatTooltipY: (d) => {
      if (d < 50) return `${d}%`;
      return `$${d}K`;
    },
  },
});

// ============================================
// 4. PIE CHART - Asset Allocation
// ============================================
const pieChart = new Chart('#chart-pie-allocation', {
  title: '',
  data: {
    labels: ['US Equities', 'Int\'l Equities', 'Fixed Income', 'Real Estate', 'Commodities', 'Cash'],
    datasets: [
      {
        values: [42, 18, 22, 8, 5, 5],
      },
    ],
  },
  type: 'pie',
  height: 280,
  colors: [COLORS.indigo, COLORS.emerald, COLORS.amber, COLORS.violet, COLORS.orange, COLORS.slate],
  maxSlices: 6,
  tooltipOptions: {
    formatTooltipX: (d) => d,
    formatTooltipY: (d) => `${d}%`,
  },
});

// ============================================
// 5. DONUT CHART - Sector Exposure
// ============================================
const donutChart = new Chart('#chart-donut-sector', {
  title: '',
  data: {
    labels: ['Technology', 'Healthcare', 'Financials', 'Consumer', 'Energy', 'Industrials', 'Others'],
    datasets: [
      {
        values: [28, 16, 14, 12, 10, 11, 9],
      },
    ],
  },
  type: 'donut',
  height: 280,
  colors: [COLORS.indigo, COLORS.emerald, COLORS.rose, COLORS.amber, COLORS.teal, COLORS.violet, COLORS.slate],
  maxSlices: 7,
  tooltipOptions: {
    formatTooltipX: (d) => d,
    formatTooltipY: (d) => `${d}%`,
  },
});

// ============================================
// 6. PERCENTAGE CHART - Risk Factor Breakdown
// ============================================
const percentageChart = new Chart('#chart-percentage-risk', {
  title: '',
  data: {
    labels: ['Market Risk', 'Credit Risk', 'Liquidity Risk', 'Operational Risk', 'Currency Risk'],
    datasets: [
      {
        values: [38, 22, 18, 12, 10],
      },
    ],
  },
  type: 'percentage',
  height: 280,
  colors: [COLORS.rose, COLORS.amber, COLORS.sky, COLORS.violet, COLORS.teal],
  barOptions: {
    height: 20,
  },
});

// ============================================
// 7. HEATMAP CHART - Daily Trading Activity
// ============================================
function generateHeatmapData() {
  const dataPoints = {};
  const now = new Date();
  const start = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());

  for (let d = new Date(start); d <= now; d.setDate(d.getDate() + 1)) {
    const ts = Math.floor(d.getTime() / 1000);
    // Simulate trading volume (higher on weekdays)
    const dayOfWeek = d.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      dataPoints[ts] = Math.floor(Math.random() * 3);
    } else {
      dataPoints[ts] = Math.floor(Math.random() * 25) + 2;
    }
  }
  return dataPoints;
}

const heatmapChart = new Heatmap('#chart-heatmap-activity', {
  title: '',
  data: {
    dataPoints: generateHeatmapData(),
    start: new Date(new Date().getFullYear() - 1, new Date().getMonth(), new Date().getDate()),
    end: new Date(),
  },
  countLabel: 'Trades',
  discreteDomains: 1,
  radius: 3,
  colors: ['#ebedf0', '#c6e48b', '#7bc96f', '#239a3b', '#196127'],
});

// ============================================
// 8. STACKED BAR CHART - Income Statement
// ============================================
const stackedIncomeChart = new Chart('#chart-stacked-income', {
  title: '',
  data: {
    labels: QUARTERS,
    datasets: [
      {
        name: 'Product Revenue',
        type: 'bar',
        values: [280, 310, 340, 360, 330, 355, 390, 410],
      },
      {
        name: 'Service Revenue',
        type: 'bar',
        values: [100, 105, 115, 120, 110, 118, 128, 135],
      },
      {
        name: 'Subscription Revenue',
        type: 'bar',
        values: [40, 45, 55, 60, 50, 57, 62, 65],
      },
    ],
  },
  type: 'bar',
  height: 280,
  colors: [COLORS.indigo, COLORS.sky, COLORS.violet],
  barOptions: {
    stacked: 1,
    spaceRatio: 0.35,
  },
  tooltipOptions: {
    formatTooltipY: (d) => `$${d}K`,
  },
});

// ============================================
// 9. MULTI-LINE CHART - Volatility & Beta
// ============================================
const multiLineChart = new Chart('#chart-multiline-volatility', {
  title: '',
  data: {
    labels: MONTHS,
    datasets: [
      {
        name: 'Portfolio Volatility (%)',
        type: 'line',
        values: [12.4, 13.1, 15.8, 14.2, 11.9, 12.5, 13.7, 16.2, 14.8, 13.3, 12.1, 11.6],
      },
      {
        name: 'Benchmark Volatility (%)',
        type: 'line',
        values: [14.2, 14.8, 17.3, 15.9, 13.6, 14.1, 15.2, 18.1, 16.3, 14.7, 13.5, 13.0],
      },
      {
        name: 'Beta (x10)',
        type: 'line',
        values: [8.7, 8.9, 9.1, 8.9, 8.8, 8.9, 9.0, 9.0, 9.1, 9.0, 8.9, 8.9],
      },
    ],
    yMarkers: [
      {
        label: 'Target Vol',
        value: 13.0,
        options: { labelPos: 'left' },
      },
    ],
    yRegions: [
      {
        label: 'Acceptable Range',
        start: 10,
        end: 15,
        options: { labelPos: 'right' },
      },
    ],
  },
  type: 'line',
  height: 280,
  colors: [COLORS.indigo, COLORS.rose, COLORS.amber],
  lineOptions: {
    hideDots: 0,
    dotSize: 4,
    spline: 1,
    regionFill: 0,
  },
  axisOptions: {
    xIsSeries: true,
  },
  tooltipOptions: {
    formatTooltipY: (d) => `${d}`,
  },
});

// ============================================
// 10. NAVIGABLE BAR CHART - Top Holdings
// ============================================
const holdingsData = [
  { name: 'AAPL', return: 24.5, sector: 'Technology', weight: '8.2%' },
  { name: 'MSFT', return: 19.8, sector: 'Technology', weight: '7.5%' },
  { name: 'GOOGL', return: 15.3, sector: 'Technology', weight: '6.1%' },
  { name: 'AMZN', return: 22.1, sector: 'Consumer', weight: '5.8%' },
  { name: 'JPM', return: 12.7, sector: 'Financials', weight: '4.9%' },
  { name: 'JNJ', return: 8.4, sector: 'Healthcare', weight: '4.5%' },
  { name: 'V', return: 17.6, sector: 'Financials', weight: '4.2%' },
  { name: 'PG', return: 6.9, sector: 'Consumer', weight: '3.8%' },
  { name: 'UNH', return: 14.2, sector: 'Healthcare', weight: '3.5%' },
  { name: 'XOM', return: -3.1, sector: 'Energy', weight: '3.2%' },
];

const navigableChart = new Chart('#chart-navigable-holdings', {
  title: '',
  data: {
    labels: holdingsData.map((h) => h.name),
    datasets: [
      {
        name: 'YTD Return (%)',
        values: holdingsData.map((h) => h.return),
      },
    ],
  },
  type: 'bar',
  height: 260,
  colors: [COLORS.indigo],
  barOptions: {
    spaceRatio: 0.3,
  },
  isNavigable: 1,
  tooltipOptions: {
    formatTooltipY: (d) => `${d}%`,
  },
});

navigableChart.parent.addEventListener('data-select', (e) => {
  const idx = e.index;
  const h = holdingsData[idx];
  const infoEl = document.getElementById('navigable-info');
  if (infoEl && h) {
    const color = h.return >= 0 ? 'var(--color-success)' : 'var(--color-danger)';
    infoEl.innerHTML = `<strong>${h.name}</strong> | Sector: ${h.sector} | Weight: ${h.weight} | YTD Return: <span style="color:${color};font-weight:700">${h.return > 0 ? '+' : ''}${h.return}%</span>`;
  }
});

// ============================================
// 11. DYNAMIC UPDATE CHART - Real-Time P&L
// ============================================
let pnlLabels = ['9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00'];
let pnlValues = [0, 12.4, 8.7, 18.2, 15.6, 22.1, 19.8, 25.3, 23.8, 28.1];

const realtimeChart = new Chart('#chart-realtime-pnl', {
  title: '',
  data: {
    labels: [...pnlLabels],
    datasets: [
      {
        name: 'P&L ($K)',
        type: 'bar',
        values: [...pnlValues],
      },
      {
        name: 'Cumulative P&L ($K)',
        type: 'line',
        values: pnlValues.reduce((acc, val, i) => {
          acc.push(i === 0 ? val : acc[i - 1] + val);
          return acc;
        }, []),
      },
    ],
  },
  type: 'axis-mixed',
  height: 260,
  colors: [COLORS.emerald, COLORS.indigo],
  lineOptions: {
    dotSize: 4,
    regionFill: 1,
  },
  barOptions: {
    spaceRatio: 0.3,
  },
  tooltipOptions: {
    formatTooltipY: (d) => `$${d.toFixed(1)}K`,
  },
});

// Button handlers
document.getElementById('btn-add-data').addEventListener('click', () => {
  const lastTime = pnlLabels[pnlLabels.length - 1];
  const [h, m] = lastTime.split(':').map(Number);
  const newM = m + 30;
  const newH = newM >= 60 ? h + 1 : h;
  const newTime = `${newH}:${String(newM % 60).padStart(2, '0')}`;
  const newVal = Math.round((Math.random() * 20 - 5) * 10) / 10;

  pnlLabels.push(newTime);
  pnlValues.push(newVal);

  const cumValues = pnlValues.reduce((acc, val, i) => {
    acc.push(i === 0 ? val : acc[i - 1] + val);
    return acc;
  }, []);

  realtimeChart.addDataPoint(newTime, [newVal, cumValues[cumValues.length - 1]]);
});

document.getElementById('btn-remove-data').addEventListener('click', () => {
  if (pnlLabels.length > 3) {
    pnlLabels.shift();
    pnlValues.shift();
    realtimeChart.removeDataPoint(0);
  }
});

document.getElementById('btn-update-data').addEventListener('click', () => {
  const newVals = pnlValues.map(() => Math.round((Math.random() * 40 - 10) * 10) / 10);
  const cumValues = newVals.reduce((acc, val, i) => {
    acc.push(i === 0 ? val : acc[i - 1] + val);
    return acc;
  }, []);

  realtimeChart.update({
    labels: [...pnlLabels],
    datasets: [
      { name: 'P&L ($K)', type: 'bar', values: newVals },
      { name: 'Cumulative P&L ($K)', type: 'line', values: cumValues },
    ],
  });
  pnlValues = newVals;
});

document.getElementById('btn-export').addEventListener('click', () => {
  realtimeChart.export();
});

// ============================================
// 12. MIXED MULTI-DATASET - Cash Flow Analysis
// ============================================
const cashFlowChart = new Chart('#chart-cashflow-mixed', {
  title: '',
  data: {
    labels: QUARTERS,
    datasets: [
      {
        name: 'Operating CF ($K)',
        type: 'bar',
        values: [180, 195, 210, 225, 200, 218, 235, 248],
      },
      {
        name: 'Investing CF ($K)',
        type: 'bar',
        values: [-85, -95, -110, -90, -100, -120, -105, -115],
      },
      {
        name: 'Financing CF ($K)',
        type: 'bar',
        values: [-40, -35, -45, -50, -38, -42, -48, -55],
      },
      {
        name: 'Free Cash Flow ($K)',
        type: 'line',
        values: [95, 100, 100, 135, 100, 98, 130, 133],
      },
    ],
  },
  type: 'axis-mixed',
  height: 280,
  colors: [COLORS.emerald, COLORS.rose, COLORS.amber, COLORS.indigo],
  barOptions: {
    spaceRatio: 0.3,
  },
  lineOptions: {
    dotSize: 5,
    spline: 1,
  },
  axisOptions: {
    xIsSeries: true,
  },
  tooltipOptions: {
    formatTooltipY: (d) => `$${d}K`,
  },
});

// ============================================
// 13. PERCENTAGE CHART - Expense Categories
// ============================================
const expensePercentageChart = new Chart('#chart-expense-percentage', {
  title: '',
  data: {
    labels: ['Salaries', 'Marketing', 'R&D', 'Infrastructure', 'Legal & Compliance', 'Admin'],
    datasets: [
      {
        values: [42, 18, 16, 12, 7, 5],
      },
    ],
  },
  type: 'percentage',
  height: 280,
  colors: [COLORS.indigo, COLORS.emerald, COLORS.sky, COLORS.amber, COLORS.violet, COLORS.slate],
  barOptions: {
    height: 20,
  },
});

// ============================================
// 14. LINE CHART - Cumulative Returns Comparison
// ============================================
const cumulativeReturnsChart = new Chart('#chart-cumulative-returns', {
  title: '',
  data: {
    labels: MONTHS,
    datasets: [
      {
        name: 'Portfolio',
        type: 'line',
        values: [0, 2.1, 1.4, 5.8, 8.2, 7.6, 10.4, 12.1, 11.3, 14.7, 16.2, 18.4],
      },
      {
        name: 'S&P 500',
        type: 'line',
        values: [0, 1.8, 0.9, 4.2, 6.1, 5.8, 8.3, 9.7, 9.2, 11.5, 12.8, 14.1],
      },
      {
        name: 'NASDAQ',
        type: 'line',
        values: [0, 2.5, 1.1, 6.4, 9.1, 7.2, 11.8, 14.2, 12.8, 16.3, 18.1, 20.6],
      },
    ],
    yMarkers: [
      {
        label: 'Benchmark Target',
        value: 15,
        options: { labelPos: 'left' },
      },
    ],
    yRegions: [
      {
        label: 'Alpha Zone',
        start: 14,
        end: 22,
        options: { labelPos: 'right' },
      },
    ],
  },
  type: 'line',
  height: 280,
  colors: [COLORS.indigo, COLORS.emerald, COLORS.amber],
  lineOptions: {
    hideDots: 0,
    dotSize: 4,
    spline: 1,
    regionFill: 0,
  },
  axisOptions: {
    xIsSeries: true,
  },
  tooltipOptions: {
    formatTooltipY: (d) => `${d}%`,
  },
});

// ============================================
// 15. BAR CHART - Dividend Yield with Custom Axis
// ============================================
const dividendBarChart = new Chart('#chart-dividend-bar', {
  title: '',
  data: {
    labels: QUARTERS,
    datasets: [
      {
        name: 'Dividend Yield',
        type: 'bar',
        values: [2.4, 2.6, 2.8, 3.1, 2.5, 2.7, 3.0, 3.2],
      },
      {
        name: 'Payout Ratio',
        type: 'line',
        values: [35, 38, 40, 42, 36, 39, 41, 44],
      },
    ],
  },
  type: 'axis-mixed',
  height: 280,
  colors: [COLORS.emerald, COLORS.violet],
  barOptions: {
    spaceRatio: 0.35,
  },
  lineOptions: {
    dotSize: 5,
  },
  axisOptions: {
    xIsSeries: true,
  },
  tooltipOptions: {
    formatTooltipY: (d) => {
      if (d > 10) return `${d}%`;
      return `${d}%`;
    },
  },
});

// ============================================
// Console welcome message
// ============================================
console.log(
  '%c Frapp.io %c Financial Portfolio Analytics Dashboard ',
  'background: #6366f1; color: white; font-weight: bold; padding: 4px 8px; border-radius: 4px 0 0 4px;',
  'background: #10b981; color: white; font-weight: bold; padding: 4px 8px; border-radius: 0 4px 4px 0;'
);
console.log('All chart types loaded: Line, Bar, Mixed Axis, Pie, Donut, Percentage, Heatmap, Stacked Bar, Multi-Line, Navigable, Dynamic Update');

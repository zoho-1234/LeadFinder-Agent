# SolarVista - Solar Panel Performance Dashboard

A production-ready solar panel performance monitoring dashboard built with [Frappe Charts](https://frappe.io/charts), showcasing all chart types and library capabilities.

## Live Demo

**Deployed on Vercel**: [https://cheers-three.vercel.app](https://cheers-three.vercel.app)

**GitHub Repository**: [mahdi1234-hub/cheers](https://github.com/mahdi1234-hub/cheers)

## Frappe Charts Features Demonstrated

| Feature | Chart/Section | Description |
|---------|--------------|-------------|
| **Axis Charts** | Bar, Line, Scatter | Energy yield, voltage monitoring, temperature correlation |
| **Area & Trends** | Solar Irradiance | Line chart with `regionFill`, `spline`, and trend overlays |
| **Annotations** | Monthly Yield | `yMarkers` and `yRegions` for targets and peak seasons |
| **Mixed Charts** | Production vs Consumption | `axis-mixed` type combining bar and line datasets |
| **Aggregate Charts** | Pie, Percentage, Donut | Energy distribution, zone performance, inverter status |
| **Data Modification** | Real-Time Panel Output | `addDataPoint()`, `removeDataPoint()`, `update()` API |
| **Navigation** | Historical Data | `isNavigable` with `data-select` event listener |
| **Heatmap** | Annual Performance | Year-long heatmap with `discreteDomains` and color schemes |
| **Exporting** | All axis charts | SVG export via `.export()` API |
| **Configuration** | All charts | `colors`, `barOptions`, `lineOptions`, `tooltipOptions`, `axisOptions` |

## Dashboard Sections

1. **KPI Cards** - Total energy, system efficiency, active panels, revenue saved
2. **Energy Production vs Consumption** - Mixed axis chart with annotations
3. **Solar Irradiance Trends** - Area chart with spline curves
4. **Energy Distribution** - Pie chart breakdown
5. **Monthly Energy Yield** - Bar chart with yMarkers and yRegions
6. **Panel Zone Performance** - Percentage chart
7. **Temperature vs Efficiency** - Scatter plot correlation
8. **Voltage & Current Monitoring** - Multi-line with heatline
9. **Annual Performance Heatmap** - Year-long daily output intensity
10. **Historical Energy Production** - Navigable 30-day chart
11. **Inverter Status** - Donut chart
12. **Weekly Power by Array** - Stacked bar chart
13. **Real-Time Panel Output** - Data modification demo

## Tech Stack

- **Charts**: Frappe Charts v1.2.4 (CDN)
- **Styling**: Custom CSS with dark theme, CSS Grid, responsive design
- **Fonts**: Inter (Google Fonts)
- **Deployment**: Vercel (static site)
- **No build step required** - Pure HTML/CSS/JS

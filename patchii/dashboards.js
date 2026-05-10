// dashboards.js - RAM Price Dashboard (Overview + Operational + Analytical + Strategic)
// Uses Chart.js

document.addEventListener("DOMContentLoaded", function () {

  // =========================
  // OVERVIEW DATA
  // =========================
  const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
  const ramPrices = [28, 32, 30, 26, 24, 22];

  const ddr4Avg = 22;
  const ddr5Avg = 38;

  // =========================
  // OVERVIEW CHARTS
  // =========================
  const ctx1 = document.getElementById("ramPriceChart");

  if (ctx1) {
    new Chart(ctx1, {
      type: "line",
      data: {
        labels: months,
        datasets: [{
          label: "RAM Price (USD)",
          data: ramPrices,
          borderWidth: 2,
          tension: 0.3,
          fill: true
        }]
      },
      options: {
        responsive: true
      }
    });
  }

  const ctx2 = document.getElementById("ramCompareChart");

  if (ctx2) {
    new Chart(ctx2, {
      type: "bar",
      data: {
        labels: ["DDR4", "DDR5"],
        datasets: [{
          label: "Average Price",
          data: [ddr4Avg, ddr5Avg]
        }]
      },
      options: {
        responsive: true
      }
    });
  }

  // =========================
  // OPERATIONAL (LIVE)
  // =========================
  const liveCtx = document.getElementById("livePriceChart");

  if (liveCtx) {

    let liveData = [22, 22.5, 21.8, 22.2, 22.1];
    let labels = ["-4s", "-3s", "-2s", "-1s", "now"];

    const liveChart = new Chart(liveCtx, {
      type: "line",
      data: {
        labels,
        datasets: [{
          label: "Live RAM Price",
          data: liveData,
          borderWidth: 2,
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        responsive: true,
        animation: false
      }
    });

    setInterval(() => {
      const last = liveData[liveData.length - 1];
      const change = (Math.random() - 0.5) * 0.6;
      const newValue = parseFloat((last + change).toFixed(2));

      liveData.push(newValue);
      liveData.shift();

      liveChart.data.datasets[0].data = liveData;
      liveChart.update();
    }, 2000);
  }

  // =========================
  // ANALYTICAL DASHBOARD
  // =========================

  const demandCtx = document.getElementById("demandTrendChart");

  if (demandCtx) {
    const demandIndex = [60, 65, 63, 58, 55, 52];

    new Chart(demandCtx, {
      type: "line",
      data: {
        labels: months,
        datasets: [{
          label: "Demand Index",
          data: demandIndex,
          borderWidth: 2,
          tension: 0.3,
          fill: true
        }]
      },
      options: {
        responsive: true
      }
    });
  }

  const distCtx = document.getElementById("priceDistributionChart");

  if (distCtx) {
    new Chart(distCtx, {
      type: "bar",
      data: {
        labels: ["15-20", "20-25", "25-30", "30-35", "35-40", "40+"],
        datasets: [{
          label: "Frequency",
          data: [2, 5, 4, 3, 2, 1]
        }]
      },
      options: {
        responsive: true
      }
    });
  }

  const corrCtx = document.getElementById("correlationChart");

  if (corrCtx) {
    const scatterData = [
      { x: 4, y: 18 },
      { x: 4, y: 20 },
      { x: 4, y: 22 },
      { x: 5, y: 35 },
      { x: 5, y: 38 },
      { x: 5, y: 42 }
    ];

    new Chart(corrCtx, {
      type: "scatter",
      data: {
        datasets: [{
          label: "DDR Type vs Price",
          data: scatterData,
          pointRadius: 6
        }]
      },
      options: {
        responsive: true,
        scales: {
          x: {
            title: { display: true, text: "DDR Type" }
          },
          y: {
            title: { display: true, text: "Price (USD)" }
          }
        }
      }
    });
  }

  // =========================
  // STRATEGIC DASHBOARD (NO DOM YET - DATA LAYER ONLY)
  // =========================

  const strategicData = {
    annualRevenue: 1200000,
    marketGrowth: 12,
    customerSatisfaction: 89,
    revenueTargetProgress: 78,
    expansionProgress: 65,
    retentionProgress: 72
  };

  // Derived insights (future use for binding to UI)
  const avgPrice = ramPrices.reduce((a, b) => a + b, 0) / ramPrices.length;
  const priceTrend = ramPrices[ramPrices.length - 1] - ramPrices[0];

  console.log("Strategic Data Loaded:", strategicData);
  console.log("Avg RAM Price:", avgPrice.toFixed(2));
  console.log("Price Trend Delta:", priceTrend.toFixed(2));

});


const insightsData = {
  operational: [
    "📉 RAM prices are gradually decreasing due to oversupply",
    "⚡ DDR5 still significantly more expensive than DDR4",
    "📦 Retailers are adjusting stock weekly based on demand"
  ],

  analytical: [
    "📊 Price volatility increased by 12% over the last 3 months",
    "📈 DDR5 adoption rate is growing at ~8% per quarter",
    "📉 Seasonal dips observed during mid-year sales cycles",
    "🧠 Market correlation shows GPU pricing affects RAM demand"
  ],

  strategic: [
    "🚀 DDR5 will likely dominate by next hardware cycle (2026 outlook)",
    "🏭 Manufacturers may reduce DDR4 production within 12–18 months",
    "💡 AI workloads are driving long-term RAM demand growth",
    "📦 Retail bundling strategies expected to stabilize pricing"
  ]
};

function renderInsights(type) {
  const list = document.getElementById("insightsContent");
  list.innerHTML = insightsData[type]
    .map(item => `<li class="mb-2">${item}</li>`)
    .join("");
}
/* ============================
   DASHBOARD (RESPONSIVE)
============================ */

// ---------- MAIN INIT ----------
document.addEventListener("DOMContentLoaded", () => {
    loadProducts();   // load products from localStorage
    updateStats();
    createStockChart();
    createSalesChart();
    createTopProductsChart();
    handleMobile();
    window.addEventListener("resize", handleMobile);

    // Listen for localStorage changes to update dashboard in real-time
    window.addEventListener("storage", (event) => {
        if (event.key === "products") {
            loadProducts();
            updateStats();
            createStockChart();
            createTopProductsChart();
        }
    });
});

// ---------- DEVICE CHECK LAYOUT ----------
function isMobile() {
    return window.innerWidth <= 480;  
}

function isTablet() {
    return window.innerWidth > 480 && window.innerWidth <= 768;
}

// ---------- LOAD PRODUCTS FROM LOCALSTORAGE ----------
let products = [];
let orders = [
    { customer: "Zafri", qty: 1, price: 120, status: "Pending" },
    { customer: "Haikal", qty: 1, price: 90, status: "Pending" },
    { customer: "Luqman", qty: 2, price: 70, status: "Shipped" },
    { customer: "Faris", qty: 1, price: 85, status: "Cancelled" },
    { customer: "Aiman", qty: 3, price: 25, status: "Delivered" },
    { customer: "Sara", qty: 1, price: 120, status: "Shipped" },
    { customer: "Arif", qty: 1, price: 85, status: "Delivered" },
    { customer: "Najiha", qty: 1, price: 120, status: "Delivered" },
    { customer: "Nisa", qty: 1, price: 15, status: "Delivered" },
];

function loadProducts() {
    products = JSON.parse(localStorage.getItem("products")) || [
        { id:1,name:"Boisworld t-shirt",stock:20},
        { id:2,name:"Achgarments jeans",stock:15 },
        { id:3,name:"Nike bag anniversary-100",stock:10, },
        { id:4,name:"Caps NYCxSupreme",stock:30 },
        { id:5,name:"Oaklay glasses",stock:5 },
        { id:6,name:"Asic-NYC",stock:12 },
        { id:7,name:"Vintage Nike",stock:25 },
        { id:8,name:"Hoodie Carhatt",stock:25 },
        { id:9,name:"Necklace SVG",stock:20 },
    ];
}

// ---------- STAT CARDS ----------
function updateStats() {
    document.getElementById("totalProducts").textContent = products.length;
    document.getElementById("totalStock").textContent =
        products.reduce((s, p) => s + p.stock, 0);

    document.getElementById("totalSales").textContent =
        orders.filter(o => ["Delivered", "Shipped"].includes(o.status))
              .reduce((s, o) => s + o.qty * o.price, 0);
}

// ---------- STOCK BAR CHART ----------
let stockChart; 

function createStockChart() {
    const ctx = document.getElementById("stockChart");

    if (stockChart) stockChart.destroy();

    stockChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: products.map(p => p.name),
            datasets: [{
                data: products.map(p => p.stock),
                backgroundColor: products.map(p =>
                    p.stock < 13 ? "rgba(207, 57, 90, 0.7)" : "rgba(46, 142, 206, 0.7)"
                ),
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { bodyFont: { size: isMobile() ? 10 : 14 } }
            },
            scales: {
                x: {
                    ticks: {
                        maxRotation: isMobile() ? 0 : 45,
                        font: { size: isMobile() ? 8 : 12 }
                    }
                },
                y: {
                    beginAtZero: true,
                    ticks: { font: { size: isMobile() ? 8 : 12 } }
                }
            }
        }
    });
}

// ---------- SALES PIE CHART ----------
let salesPieChart;

function createSalesChart() {
    const ctx = document.getElementById("salesPieChart");

    if (salesPieChart) salesPieChart.destroy();

    const totals = {};
orders.forEach(o => {
    if (!totals[o.customer]) totals[o.customer] = 0;
    // Include ALL orders (remove status filter)
    totals[o.customer] += o.qty * o.price;
});

    salesPieChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: Object.keys(totals),
            datasets: [{
                data: Object.values(totals),
                backgroundColor: [
                    'rgba(112, 33, 50, 0.85)',
                    'rgba(54, 162, 235, 0.85)',
                    'rgba(31, 131, 119, 0.85)',
                    'rgba(192, 106, 75, 0.85)',
                    'rgba(144, 33, 118, 0.85)',
                    'rgba(208, 23, 48, 0.85)',
                    'rgba(12, 52, 111, 0.85)',
                    'rgba(75, 192, 192, 0.85)',
                    'rgba(153, 102, 255, 0.85)'
                ],
                borderColor: [
                    'rgba(255, 255, 255, 0.98)',
                ],
                borderWidth: 2,
                hoverOffset: 20
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: isMobile() ? "bottom" : "right",
                    labels: {
                        font: { 
                            size: isMobile() ? 11 : 14,
                            weight: '600'
                        },
                        padding: 18,
                        color: '#2c3e50',
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(44, 62, 80, 0.95)',
                    titleFont: { size: 15, weight: 'bold' },
                    bodyFont: { size: 14 },
                    padding: 15,
                    cornerRadius: 10,
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            let label = context.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed !== null) {
                                label += 'RM ' + context.parsed.toLocaleString('en-MY', {
                                    minimumFractionDigits: 2, 
                                    maximumFractionDigits: 2
                                });
                            }
                            return label;
                        }
                    }
                },
                title: {
                    display: true,
                    text: 'Sales by Customer',
                    font: {
                        size: 20,
                        weight: 'bold',
                        family: "'Segoe UI', Arial, sans-serif"
                    },
                    padding: {
                        top: 15,
                        bottom: 25
                    },
                    color: '#2c3e50'
                }
            },
            animation: {
                animateScale: true,
                animateRotate: true,
                duration: 1200,
                easing: 'easeOutQuart'
            }
        }
    });
}

// Location Chart
  const ctx = document.getElementById('locationChart').getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Kelantan', 'Johor', 'Sarawak', 'Melaka', 'Perak','Sarawak'],
      datasets: [{
        label: 'Customers',
        data: [1,2,1,3,2,1],
        backgroundColor: [
          '#4e73df',
          '#1cc88a',
          '#36b9cc',
          '#f6c23e',
          '#e74a3b',
          '#c73dd3'
        ],
        borderColor: '#2e59d9',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            precision: 0
          }
        }
      }
    }
  });

// ---------- MOBILE LAYOUT FIXES ----------
function handleMobile() {
    const cards = document.querySelectorAll(".stat-card");

    if (isMobile()) {
        cards.forEach(c => {
            c.style.padding = "12px";
            c.querySelector("h3").style.fontSize = "14px";
            c.querySelector("h1").style.fontSize = "20px";
        });
    } else {
        cards.forEach(c => {
            c.style.padding = "20px";
            c.querySelector("h3").style.fontSize = "16px";
            c.querySelector("h1").style.fontSize = "26px";
        });
    }

    // Rebuild charts for new size
    createStockChart();
    createSalesChart();
}

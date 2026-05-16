const content = document.getElementById("content");
const navItems = document.querySelectorAll(".sidebar ul li");
const toggleThemeBtn = document.getElementById("toggleTheme");


const sidebar = document.getElementById("sidebar");
const dotsToggle = document.getElementById("sidebarDotsToggle");
const hamburgerToggle = document.getElementById("hamburgerToggle");

// Toggle sidebar collapse on desktop
dotsToggle.onclick = () => {
  sidebar.classList.toggle("collapsed");
};

// Toggle sidebar on mobile
hamburgerToggle.onclick = () => {
  sidebar.classList.toggle("show");
};

// Close sidebar on outside click (mobile)
document.addEventListener("click", (e) => {
  const isSidebarClick = sidebar.contains(e.target);
  const isToggleClick = e.target.closest("#hamburgerToggle");

  if (window.innerWidth < 992 && !isSidebarClick && !isToggleClick) {
    sidebar.classList.remove("show");
  }
});


toggleThemeBtn.onclick = () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
  toggleThemeBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
};

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    loadPage(item.dataset.page);
  });
});

function loadPage(page) {
  fetch(`pages/${page}.html`)
    .then(res => res.text())
    .then(html => {
      content.innerHTML = html;

      const brandName = document.querySelector(".brand-name");
      if (brandName) {
        brandName.textContent = page === "dashboard" ? "Drezoc Admin Panel" : "Drezoc";
      }

      if (page === "dashboard") initCharts();
    });
}

function initCharts() {
  // Sparkline Charts
  const sparklineData = [
    { id: 'sparkline1', color: '#4e73df', data: [25, 66, 41, 89, 63, 25, 44] },
    { id: 'sparkline2', color: '#858796', data: [35, 52, 38, 60, 45, 35, 20] },
    { id: 'sparkline3', color: '#f6c23e', data: [15, 30, 55, 40, 60, 25, 70] },
    { id: 'sparkline4', color: '#e74a3b', data: [12, 22, 35, 25, 40, 32, 52] }
  ];

  sparklineData.forEach(cfg => {
    const el = document.querySelector(`#${cfg.id}`);
    if (!el) return;
    new ApexCharts(el, {
      chart: {
        type: "area",
        height: 60,
        sparkline: { enabled: true }
      },
      stroke: { curve: "smooth", width: 2 },
      fill: { opacity: 0.3 },
      colors: [cfg.color],
      series: [{ data: cfg.data }],
      tooltip: { enabled: false }
    }).render();
  });

  // Donut Chart
  const donutEl = document.querySelector("#donutChart");
  if (donutEl) {
    new ApexCharts(donutEl, {
      chart: { type: "donut", height: 300 },
      labels: ["Apple Company", "Samsung", "Vivo"],
      series: [30, 45, 25],
      colors: ["#e74a3b", "#1cc88a", "#4e73df"],
      legend: { position: "bottom" },
      plotOptions: {
        pie: {
          donut: {
            labels: {
              show: true,
              name: { show: true, fontSize: '18px', fontWeight: 600 },
              value: { show: true, fontSize: '24px', fontWeight: 700 },
              total: {
                show: true,
                label: 'Apple Company',
                fontSize: '20px',
                fontWeight: 600,
                color: '#2c3e50',
                formatter: () => 30
              }
            }
          }
        }
      },
      dataLabels: { enabled: false }
    }).render();
  }

  // Bar Chart
  const barEl = document.querySelector("#barChart");
  if (barEl) {
    new ApexCharts(barEl, {
      chart: { type: "bar", height: 280 },
      series: [
        { name: "iPhone 8", data: [90, 110, 85, 115, 105, 160] },
        { name: "Samsung Galaxy", data: [100, 130, 100, 135, 120, 180] }
      ],
      xaxis: {
        categories: ["2011", "2013", "2015", "2017", "2019", "2021"],
        labels: { style: { colors: "#555" } }
      },
      yaxis: {
        labels: { style: { colors: "#555" } }
      },
      colors: ["#4e73df", "#1cc88a"],
      fill: { opacity: 0.9 },
      legend: { position: "top" },
      dataLabels: { enabled: false },
      tooltip: {
        y: {
          formatter: (val, { seriesIndex }) => {
            return `${seriesIndex === 0 ? "iPhone 8" : "Samsung Galaxy"}: ${val}`;
          }
        }
      }
    }).render();
  }
}

loadPage("dashboard");

// Topbar Dropdowns
document.addEventListener("click", (e) => {
  const toggleDropdown = (toggleId, menuId) => {
    const toggle = document.getElementById(toggleId);
    const menu = document.getElementById(menuId);
    if (toggle && toggle.contains(e.target)) {
      menu.style.display = menu.style.display === "block" ? "none" : "block";
    } else if (!menu.contains(e.target)) {
      menu.style.display = "none";
    }
  };

  toggleDropdown("searchToggle", "searchMenu");
  toggleDropdown("flagToggle", "flagMenu");
  toggleDropdown("notifToggle", "notifMenu");
});

// Profile dropdown toggle
document.addEventListener("click", (e) => {
  const toggle = document.getElementById("userToggle");
  const dropdown = document.getElementById("userDropdown");

  if (toggle && dropdown) {
    if (toggle.contains(e.target)) {
      dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    } else {
      dropdown.style.display = "none";
    }
  }
});

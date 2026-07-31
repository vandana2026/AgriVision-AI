document.addEventListener('DOMContentLoaded', () => {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  const loader = document.getElementById('pageLoader');
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menuBtn');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const notificationPanel = document.getElementById('notificationPanel');
  const notificationBtn = document.getElementById('notificationBtn');
  const closeNotification = document.getElementById('closeNotification');
  const logoutModal = document.getElementById('logoutModal');
  const cancelLogout = document.getElementById('cancelLogout');
  const confirmLogout = document.getElementById('confirmLogout');
  const searchInput = document.getElementById('searchInput');
  const greetingText = document.getElementById('greetingText');
  const healthChartEl = document.getElementById('healthChart');
  const trendChartEl = document.getElementById('trendChart');

  const showToast = (message, type = 'success') => {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.style.background = type === 'warning' ? '#f59e0b' : '#16a34a';
    toast.classList.add('show');
    clearTimeout(window.__agrivisionToastTimer);
    window.__agrivisionToastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  };

  const hideLoader = () => {
    if (!loader) return;
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => {
        loader.remove();
      }, 300);
    }, 700);
  };

  const updateGreeting = () => {
    if (!greetingText) return;
    const hour = new Date().getHours();
    if (hour < 12) {
      greetingText.textContent = 'Good Morning, Farmer! 👋';
    } else if (hour < 18) {
      greetingText.textContent = 'Good Afternoon, Farmer! ☀️';
    } else {
      greetingText.textContent = 'Good Evening, Farmer! 🌙';
    }
  };

  const API_BASE = "http://127.0.0.1:8000";

async function fetchDashboardData() {
    try {

        const response = await fetch(`${API_BASE}/dashboard`);

        if (!response.ok) {
            throw new Error("Failed to fetch dashboard");
        }

        return await response.json();

    } catch (error) {

        console.error(error);

        showToast("Backend connection failed", "warning");

        return null;
    }
}

const initHealthChart = async () => {

    const dashboard = await fetchDashboardData();

    if (!dashboard) return;

    const healthy = dashboard.healthy_crop;
    const risk = dashboard.at_risk;
    const disease = dashboard.disease_count;

    if (healthChart)
        healthChart.destroy();

    healthChart = new Chart(healthChartEl, {

        type: "doughnut",

        data: {

            labels: [
                "Healthy",
                "At Risk",
                "Diseased"
            ],

            datasets: [{

                data: [
                    healthy,
                    risk,
                    disease
                ],

                backgroundColor: [
                    "#16a34a",
                    "#f59e0b",
                    "#ef4444"
                ],

                borderWidth: 0

            }]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            cutout: "72%",

            plugins: {

                legend: {

                    position: "right"

                }

            }

        }

    });

};
  const initTrendChart = () => {
    if (!trendChartEl || typeof Chart === 'undefined') return;
    new Chart(trendChartEl, {
      type: 'line',
      data: {
        labels: ['1 May', '6 May', '11 May', '16 May', '21 May', '26 May', '31 May'],
        datasets: [{
          data: [22, 42, 61, 48, 69, 56, 84],
          borderColor: '#16a34a',
          backgroundColor: 'rgba(22, 163, 74, 0.12)',
          fill: true,
          tension: 0.38,
          pointRadius: 4,
          pointBackgroundColor: '#16a34a'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            grid: {
              color: '#eef2f7'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  };

  const initSearch = () => {
    if (!searchInput) return;
    const searchableSelectors = ['.panel', '.stat', '.task', '.item', '.nav a'];
    const searchableNodes = Array.from(document.querySelectorAll(searchableSelectors.join(',')));

    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLowerCase();
      searchableNodes.forEach((node) => {
        const matches = node.textContent.toLowerCase().includes(query);
        node.style.display = matches ? '' : 'none';
      });
    });
  };

  const initSidebar = () => {
    if (!menuBtn || !sidebar) return;
    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  };

  const initNotifications = () => {
    if (notificationBtn && notificationPanel) {
      notificationBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        notificationPanel.classList.add('active');
      });
    }

    if (closeNotification && notificationPanel) {
      closeNotification.addEventListener('click', () => {
        notificationPanel.classList.remove('active');
      });
    }

    document.addEventListener('click', (event) => {
      if (!notificationPanel || !notificationPanel.classList.contains('active')) return;
      if (notificationPanel.contains(event.target) || event.target === notificationBtn) return;
      notificationPanel.classList.remove('active');
    });
  };

  const initScrollTop = () => {
    if (!scrollTopBtn) return;

    const toggleScrollTop = () => {
      if (window.scrollY > 260) {
        scrollTopBtn.classList.add('show');
      } else {
        scrollTopBtn.classList.remove('show');
      }
    };

    window.addEventListener('scroll', toggleScrollTop);
    toggleScrollTop();

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const initLogout = () => {
    if (!logoutModal) return;

    logoutModal.addEventListener('click', (event) => {
      if (event.target === logoutModal) {
        logoutModal.classList.remove('show');
      }
    });

    if (cancelLogout) {
      cancelLogout.addEventListener('click', () => {
        logoutModal.classList.remove('show');
      });
    }

    if (confirmLogout) {
      confirmLogout.addEventListener('click', () => {
        showToast('Logging out...');
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 900);
      });
    }
  };

  const initKeyboardShortcuts = () => {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && notificationPanel) {
        notificationPanel.classList.remove('active');
      }
    });
  };

  const initLiveCards = () => {
    const cards = document.querySelectorAll('.stat, .panel, .weather-card');
    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-4px)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  };

  const initApp = async () => {
    updateGreeting();
    hideLoader();
    await initHealthChart();
    initTrendChart();
    initSearch();
    initSidebar();
    initNotifications();
    initScrollTop();
    initLogout();
    initKeyboardShortcuts();
    initLiveCards();
    showToast('Dashboard loaded successfully');
  };

  await initApp();
});

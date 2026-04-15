(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);

  document.addEventListener('click', function (e) {
    const toggle = e.target.closest('[data-theme-toggle]');
    if (toggle) {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    }

    const nav = e.target.closest('[data-mobile-nav]');
    if (nav) document.body.classList.toggle('sidebar-open');

    if (document.body.classList.contains('sidebar-open') && !e.target.closest('.sidebar') && !e.target.closest('[data-mobile-nav]')) {
      document.body.classList.remove('sidebar-open');
    }
  });

  const charts = document.querySelectorAll('[data-chart-labels]');
  charts.forEach((canvas) => {
    if (typeof Chart === 'undefined') return;
    const labels = JSON.parse(canvas.dataset.chartLabels || '[]');
    const values = JSON.parse(canvas.dataset.chartValues || '[]');
    new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Visitor Trend',
          data: values,
          tension: 0.35,
          fill: true,
          borderWidth: 3,
        }]
      },
      options: {
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true }
        }
      }
    });
  });
})();

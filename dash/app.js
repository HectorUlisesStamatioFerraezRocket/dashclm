(function () {
  "use strict";

  const layoutTight = { padding: { top: 2, right: 4, bottom: 2, left: 2 } };

  const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    layout: layoutTight,
    plugins: { legend: { display: false } },
    scales: {
      x: {
        grid: { color: "rgba(255,255,255,0.04)" },
        ticks: { color: "#94a3b8", font: { size: 10 } },
      },
      y: {
        grid: { color: "rgba(255,255,255,0.04)" },
        ticks: { color: "#94a3b8", font: { size: 10 } },
      },
    },
  };

  const accent = "#ff6b2c";
  const accent2 = "#22d3ee";
  const muted = "rgba(148, 163, 184, 0.35)";

  var productoChartsInited = false;

  function tabInit(initProductoCharts) {
    const buttons = document.querySelectorAll(".sidebar__tab[data-panel]");
    const operacion = document.getElementById("panel-operacion");
    const producto = document.getElementById("panel-producto");
    const plataforma = document.getElementById("panel-plataforma");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-panel");
        buttons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        var title = document.getElementById("view-title");
        var desc = document.getElementById("view-desc");
        operacion.classList.toggle("is-visible", id === "operacion");
        producto.classList.toggle("is-visible", id === "producto");
        if (plataforma) plataforma.classList.toggle("is-visible", id === "plataforma");

        if (id === "operacion") {
          if (title) title.textContent = "Operación del flujo";
          if (desc) {
            desc.textContent =
              "Corte actual del portafolio, volumen reciente y señales del flujo.";
          }
        } else if (id === "plataforma") {
          if (title) title.textContent = "Alcance de la plataforma";
          if (desc) {
            desc.textContent =
              "Volumen acumulado, pantallas, usuarios, roles y funcionalidades del CLM.";
          }
        } else {
          if (title) title.textContent = "Base de usuarios";
          if (desc) {
            desc.textContent =
              "Roles, composición del portafolio e inferencias simples sobre la base.";
          }
          if (!productoChartsInited && typeof initProductoCharts === "function") {
            productoChartsInited = true;
            requestAnimationFrame(function () {
              initProductoCharts();
            });
          }
        }
      });
    });
  }

  function socTable() {
    var rows = [
      { name: "Cerradas", pct: 48.6 },
      { name: "Muertas", pct: 42.0 },
      { name: "Vivas", pct: 9.4 },
    ];
    var el = document.getElementById("soc-table");
    if (!el) return;
    el.innerHTML = rows
      .map(function (r) {
        var low = r.pct < 50 ? " soc-table__pct--low" : "";
        return (
          '<div class="soc-table__name">' +
          r.name +
          '</div><div class="soc-table__pct' +
          low +
          '">' +
          r.pct +
          '%</div><div class="soc-table__bar"><div class="soc-table__fill" style="width:' +
          r.pct +
          '%"></div></div>'
        );
      })
      .join("");
  }

  function chartsOperacion() {
    if (typeof Chart === "undefined") return;

    Chart.defaults.color = "#94a3b8";
    Chart.defaults.borderColor = "rgba(255,255,255,0.06)";

    var ctxE2e = document.getElementById("chart-e2e");
    if (ctxE2e) {
      new Chart(ctxE2e, {
        type: "line",
        data: {
          labels: ["Dic", "Ene", "Feb", "Mar", "Abr", "May"],
          datasets: [
            {
              label: "Contratos del período",
              data: [79, 81, 114, 114, 128, 21],
              borderColor: accent,
              backgroundColor: "rgba(255, 107, 44, 0.12)",
              fill: true,
              tension: 0.35,
              pointRadius: 0,
              borderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: layoutTight,
          plugins: { legend: { display: false } },
          scales: {
            x: {
              display: true,
              ...chartDefaults.scales.x,
              ticks: { ...chartDefaults.scales.x.ticks, font: { size: 9 } },
            },
            y: {
              display: true,
              suggestedMin: 0,
              suggestedMax: 140,
              ticks: { color: "#94a3b8", font: { size: 9 } },
              grid: { color: "rgba(255,255,255,0.04)" },
            },
          },
        },
      });
    }

    function miniLine(id, data, color) {
      var c = document.getElementById(id);
      if (!c) return;
      new Chart(c, {
        type: "line",
        data: {
          labels: ["", "", "", "", "", ""],
          datasets: [
            {
              data: data,
              borderColor: color,
              backgroundColor:
                color === accent ? "rgba(255,107,44,0.09)" : "rgba(34,211,238,0.08)",
              fill: true,
              tension: 0.4,
              pointRadius: 0,
              borderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: layoutTight,
          plugins: { legend: { display: false } },
          scales: { x: { display: false }, y: { display: false } },
        },
      });
    }

    miniLine("chart-sla", [252, 175, 88, 106, 172, 143], accent);
    miniLine("chart-volumen", [79, 81, 114, 114, 128, 21], accent2);
    miniLine("chart-cancel", [39, 21, 31, 42, 47, 17], accent2);
  }

  function chartsProducto() {
    if (typeof Chart === "undefined") return;

    function miniLine(id, data, color) {
      var c = document.getElementById(id);
      if (!c || c.dataset.chartBound === "1") return;
      c.dataset.chartBound = "1";
      new Chart(c, {
        type: "line",
        data: {
          labels: ["", "", "", "", "", ""],
          datasets: [
            {
              data: data,
              borderColor: color,
              backgroundColor:
                color === accent ? "rgba(255,107,44,0.09)" : "rgba(34,211,238,0.08)",
              fill: true,
              tension: 0.4,
              pointRadius: 0,
              borderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: layoutTight,
          plugins: { legend: { display: false } },
          scales: { x: { display: false }, y: { display: false } },
        },
      });
    }

    var mau = document.getElementById("chart-mau-roles");
    if (mau && mau.dataset.chartBound !== "1") {
      mau.dataset.chartBound = "1";
      new Chart(mau, {
        type: "bar",
        data: {
          labels: [
            ["Cliente", "interno"],
            ["Administrador", "de tickets"],
            "Abogado",
            ["Control de", "proveedores"],
            "Apoderado",
            ["Solo", "lectura"],
          ],
          datasets: [
            {
              label: "Usuarios",
              data: [162, 11, 13, 4, 39, 1],
              backgroundColor: [accent, accent2, "#a78bfa", "#fbbf24", "#fb7185", muted],
              borderRadius: 6,
            },
          ],
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          layout: layoutTight,
          plugins: { legend: { display: false } },
          datasets: { bar: { categoryPercentage: 0.75, barPercentage: 0.9 } },
          scales: {
            x: {
              grid: { color: "rgba(255,255,255,0.04)" },
              ticks: { color: "#94a3b8", font: { size: 9 } },
            },
            y: {
              grid: { display: false },
              ticks: {
                autoSkip: false,
                color: "#eef2ff",
                font: { size: 9, weight: "600" },
                padding: 6,
              },
            },
          },
        },
      });
    }

    var soc = document.getElementById("chart-sociedades");
    if (soc && soc.dataset.chartBound !== "1") {
      soc.dataset.chartBound = "1";
      new Chart(soc, {
        type: "bar",
        data: {
          labels: ["Cerradas", "Muertas", "Vivas"],
          datasets: [
            {
              label: "% del portafolio",
              data: [48.6, 42.0, 9.4],
              backgroundColor: [accent, "#f59e0b", accent2],
              borderRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: layoutTight,
          plugins: { legend: { display: false } },
          datasets: { bar: { categoryPercentage: 0.65, barPercentage: 0.85 } },
          scales: {
            y: {
              max: 100,
              grid: { color: "rgba(255,255,255,0.04)" },
              ticks: {
                color: "#94a3b8",
                font: { size: 9 },
                callback: function (v) { return v + "%"; },
              },
            },
            x: {
              grid: { display: false },
              ticks: { color: "#94a3b8", maxRotation: 40, font: { size: 9 } },
            },
          },
        },
      });
    }

    var feat = document.getElementById("chart-features");
    if (feat && feat.dataset.chartBound !== "1") {
      feat.dataset.chartBound = "1";
      new Chart(feat, {
        type: "doughnut",
        data: {
          labels: ["Cerradas", "Vivas", "Muertas"],
          datasets: [
            {
              data: [538, 104, 464],
              backgroundColor: [accent, accent2, "#f59e0b"],
              borderWidth: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: layoutTight,
          cutout: "58%",
          plugins: {
            legend: {
              position: "bottom",
              align: "center",
              labels: {
                color: "#eef2ff",
                padding: 8,
                font: { size: 10 },
                boxWidth: 10,
                usePointStyle: true,
              },
            },
          },
        },
      });
    }
  }

  tabInit(chartsProducto);
  socTable();
  chartsOperacion();
})();

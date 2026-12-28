(function () {
  "use strict";

  const params = new URLSearchParams(window.location.search);
  if (params.get("embed") === "1") {
    document.body.classList.add("embed-mode");
  }

  window.CalcUtils = {
    fmtCurrency: function (val, decimals) {
      const d = typeof decimals === "number" ? decimals : 0;
      if (!isFinite(val)) return "$0";
      const sign = val < 0 ? "-" : "";
      const abs = Math.abs(val);
      return sign + "$" + abs.toLocaleString("en-US", {
        minimumFractionDigits: d,
        maximumFractionDigits: d
      });
    },
    fmtNumber: function (val, decimals) {
      const d = typeof decimals === "number" ? decimals : 0;
      if (!isFinite(val)) return "0";
      return val.toLocaleString("en-US", {
        minimumFractionDigits: d,
        maximumFractionDigits: d
      });
    },
    fmtPercent: function (val, decimals) {
      const d = typeof decimals === "number" ? decimals : 1;
      if (!isFinite(val)) return "0.0%";
      return val.toFixed(d) + "%";
    },
    initEmbedButton: function (buttonId, statusId, title) {
      const btn = document.getElementById(buttonId);
      const status = document.getElementById(statusId);
      if (!btn) return;
      btn.addEventListener("click", function () {
        const cleanUrl = window.location.href.split("?")[0] + "?embed=1";
        const snippet = '<iframe src="' + cleanUrl + '" title="' + title + '" width="100%" height="780" style="border:1px solid #24324a;border-radius:12px;" loading="lazy"></iframe>';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(snippet).then(function () {
            if (status) status.textContent = "Embed iframe copied!";
            setTimeout(function () { if (status) status.textContent = ""; }, 3000);
          }).catch(function () {
            window.prompt("Copy this embed code:", snippet);
          });
        } else {
          window.prompt("Copy this embed code:", snippet);
        }
      });
    }
  };
})();

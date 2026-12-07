(function () {
  var currentScript = document.currentScript;
  var ORIGIN = currentScript && currentScript.src
    ? new URL(currentScript.src).origin
    : window.location.origin;

  function initWidgets() {
    var nodes = document.querySelectorAll("[data-inchi-widget]");
    nodes.forEach(function (node) {
      if (node.dataset.inchiMounted) return;
      node.dataset.inchiMounted = "1";
      var brand = node.getAttribute("data-brand") || "snitch";
      var category = node.getAttribute("data-category") || "shirt";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = "📏 Find my size with <strong>Inchi Tape</strong>";
      btn.style.cssText =
        "display:inline-flex;align-items:center;gap:6px;background:#F5C518;color:#20211E;border:1px solid #20211E;border-radius:999px;padding:8px 14px;font-family:system-ui,sans-serif;font-size:12px;font-weight:700;cursor:pointer;";
      btn.onclick = function () {
        openModal(brand, category, node);
      };
      node.appendChild(btn);
    });
  }

  function openModal(brand, category, targetNode) {
    var overlay = document.createElement("div");
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:999999;background:rgba(32,33,30,0.55);display:flex;align-items:center;justify-content:center;padding:16px;";

    var frameWrap = document.createElement("div");
    frameWrap.style.cssText =
      "position:relative;width:100%;max-width:440px;background:#F8F7F2;border-radius:24px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.28);";

    var close = document.createElement("button");
    close.type = "button";
    close.textContent = "✕";
    close.style.cssText =
      "position:absolute;top:12px;right:12px;z-index:2;width:30px;height:30px;border-radius:999px;border:none;background:#20211E;color:#fff;font-weight:700;cursor:pointer;";
    close.onclick = function () {
      document.body.removeChild(overlay);
    };

    var iframe = document.createElement("iframe");
    iframe.src =
      ORIGIN +
      "/widget?brand=" +
      encodeURIComponent(brand) +
      "&category=" +
      encodeURIComponent(category);
    iframe.style.cssText = "width:100%;height:520px;border:0;display:block;";
    iframe.title = "Inchi Tape Size Finder";

    function onMsg(ev) {
      if (ev.origin !== ORIGIN) return;
      if (ev.data && ev.data.type === "INCHI_SIZE_SELECTED") {
        targetNode.dispatchEvent(
          new CustomEvent("inchi:size", { detail: ev.data, bubbles: true })
        );
        var btn = targetNode.querySelector("button");
        if (btn)
          btn.innerHTML =
            "✓ Recommended: <strong>" +
            ev.data.size +
            "</strong> (" +
            ev.data.confidence +
            "% match)";
        window.removeEventListener("message", onMsg);
        if (overlay.parentNode) document.body.removeChild(overlay);
      }
    }
    window.addEventListener("message", onMsg);

    frameWrap.appendChild(close);
    frameWrap.appendChild(iframe);
    overlay.appendChild(frameWrap);
    overlay.onclick = function (e) {
      if (e.target === overlay) close.click();
    };
    document.body.appendChild(overlay);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWidgets);
  } else {
    initWidgets();
  }
})();

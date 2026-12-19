/* Zero-tracking bilingual language switcher (no cookies, no localStorage). */
(function () {
  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q === "zh" || q === "en") return q;
    var nav = (navigator.language || "").toLowerCase();
    return nav.indexOf("zh") === 0 ? "zh" : "en";
  }

  function applyLang(lang, updateUrl) {
    document.documentElement.setAttribute("data-active-lang", lang);
    document.documentElement.setAttribute("lang", lang === "zh" ? "zh-Hans" : "en");

    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === lang ? "true" : "false");
    }

    var links = document.querySelectorAll("a[data-internal]");
    for (var j = 0; j < links.length; j++) {
      var a = links[j];
      var base = a.getAttribute("data-base-href") || a.getAttribute("href");
      if (!a.getAttribute("data-base-href")) a.setAttribute("data-base-href", base);
      var clean = base.split("?")[0];
      a.setAttribute("href", clean + "?lang=" + lang);
    }

    if (updateUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    }
  }

  var initial = detectInitialLang();
  document.documentElement.setAttribute("data-active-lang", initial);
  document.documentElement.setAttribute("lang", initial === "zh" ? "zh-Hans" : "en");

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(initial, false);
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        applyLang(this.getAttribute("data-set-lang"), true);
      });
    }
  });
})();

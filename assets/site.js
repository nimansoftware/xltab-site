// XLTab site — theme, mobile navigation, and documentation filtering.
(function () {
  "use strict";

  var root = document.documentElement;
  var storageKey = "xltab-theme";
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;

  function storedTheme() {
    try { return window.localStorage.getItem(storageKey); } catch (e) { return null; }
  }
  function systemTheme() {
    return media && media.matches ? "light" : "dark";
  }
  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }
  function syncThemeMeta(theme) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f5f7fb" : "#0b0f17");
  }
  function syncThemeControl(control, theme) {
    var label = theme === "light" ? "Switch to dark theme" : "Switch to light theme";
    control.setAttribute("aria-label", label);
    control.setAttribute("title", label);
  }
  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      try { window.localStorage.setItem(storageKey, theme); } catch (e) {}
    }
    syncThemeMeta(theme);
    var control = document.querySelector("[data-theme-toggle]");
    if (control) syncThemeControl(control, theme);
  }

  if (!root.getAttribute("data-theme")) applyTheme(storedTheme() || systemTheme(), false);
  else syncThemeMeta(currentTheme());

  var navCta = document.querySelector(".nav-cta");
  if (navCta && !navCta.querySelector("[data-theme-toggle]")) {
    var themeToggle = document.createElement("button");
    themeToggle.type = "button";
    themeToggle.className = "theme-toggle";
    themeToggle.setAttribute("data-theme-toggle", "");
    themeToggle.innerHTML = '<svg class="theme-sun" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2M12 19.5v2M4.3 4.3l1.4 1.4M18.3 18.3l1.4 1.4M2.5 12h2M19.5 12h2M4.3 19.7l1.4-1.4M18.3 5.7l1.4-1.4"></path></svg><svg class="theme-moon" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.7 8.7 0 0 1 9.8 3.5a8.7 8.7 0 1 0 10.7 10.7z"></path></svg>';
    syncThemeControl(themeToggle, currentTheme());
    themeToggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "light" ? "dark" : "light", true);
    });
    navCta.insertBefore(themeToggle, navCta.querySelector(".nav-toggle"));
  }
  if (media && media.addEventListener) {
    media.addEventListener("change", function () {
      if (!storedTheme()) applyTheme(systemTheme(), false);
    });
  }

  var tog = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");
  if (tog && navLinks) {
    var setNav = function (open) {
      navLinks.classList.toggle("open", open);
      tog.setAttribute("aria-expanded", open ? "true" : "false");
    };

    tog.addEventListener("click", function () {
      setNav(!navLinks.classList.contains("open"));
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
  }

  // Copyable anchor links on doc article headings (premium docs convention).
  var article = document.querySelector(".doc-article");
  if (article) {
    Array.prototype.slice.call(article.querySelectorAll("h2[id]")).forEach(function (h) {
      var a = document.createElement("a");
      a.className = "anchor";
      a.href = "#" + h.id;
      a.setAttribute("aria-label", "Link to " + h.textContent);
      a.textContent = "#";
      h.appendChild(a);
    });
  }

  // Release notes: series navigation scroll-spy. The hard-coded highlight on
  // the first entry remains the no-JavaScript fallback; with JS the highlight
  // follows the series the visitor is actually reading.
  var releaseNav = document.querySelector(".release-nav");
  if (releaseNav) {
    var seriesPairs = Array.prototype.slice.call(releaseNav.querySelectorAll('a[href^="#v"]')).map(function (link) {
      var target = document.getElementById(link.getAttribute("href").slice(1));
      return target ? { link: link, entry: target } : null;
    }).filter(function (pair) { return pair !== null; });
    if (seriesPairs.length) {
      var spyScheduled = false;
      var keepPillVisible = function (link) {
        // Mobile layout turns the nav into a horizontally scrolling strip.
        // Adjust only its scrollLeft — never the page's vertical scroll.
        if (releaseNav.scrollWidth <= releaseNav.clientWidth + 1) return;
        var navRect = releaseNav.getBoundingClientRect();
        var linkRect = link.getBoundingClientRect();
        var pad = 12;
        if (linkRect.left < navRect.left + pad) {
          releaseNav.scrollLeft -= (navRect.left + pad) - linkRect.left;
        } else if (linkRect.right > navRect.right - pad) {
          releaseNav.scrollLeft += linkRect.right - (navRect.right - pad);
        }
      };
      var updateSpy = function () {
        spyScheduled = false;
        // Reading line just below the sticky header/nav: an entry becomes
        // active once its top crosses it, matching the anchor landing offset.
        var line = 160;
        var active = seriesPairs[0];
        for (var i = 0; i < seriesPairs.length; i++) {
          if (seriesPairs[i].entry.getBoundingClientRect().top <= line) active = seriesPairs[i];
          else break;
        }
        // Short trailing entries can never cross the reading line once the
        // page bottom is reached — settle on the final series instead of
        // leaving an earlier one highlighted while the visitor reads it.
        var doc = document.scrollingElement || document.documentElement;
        if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
          active = seriesPairs[seriesPairs.length - 1];
        }
        seriesPairs.forEach(function (pair) {
          var on = pair === active;
          pair.link.classList.toggle("current", on);
          if (on) pair.link.setAttribute("aria-current", "true");
          else pair.link.removeAttribute("aria-current");
        });
        keepPillVisible(active.link);
      };
      var scheduleSpy = function () {
        if (!spyScheduled) {
          spyScheduled = true;
          window.requestAnimationFrame(updateSpy);
        }
      };
      window.addEventListener("scroll", scheduleSpy, { passive: true });
      window.addEventListener("resize", scheduleSpy);
      updateSpy();
    }
  }

  var filter = document.querySelector("[data-doc-filter]");
  if (filter) {
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-doc-card]"));
    var empty = document.createElement("div");
    empty.className = "docs-empty";
    empty.hidden = true;
    empty.textContent = "No guides match that filter. Try a feature name such as search, combine, cleanup, or diff.";
    var index = document.querySelector(".docs-index");
    if (index) index.insertBefore(empty, index.firstChild);
    filter.addEventListener("input", function () {
      var q = filter.value.trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var hit = !q || (card.getAttribute("data-search") || "").indexOf(q) !== -1;
        card.hidden = !hit;
        if (hit) shown += 1;
      });
      empty.hidden = shown !== 0;
    });
  }
})();

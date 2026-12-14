/* Camp Abilities Brockport: display settings and the small-screen menu.
   The site works fully with JavaScript turned off; this file only adds conveniences. */
(function () {
  var root = document.documentElement;
  root.classList.remove("js-off");

  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  function setText(size) {
    if (size === "normal") { root.removeAttribute("data-text"); } else { root.setAttribute("data-text", size); }
    document.querySelectorAll("[data-text-size]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-text-size") === size));
    });
    save("ca-text", size);
  }
  function setContrast(on) {
    if (on) { root.setAttribute("data-contrast", "high"); } else { root.removeAttribute("data-contrast"); }
    var b = document.getElementById("contrast-toggle");
    if (b) { b.setAttribute("aria-pressed", String(on)); }
    save("ca-contrast", on ? "high" : "normal");
  }

  document.addEventListener("DOMContentLoaded", function () {
    setText(load("ca-text") || "normal");
    setContrast(load("ca-contrast") === "high");

    document.querySelectorAll("[data-text-size]").forEach(function (b) {
      b.addEventListener("click", function () { setText(b.getAttribute("data-text-size")); });
    });
    var c = document.getElementById("contrast-toggle");
    if (c) { c.addEventListener("click", function () { setContrast(c.getAttribute("aria-pressed") !== "true"); }); }

    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        nav.classList.toggle("is-open", !open);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
          toggle.setAttribute("aria-expanded", "false");
          nav.classList.remove("is-open");
          toggle.focus();
        }
      });
    }
  });
})();

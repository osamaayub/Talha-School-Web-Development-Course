/* Ember & Oak — shared interactions */

(function () {
  "use strict";

  /* Shared inline SVG icons (sprite is embedded in each page) */
  window.EO_ICON = {
    eye: '<svg class="icon" aria-hidden="true"><use href="#i-eye"/></svg>',
    eyeOff: '<svg class="icon" aria-hidden="true"><use href="#i-eye-off"/></svg>',
    heart: '<svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg>',
    heartFill: '<svg class="icon" aria-hidden="true"><use href="#i-heart-fill"/></svg>',
    search: '<svg class="icon" aria-hidden="true"><use href="#i-search"/></svg>',
    x: '<svg class="icon" aria-hidden="true"><use href="#i-x"/></svg>',
    arrowUp: '<svg class="icon" aria-hidden="true"><use href="#i-arrow-up"/></svg>',
    sun: '<svg class="icon" aria-hidden="true"><use href="#i-sun"/></svg>',
    moon: '<svg class="icon" aria-hidden="true"><use href="#i-moon"/></svg>'
  };
  var ICON = window.EO_ICON;

  /* ---------- Sticky header state ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var mobileMenu = document.querySelector(".mobile-menu");
  if (toggle && mobileMenu) {
    toggle.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        toggle.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Toast ---------- */
  var toastEl = null;
  function toast(message, type) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.className = "toast " + (type || "success");
    requestAnimationFrame(function () { toastEl.classList.add("show"); });
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2800);
  }
  window.showToast = toast;

  /* ---------- Menu filtering (chips + sidebar + search query) ---------- */
  var chips = document.querySelectorAll("[data-filter]");
  var cards = document.querySelectorAll("[data-category]");
  var vegToggle = document.getElementById("vegOnly");
  var spiceToggles = document.querySelectorAll("[data-spice-filter]");
  var priceRange = document.getElementById("priceRange");
  var priceOut = document.getElementById("priceOut");
  var searchNote = document.getElementById("searchNote");
  var searchQuery = searchNote
    ? (new URLSearchParams(window.location.search).get("q") || "")
    : "";

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function applyFilters() {
    if (!cards.length) return;
    var activeChip = document.querySelector(".chip.active");
    var catFilter = activeChip ? activeChip.getAttribute("data-filter") : "all";
    var vegOnly = vegToggle && vegToggle.checked;
    var activeSpices = Array.prototype.filter.call(spiceToggles, function (t) { return t.checked; })
      .map(function (t) { return t.getAttribute("data-spice-filter"); });
    var maxPrice = priceRange ? parseFloat(priceRange.value) : Infinity;
    var q = searchQuery.toLowerCase();

    var visible = 0;
    cards.forEach(function (card) {
      var show = true;
      if (catFilter !== "all" && card.getAttribute("data-category") !== catFilter) show = false;
      if (show && vegOnly && card.getAttribute("data-veg") !== "true") show = false;
      if (show && activeSpices.length) {
        var spice = card.getAttribute("data-spice") || "";
        show = !!(spice && spice.split(" ").some(function (s) { return activeSpices.indexOf(s) !== -1; }));
      }
      if (show && parseFloat(card.getAttribute("data-price") || "0") > maxPrice) show = false;
      if (show && q && (card.textContent || "").toLowerCase().indexOf(q) === -1) show = false;
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });

    var empty = document.querySelector(".menu-empty");
    if (empty) empty.style.display = visible ? "none" : "";

    var rc = document.getElementById("resultCount");
    if (rc) rc.textContent = visible + " dish" + (visible === 1 ? "" : "es");

    if (searchNote) {
      if (q) {
        searchNote.hidden = false;
        searchNote.innerHTML = "Showing <strong>" + visible + "</strong> result" +
          (visible === 1 ? "" : "s") + " for \u201c" + escapeHtml(searchQuery) +
          "\u201d &mdash; <a href=\"menu.html\">clear search</a>";
      } else {
        searchNote.hidden = true;
      }
    }
  }

  if (chips.length && cards.length) {
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        applyFilters();
      });
    });
  }
  if (vegToggle) vegToggle.addEventListener("change", applyFilters);
  spiceToggles.forEach(function (t) { t.addEventListener("change", applyFilters); });
  if (priceRange && priceOut) {
    priceRange.addEventListener("input", function () {
      priceOut.textContent = "$" + priceRange.value;
      applyFilters();
    });
  }
  applyFilters();

  /* ---------- Reset filters ---------- */
  var resetBtn = document.getElementById("resetFilters");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      chips.forEach(function (c, i) { c.classList.toggle("active", i === 0); });
      if (vegToggle) vegToggle.checked = false;
      spiceToggles.forEach(function (t) { t.checked = false; });
      if (priceRange) { priceRange.value = 70; priceOut.textContent = "$70"; }
      applyFilters();
    });
  }

  /* ---------- Favorite hearts ---------- */
  document.querySelectorAll(".dish-fav").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var liked = btn.classList.toggle("liked");
      btn.innerHTML = liked ? ICON.heartFill : ICON.heart;
      toast(liked ? "Added to favorites" : "Removed from favorites", liked ? "success" : "success");
    });
  });

  /* ---------- Add-to-cart buttons ---------- */
  var cartCount = document.getElementById("cartCount");
  var count = 0;
  document.querySelectorAll(".add-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      count++;
      if (cartCount) {
        cartCount.textContent = count;
        cartCount.classList.remove("hidden");
      }
      toast("Added to your order");
    });
  });

  /* ---------- Password visibility toggle ---------- */
  document.querySelectorAll(".pw-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var input = btn.parentElement.querySelector("input");
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.innerHTML = show ? ICON.eyeOff : ICON.eye;
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  });

  /* ---------- Form validation ---------- */
  function setError(input, message) {
    var group = input.closest(".form-group") || input.closest(".pw-wrap");
    var errorEl = group && group.parentElement.querySelector(".error-msg");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add("show");
    }
    input.classList.add("invalid");
  }
  function clearError(input) {
    var group = input.closest(".form-group") || input.closest(".pw-wrap");
    var errorEl = group && group.parentElement.querySelector(".error-msg");
    if (errorEl) errorEl.classList.remove("show");
    input.classList.remove("invalid");
  }
  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  document.querySelectorAll("form[data-validate]").forEach(function (form) {
    form.setAttribute("novalidate", "");
    var inputs = form.querySelectorAll("input[data-required], select[data-required], textarea[data-required]");

    inputs.forEach(function (input) {
      input.addEventListener("blur", function () { validateField(input); });
      input.addEventListener("input", function () {
        if (input.classList.contains("invalid")) validateField(input);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      inputs.forEach(function (input) {
        if (!validateField(input)) valid = false;
      });
      if (!valid) {
        toast("Please fix the highlighted fields", "error");
        var firstInvalid = form.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var successMsg = form.getAttribute("data-success") || "Form submitted successfully!";
      toast(successMsg, "success");

      var redirect = form.getAttribute("data-redirect");
      if (redirect) {
        setTimeout(function () { window.location.href = redirect; }, 900);
      } else {
        form.reset();
      }
    });
  });

  function validateField(input) {
    var value = (input.value || "").trim();
    var type = input.getAttribute("data-type") || input.type;
    var label = (input.getAttribute("aria-label") || input.name || "This field").replace(/_/g, " ");

    if (!value) { setError(input, label.charAt(0).toUpperCase() + label.slice(1) + " is required"); return false; }
    if (type === "email" && !isEmail(value)) { setError(input, "Please enter a valid email address"); return false; }
    if (type === "password") {
      if (value.length < 8) { setError(input, "Password must be at least 8 characters"); return false; }
    }
    if (input.name === "confirm_password" || input.name === "confirmPassword") {
      var pw = input.closest("form").querySelector('input[name="password"]');
      if (pw && pw.value !== value) { setError(input, "Passwords do not match"); return false; }
    }
    if (input.minLength && value.length < parseInt(input.minLength, 10)) {
      setError(input, "Must be at least " + input.minLength + " characters"); return false;
    }
    clearError(input);
    return true;
  }

  /* ---------- Auth: prefill demo / remember me ---------- */
  var remember = document.getElementById("rememberMe");
  var emailInput = document.querySelector('input[name="email"], input[type="email"]');
  if (remember && emailInput) {
    var saved = localStorage.getItem("eo_email");
    if (saved) { emailInput.value = saved; remember.checked = true; }
    var loginForm = emailInput.closest("form");
    if (loginForm) {
      loginForm.addEventListener("submit", function () {
        if (!remember.checked) return;
        setTimeout(function () {
          if (!loginForm.querySelector(".invalid")) {
            localStorage.setItem("eo_email", emailInput.value);
          }
        }, 0);
      });
    }
  }
})();

/* ---------- Password strength meter (register page) ---------- */
(function () {
  var pw = document.getElementById("reg-password");
  var meter = document.getElementById("pwMeter");
  if (!pw || !meter) return;
  var fill = meter.querySelector(".fill");
  var label = meter.querySelector(".label");

  pw.addEventListener("input", function () {
    var v = pw.value;
    var score = 0;
    if (v.length >= 8) score++;
    if (v.length >= 12) score++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) score++;
    if (/\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;

    var levels = [
      { cls: "", text: "" },
      { cls: "weak", text: "Weak" },
      { cls: "fair", text: "Fair" },
      { cls: "good", text: "Good" },
      { cls: "strong", text: "Strong" }
    ];
    var lvl = levels[Math.min(score, 4)];
    fill.style.width = (score / 4 * 100) + "%";
    meter.className = "pw-meter " + lvl.cls;
    label.textContent = v ? lvl.text : "";
  });
})();

/* ---------- Back to top button ---------- */
(function () {
  var btn = document.createElement("button");
  btn.className = "to-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = EO_ICON.arrowUp;
  document.body.appendChild(btn);
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", function () {
    btn.classList.toggle("show", window.scrollY > 600);
  }, { passive: true });
})();

/* ---------- Footer year ---------- */
(function () {
  var year = new Date().getFullYear();
  document.querySelectorAll(".footer-bottom span").forEach(function (el) {
    el.innerHTML = el.innerHTML.replace(/\b20\d{2}\b/, year);
  });
})();

/* ---------- Expanding navbar search ---------- */
(function () {
  var navSearch = document.getElementById("navSearch");
  if (!navSearch) return;
  var toggle = navSearch.querySelector(".search-toggle");
  var input = navSearch.querySelector("input[type=search]");

  function setOpen(open) {
    navSearch.classList.toggle("open", open);
    toggle.innerHTML = open ? EO_ICON.x : EO_ICON.search;
    toggle.setAttribute("aria-expanded", String(open));
    if (open && input) input.focus();
  }

  toggle.addEventListener("click", function () {
    setOpen(!navSearch.classList.contains("open"));
  });
  document.addEventListener("click", function (e) {
    if (!navSearch.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
})();

/* ---------- Interactive map (contact page) ---------- */
(function () {
  var el = document.getElementById("map");
  if (!el || typeof L === "undefined") return;

  // Downtown Portland — replace with real restaurant coordinates when known
  var LAT = 45.5231, LNG = -122.6765;

  var map = L.map(el, {
    scrollWheelZoom: false,
    attributionControl: true
  }).setView([LAT, LNG], 15);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: "abcd",
    maxZoom: 19
  }).addTo(map);

  var pinIcon = L.divIcon({
    className: "eo-pin",
    html: '<div class="pin-inner"><svg class="icon" aria-hidden="true"><use href="#i-flame"/></svg></div>',
    iconSize: [44, 44],
    iconAnchor: [22, 44]
  });

  L.marker([LAT, LNG], { icon: pinIcon })
    .addTo(map)
    .bindPopup(
      '<div class="map-popup"><strong>Ember &amp; Oak</strong>' +
      '<span>128 Hearth Lane, Portland, OR</span></div>',
      { closeButton: false, offset: [0, -8] }
    )
    .openPopup();

  // Reveal fix: Leaflet needs a repaint after scroll-reveal animation
  setTimeout(function () { map.invalidateSize(); }, 400);
})();

/* ---------- Dark / light theme toggle ---------- */
(function () {
  var btn = document.getElementById("themeToggle");
  var root = document.documentElement;
  if (!btn) return;

  function isDark() { return root.getAttribute("data-theme") === "dark"; }
  function paint() {
    var ico = btn.querySelector(".tt-ico");
    var html = isDark() ? EO_ICON.sun : EO_ICON.moon;
    if (ico) ico.innerHTML = html; else btn.innerHTML = html;
    var lbl = btn.querySelector(".theme-label");
    if (lbl) lbl.textContent = isDark() ? "Light" : "Dark";
  }
  paint();

  btn.addEventListener("click", function () {
    var dark = !isDark();
    if (dark) root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    try { localStorage.setItem("eo-theme", dark ? "dark" : "light"); } catch (e) {}
    paint();
    if (typeof L !== "undefined" && document.getElementById("map")) {
      setTimeout(function () { document.getElementById("map") && window.dispatchEvent(new Event("resize")); }, 60);
    }
  });
})();

/* ---------- Message character counter (contact page) ---------- */
(function () {
  var ta = document.getElementById("c-msg");
  var cc = document.getElementById("charCount");
  if (!ta || !cc) return;
  ta.addEventListener("input", function () { cc.textContent = ta.value.length; });
})();

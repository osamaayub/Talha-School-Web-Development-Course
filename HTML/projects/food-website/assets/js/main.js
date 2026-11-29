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
    function setMenu(open) {
      if (open && header) {
        mobileMenu.style.setProperty("--menu-top", Math.max(0, header.getBoundingClientRect().bottom) + "px");
      }
      mobileMenu.classList.toggle("open", open);
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.documentElement.style.overflow = open ? "hidden" : "";
    }
    toggle.addEventListener("click", function () {
      setMenu(!mobileMenu.classList.contains("open"));
    });
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileMenu.classList.contains("open")) setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && mobileMenu.classList.contains("open")) setMenu(false);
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
      var priceTxt = card.querySelector(".dish-price");
      var price = priceTxt ? parseFloat(priceTxt.textContent.replace(/[^0-9.]/g, "")) : parseFloat(card.getAttribute("data-price") || "0");
      if (show && price > maxPrice) show = false;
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
      btn.setAttribute("aria-pressed", String(liked));
      toast(liked ? "Added to favorites" : "Removed from favorites", liked ? "success" : "success");
    });
  });

  /* ---------- Shopping cart (persistent drawer) ---------- */
  (function () {
    var KEY = "eo-cart";
    var cartBtn = document.querySelector('.icon-btn[aria-label="Cart"]');
    var cartCount = document.getElementById("cartCount");
    if (!cartBtn && !cartCount) return;

    var ICON_MINUS = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" x2="19" y1="12" y2="12"/></svg>';
    var ICON_PLUS = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/></svg>';
    var ICON_TRASH = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
    var ICON_BAG = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
    var ICON_X = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

    function load() {
      try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
    }
    function save() {
      try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
    }
    var cart = load();

    var overlay = document.createElement("div");
    overlay.className = "cart-overlay";
    var drawer = document.createElement("aside");
    drawer.className = "cart-drawer";
    drawer.setAttribute("aria-label", "Your order");
    drawer.innerHTML =
      '<div class="cart-head">' +
        '<h3>Your Order <span class="cart-head-count"></span></h3>' +
        '<button class="cart-close" aria-label="Close cart">' + ICON_X + "</button>" +
      "</div>" +
      '<div class="cart-items"></div>' +
      '<div class="cart-empty">' + ICON_BAG +
        "<p><strong>Your cart is empty</strong></p>" +
        '<p class="cart-empty-sub">Add dishes from the menu to get started.</p>' +
        '<button class="btn btn-outline cart-empty-btn">Browse the menu</button>' +
      "</div>" +
      '<div class="cart-foot">' +
        '<div class="cart-subtotal"><span>Subtotal</span><strong class="cart-total">$0</strong></div>' +
        '<button class="btn btn-primary btn-block cart-checkout">Checkout ' + ICON.arrowUp.replace("i-arrow-up", "i-arrow-right") + "</button>" +
        '<p class="cart-note">Pickup &amp; delivery available · prices in USD</p>' +
      "</div>";
    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    var itemsEl = drawer.querySelector(".cart-items");
    var emptyEl = drawer.querySelector(".cart-empty");
    var footEl = drawer.querySelector(".cart-foot");
    var headCount = drawer.querySelector(".cart-head-count");
    var totalEl = drawer.querySelector(".cart-total");

    function money(n) { return "$" + (n % 1 ? n.toFixed(2) : n); }
    function qty() { return cart.reduce(function (s, i) { return s + i.qty; }, 0); }

    function render() {
      var n = qty();
      if (cartCount) {
        cartCount.textContent = n;
        cartCount.classList.toggle("hidden", n === 0);
      }
      headCount.textContent = n ? "(" + n + ")" : "";
      emptyEl.classList.toggle("show", cart.length === 0);
      footEl.classList.toggle("show", cart.length > 0);
      itemsEl.innerHTML = cart.map(function (item, i) {
        return '<div class="cart-item">' +
          '<span class="cart-emoji">' + item.emoji + "</span>" +
          '<div class="cart-item-info"><strong>' + escapeHtml(String(item.name)) + "</strong>" +
          '<span class="cart-item-price">' + money(item.price) + " each</span></div>" +
          '<div class="cart-qty">' +
            '<button data-i="' + i + '" data-act="dec" aria-label="Decrease">' + ICON_MINUS + "</button>" +
            "<span>" + item.qty + "</span>" +
            '<button data-i="' + i + '" data-act="inc" aria-label="Increase">' + ICON_PLUS + "</button>" +
          "</div>" +
          '<span class="cart-line">' + money(item.price * item.qty) + "</span>" +
          '<button class="cart-remove" data-i="' + i + '" aria-label="Remove">' + ICON_TRASH + "</button>" +
        "</div>";
      }).join("");
      totalEl.textContent = money(cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0));
    }

    function openCart() {
      drawer.classList.add("open");
      overlay.classList.add("open");
      document.documentElement.style.overflow = "hidden";
    }
    function closeCart() {
      drawer.classList.remove("open");
      overlay.classList.remove("open");
      document.documentElement.style.overflow = "";
    }

    if (cartBtn) cartBtn.addEventListener("click", openCart);
    drawer.querySelector(".cart-close").addEventListener("click", closeCart);
    overlay.addEventListener("click", closeCart);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) closeCart();
    });
    drawer.querySelector(".cart-empty-btn").addEventListener("click", function () {
      closeCart();
      window.location.href = "menu.html";
    });
    drawer.querySelector(".cart-checkout").addEventListener("click", function () {
      if (!cart.length) return;
      cart = [];
      save();
      render();
      closeCart();
      toast("Order placed! We'll have it ready shortly.", "success");
    });

    itemsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-i]");
      if (!btn) return;
      var i = +btn.dataset.i;
      var item = cart[i];
      if (!item) return;
      if (btn.dataset.act === "inc") item.qty++;
      else if (btn.dataset.act === "dec") item.qty--;
      else if (btn.classList.contains("cart-remove")) { cart.splice(i, 1); }
      if (item && item.qty <= 0) cart.splice(i, 1);
      save();
      render();
    });

    document.querySelectorAll(".add-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var card = btn.closest(".dish-card") || btn.closest(".hero-card") || btn.parentElement;
        var nameEl = card.querySelector("h3");
        var priceEl = card.querySelector(".dish-price");
        var mediaEl = card.querySelector(".dish-media, .dish-emoji");
        var name = nameEl ? nameEl.textContent.trim() : "Dish";
        var price = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, "")) || 0 : 0;
        var emoji = mediaEl ? mediaEl.textContent.trim().slice(0, 4) : "🍽️";
        var found = cart.find(function (i) { return i.name === name; });
        if (found) found.qty++;
        else cart.push({ name: name, price: price, emoji: emoji, qty: 1 });
        save();
        render();
        toast(name + " added to your order", "success");
      });
    });

    render();
  })();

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
  /* Find the error message that belongs to THIS field (it used to pick
     the first .error-msg in the form, so errors showed under the wrong input) */
  function errorFor(input) {
    var group = input.closest(".form-group, .check-group, .pw-wrap");
    return group ? group.querySelector(".error-msg") : null;
  }
  function setError(input, message) {
    var errorEl = errorFor(input);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add("show");
      if (errorEl.id) input.setAttribute("aria-describedby", errorEl.id);
    }
    input.classList.add("invalid");
    input.setAttribute("aria-invalid", "true");
  }
  function clearError(input) {
    var errorEl = errorFor(input);
    if (errorEl) errorEl.classList.remove("show");
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
  }
  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  document.querySelectorAll("form[data-validate]").forEach(function (form) {
    form.setAttribute("novalidate", "");
    var inputs = form.querySelectorAll("input[data-required], select[data-required], textarea[data-required]");

    inputs.forEach(function (input, idx) {
      var err = errorFor(input);
      if (err && !err.id) err.id = (input.id || input.name || "field" + idx) + "-error";
      if (err) err.setAttribute("aria-live", "polite");
      if (input.type === "checkbox") {
        input.addEventListener("change", function () { validateField(input); });
        return;
      }
      input.addEventListener("blur", function () { if (input.value) validateField(input); });
      input.addEventListener("input", function () {
        if (input.classList.contains("invalid")) validateField(input);
        /* changing the password re-checks the confirm field */
        if (input.name === "password") {
          var c = form.querySelector('input[name="confirm_password"]');
          if (c && c.value) validateField(c);
        }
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

      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.classList.add("is-loading"); }
      var redirect = form.getAttribute("data-redirect");
      if (redirect) {
        setTimeout(function () { window.location.href = redirect; }, 900);
      } else {
        form.reset();
        if (submitBtn) setTimeout(function () { submitBtn.disabled = false; submitBtn.classList.remove("is-loading"); }, 600);
      }
    });
  });

  function validateField(input) {
    if (input.type === "checkbox") {
      if (!input.checked) { setError(input, input.getAttribute("data-msg") || "Please tick this box to continue"); return false; }
      clearError(input); return true;
    }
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

  el.innerHTML = "";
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

/* ---------- Contact page: tabs, open status, today, guests, date ---------- */
(function () {
  var tabs = document.querySelectorAll(".ct-tab");
  if (tabs.length) {
    function show(id) {
      tabs.forEach(function (t) {
        var on = t.getAttribute("aria-controls") === id;
        t.classList.toggle("active", on);
        t.setAttribute("aria-selected", String(on));
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
    }
    tabs.forEach(function (t) {
      t.addEventListener("click", function () { show(t.getAttribute("aria-controls")); });
    });
    var ev = document.getElementById("eventsTabBtn");
    if (ev) ev.addEventListener("click", function () {
      show("panel-msg");
      var msg = document.getElementById("c-msg");
      if (msg && !msg.value) msg.value = "Hi, I'd like to ask about a private event for ";
      document.querySelector(".ct-form").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    if (location.hash === "#message") show("panel-msg");
  }

  /* Open / closed status in the restaurant's own time zone (Portland) */
  var status = document.getElementById("openStatus");
  var hoursList = document.getElementById("hoursList");
  var HOURS = { 0: [16, 21], 1: null, 2: [17, 22], 3: [17, 22], 4: [17, 22], 5: [17, 23], 6: [17, 23] };
  function fmt(h) { return (h > 12 ? h - 12 : h) + (h >= 12 ? "pm" : "am"); }
  var now;
  try {
    var p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    var get = function (t) { return (p.find(function (x) { return x.type === t; }) || {}).value; };
    var dayIdx = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    now = { day: dayIdx, hour: (parseInt(get("hour"), 10) % 24) + parseInt(get("minute"), 10) / 60 };
  } catch (e) { var d = new Date(); now = { day: d.getDay(), hour: d.getHours() + d.getMinutes() / 60 }; }

  if (hoursList) {
    hoursList.querySelectorAll("li").forEach(function (li) {
      if (li.getAttribute("data-days").split(",").indexOf(String(now.day)) !== -1) li.classList.add("today");
    });
  }
  if (status) {
    var today = HOURS[now.day];
    var txt, cls;
    if (today && now.hour >= today[0] && now.hour < today[1]) {
      cls = "open"; txt = "<b>Open now</b><span>· until " + fmt(today[1]) + "</span>";
    } else {
      cls = "closed";
      if (today && now.hour < today[0]) { txt = "<b>Closed now</b><span>· opens today at " + fmt(today[0]) + "</span>"; }
      else {
        var n = 1, next;
        while (n < 8 && !(next = HOURS[(now.day + n) % 7])) n++;
        var names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        txt = "<b>Closed now</b><span>· opens " + (n === 1 ? "tomorrow" : names[(now.day + n) % 7]) + " at " + fmt(next[0]) + "</span>";
      }
    }
    status.classList.add(cls);
    status.innerHTML = "<i></i>" + txt;
  }

  /* Guests stepper */
  document.querySelectorAll(".ct-stepper").forEach(function (st) {
    var input = st.querySelector("input");
    st.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = (parseInt(input.value, 10) || 1) + parseInt(b.getAttribute("data-step"), 10);
        input.value = Math.max(+input.min || 1, Math.min(+input.max || 8, v));
      });
    });
  });

  /* Booking date: no past dates, default to today */
  var date = document.getElementById("b-date");
  if (date) {
    var t = new Date(), iso = new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    date.min = iso;
  }
})();

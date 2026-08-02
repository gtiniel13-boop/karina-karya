// KIRANA KARYA — interactions
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  // ===== Blokir zoom & drag =====

  // Blokir pinch-zoom (2 jari) di HP — scroll 1 jari tetap berfungsi
  document.addEventListener("touchmove", function (e) {
    if (e.touches.length > 1) e.preventDefault();
  }, { passive: false });

  // Blokir zoom mouse (Ctrl + scroll)
  window.addEventListener("wheel", function (e) {
    if (e.ctrlKey) e.preventDefault();
  }, { passive: false });

  // Blokir zoom keyboard (Ctrl + / - / 0 / =)
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && ["+", "=", "-", "_", "0"].indexOf(e.key) !== -1) {
      e.preventDefault();
    }
  });

  // Blokir drag gambar/element oleh mouse
  document.addEventListener("dragstart", function (e) {
    e.preventDefault();
  });

  // Blokir seleksi-seret & klik-dua-kali agar tidak "menggeser" halaman
  document.addEventListener("mousedown", function (e) {
    var tag = e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.detail >= 2) e.preventDefault();
  });

  var nav = document.getElementById("nav");
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");

  function onScroll() {
    if (window.scrollY > 40) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var revealEls = document.querySelectorAll(".section-head, .about-grid, .products-grid, .stats-grid, .feature-grid, .testi-grid, .gallery, .cta-blob");
  revealEls.forEach(function (el) {
    el.classList.add("reveal");
  });

  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var duration = 1600;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll(".stat-num[data-count]");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute("data-count"); });
  }

  var form = document.getElementById("contactForm");
  var formStatus = document.querySelector(".form-status");

  function setStatus(msg, type) {
    if (!formStatus) return;
    formStatus.textContent = msg;
    formStatus.className = "form-status" + (type ? " " + type : "");
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var btn = form.querySelector(".btn");
      var original = btn.textContent;

      var payload = {};
      new FormData(form).forEach(function (value, key) {
        payload[key] = value;
      });

      btn.disabled = true;
      btn.textContent = "Mengirim...";
      setStatus("", "");

      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json().catch(function () {
            return { ok: false, message: "Respon tidak valid." };
          }).then(function (data) {
            return { ok: res.ok, data: data };
          });
        })
        .then(function (r) {
          if (r.ok) {
            setStatus("Terima kasih! Pesan berhasil dikirim ke email kami.", "ok");
            btn.textContent = "Pesan Terkirim ✓";
            form.reset();
          } else {
            setStatus(r.data.message || "Gagal mengirim. Coba lagi.", "err");
            btn.textContent = "Coba Lagi";
          }
        })
        .catch(function () {
          setStatus("Gagal terhubung ke server. Coba lagi.", "err");
          btn.textContent = "Coba Lagi";
        })
        .then(function () {
          setTimeout(function () {
            btn.disabled = false;
            btn.textContent = original;
          }, 3500);
        });
    });
  }
})();

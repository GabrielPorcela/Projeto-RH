(function () {
  "use strict";

  /* ---------------- Header on scroll ---------------- */
  var header = document.querySelector(".site-header");
  var onScrollHeader = function () {
    if (window.scrollY > 12) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---------------- Mobile nav ---------------- */
  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------------- Live coverage bar (hero signature) ----------------
     Segments represent the three shifts a portaria/vigilância operation
     actually runs (00h-08h / 08h-16h / 16h-24h). The active segment and
     the clock reflect the visitor's real local time — a small, honest
     way of showing "cobertura contínua" instead of just claiming it. */
  var clockEl = document.querySelector("[data-live-clock]");
  var segments = document.querySelectorAll(".coverage-bar .seg");

  function updateCoverage() {
    var now = new Date();
    var h = now.getHours();
    var shiftIndex = h < 8 ? 0 : h < 16 ? 1 : 2;

    segments.forEach(function (seg, i) {
      seg.classList.toggle("is-now", i === shiftIndex);
    });

    if (clockEl) {
      var hh = String(now.getHours()).padStart(2, "0");
      var mm = String(now.getMinutes()).padStart(2, "0");
      clockEl.textContent = hh + ":" + mm;
    }
  }
  updateCoverage();
  setInterval(updateCoverage, 30000);

  /* ---------------- Scroll reveal ---------------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------------- Testimonial slider ---------------- */
  var track = document.querySelector(".depo-track");
  var prevBtn = document.querySelector("[data-depo-prev]");
  var nextBtn = document.querySelector("[data-depo-next]");
  if (track && prevBtn && nextBtn) {
    var scrollByCard = function (dir) {
      var card = track.querySelector(".depo-card");
      if (!card) return;
      var gap = parseFloat(getComputedStyle(track).gap) || 24;
      var amount = card.getBoundingClientRect().width + gap;
      track.scrollBy({ left: dir * amount, behavior: "smooth" });
    };
    prevBtn.addEventListener("click", function () { scrollByCard(-1); });
    nextBtn.addEventListener("click", function () { scrollByCard(1); });
  }

  /* ---------------- FAQ accordion ---------------- */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    btn.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");
      faqItems.forEach(function (other) {
        other.classList.remove("is-open");
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  /* ---------------- Contact form ---------------- */
  var form = document.querySelector("[data-quote-form]");
  var formMsg = document.querySelector("[data-form-msg]");

  function whatsappNumber() {
    return "5551999999999"; // TODO: substituir pelo número real da DAM
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.querySelector("#nome").value.trim();
      var company = form.querySelector("#empresa").value.trim();
      var phone = form.querySelector("#telefone").value.trim();
      var service = form.querySelector("#servico");
      var serviceLabel = service.options[service.selectedIndex].text;
      var message = form.querySelector("#mensagem").value.trim();

      if (!name || !phone || service.value === "") {
        formMsg.textContent = "Preencha nome, telefone e o serviço de interesse.";
        formMsg.classList.remove("ok");
        formMsg.classList.add("is-visible");
        return;
      }

      var text =
        "Olá, DAM! Meu nome é " + name +
        (company ? " (" + company + ")" : "") +
        ". Tenho interesse em: " + serviceLabel + "." +
        (message ? " Detalhes: " + message : "") +
        " Telefone para contato: " + phone + ".";

      var url = "https://wa.me/" + whatsappNumber() + "?text=" + encodeURIComponent(text);

      formMsg.textContent = "Solicitação pronta — redirecionando para o WhatsApp da DAM…";
      formMsg.classList.add("ok", "is-visible");

      window.open(url, "_blank", "noopener");
      form.reset();
    });
  }

  /* ---------------- Footer year ---------------- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

// A-Plan Insurance Brokers — sample concept interactions.
// Reveal-on-scroll for the editorial sections, plus the concept form handler.
(function () {
  var items = document.querySelectorAll(".craft, .steps li, .story-media, .people-row figure");
  if ("IntersectionObserver" in window) {
    items.forEach(function (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(14px)";
      el.style.transition = "opacity .6s ease, transform .6s ease";
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "none";
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  // The concept form never sends: it explains and points to the phone number.
  var form = document.getElementById("consultForm");
  var status = document.getElementById("formStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "Thank you — this sample form does not send. Please call A-Plan on +254 20 3742624 and your consultation will be arranged from there.";
  });
})();

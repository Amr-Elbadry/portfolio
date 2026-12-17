/* ============================================================
   عمرو خالد — portfolio
   قائمة الموبايل + ظل الهيدر + ظهور الأقسام + نسخ الإيميل
   ============================================================ */
(function () {
  "use strict";

  var EMAIL = "amrkelbadry000@gmail.com";

  /* ---------- قائمة الموبايل ---------- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        burger.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- ظل الهيدر ---------- */
  var topbar = document.getElementById("topbar");
  if (topbar) {
    var onScroll = function () {
      topbar.classList.toggle("is-scrolled", window.scrollY > 6);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- ظهور العناصر ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });
    items.forEach(function (item, i) {
      item.style.transitionDelay = Math.min(i * 70, 280) + "ms";
      observer.observe(item);
    });
  } else {
    items.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* ---------- نسخ الإيميل ---------- */
  var toast = document.getElementById("toast");
  var toastText = document.getElementById("toastText");
  var copyBtn = document.getElementById("copyEmail");
  var toastTimer;

  function showToast(message) {
    if (!toast) return;
    toastText.textContent = message;
    toast.hidden = false;
    toast.style.animation = "none";
    void toast.offsetWidth;
    toast.style.animation = "";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2400);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var done = function () { showToast("تم نسخ الإيميل"); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(done).catch(function () {
          showToast("انسخه يدويًا: " + EMAIL);
        });
        return;
      }
      var temp = document.createElement("input");
      temp.value = EMAIL;
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand("copy");
        done();
      } catch (err) {
        showToast("انسخه يدويًا: " + EMAIL);
      }
      temp.remove();
    });
  }

  /* ---------- سنة الفوتر ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

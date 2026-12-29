(function () {
  var root = document.documentElement;
  var header = document.querySelector(".site-header");
  var themeBtn = document.getElementById("theme-toggle");
  var themeStatus = document.getElementById("theme-status");
  var menuBtn = document.getElementById("menu-toggle");
  var drawer = document.getElementById("mobile-menu");
  var drawerClose = document.getElementById("mobile-menu-close");
  var lightbox = document.getElementById("image-lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxClose = document.getElementById("lightbox-close");
  var lastFocusedBeforeModal = null;

  requestAnimationFrame(function () {
    root.classList.add("theme-ready");
  });

  /* Sticky header scroll border */
  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  /* Theme toggle + OS preference sync */
  function syncThemeButton(theme) {
    if (!themeBtn) return;
    var isDark = theme === "dark";
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    syncThemeButton(theme);
    if (persist) {
      try {
        localStorage.setItem("theme", theme);
      } catch (e) {}
    }
    if (themeStatus && persist) {
      themeStatus.textContent =
        theme === "dark" ? "Dark mode enabled." : "Light mode enabled.";
    }
  }

  syncThemeButton(root.getAttribute("data-theme") || "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark", true);
    });
  }

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystemChange = function (ev) {
      try {
        if (!localStorage.getItem("theme")) {
          applyTheme(ev.matches ? "dark" : "light", false);
        }
      } catch (e) {}
    };
    if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
  }

  /* Accessible mobile drawer */
  function setMenuOpen(open) {
    if (!drawer || !menuBtn) return;
    drawer.hidden = !open;
    document.body.classList.toggle("nav-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    if (open) {
      var firstLink = drawer.querySelector("a, button");
      if (firstLink) firstLink.focus();
    } else {
      menuBtn.focus();
    }
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      setMenuOpen(drawer.hidden);
    });

    if (drawerClose) {
      drawerClose.addEventListener("click", function () {
        setMenuOpen(false);
      });
    }

    drawer.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !drawer.hidden) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 767 && !drawer.hidden) {
        drawer.hidden = true;
        document.body.classList.remove("nav-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Accurate scroll-spy across anchored homepage sections including Contact */
  var spyLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav-links a[href^="#"], .header-contact-link[href^="#"]')
  );
  if (spyLinks.length) {
    var tracked = spyLinks
      .map(function (link) {
        var id = link.getAttribute("href").slice(1);
        var el = document.getElementById(id);
        return el ? { id: id, link: link, el: el } : null;
      })
      .filter(Boolean);

    var forcedTargetId = null;
    var forcedClearTimer = null;

    function setActiveLink(activeId) {
      tracked.forEach(function (item) {
        if (item.id === activeId) {
          item.link.setAttribute("aria-current", "location");
        } else {
          item.link.removeAttribute("aria-current");
        }
      });
    }

    function computeActiveId() {
      if (!tracked.length) return null;
      if (forcedTargetId) return forcedTargetId;

      var headerHeight = header ? header.getBoundingClientRect().height : 70;
      var activationY = headerHeight + Math.min(130, Math.round(window.innerHeight * 0.2));
      var nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

      if (nearBottom) {
        return tracked[tracked.length - 1].id;
      }

      var activeId = null;
      for (var i = 0; i < tracked.length; i++) {
        var rect = tracked[i].el.getBoundingClientRect();
        if (rect.top <= activationY) {
          activeId = tracked[i].id;
        }
      }
      return activeId;
    }

    var rafPending = false;
    function scheduleSpyUpdate() {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(function () {
        rafPending = false;
        setActiveLink(computeActiveId());
      });
    }

    tracked.forEach(function (item) {
      item.link.addEventListener("click", function () {
        forcedTargetId = item.id;
        setActiveLink(item.id);
        clearTimeout(forcedClearTimer);
        forcedClearTimer = setTimeout(function () {
          forcedTargetId = null;
          setActiveLink(computeActiveId());
        }, 900);
      });
    });

    window.addEventListener("scroll", scheduleSpyUpdate, { passive: true });
    window.addEventListener("resize", scheduleSpyUpdate, { passive: true });
    window.addEventListener("hashchange", function () {
      var hashId = window.location.hash ? window.location.hash.slice(1) : "";
      if (tracked.some(function (t) { return t.id === hashId; })) {
        forcedTargetId = hashId;
        setActiveLink(hashId);
        clearTimeout(forcedClearTimer);
        forcedClearTimer = setTimeout(function () {
          forcedTargetId = null;
          setActiveLink(computeActiveId());
        }, 700);
      } else {
        forcedTargetId = null;
        scheduleSpyUpdate();
      }
    });
    window.addEventListener("scrollend", function () {
      forcedTargetId = null;
      setActiveLink(computeActiveId());
    });
    window.addEventListener("load", scheduleSpyUpdate);
    setActiveLink(computeActiveId());
  }

  /* Email copy button with accessible status */
  var copyBtn = document.getElementById("copy-email-btn");
  var copyStatus = document.getElementById("copy-email-status");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email") || "rishi2006h@gmail.com";
      var labelSpan = copyBtn.querySelector("[data-copy-label]");
      function showCopied() {
        if (labelSpan) labelSpan.textContent = "Email copied";
        if (copyStatus) copyStatus.textContent = "Email copied to clipboard.";
        setTimeout(function () {
          if (labelSpan) labelSpan.textContent = "Copy email";
        }, 2500);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied).catch(showCopied);
      } else {
        var temp = document.createElement("textarea");
        temp.value = email;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand("copy");
        } catch (e) {}
        document.body.removeChild(temp);
        showCopied();
      }
    });
  }

  /* Accessible Image Viewer Dialog */
  if (lightbox && lightboxImg && lightboxCaption) {
    document.addEventListener("click", function (ev) {
      var trigger = ev.target.closest("[data-lightbox-src]");
      if (!trigger) return;
      lastFocusedBeforeModal = trigger;
      lightboxImg.src = trigger.getAttribute("data-lightbox-src");
      lightboxImg.alt = trigger.getAttribute("data-lightbox-alt") || "";
      lightboxCaption.textContent = trigger.getAttribute("data-lightbox-caption") || "";
      document.body.classList.add("modal-open");
      if (!lightbox.open) lightbox.showModal();
      if (lightboxClose) lightboxClose.focus();
    });

    function closeLightbox() {
      if (lightbox.open) lightbox.close();
    }

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", function (ev) {
      if (ev.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
      lightboxImg.removeAttribute("src");
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
        lastFocusedBeforeModal.focus();
      }
    });
  }

  /* Subtle reveal only for elements strictly below initial viewport */
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if (revealNodes.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "40px 0px 40px 0px" }
    );
    revealNodes.forEach(function (node) {
      var rect = node.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        node.classList.add("reveal-pending");
        io.observe(node);
      } else {
        node.classList.add("is-visible");
      }
    });
    window.addEventListener("beforeprint", function () {
      revealNodes.forEach(function (node) {
        node.classList.remove("reveal-pending");
        node.classList.add("is-visible");
      });
    });
  }

  /* Print action on resume page */
  var printBtn = document.getElementById("print-resume-btn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  /* Dynamic copyright year */
  var yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

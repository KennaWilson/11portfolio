(function () {
  const nav = document.querySelector(".site-nav");
  const links = Array.from(document.querySelectorAll('.site-nav__link[href^="#"]'));
  const sections = links
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  if (!sections.length || !links.length) return;

  var currentId = "";

  function activationOffset() {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      return 32;
    }
    return (nav && nav.offsetHeight) ? nav.offsetHeight + 12 : 72;
  }

  function setActive(id) {
    if (id === currentId) return;
    currentId = id;
    links.forEach(function (link) {
      var lid = link.getAttribute("href").slice(1);
      var on = lid === id;
      link.classList.toggle("is-active", on);
      if (on) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function syncActiveFromScrollPosition() {
    var offset = activationOffset();
    var buffer = 8;
    var line = offset + buffer;
    var activeId = sections[0].id;

    for (var i = 0; i < sections.length; i++) {
      var rect = sections[i].getBoundingClientRect();
      if (rect.top <= line) {
        activeId = sections[i].id;
      }
    }

    var docEl = document.documentElement;
    var scrollBottom = window.scrollY + window.innerHeight;
    var nearBottom = scrollBottom >= docEl.scrollHeight - 2;
    if (nearBottom) {
      activeId = sections[sections.length - 1].id;
    }

    setActive(activeId);
  }

  var ticking = false;
  function onScrollOrResize() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      syncActiveFromScrollPosition();
    });
  }

  var observer = new IntersectionObserver(syncActiveFromScrollPosition, {
    root: null,
    rootMargin: "0px",
    threshold: [0, 0.05, 0.25, 0.5, 0.75, 1],
  });

  sections.forEach(function (section) {
    observer.observe(section);
  });

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize);
  window.addEventListener("hashchange", function () {
    requestAnimationFrame(function () {
      requestAnimationFrame(syncActiveFromScrollPosition);
    });
  });

  requestAnimationFrame(function () {
    requestAnimationFrame(syncActiveFromScrollPosition);
  });
})();

(() => {
  const header = document.querySelector("[data-header]");
  const menuBtn = document.querySelector("[data-menu]");
  const nav = document.querySelector("[data-nav]");
  const form = document.querySelector("[data-newsletter]");
  const formNote = document.querySelector("[data-form-note]");

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-solid", window.scrollY > 40);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  menuBtn?.addEventListener("click", () => {
    nav?.classList.toggle("is-open");
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("is-open"));
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (formNote) {
      formNote.textContent = "Thanks — you’re on the list.";
    }
    form.reset();
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }
})();

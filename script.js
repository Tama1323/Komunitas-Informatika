// ================= Data =================
// Ubah isi program dan event cukup di sini, tampilannya dibuat otomatis.

const programs = [
  {
    title: "Sharing & Study",
    icon: "fa-book-open-reader",
    desc: "Belajar bersama dan saling berbagi ilmu antar anggota. Materi bisa datang dari siapa saja yang sedang mempelajari hal baru.",
    tags: ["Belajar kelompok", "Diskusi", "Berbagi materi"],
  },
  {
    title: "Share Experiences",
    icon: "fa-comments",
    desc: "Berbagi pengalaman dengan siswa lain, mulai dari project yang pernah dibuat sampai cerita mengikuti lomba, supaya bisa tumbuh bersama.",
    tags: ["Cerita project", "Tanya jawab", "Mentoring"],
  },
  {
    title: "Weekly Quiz",
    icon: "fa-trophy",
    desc: "Kuis mingguan dan event kompetisi untuk mengasah kemampuan logika, pengetahuan teknologi, dan kecepatan berpikir.",
    tags: ["Kuis mingguan", "Kompetisi", "Logika"],
  },
  {
    title: "Coding Together",
    icon: "fa-code",
    desc: "Ngoding bareng, bikin project kecil, dan saling bantu ketika ada error yang bikin pusing.",
    tags: ["HTML & CSS", "JavaScript", "Debugging"],
  },
];

const events = [
  {
    day: "15",
    month: "Mar",
    tag: "Workshop",
    title: "Workshop Web Development",
    desc: "Belajar membuat landing page dari nol menggunakan HTML, CSS, dan JavaScript.",
  },
  {
    day: "15",
    month: "Mar",
    tag: "Workshop",
    title: "Workshop Web Development",
    desc: "Belajar membuat landing page dari nol menggunakan HTML, CSS, dan JavaScript.",
  },
  {
    day: "15",
    month: "Mar",
    tag: "Workshop",
    title: "Workshop Web Development",
    desc: "Belajar membuat landing page dari nol menggunakan HTML, CSS, dan JavaScript.",
  },
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ================= Program: tab interaktif =================
function initPrograms() {
  const tabs = document.getElementById("programTabs");
  const panel = document.getElementById("programPanel");

  tabs.innerHTML = programs
    .map(
      (p, i) => `
      <button type="button" role="tab" id="tab-${i}" aria-controls="programPanel" class="program-tab" data-index="${i}">
        <span class="marker" aria-hidden="true"></span>${p.title}
      </button>`
    )
    .join("");

  const buttons = [...tabs.querySelectorAll(".program-tab")];

  const select = (i, focus = false) => {
    const p = programs[i];
    buttons.forEach((b, j) => {
      const active = i === j;
      b.setAttribute("aria-selected", String(active));
      b.tabIndex = active ? 0 : -1;
    });
    if (focus) buttons[i].focus();
    panel.setAttribute("aria-labelledby", `tab-${i}`);
    panel.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="grid size-12 place-items-center rounded-xl bg-brand text-lg text-white"><i class="fa-solid ${p.icon}"></i></span>
        <span class="font-display text-sm font-semibold text-ink-500">${String(i + 1).padStart(2, "0")} / ${String(programs.length).padStart(2, "0")}</span>
      </div>
      <h3 class="mt-8 font-display text-2xl font-bold tracking-tight text-white">${p.title}</h3>
      <p class="mt-3 text-sm leading-relaxed text-ink-300">${p.desc}</p>
      <p class="mt-8 mb-3 text-xs font-semibold text-ink-400">Yang dipelajari</p>
      <div class="flex flex-wrap gap-2">${p.tags.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
      <a href="#join" class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-brand-light">
        Ikut program ini <i class="fa-solid fa-arrow-right text-xs"></i>
      </a>`;
    panel.classList.remove("swap");
    void panel.offsetWidth; // restart animasi
    panel.classList.add("swap");
  };

  buttons.forEach((b, i) => {
    b.addEventListener("click", () => select(i));
    if (window.matchMedia("(hover: hover)").matches) {
      b.addEventListener("mouseenter", () => select(i));
    }
  });

  // Navigasi keyboard: panah atas/bawah, Home, End
  tabs.addEventListener("keydown", (e) => {
    const current = buttons.indexOf(document.activeElement);
    if (current < 0) return;
    const keys = { ArrowDown: current + 1, ArrowRight: current + 1, ArrowUp: current - 1, ArrowLeft: current - 1, Home: 0, End: buttons.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select((keys[e.key] + buttons.length) % buttons.length, true);
  });

  select(0);
}

// ================= Event: daftar =================
function renderEvents() {
  document.getElementById("eventList").innerHTML = events
    .map(
      (ev, i) => `
      <li data-reveal style="--d:${(i * 0.08).toFixed(2)}s"
        class="group grid grid-cols-[64px_1fr] gap-x-5 gap-y-2 border-b border-ink-100 py-6 sm:grid-cols-[96px_1fr_auto] sm:items-center">
        <div class="font-display leading-none">
          <span class="block text-3xl font-extrabold tracking-tight">${ev.day}</span>
          <span class="mt-1 block text-xs font-semibold tracking-wide text-ink-500 uppercase">${ev.month}</span>
        </div>
        <div>
          <h3 class="font-display text-lg font-bold tracking-tight transition-colors group-hover:text-brand">${ev.title}</h3>
          <p class="mt-1 text-sm text-ink-500">${ev.desc}</p>
        </div>
        <span class="col-start-2 justify-self-start rounded-md border border-ink-100 px-2.5 py-1 text-xs font-medium text-ink-700 sm:col-start-3">${ev.tag}</span>
      </li>`
    )
    .join("");
}

// ================= Teks "Tentang kami" menyala saat digulir =================
function initAboutHighlight() {
  const el = document.getElementById("aboutText");
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="word">${w}</span>`).join(" ");
  const spans = el.querySelectorAll(".word");
  if (reduceMotion) return;

  let ticking = false;
  const update = () => {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 saat paragraf baru masuk bawah layar, 1 saat sudah di sepertiga atas
    const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.45)));
    const count = Math.round(progress * spans.length);
    spans.forEach((s, i) => s.classList.toggle("lit", i < count));
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

// ================= Animasi muncul saat scroll =================
function initReveal() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("show");
        io.unobserve(el);
        // Lepas atribut setelah animasi agar efek hover Tailwind berjalan normal
        const delay = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
        setTimeout(() => {
          el.removeAttribute("data-reveal");
          el.classList.remove("show");
        }, 750 + delay * 1000);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
}

// ================= Navbar: scroll, menu mobile, scrollspy =================
function initNavbar() {
  const nav = document.getElementById("navbar");
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");

  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    nav.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    menuBtn.innerHTML = `<i class="fa-solid ${open ? "fa-xmark" : "fa-bars"}"></i>`;
  };

  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
  window.addEventListener("resize", () => window.innerWidth >= 1024 && setMenu(false));

  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Tandai menu sesuai bagian yang sedang terlihat
  const links = document.querySelectorAll(".nav-link");
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
}

// ================= Salin link + toast =================
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

function initCopy() {
  document.querySelectorAll("[data-copy]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        // Cadangan untuk browser yang membatasi Clipboard API (mis. bukan HTTPS)
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand("copy"); } catch { ok = false; }
        ta.remove();
      }
      showToast(ok ? "Link berhasil disalin!" : "Gagal menyalin, salin manual: " + text);
    })
  );
}

// ================= Mulai =================
initPrograms();
renderEvents();
initAboutHighlight();
initReveal();
initNavbar();
initCopy();
document.getElementById("year").textContent = new Date().getFullYear();

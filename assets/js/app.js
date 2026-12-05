(function () {
  "use strict";

  const { createApp, ref, computed, watch, onMounted, nextTick } = window.Vue;

const copy = {
  id: {
    a11y: { skip: "Lewati ke konten" },
    nav: {
      label: "Utama",
      work: "Karya",
      record: "Pengalaman",
      contact: "Kontak"
    },
    hero: {
      role: "Full-stack developer · IoT engineer · spesialis RFID",
      lead: "Saya bikin sistem web buat rumah sakit, kilang, dan ritel – dari dashboard Laravel sampai perangkat RFID dan printer thermal.",
      cta: "Lihat karya",
      cv: "Unduh CV (PDF)",
      meta: "Indramayu, Jawa Barat · Lagi terbuka buat full-time & freelance",
      scroll: "Scroll"
    },
    work: {
      title: "Yang saya bikin",
      intro:
        "Empat sistem yang paling nunjukin cara saya kerja. RFID access card saya taruh paling atas karena di proyek ini saya kerja sebagai IoT engineer: reader custom, firmware, dan web offline. Sistem privat dan arsip ada di bagian Pengalaman."
    },
    proof: {
      title: "Pengalaman",
      intro: "Sudah kerja di rumah sakit, kilang, dan ritel. Yang privat ditandai.",
      caption: "Riwayat peran dan fokus",
      year: "Tahun",
      role: "Peran & tempat kerja",
      focus: "Fokus"
    },
    tags: { private: "(privat)", archive: "(arsip)" },
    about: {
      title: "Tentang",
      text: "Saya full-stack developer yang tinggal di Indramayu. Empat tahun terakhir bikin sistem buat rumah sakit, kilang, dan ritel – dari backend Laravel sampai perangkat RFID dan printer thermal. Saya paling suka bagian yang nyambungin software ke perangkat: reader RFID, firmware, dan server lokal. Saya suka sistem yang alurnya jelas dan dipakai orang tiap hari.",
      link: "Lagi terbuka buat posisi full-time dan proyek freelance.",
      stackTitle: "Perangkat"
    },
    cta: {
      note: "Punya sistem yang mau dibangun atau dirawat? Saya balas dalam satu hari kerja.",
      word: "Kontak"
    },
    footer: {
      invite: "Yuk, bangun sistem berikutnya.",
      emailBtn: "Kirim email",
      cv: "CV (PDF)"
    },
    meta: {
      title: "Satria Bagus Indrajati – Full-stack & IoT Developer",
      description:
        "Portofolio Satria Bagus Indrajati. Full-stack dan IoT developer yang bikin sistem Laravel, React, dan RFID access control buat rumah sakit, kilang, dan ritel."
    }
  },
  en: {
    a11y: { skip: "Skip to content" },
    nav: {
      label: "Primary",
      work: "Work",
      record: "Experience",
      contact: "Contact"
    },
    hero: {
      role: "Full-stack developer · IoT engineer · RFID specialist",
      lead: "I make web systems for hospitals, refineries, and retail – from Laravel dashboards to RFID devices and thermal printers.",
      cta: "See my work",
      cv: "Download CV (PDF)",
      meta: "Indramayu, West Java · Open for full-time & freelance",
      scroll: "Scroll"
    },
    work: {
      title: "Made by me",
      intro:
        "Four systems that show how I work. I put the RFID access card first because here I worked as an IoT engineer: custom reader, firmware, and offline web. Private and archived stuff is in Experience."
    },
    proof: {
      title: "Experience",
      intro: "I've worked across hospitals, refineries, and retail. Private stuff is marked.",
      caption: "History of roles and focus",
      year: "Year",
      role: "Role & workplace",
      focus: "Focus"
    },
    tags: { private: "(private)", archive: "(archived)" },
    about: {
      title: "A bit about me",
      text: "I'm a full-stack developer based in Indramayu. For the last four years I've been building systems for hospitals, refineries, and retail – from Laravel backends to RFID devices and thermal printers. I like the part where software meets hardware: RFID readers, firmware, and local servers. I like systems with clear flows that people actually use every day.",
      link: "Open for full-time roles and freelance projects.",
      stackTitle: "Stack"
    },
    cta: {
      note: "Got a system that needs building or fixing? I reply within one working day.",
      word: "Contact"
    },
    footer: {
      invite: "Let's build the next one.",
      emailBtn: "Send email",
      cv: "CV (PDF)"
    },
    meta: {
      title: "Satria Bagus Indrajati – Full-stack & IoT Developer",
      description:
        "Portfolio of Satria Bagus Indrajati, a full-stack and IoT developer building Laravel, React, and RFID access-control systems for hospitals, refineries, and retail."
    }
  }
};

const projects = [
  {
    id: "dcu",
    featured: true,
    title: {
      id: "RFID access card buat gerbang fuel terminal",
      en: "RFID access card for a fuel terminal"
    },
    meta: {
      id: "DCU Access Card · Pertamina Tasikmalaya · 2024–2025 · Laravel · RFID · custom reader",
      en: "DCU Access Card · Pertamina Tasikmalaya · 2024–2025 · Laravel · RFID · custom reader"
    },
    body: {
      id: "Kartu RFID pekerja dicek di reader custom sebelum turnstile atau pintu kantor kebuka. Saya pegang firmware reader, backend, dan alur aksesnya; sistem jalan offline di server lokal, nyatet absensi safety talk, dan nyiapin rekap MCU harian.",
      en: "A worker's RFID card is checked by a custom reader before the turnstile or office door opens. I built the reader firmware, backend, and access flow; the system runs offline on a local server, logs safety-talk attendance, and prepares the daily MCU recap."
    },
    images: [
      {
        src: "assets/img/portfolio/dcu/checkout.jpg",
        width: 1201,
        height: 1600,
        alt: {
          id: "Layar checkout DCU Access Card dengan logo klien disamarkan",
          en: "DCU Access Card checkout screen with the client logo blurred"
        },
        caption: {
          id: "Checkout akses: status Fit to Work nentuin siapa yang boleh lewat. Logo klien disamarkan.",
          en: "Access checkout: Fit to Work status decides who gets through. Client logo is blurred."
        }
      },
      {
        src: "assets/img/portfolio/dcu/attendance.jpg",
        width: 899,
        height: 1599,
        alt: {
          id: "Layar absensi safety talk dengan data pekerja disamarkan",
          en: "Safety-talk attendance screen with worker data blurred"
        },
        caption: {
          id: "Absensi safety talk lewat kartu RFID. Data pribadi disamarkan.",
          en: "Safety-talk attendance via RFID card. Personal data is blurred."
        }
      },
      {
        src: "assets/img/portfolio/dcu/gate.jpg",
        width: 1200,
        height: 1600,
        alt: {
          id: "Pos sekuriti dan papan access card di gate fuel terminal",
          en: "Security post and access-card sign at the fuel terminal gate"
        },
        caption: {
          id: "Implementasi di gate: pos sekuriti dan aturan access card. Logo klien, data kontraktor, dan wajah disamarkan.",
          en: "Gate implementation: security post and access-card rules. Client logo, contractor data, and faces are blurred."
        }
      },
      {
        src: "assets/img/portfolio/dcu/reader.jpg",
        width: 900,
        height: 1600,
        alt: {
          id: "Modul NFC dan LCD pada reader RFID custom",
          en: "NFC module and LCD on the custom RFID reader"
        },
        caption: {
          id: "Reader custom: modul NFC, LCD, dan kontroler yang dirakit buat gate.",
          en: "Custom reader: NFC module, LCD, and controller built for the gate."
        }
      }
    ]
  },
  {
    id: "snapblink",
    tint: true,
    title: {
      id: "Photobooth dengan pembayaran QRIS",
      en: "Photobooth with QRIS payment"
    },
    meta: {
      id: "Produk sendiri · 2025–2026 · Laravel · Vue · Go · Midtrans",
      en: "Own product · 2025–2026 · Laravel · Vue · Go · Midtrans"
    },
    body: {
      id: "Aplikasi photobooth desktop pakai kamera Canon, printer, dan pembayaran QRIS Midtrans. Dashboard web-nya ngurus lisensi, frame, voucher, dan monitoring booth.",
      en: "A desktop photobooth app with a Canon camera, printer, and Midtrans QRIS payment. The web dashboard handles licenses, frames, vouchers, and booth monitoring."
    },
    image: "assets/img/portfolio/snapblink/dashboard-1440.png",
    width: 1440,
    height: 900,
    alt: { id: "Dashboard SnapBlink", en: "SnapBlink dashboard" },
    caption: {
      id: "SnapBlink – dashboard buat lisensi, frame, dan monitoring booth.",
      en: "SnapBlink – the dashboard for licenses, frames, and booth monitoring."
    }
  },
  {
    id: "hres",
    tint: false,
    title: {
      id: "Izin pekerja kontraktor kilang",
      en: "Contractor clearance for a refinery"
    },
    meta: {
      id: "Pertamina Balikpapan · 2025–sekarang · Laravel · Livewire",
      en: "Pertamina Balikpapan · 2025–present · Laravel · Livewire"
    },
    body: {
      id: "HRES ngurus data pekerja kontraktor: upload Excel, approval MCU/HSE/Security, dan cetak ID card. Cuma pekerja yang lolos review yang bisa masuk area kilang.",
      en: "HRES handles contractor data: Excel uploads, MCU/HSE/Security approval, and ID card printing. Only workers who pass review can enter the refinery."
    },
    image: "assets/img/portfolio/hres/1.png",
    width: 1920,
    height: 911,
    alt: { id: "Antarmuka HRES", en: "HRES interface" },
    caption: {
      id: "HRES – kelola pekerja kontraktor.",
      en: "HRES – keeping contractor data in order."
    }
  },
  {
    id: "salesorder",
    tint: true,
    title: {
      id: "Order sales yang mencetak sendiri",
      en: "Orders that print themselves"
    },
    meta: {
      id: "CV Cipto Online · 2026 · Laravel · Livewire · thermal printer",
      en: "CV Cipto Online · 2026 · Laravel · Livewire · thermal printer"
    },
    body: {
      id: "Sales lapangan catat order, gudang dan distributor lihat status yang sama, dan struk langsung cetak otomatis begitu order masuk.",
      en: "Field sales log orders, warehouse and distributors see the same status, and receipts print automatically when an order comes in."
    },
    image: "assets/img/portfolio/salesorder/login-1440.png",
    width: 1440,
    height: 900,
    alt: {
      id: "Halaman masuk Sales Order Cipto Online",
      en: "Sales Order Cipto Online login page"
    },
    caption: {
      id: "Sales Order – alur order, gudang, dan pengiriman.",
      en: "Sales Order – the flow from order to warehouse to delivery."
    },
    link: "https://salesorder.movetechid.com"
  }
];

const track = [
  {
    year: { id: "2026 – sekarang", en: "2026 – present" },
    role: { id: "IT Programmer", en: "IT Programmer" },
    org: "RS MM Indramayu",
    focus: { id: "SIMRS e-sign, SIMPEG", en: "SIMRS e-sign, SIMPEG" },
    tag: "private"
  },
  {
    year: { id: "2025 – 2026", en: "2025 – 2026" },
    role: { id: "Full-stack developer", en: "Full-stack developer" },
    org: "Freelance",
    focus: { id: "HRES, sales order", en: "HRES, sales order" },
    note: { id: "inventori kopi", en: "coffee inventory" },
    tag: "archive"
  },
  {
    year: { id: "2025", en: "2025" },
    role: { id: "Admin Project", en: "Admin Project" },
    org: "PT Usaha Putri Malov",
    focus: {
      id: "Administrasi kontraktor, MCU, HSE",
      en: "Contractor admin, MCU, HSE"
    }
  },
  {
    year: { id: "2024 – 2025", en: "2024 – 2025" },
    role: { id: "Software developer", en: "Software developer" },
    org: "CV Prospetiva Karya",
    focus: { id: "Access control IoT, RFID", en: "Access control IoT, RFID" }
  },
  {
    year: { id: "2023 – 2024", en: "2023 – 2024" },
    role: { id: "PHP developer", en: "PHP developer" },
    org: "PT 360 Teknologi",
    focus: { id: "Migrasi Indogrosir", en: "Indogrosir migration" },
    tag: "private"
  },
  {
    year: { id: "2023 – 2024", en: "2023 – 2024" },
    role: { id: "Web developer", en: "Web developer" },
    org: "Humane Studio",
    focus: { id: "WordPress, revamp Hansaplast", en: "WordPress, Hansaplast revamp" }
  },
  {
    year: { id: "2022", en: "2022" },
    role: { id: "PHP developer", en: "PHP developer" },
    org: "PT Swamedia",
    focus: { id: "ITMS career module, Telkom", en: "ITMS career module, Telkom" }
  },
  {
    year: { id: "2021 – 2023", en: "2021 – 2023" },
    role: { id: "Software developer", en: "Software developer" },
    org: "CV Cipta Artha",
    focus: { id: "Access system Pertamina", en: "Pertamina access system" }
  },
  {
    year: { id: "2020 – 2021", en: "2020 – 2021" },
    role: { id: "Web developer", en: "Web developer" },
    org: "Groove Creative",
    focus: { id: "Bazooka marketplace", en: "Bazooka marketplace" },
    tag: "archive"
  }
];

const stack = [
  { label: { id: "Backend", en: "Backend" }, tools: "PHP · Laravel · Livewire · REST API" },
  { label: { id: "Frontend", en: "Frontend" }, tools: "React · React Native · Vue · Blade" },
  { label: { id: "Data & IoT", en: "Data & IoT" }, tools: "MySQL · OracleDB · Arduino · RFID" },
  { label: { id: "Tools", en: "Tools" }, tools: "Git · Docker · Linux · Figma" }
];

const metaDescription = document.querySelector('meta[name="description"]');

function readStoredLanguage() {
  try {
    return localStorage.getItem("sbi-lang") === "id" ? "id" : "en";
  } catch (error) {
    return "en";
  }
}

const app = createApp({
  setup() {
    const lang = ref(readStoredLanguage());
    const ui = computed(() => copy[lang.value]);

    const projectList = computed(() =>
      projects.map(function (project) {
        return {
          ...project,
          title: project.title[lang.value],
          meta: project.meta[lang.value],
          body: project.body[lang.value],
          alt: project.alt ? project.alt[lang.value] : "",
          caption: project.caption ? project.caption[lang.value] : "",
          images: project.images
            ? project.images.map(function (shot) {
                return {
                  ...shot,
                  alt: shot.alt[lang.value],
                  caption: shot.caption[lang.value]
                };
              })
            : null
        };
      })
    );

    const trackRows = computed(() =>
      track.map(function (row) {
        return {
          ...row,
          year: row.year[lang.value],
          role: row.role[lang.value],
          focus: row.focus[lang.value],
          note: row.note ? row.note[lang.value] : null,
          tag: row.tag ? ui.value.tags[row.tag] : ""
        };
      })
    );

    const stackItems = computed(() =>
      stack.map(function (item) {
        return {
          ...item,
          label: item.label[lang.value]
        };
      })
    );

    function setLang(value) {
      if (value === "id" || value === "en") lang.value = value;
    }

    function goTo(hash) {
      const target = document.querySelector(hash);
      if (!target) return;

      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: -72, duration: 1.1 });
      } else {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 72,
          behavior: "smooth"
        });
      }

      if (history.pushState) history.pushState(null, "", hash);
    }

    function syncHeader() {
      const header = document.getElementById("siteHeader");
      const contact = document.getElementById("contact");
      if (!header || !contact) return;
      const rect = contact.getBoundingClientRect();
      header.classList.toggle("on-light", rect.top < 72 && rect.bottom > 72);
    }

    function initSmoothScroll() {
      if (!window.Lenis) return;

      const lenis = new window.Lenis({
        lerp: 0.15,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.1
      });

      window.__lenis = lenis;
      lenis.on("scroll", syncHeader);

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    watch(
      lang,
      function (value) {
        document.documentElement.lang = value;
        document.title = copy[value].meta.title;
        if (metaDescription) {
          metaDescription.setAttribute("content", copy[value].meta.description);
        }
        try {
          localStorage.setItem("sbi-lang", value);
        } catch (error) {
          /* storage disabled: keep the page working */
        }
      },
      { immediate: true }
    );

    onMounted(async function () {
      window.__portfolioMounted = true;
      document.documentElement.classList.remove("no-vue");
      document.documentElement.classList.add("motion-on");
      await nextTick();
      syncHeader();
      initSmoothScroll();

      window.addEventListener("scroll", syncHeader, { passive: true });
      window.addEventListener("resize", syncHeader);
    });

    return {
      lang,
      ui,
      projectList,
      trackRows,
      stackItems,
      setLang,
      goTo
    };
  }
});

app.directive("t", {
  mounted: function (element, binding) {
    element.textContent = binding.value == null ? "" : binding.value;
  },
  updated: function (element, binding) {
    element.textContent = binding.value == null ? "" : binding.value;
  }
});

let revealObserver = null;

function ensureRevealObserver() {
  if (revealObserver || !("IntersectionObserver" in window)) return;
  revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
}

app.directive("reveal", {
  beforeMount: function (element, binding) {
    if (!document.documentElement.classList.contains("motion-on")) return;

    const value = binding.value;
    const variant =
      typeof value === "string" ? value : (value && value.variant) || "up";
    const delay = value && typeof value === "object" && value.delay ? value.delay : 0;

    element.classList.add("reveal", "reveal-" + variant);
    if (delay) element.style.transitionDelay = delay * 70 + "ms";
    element.__shouldReveal = true;
  },
  mounted: function (element) {
    if (!element.__shouldReveal) return;

    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-visible");
      return;
    }

    ensureRevealObserver();
    revealObserver.observe(element);
  }
});

app.mount("#app");
})();

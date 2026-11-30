document.addEventListener("DOMContentLoaded", () => {
  const isEn = document.documentElement.lang === "en";

  /* ---------------- Typing Role Effect ---------------- */
  const typedEl = document.getElementById("typedRole");
  const roles = isEn
    ? [
        "Associate Professor at UM",
        "Vice Dean II, FIS UM",
        "Archaeologist & Historian",
        "Digital Heritage Researcher"
      ]
    : [
        "Lektor Kepala FIS UM",
        "Wakil Dekan II FIS UM",
        "Arkeolog & Sejarawan",
        "Peneliti Digital Heritage"
      ];
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function tickTyping() {
    if (!typedEl) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      typedEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tickTyping, 350);
        return;
      }
      setTimeout(tickTyping, 45);
    } else {
      charIndex++;
      typedEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(tickTyping, 1900);
        return;
      }
      setTimeout(tickTyping, 80);
    }
  }

  setTimeout(tickTyping, 2200);

  /* ---------------- Sidebar Dropdown & Mobile Drawer ---------------- */
  const dropdownToggle = document.getElementById("dropdownToggle");
  const navDropdown = dropdownToggle?.closest(".nav-dropdown");
  const sidebar = document.getElementById("sidebar");
  const mobileToggle = document.getElementById("mobileNavToggle");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");

  dropdownToggle?.addEventListener("click", () => {
    const isOpen = navDropdown.classList.toggle("open");
    dropdownToggle.setAttribute("aria-expanded", String(isOpen));
  });

  function setMobileMenu(open) {
    sidebar?.classList.toggle("open", open);
    sidebarBackdrop?.classList.toggle("open", open);
    mobileToggle?.classList.toggle("is-open", open);
    mobileToggle?.setAttribute("aria-expanded", String(open));
  }

  mobileToggle?.addEventListener("click", () => {
    const isOpen = !sidebar.classList.contains("open");
    setMobileMenu(isOpen);
  });

  sidebarBackdrop?.addEventListener("click", () => setMobileMenu(false));

  /* ---------------- Active Section Spy & Scroll Top ---------------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".sidebar .nav-link[data-section]");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  function updateOnScroll() {
    const scrollY = window.scrollY;
    const triggerY = scrollY + window.innerHeight * 0.35;

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (triggerY >= top && triggerY < bottom) {
        const id = sec.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.section === id);
        });
      }
    });

    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("visible", scrollY > 360);
    }
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------------- Portfolio Showcase & CV Archive Explorer ---------------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioGrid = document.getElementById("portfolioGrid");
  const archivePanel = document.getElementById("archivePanel");
  const archiveTitle = document.getElementById("archiveTitle");
  const archiveCount = document.getElementById("archiveCount");
  const archiveSearch = document.getElementById("archiveSearch");
  const archiveYearFilter = document.getElementById("archiveYearFilter");
  const archiveList = document.getElementById("archiveList");

  const ARCHIVE_LABELS = isEn
    ? {
        penelitian: "Research Projects (59)",
        jurnal: "Peer-Reviewed Journal Articles (38)",
        pengabdian: "Community Service Programs (21)",
        haki: "Intellectual Property / Copyrights (42)",
        buku: "Books & Monographs (7)",
        seminar: "Scientific Seminars & Conferences (20)"
      }
    : {
        penelitian: "Daftar Penelitian (59)",
        jurnal: "Publikasi Artikel Ilmiah dalam Jurnal (38)",
        pengabdian: "Pengalaman Pengabdian Kepada Masyarakat (21)",
        haki: "Karya Hak Kekayaan Intelektual / Hak Cipta (42)",
        buku: "Karya Buku & Monograf (7)",
        seminar: "Keikutsertaan dalam Seminar Ilmiah (20)"
      };

  let currentArchiveKey = null;

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function populateYearFilter(items) {
    if (!archiveYearFilter) return;
    const years = [...new Set(items.map((item) => item.tahun).filter(Boolean))].sort((a, b) => b.localeCompare(a));
    const allLabel = isEn ? "All Years" : "Semua Tahun";
    archiveYearFilter.innerHTML =
      `<option value="all">${allLabel}</option>` +
      years.map((y) => `<option value="${escapeHtml(y)}">${escapeHtml(y)}</option>`).join("");
  }

  function renderArchiveItems() {
    if (!currentArchiveKey || !window.CV_DATA || !archiveList) return;
    const items = window.CV_DATA[currentArchiveKey] || [];
    const query = (archiveSearch?.value || "").trim().toLowerCase();
    const yearVal = archiveYearFilter?.value || "all";

    const filtered = items.filter((item) => {
      if (yearVal !== "all" && item.tahun !== yearVal) return false;
      if (!query) return true;
      const haystack = [
        item.judul,
        item.sumber,
        item.jurnal,
        item.tingkat,
        item.nomor,
        item.jenis,
        item.acara,
        item.peran,
        item.tahun
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    if (archiveCount) {
      archiveCount.textContent = isEn
        ? `${filtered.length} of ${items.length} entries`
        : `${filtered.length} dari ${items.length} entri`;
    }

    if (filtered.length === 0) {
      archiveList.innerHTML = `<div class="archive-empty">${
        isEn
          ? "No matching records found for your query."
          : "Tidak ditemukan entri yang cocok dengan pencarian Anda."
      }</div>`;
      return;
    }

    archiveList.innerHTML = filtered
      .map((item) => {
        const badges = [];
        if (item.tahun) badges.push(`<span class="archive-badge year">${escapeHtml(item.tahun)}</span>`);
        if (item.tingkat) {
          const isScopus = item.tingkat.toLowerCase().includes("scopus");
          badges.push(`<span class="archive-badge ${isScopus ? "accent" : ""}">${escapeHtml(item.tingkat)}</span>`);
        }
        if (item.jenis) {
          const jenisLabel = isEn && item.jenis === "Hak Cipta" ? "Copyright" : item.jenis;
          badges.push(`<span class="archive-badge accent">${escapeHtml(jenisLabel)}</span>`);
        }
        if (item.peran) badges.push(`<span class="archive-badge">${escapeHtml(item.peran)}</span>`);
        if (item.nomor && item.nomor !== "-") {
          badges.push(`<span class="archive-badge mono">${isEn ? "Reg." : "No."} ${escapeHtml(item.nomor)}</span>`);
        }

        const sublineParts = [];
        if (item.jurnal) sublineParts.push(`<strong>${escapeHtml(item.jurnal)}</strong>`);
        if (item.acara) sublineParts.push(`<strong>${escapeHtml(item.acara)}</strong>`);
        if (item.sumber) sublineParts.push(`${isEn ? "Source" : "Sumber"}: ${escapeHtml(item.sumber)}`);

        return `
          <article class="archive-item">
            <div class="archive-item-num">#${String(item.no).padStart(2, "0")}</div>
            <div class="archive-item-body">
              <div class="archive-badges">${badges.join("")}</div>
              <h4 class="archive-item-title">${escapeHtml(item.judul)}</h4>
              ${sublineParts.length ? `<p class="archive-item-meta">${sublineParts.join(" • ")}</p>` : ""}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function setPortfolioTab(mode, archiveKey = null) {
    filterButtons.forEach((btn) => {
      const isActive =
        mode === "showcase"
          ? btn.dataset.mode === "showcase"
          : btn.dataset.archive === archiveKey;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    if (mode === "showcase") {
      currentArchiveKey = null;
      portfolioGrid?.classList.remove("is-hidden");
      archivePanel?.classList.add("is-hidden");
    } else if (archiveKey && window.CV_DATA?.[archiveKey]) {
      currentArchiveKey = archiveKey;
      portfolioGrid?.classList.add("is-hidden");
      archivePanel?.classList.remove("is-hidden");
      if (archiveTitle) archiveTitle.textContent = ARCHIVE_LABELS[archiveKey] || archiveKey;
      if (archiveSearch) archiveSearch.value = "";
      populateYearFilter(window.CV_DATA[archiveKey]);
      renderArchiveItems();
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setPortfolioTab(btn.dataset.mode, btn.dataset.archive || null);
    });
  });

  archiveSearch?.addEventListener("input", renderArchiveItems);
  archiveYearFilter?.addEventListener("change", renderArchiveItems);

  document.querySelectorAll("a[data-archive]").forEach((link) => {
    link.addEventListener("click", () => {
      const key = link.getAttribute("data-archive");
      if (key) setPortfolioTab("archive", key);
      if (window.innerWidth <= 1199) setMobileMenu(false);
    });
  });

  document.querySelectorAll(".sidebar a[href^='#']:not([data-archive])").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 1199) setMobileMenu(false);
    });
  });

  /* ---------------- Project Lightbox Modal ---------------- */
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalImage = document.getElementById("modalImage");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalClient = document.getElementById("modalClient");
  const modalYear = document.getElementById("modalYear");

  document.querySelectorAll(".portfolio-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      modalImage.src = img.src;
      modalImage.alt = img.alt;
      modalCategory.textContent = card.dataset.category;
      modalTitle.textContent = card.dataset.title;
      modalDesc.textContent = card.dataset.desc;
      modalClient.textContent = card.dataset.client;
      modalYear.textContent = card.dataset.year;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  function closeModal() {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
  }

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* ---------------- Toast Helper & Actions ---------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  document.getElementById("instagramLink")?.addEventListener("click", (e) => {
    const href = e.currentTarget.getAttribute("href");
    if (!href || href === "#") {
      e.preventDefault();
      showToast(isEn ? "Instagram link will be added soon." : "Link Instagram akan segera ditambahkan.");
    }
  });

  document.getElementById("downloadResumeBtn")?.addEventListener("click", () => {
    const resumeText = isEn
      ? [
          "CURRICULUM VITAE — DR. DENY YUDO WAHYUDI, S.PD, M.HUM",
          "Academic Rank      : Associate Professor (Pembina Utama Muda / IV/c)",
          "NIP / NIDN         : 197407152008011024 / 0015077404",
          "Lecturer Cert. No. : 13100103301847",
          "Born               : Jakarta, July 15, 1974",
          "Email              : deny.yudo.fis@um.ac.id",
          "Office Address     : Jl. Semarang No. 5, Malang (Faculty of Social Sciences, UM)",
          "",
          "EDUCATION",
          "- Ph.D. in Archaeology — Universitas Indonesia (2022)",
          "- M.Hum. in Archaeology — Universitas Indonesia, Jakarta (2005)",
          "- B.Ed. in History Education — IKIP Malang (1998)",
          "",
          "MANAGEMENT POSITIONS",
          "- Vice Dean II, Faculty of Social Sciences, UM (2022 - 2027)",
          "- Head of History Laboratory (SEJ), Faculty of Social Sciences, UM (2015 - 2019)",
          "",
          "ACADEMIC TRACK RECORD",
          "- 59 Research Projects | 38 Journal Articles (Scopus Q1/Q2/Q3 & SINTA)",
          "- 21 Community Service Programs | 42 Copyrights (IP)",
          "- 7 Books (Monographs, Textbook, Encyclopedia) | 20 International Seminars"
        ].join("\n")
      : [
          "CURRICULUM VITAE — DR. DENY YUDO WAHYUDI, S.PD, M.HUM",
          "Jabatan Fungsional : Lektor Kepala (Pembina Utama Muda / IV/c)",
          "NIP / NIDN         : 197407152008011024 / 0015077404",
          "No. Serdos         : 13100103301847",
          "TTL                : Jakarta, 15 Juli 1974",
          "Email              : deny.yudo.fis@um.ac.id",
          "Alamat Kantor      : Jl. Semarang No. 5, Malang (FIS Universitas Negeri Malang)",
          "",
          "RIWAYAT PENDIDIKAN",
          "- S3 Arkeologi — Universitas Indonesia (Lulus 2022)",
          "- S2 Arkeologi — Universitas Indonesia Jakarta (Lulus 2005)",
          "- S1 Pendidikan Sejarah — IKIP Malang (Lulus 1998)",
          "",
          "JABATAN MANAJEMEN",
          "- Wakil Dekan II Fakultas Ilmu Sosial UM (2022 - 2027)",
          "- Kepala Laboratorium Sejarah (SEJ) FIS UM (2015 - 2019)",
          "",
          "REKAM JEJAK TRI DHARMA",
          "- 59 Proyek Penelitian | 38 Publikasi Artikel Jurnal (Scopus Q1/Q2/Q3 & SINTA)",
          "- 21 Pengabdian Kepada Masyarakat | 42 Sertifikat Hak Cipta (HaKI)",
          "- 7 Karya Buku (Monograf, Buku Ajar, Ensiklopedia) | 20 Seminar Internasional"
        ].join("\n");

    const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = isEn ? "CV_Dr_Deny_Yudo_Wahyudi_EN.txt" : "CV_Dr_Deny_Yudo_Wahyudi.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(isEn ? "CV summary downloaded!" : "Ringkasan CV berhasil diunduh!");
  });

  document.getElementById("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !subject || !message) {
      showToast(
        isEn
          ? "Please complete all fields before sending."
          : "Mohon lengkapi seluruh kolom sebelum mengirim."
      );
      return;
    }

    form.reset();
    showToast(
      isEn
        ? `Thank you, ${name}! Your message has been recorded.`
        : `Terima kasih, ${name}! Pesan Anda telah tercatat.`
    );
  });

  /* ---------------- Scroll Reveal Observer ---------------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------------- Footer Year ---------------- */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

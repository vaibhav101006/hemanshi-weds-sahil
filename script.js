(function () {
  "use strict";

  const WEDDING_TARGET_ISO = "2027-01-18T19:30:00+05:30";

  // Elements
  const curtain = document.getElementById("curtain");
  const openSealBtn = document.getElementById("openSealBtn");
  const openInviteBtn = document.getElementById("openInviteBtn");
  const curtainGuestBadge = document.getElementById("curtainGuestBadge");
  const curtainGuestName = document.getElementById("curtainGuestName");
  const heroGuestName = document.getElementById("heroGuestName");
  const ceremonyGuestName = document.getElementById("ceremonyGuestName");
  const langToggle = document.getElementById("langToggle");
  const langBadge = document.getElementById("langBadge");

  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMins = document.getElementById("cdMins");
  const cdSecs = document.getElementById("cdSecs");

  let currentLang = "en";

  // ---------------------------------------------------------
  // 1. Subtle Falling Petals (Cherry Blossom Pink, Gold & Ivory)
  // ---------------------------------------------------------
  function spawnPetals() {
    const layer = document.getElementById("petalLayer");
    if (!layer) return;
    const count = window.innerWidth < 700 ? 14 : 24;
    const variants = ["", "gold", "ivory", ""];
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      const variant = variants[i % variants.length];
      p.className = variant ? `petal ${variant}` : "petal";
      p.style.left = `${(i / count) * 100 + Math.random() * 4}%`;
      p.style.setProperty("--dur", `${9 + Math.random() * 9}s`);
      p.style.setProperty("--delay", `${-Math.random() * 14}s`);
      p.style.setProperty("--drift", `${(Math.random() - 0.5) * 130}px`);
      p.style.transform = `scale(${0.75 + Math.random() * 0.65})`;
      layer.appendChild(p);
    }
  }

  // ---------------------------------------------------------
  // 2. Royal Crest Curtain Reveal
  // ---------------------------------------------------------
  function revealInvitation() {
    if (!curtain || curtain.classList.contains("is-opening")) return;
    curtain.classList.add("is-opening");
    document.body.classList.remove("curtain-locked");
    window.setTimeout(() => {
      curtain.style.display = "none";
      triggerVisibleReveals();
    }, 1150);
  }

  openSealBtn.addEventListener("click", revealInvitation);
  openInviteBtn.addEventListener("click", revealInvitation);

  // ---------------------------------------------------------
  // 4. Personalized ?to= Guest Name Handling
  // ---------------------------------------------------------
  function applyGuestName(name) {
    const clean = (name || "").trim();
    if (clean) {
      curtainGuestName.textContent = clean;
      curtainGuestBadge.hidden = false;
      heroGuestName.textContent = clean;
      ceremonyGuestName.textContent = clean;
    } else {
      curtainGuestBadge.hidden = true;
      heroGuestName.textContent =
        currentLang === "gu" ? "પરિવારજનો તથા સ્નેહી મિત્રો" : "Dearest Family & Friends";
      ceremonyGuestName.textContent =
        currentLang === "gu" ? "સ્નેહીજનો તથા શુભેચ્છકો" : "Snehijans & Well Wishers";
    }
  }

  const initialTo = new URLSearchParams(window.location.search).get("to") || "";
  applyGuestName(initialTo);

  // ---------------------------------------------------------
  // 4.5. English / Gujarati Language Switcher
  // ---------------------------------------------------------
  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en][data-gu]").forEach((el) => {
      const val = el.getAttribute(`data-${lang}`);
      if (val !== null) {
        if (val.includes("<br>")) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });
    if (langBadge) {
      langBadge.textContent = lang === "en" ? "ગુજ | EN" : "EN | ગુજ";
    }
    applyGuestName(initialTo);
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      setLanguage(currentLang === "en" ? "gu" : "en");
    });
  }

  // ---------------------------------------------------------
  // 5. Live Wedding Countdown
  // ---------------------------------------------------------
  function updateCountdown() {
    const target = new Date(WEDDING_TARGET_ISO).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    cdDays.textContent = String(days).padStart(2, "0");
    cdHours.textContent = String(hours).padStart(2, "0");
    cdMins.textContent = String(mins).padStart(2, "0");
    cdSecs.textContent = String(secs).padStart(2, "0");
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // ---------------------------------------------------------
  // 6. Calendar (.ics) Downloads
  // ---------------------------------------------------------
  const ICS_EVENTS = {
    "sanjina-geet": {
      uid: "sanjina-geet-hemanshi-sahil@kankotri",
      start: "20270116T200000",
      end: "20270116T230000",
      summary: "Hemanshi's Sanjina Geet — Rabadiya Family",
      location: "Sardar Patel Seva Samaj, 64, Digvijay Plot, Jamnagar, Gujarat",
      description: "Manglik Ceremony for the occasion of Hemanshi's wedding. Hosted by Rabadiya Family."
    },
    "mandap-muhurat": {
      uid: "mandap-muhurat-hemanshi-sahil@kankotri",
      start: "20270117T070000",
      end: "20270117T113000",
      summary: "Hemanshi's Mandap Muhurat",
      location: "Oshwal Centre, Jamnagar, Gujarat",
      description: "Mandap Muhurat ceremony for Hemanshi's wedding at Oshwal Centre, Jamnagar."
    },
    "wedding-day": {
      uid: "hast-melap-hemanshi-sahil@kankotri",
      start: "20270118T170000",
      end: "20270118T223000",
      summary: "Wedding Ceremony: Hemanshi Weds Sahil (Jan Aagman, Hast Melap & Dinner)",
      location: "Party Plot No. 2, Oshwal Centre, Jamnagar, Gujarat",
      description: "Jan Aagman: 5:00 PM | Hast Melap: 7:30 PM | Dinner: 8:00 PM onwards."
    }
  };

  function formatVEvent(ev) {
    return [
      "BEGIN:VEVENT",
      `UID:${ev.uid}`,
      `DTSTART;TZID=Asia/Kolkata:${ev.start}`,
      `DTEND;TZID=Asia/Kolkata:${ev.end}`,
      `SUMMARY:${ev.summary}`,
      `LOCATION:${ev.location}`,
      `DESCRIPTION:${ev.description}`,
      "END:VEVENT"
    ].join("\r\n");
  }

  function downloadIcs(eventsList, filename) {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//HemanshiWedsSahil//DigitalKankotri//EN",
      ...eventsList.map(formatVEvent),
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  document.querySelectorAll("[data-ics]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-ics");
      const ev = ICS_EVENTS[key];
      if (ev) downloadIcs([ev], `Hemanshi-Sahil-${key}.ics`);
    });
  });

  const downloadAllBtn = document.getElementById("downloadAllIcsBtn");
  if (downloadAllBtn) {
    downloadAllBtn.addEventListener("click", () => {
      downloadIcs(Object.values(ICS_EVENTS), "Hemanshi-Weds-Sahil-All-Events.ics");
    });
  }

  // ---------------------------------------------------------
  // 7. Scroll Reveal Observer
  // ---------------------------------------------------------
  const revealTargets = document.querySelectorAll("[data-reveal]");

  function triggerVisibleReveals() {
    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // ---------------------------------------------------------
  // 8. Pre-Wedding Gallery Lightbox
  // ---------------------------------------------------------
  const galleryTriggers = Array.from(document.querySelectorAll(".photo-trigger"));
  const lightbox = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let activePhotoIdx = 0;

  function showPhotoAt(index) {
    if (!galleryTriggers.length) return;
    activePhotoIdx = (index + galleryTriggers.length) % galleryTriggers.length;
    const trigger = galleryTriggers[activePhotoIdx];
    const img = trigger.querySelector("img");
    const cap = trigger.querySelector(".photo-caption");
    lightboxImg.src = img ? img.src : "";
    lightboxImg.alt = img ? img.alt : "";
    lightboxCaption.textContent = cap ? cap.textContent : "";
  }

  galleryTriggers.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      showPhotoAt(idx);
      lightbox.hidden = false;
    });
  });

  if (lightbox) {
    lightboxClose.addEventListener("click", () => {
      lightbox.hidden = true;
    });
    lightboxPrev.addEventListener("click", () => showPhotoAt(activePhotoIdx - 1));
    lightboxNext.addEventListener("click", () => showPhotoAt(activePhotoIdx + 1));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.hidden = true;
    });
    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") lightbox.hidden = true;
      if (e.key === "ArrowLeft") showPhotoAt(activePhotoIdx - 1);
      if (e.key === "ArrowRight") showPhotoAt(activePhotoIdx + 1);
    });

    // Touch swipe support inside photo lightbox for mobile devices
    let touchStartX = 0;
    lightbox.addEventListener("touchstart", (e) => {
      if (e.touches.length) touchStartX = e.touches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener("touchend", (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        showPhotoAt(dx > 0 ? activePhotoIdx - 1 : activePhotoIdx + 1);
      }
    }, { passive: true });
  }

  // ---------------------------------------------------------
  // 11. Active Scroll-Spy for Mobile Bottom Navigation
  // ---------------------------------------------------------
  const mobileNavLinks = Array.from(document.querySelectorAll(".mobile-bottom-nav a[data-target]"));
  if ("IntersectionObserver" in window && mobileNavLinks.length) {
    const sections = ["cover", "gallery", "moments", "ceremony", "family"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          mobileNavLinks.forEach((link) => {
            link.classList.toggle("active-pill", link.getAttribute("data-target") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  spawnPetals();
  triggerVisibleReveals();
})();

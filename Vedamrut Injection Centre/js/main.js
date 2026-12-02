/**
 * Vedamrut Injection Centre - Interactive Controller
 * Handles sticky navbar, mobile drawer, accessible <dialog> modals,
 * side-by-side reviews marquee toggle, and WhatsApp/Call booking.
 */

document.addEventListener("DOMContentLoaded", () => {
  const config = window.CLINIC_CONFIG;
  if (!config) return;

  initNavigation();
  initReviewsMarqueeToggle();
  initDialogs(config);
  initAppointmentBooking(config);
  initDateConstraints();
});

/* --------------------------------------------------------------------------
   1. Navigation & Header
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbarWrapper = document.querySelector(".navbar-wrapper");
  const mobileToggle = document.querySelector(".mobile-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navLinkItems = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbarWrapper?.classList.add("scrolled");
    } else {
      navbarWrapper?.classList.remove("scrolled");
    }
  });

  const menuSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>';
  const closeSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("mobile-open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
      mobileToggle.innerHTML = isOpen ? closeSvg : menuSvg;
    });

    navLinkItems.forEach((link) => {
      link.addEventListener("click", () => {
        if (navLinks.classList.contains("mobile-open")) {
          navLinks.classList.remove("mobile-open");
          mobileToggle.setAttribute("aria-expanded", "false");
          mobileToggle.innerHTML = menuSvg;
        }
      });
    });
  }

  // Smooth scroll with sticky header offset
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 82;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   2. Indian Patient Reviews - Pause/Play Control (WCAG 2.2.2)
   -------------------------------------------------------------------------- */
function initReviewsMarqueeToggle() {
  const viewport = document.getElementById("reviewsViewport");
  const toggleBtn = document.getElementById("reviewsToggleBtn");
  if (!viewport || !toggleBtn) return;

  const pauseIcon =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';
  const playIcon =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>';

  toggleBtn.addEventListener("click", () => {
    const isPaused = viewport.classList.toggle("is-paused");
    toggleBtn.innerHTML = isPaused
      ? `${playIcon}<span>Play Reviews</span>`
      : `${pauseIcon}<span>Pause Reviews</span>`;
  });
}

/* --------------------------------------------------------------------------
   3. Accessible Native <dialog> Modals (Doctor & Services)
   -------------------------------------------------------------------------- */
function initDialogs(config) {
  const dialog = document.getElementById("infoModal");
  const modalBody = document.getElementById("modalDynamicContent");
  const closeBtn = document.getElementById("modalCloseBtn");
  if (!dialog || !modalBody) return;

  function openDialog(html) {
    modalBody.innerHTML = html;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeDialog() {
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  closeBtn?.addEventListener("click", closeDialog);

  // Light-dismiss when clicking backdrop outside modal-window
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeDialog();
  });

  // Service "Learn More" triggers
  document.querySelectorAll("[data-service-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const service = config.services.find((s) => s.id === btn.dataset.serviceId);
      if (!service) return;

      const highlightsHtml = service.highlights
        .map(
          (item) =>
            `<li style="display:flex; align-items:flex-start; gap:8px; margin-bottom:8px;">
              <span style="color:var(--color-primary); font-weight:700;">&#10003;</span>
              <span>${item}</span>
            </li>`
        )
        .join("");

      const waUrl = `https://wa.me/${config.contact.whatsappRaw}?text=${encodeURIComponent(
        `Hello Vedamrut Injection Centre, I would like to book an appointment for ${service.title} with Dr. Rupesh Raut.`
      )}`;

      openDialog(`
        <div style="margin-bottom: 18px;">
          <span class="section-tag" style="margin-bottom: 10px;">${service.category}</span>
          <h2 id="modalTitle" style="font-size: 1.55rem; margin-bottom: 10px;">${service.title}</h2>
          <p style="font-size: 0.96rem; color: var(--text-muted); line-height: 1.7;">${service.fullDesc}</p>
        </div>
        <div style="background: var(--color-primary-soft); border: 1px solid var(--color-primary-border); border-radius: 16px; padding: 18px; margin-bottom: 22px;">
          <h3 style="font-size: 0.95rem; color: var(--color-primary-dark); margin-bottom: 10px;">Treatment Highlights:</h3>
          <ul style="font-size: 0.92rem; color: var(--text-body);">
            ${highlightsHtml}
          </ul>
        </div>
        <div style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px;">
          <button type="button" class="btn btn-secondary btn-sm js-dialog-close">Close</button>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp</a>
          <button type="button" class="btn btn-primary btn-sm js-book-service" data-svc="${service.title}">Book Appointment</button>
        </div>
      `);

      modalBody.querySelector(".js-dialog-close")?.addEventListener("click", closeDialog);
      modalBody.querySelector(".js-book-service")?.addEventListener("click", () => {
        closeDialog();
        selectServiceAndScroll(service.title);
      });
    });
  });

  // Doctor "View Profile" trigger
  document.querySelectorAll("[data-doctor-profile]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const doc = config.doctor;
      const listHtml = doc.specialties
        .map(
          (item) =>
            `<li style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
              <span style="color:var(--color-primary); font-weight:700;">&#10003;</span>
              <span>${item}</span>
            </li>`
        )
        .join("");

      const waUrl = `https://wa.me/${config.contact.whatsappRaw}?text=${encodeURIComponent(
        `Hello Dr. Rupesh Raut (Vedamrut Injection Centre), I would like to book an appointment.`
      )}`;

      openDialog(`
        <div style="display: flex; gap: 20px; align-items: center; margin-bottom: 20px; flex-wrap: wrap;">
          <img src="${doc.image}" alt="${doc.name}" style="width: 104px; height: 104px; border-radius: 18px; object-fit: cover; object-position: top center; box-shadow: var(--shadow-md);">
          <div>
            <span style="font-size: 0.78rem; font-weight: 700; color: var(--color-secondary); text-transform: uppercase; letter-spacing: 0.06em;">${doc.role}</span>
            <h2 id="modalTitle" style="font-size: 1.45rem; margin: 4px 0;">${doc.name}</h2>
            <p style="font-size: 0.9rem; color: var(--text-muted);">${doc.clinic}, Thane West</p>
          </div>
        </div>
        <div style="border-top: 1px solid var(--border-light); padding-top: 18px; margin-bottom: 20px;">
          <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.68; margin-bottom: 16px;">${doc.bio}</p>
          <div style="background: var(--bg-slate-50); border: 1px solid var(--border-light); padding: 16px; border-radius: 14px; font-size: 0.9rem;">
            <strong style="display:block; margin-bottom:8px; color:var(--text-dark);">Core Treatments:</strong>
            <ul>${listHtml}</ul>
          </div>
        </div>
        <div style="display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px;">
          <a href="tel:${config.contact.phoneRaw}" class="btn btn-secondary btn-sm">Call ${config.contact.phoneDisplay}</a>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp</a>
          <button type="button" class="btn btn-primary btn-sm js-book-doc">Book Slot</button>
        </div>
      `);

      modalBody.querySelector(".js-book-doc")?.addEventListener("click", () => {
        closeDialog();
        scrollToAppointment();
      });
    });
  });

  // Quick "Book Now" buttons on Service Cards
  document.querySelectorAll("[data-book-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectServiceAndScroll(btn.dataset.bookService);
    });
  });

  window.openBookingConfirmationDialog = (details) => {
    const waText = encodeURIComponent(
      `Hello Vedamrut Injection Centre! I would like to book an appointment with Dr. Rupesh Raut.\n\nReference: ${details.ref}\nPatient Name: ${details.name}\nPhone: ${details.phone}\nTreatment: ${details.service}\nPreferred Date: ${details.date}\nTime Slot: ${details.time}${
        details.message ? `\nNotes: ${details.message}` : ""
      }`
    );
    const waUrl = `https://wa.me/${config.contact.whatsappRaw}?text=${waText}`;

    openDialog(`
      <div style="text-align: center;">
        <div class="success-modal-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <span class="section-tag" style="margin-bottom: 8px;">Ready to Confirm</span>
        <h2 id="modalTitle" style="font-size: 1.5rem; margin-bottom: 8px; color: var(--text-dark);">Thank You, ${details.name}!</h2>
        <p style="font-size: 0.93rem; color: var(--text-muted); max-width: 440px; margin: 0 auto 16px auto;">
          Send your appointment details directly on WhatsApp or call us on <strong>${config.contact.phoneDisplay}</strong> for immediate confirmation.
        </p>

        <div class="booking-summary-box">
          <div class="summary-item">
            <span class="summary-label">Reference ID</span>
            <span class="summary-value" style="color:var(--color-primary);">${details.ref}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">Doctor</span>
            <span class="summary-value">${config.doctorName}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">Treatment</span>
            <span class="summary-value">${details.service}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">Date &amp; Time</span>
            <span class="summary-value">${details.date} (${details.time})</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">Patient Phone</span>
            <span class="summary-value">${details.phone}</span>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 20px;">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
            Send Booking on WhatsApp (+91 7738387019)
          </a>
          <a href="tel:${config.contact.phoneRaw}" class="btn btn-primary">
            Call Now: ${config.contact.phoneDisplay}
          </a>
          <button type="button" class="btn btn-secondary js-dialog-close">
            Close Window
          </button>
        </div>
      </div>
    `);

    modalBody.querySelector(".js-dialog-close")?.addEventListener("click", closeDialog);
  };
}

function selectServiceAndScroll(serviceName) {
  const serviceSelect = document.getElementById("serviceSelect");
  if (serviceSelect && serviceName) {
    serviceSelect.value = serviceName;
  }
  scrollToAppointment();
}

function scrollToAppointment() {
  const target = document.getElementById("appointment");
  if (!target) return;
  const headerOffset = 82;
  const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
  window.scrollTo({ top: offsetPosition, behavior: "smooth" });
}

/* --------------------------------------------------------------------------
   4. Appointment Booking Form & Validation
   -------------------------------------------------------------------------- */
function initAppointmentBooking() {
  const form = document.getElementById("appointmentForm");
  if (!form) return;

  const nameInput = document.getElementById("patientName");
  const phoneInput = document.getElementById("patientPhone");
  const serviceSelect = document.getElementById("serviceSelect");
  const dateInput = document.getElementById("preferredDate");
  const timeSelect = document.getElementById("preferredTime");
  const messageInput = document.getElementById("patientMessage");

  [nameInput, phoneInput, serviceSelect, dateInput, timeSelect].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", () => el.classList.remove("error"));
    el.addEventListener("change", () => el.classList.remove("error"));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let hasError = false;

    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      nameInput.classList.add("error");
      hasError = true;
    }

    const cleanedPhone = phoneInput.value.trim().replace(/[\s\-()]/g, "");
    const phoneRegex = /^(\+91|91|0)?[6-9]\d{9}$|^\+?\d{10,13}$/;
    if (!cleanedPhone || !phoneRegex.test(cleanedPhone)) {
      phoneInput.classList.add("error");
      hasError = true;
    }

    if (!serviceSelect.value) {
      serviceSelect.classList.add("error");
      hasError = true;
    }

    if (!dateInput.value) {
      dateInput.classList.add("error");
      hasError = true;
    }

    if (!timeSelect.value) {
      timeSelect.classList.add("error");
      hasError = true;
    }

    if (hasError) {
      form.querySelector(".form-control.error")?.focus();
      return;
    }

    const bookingRef = "VIC-" + Math.floor(100000 + Math.random() * 900000);
    const details = {
      ref: bookingRef,
      name: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      service: serviceSelect.value,
      date: dateInput.value,
      time: timeSelect.value,
      message: messageInput.value.trim()
    };

    if (typeof window.openBookingConfirmationDialog === "function") {
      window.openBookingConfirmationDialog(details);
    }
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   5. Date Constraints (Today or Future)
   -------------------------------------------------------------------------- */
function initDateConstraints() {
  const dateInput = document.getElementById("preferredDate");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }
}

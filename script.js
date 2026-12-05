/* ==========================================================================
   SPACEFORM — Interactive Orbit, Dossier Modal & Navigation Controller
   ========================================================================== */

const MISSIONS_DATA = {
  aurelia: {
    code: "SF-HAB // 01",
    badge: "LEO · 420 KM",
    title: "Aurelia-01",
    image: "assets/mission-habitat.jpg",
    alt: "Aurelia-01 orbital ring habitat beside a brutalist spaceport tower",
    description:
      "Modular 64-meter centrifugal habitat ring engineered for autonomous robotic assembly in low Earth orbit. Generates 0.38g lunar-equivalent and 0.65g operational zones for biotechnology, crystal growth, and long-duration crew habitation.",
    selectValue: "Aurelia-01 (LEO Habitat)",
    specs: [
      { label: "ORBITAL REGIME", val: "420 km · 51.6° LEO" },
      { label: "RING DIAMETER", val: "64 Meters" },
      { label: "GRAVITY PROFILE", val: "0.38g – 0.65g" },
      { label: "TARGET LAUNCH", val: "Q3 2027 · SLC-4E" }
    ]
  },
  helios: {
    code: "SF-PRP // 02",
    badge: "CISLUNAR · ISP 410S",
    title: "Helios-V",
    image: "assets/mission-propulsion.jpg",
    alt: "Helios-V matte-silver deep-space propulsion vessel hovering above calm twilight sea",
    description:
      "Reusable methalox-electric cislunar transfer vehicle combining a high-thrust 165-bar staged combustion engine with closed-loop pulse-tube cryocoolers for zero-boiloff deep-space staging.",
    selectValue: "Helios-V (Cislunar Tug)",
    specs: [
      { label: "VACUUM ISP", val: "410 Seconds" },
      { label: "TLI PAYLOAD", val: "18.4 Metric Tons" },
      { label: "CRYO HOLD", val: "180+ Days Zero-Boiloff" },
      { label: "PROGRAM STATUS", val: "Flight Qualified" }
    ]
  },
  selena: {
    code: "SF-LUN // 03",
    badge: "SHACKLETON RIM",
    title: "Selena Gate",
    image: "assets/mission-lunar.jpg",
    alt: "Selena Gate monumental lunar south-pole optical relay arch on dark basalt crater ridge",
    description:
      "Permanent lunar south-pole optical communications and solar power-beaming arch constructed with sintered regolith shielding over a precision titanium frame.",
    selectValue: "Selena Gate (Lunar Relay)",
    specs: [
      { label: "SITE", val: "Shackleton Rim · 89.8° S" },
      { label: "OPTICAL LINK", val: "120 Gbps Deep-Space" },
      { label: "POWER OUTPUT", val: "400 kW Continuous" },
      { label: "DEPLOYMENT", val: "2028 Manifest" }
    ]
  }
};

const ORBIT_REGIMES = {
  leo: {
    altitude: "420 KM",
    deltaV: "9.3 KM/S",
    payload: "28.5 T",
    transit: "8.5 MIN",
    ringId: "ring-leo",
    marker: "translate(208, 150)"
  },
  geo: {
    altitude: "35,786 KM",
    deltaV: "13.1 KM/S",
    payload: "11.2 T",
    transit: "5.4 HRS",
    ringId: "ring-geo",
    marker: "translate(248, 150)"
  },
  cislunar: {
    altitude: "384,400 KM",
    deltaV: "14.6 KM/S",
    payload: "18.4 T",
    transit: "78 HRS",
    ringId: "ring-cislunar",
    marker: "translate(358, 116)"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const navLinks = document.querySelectorAll(".nav-link");
  const menuToggle = document.getElementById("menuToggle");
  const overlay = document.getElementById("commandOverlay");
  const overlayClose = document.getElementById("overlayClose");
  const overlayLinks = document.querySelectorAll("[data-close-overlay]");

  // 1. Sticky header blur & active nav tracking
  const sections = ["missions", "systems", "telemetry", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateHeaderState() {
    if (window.scrollY > 36) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }

    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let activeId = "missions";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === activeId);
    });
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  // 2. Command Overlay Drawer
  function toggleOverlay(open) {
    overlay.classList.toggle("is-open", open);
    overlay.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuToggle.addEventListener("click", () => toggleOverlay(true));
  overlayClose.addEventListener("click", () => toggleOverlay(false));
  overlayLinks.forEach((link) => link.addEventListener("click", () => toggleOverlay(false)));

  // 3. Systems Pillars & Orbital Regime Simulator
  const pillarItems = document.querySelectorAll(".pillar-item");
  const regimeButtons = document.querySelectorAll(".regime-btn");
  const craftMarker = document.getElementById("craftMarker");
  const readoutAltitude = document.getElementById("readoutAltitude");
  const readoutDeltaV = document.getElementById("readoutDeltaV");
  const readoutPayload = document.getElementById("readoutPayload");
  const readoutTransit = document.getElementById("readoutTransit");

  const pillarToRegime = {
    assembly: "leo",
    propulsion: "geo",
    beaming: "cislunar"
  };

  function setRegime(regimeKey) {
    const data = ORBIT_REGIMES[regimeKey];
    if (!data) return;

    regimeButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.regime === regimeKey);
    });

    document.querySelectorAll(".orbit-ring").forEach((ring) => {
      ring.classList.toggle("is-highlighted", ring.id === data.ringId);
    });

    if (craftMarker) {
      craftMarker.setAttribute("transform", data.marker);
    }

    readoutAltitude.textContent = data.altitude;
    readoutDeltaV.textContent = data.deltaV;
    readoutPayload.textContent = data.payload;
    readoutTransit.textContent = data.transit;
  }

  pillarItems.forEach((item) => {
    item.addEventListener("click", () => {
      pillarItems.forEach((p) => {
        const isCurrent = p === item;
        p.classList.toggle("is-active", isCurrent);
        p.setAttribute("aria-selected", String(isCurrent));
      });
      const mappedRegime = pillarToRegime[item.dataset.pillar];
      if (mappedRegime) setRegime(mappedRegime);
    });
  });

  regimeButtons.forEach((btn) => {
    btn.addEventListener("click", () => setRegime(btn.dataset.regime));
  });

  // 4. Mission Dossier Modal
  const modal = document.getElementById("dossierModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalImage = document.getElementById("modalImage");
  const modalBadge = document.getElementById("modalBadge");
  const modalCode = document.getElementById("modalCode");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalReserveBtn = document.getElementById("modalReserveBtn");
  const missionSelect = document.getElementById("missionSelect");

  let currentMissionKey = null;

  function openDossier(key) {
    const mission = MISSIONS_DATA[key];
    if (!mission) return;

    currentMissionKey = key;
    modalImage.src = mission.image;
    modalImage.alt = mission.alt;
    modalBadge.textContent = mission.badge;
    modalCode.textContent = mission.code;
    modalTitle.textContent = mission.title;
    modalDesc.textContent = mission.description;

    modalSpecs.innerHTML = mission.specs
      .map(
        (spec) => `
        <div>
          <span class="dossier-spec-label">${spec.label}</span>
          <span class="dossier-spec-val">${spec.val}</span>
        </div>
      `
      )
      .join("");

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDossier() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-mission]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openDossier(btn.dataset.openMission);
    });
  });

  document.querySelectorAll(".mission-card").forEach((card) => {
    card.addEventListener("click", () => openDossier(card.dataset.mission));
  });

  modalBackdrop.addEventListener("click", closeDossier);
  modalClose.addEventListener("click", closeDossier);

  modalReserveBtn.addEventListener("click", () => {
    const mission = MISSIONS_DATA[currentMissionKey];
    if (mission && missionSelect) {
      missionSelect.value = mission.selectValue;
    }
    closeDossier();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal.classList.contains("is-open")) closeDossier();
      if (overlay.classList.contains("is-open")) toggleOverlay(false);
      if (googleSetupModal?.classList.contains("is-open")) closeGoogleSetup();
    }
  });

  // 5. Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const appConfig = window.SPACEFORM_CONFIG || {};
  const RECIPIENT_EMAIL = appConfig.recipientEmail || "nikola36900@gmail.com";
  const STORAGE_USER_KEY = "spaceform_google_user";
  const STORAGE_CLIENT_ID_KEY = "spaceform_google_client_id";

  // 6. Copy Email Button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyHint = document.getElementById("copyHint");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(RECIPIENT_EMAIL);
        copyHint.textContent = "COPIED";
      } catch {
        copyHint.textContent = "READY";
      }
      setTimeout(() => {
        copyHint.textContent = "COPY";
      }, 2200);
    });
  }

  // 7. Google Identity Services (Login / Profile Auto-Fill)
  const headerAuthSlot = document.getElementById("headerAuthSlot");
  const formAuthStatus = document.getElementById("formAuthStatus");
  const formGoogleBtn = document.getElementById("formGoogleBtn");
  const gisButtonContainer = document.getElementById("gisButtonContainer");
  const overlayAuthStatus = document.getElementById("overlayAuthStatus");
  const overlayAuthEmail = document.getElementById("overlayAuthEmail");

  const googleSetupModal = document.getElementById("googleSetupModal");
  const googleSetupBackdrop = document.getElementById("googleSetupBackdrop");
  const googleSetupClose = document.getElementById("googleSetupClose");
  const googleClientIdForm = document.getElementById("googleClientIdForm");
  const clientIdInput = document.getElementById("clientIdInput");
  const setupFeedback = document.getElementById("setupFeedback");

  let activeUser = null;
  let gisInitialized = false;

  function getGoogleClientId() {
    return (
      (appConfig.googleClientId && appConfig.googleClientId.trim()) ||
      localStorage.getItem(STORAGE_CLIENT_ID_KEY) ||
      ""
    );
  }

  function decodeGoogleJwt(token) {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  }

  function openGoogleSetup() {
    if (!googleSetupModal) return;
    if (clientIdInput) clientIdInput.value = getGoogleClientId();
    if (setupFeedback) setupFeedback.textContent = "";
    googleSetupModal.classList.add("is-open");
    googleSetupModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeGoogleSetup() {
    if (!googleSetupModal) return;
    googleSetupModal.classList.remove("is-open");
    googleSetupModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  googleSetupBackdrop?.addEventListener("click", closeGoogleSetup);
  googleSetupClose?.addEventListener("click", closeGoogleSetup);

  function renderAuthUI() {
    const orgInput = document.getElementById("orgName");
    const emailInput = document.getElementById("emailInput");

    if (activeUser) {
      if (headerAuthSlot) {
        headerAuthSlot.innerHTML = `
          <div class="user-chip">
            <img class="user-avatar" src="${activeUser.picture || ""}" alt="${activeUser.name}" referrerpolicy="no-referrer" />
            <span class="user-name">${activeUser.name}</span>
            <button type="button" class="user-signout" id="signOutBtn">SIGN OUT</button>
          </div>
        `;
        document.getElementById("signOutBtn")?.addEventListener("click", signOutGoogle);
      }

      if (formAuthStatus) {
        formAuthStatus.textContent = `Verified as ${activeUser.name} (${activeUser.email})`;
      }
      if (formGoogleBtn) formGoogleBtn.hidden = true;
      if (gisButtonContainer) gisButtonContainer.hidden = true;

      if (overlayAuthStatus) overlayAuthStatus.textContent = activeUser.name;
      if (overlayAuthEmail) overlayAuthEmail.textContent = activeUser.email;

      if (orgInput && !orgInput.value.trim()) orgInput.value = activeUser.name;
      if (emailInput && !emailInput.value.trim()) emailInput.value = activeUser.email;
    } else {
      if (headerAuthSlot) {
        headerAuthSlot.innerHTML = `
          <button type="button" class="auth-pill" id="headerGoogleBtn">
            <svg class="google-g-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M21.8 12.23c0-.7-.06-1.4-.19-2.07H12v3.92h5.5a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.49Z" />
              <path fill="currentColor" d="M12 22c2.76 0 5.08-.91 6.77-2.47l-3.3-2.56c-.92.61-2.09.98-3.47.98-2.66 0-4.92-1.8-5.73-4.22H2.86v2.64A10 10 0 0 0 12 22Z" />
              <path fill="currentColor" d="M6.27 13.73A6.01 6.01 0 0 1 5.95 12c0-.6.11-1.18.32-1.73V7.63H2.86A10 10 0 0 0 2 12c0 1.61.39 3.14 1.07 4.37l3.2-2.64Z" />
              <path fill="currentColor" d="M12 6.05c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 2.99 14.76 2 12 2A10 10 0 0 0 2.86 7.63l3.41 2.64C7.08 7.85 9.34 6.05 12 6.05Z" />
            </svg>
            <span>SIGN IN</span>
          </button>
        `;
        document.getElementById("headerGoogleBtn")?.addEventListener("click", triggerGoogleLogin);
      }

      if (formAuthStatus) {
        formAuthStatus.textContent = "Sign in with Google to auto-fill & verify your inquiry";
      }
      if (overlayAuthStatus) overlayAuthStatus.textContent = "Guest Session";
      if (overlayAuthEmail) overlayAuthEmail.textContent = "Sign in with Google to verify manifest";

      const hasClientId = Boolean(getGoogleClientId());
      if (formGoogleBtn) formGoogleBtn.hidden = hasClientId && gisInitialized;
      if (gisButtonContainer) gisButtonContainer.hidden = !(hasClientId && gisInitialized);
    }
  }

  function handleGoogleCredential(response) {
    try {
      const payload = decodeGoogleJwt(response.credential);
      activeUser = {
        name: payload.name || payload.email,
        email: payload.email,
        picture: payload.picture || ""
      };
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(activeUser));
      renderAuthUI();
    } catch {
      if (formAuthStatus) {
        formAuthStatus.textContent = "Google token verification failed. Please retry.";
      }
    }
  }

  function signOutGoogle() {
    activeUser = null;
    localStorage.removeItem(STORAGE_USER_KEY);
    if (window.google?.accounts?.id) {
      window.google.accounts.id.disableAutoSelect();
    }
    renderAuthUI();
    initGoogleIdentity();
  }

  function initGoogleIdentity() {
    const clientId = getGoogleClientId();
    if (!clientId || !window.google?.accounts?.id) {
      renderAuthUI();
      return;
    }

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: handleGoogleCredential
    });

    if (gisButtonContainer) {
      gisButtonContainer.innerHTML = "";
      window.google.accounts.id.renderButton(gisButtonContainer, {
        theme: "filled_black",
        size: "medium",
        text: "continue_with",
        shape: "rectangular"
      });
    }
    gisInitialized = true;
    renderAuthUI();
  }

  function triggerGoogleLogin() {
    const clientId = getGoogleClientId();
    if (!clientId) {
      openGoogleSetup();
      return;
    }
    if (!gisInitialized) {
      initGoogleIdentity();
    }
    if (window.google?.accounts?.id) {
      window.google.accounts.id.prompt((notification) => {
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    } else {
      openGoogleSetup();
    }
  }

  formGoogleBtn?.addEventListener("click", triggerGoogleLogin);

  googleClientIdForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = clientIdInput?.value.trim() || "";
    if (!entered.includes(".apps.googleusercontent.com")) {
      setupFeedback.textContent = "ENTER A VALID *.apps.googleusercontent.com CLIENT ID.";
      return;
    }
    localStorage.setItem(STORAGE_CLIENT_ID_KEY, entered);
    gisInitialized = false;
    initGoogleIdentity();
    closeGoogleSetup();
    triggerGoogleLogin();
  });

  // Restore saved Google session and initialize GIS once loaded
  try {
    const saved = localStorage.getItem(STORAGE_USER_KEY);
    if (saved) activeUser = JSON.parse(saved);
  } catch {
    activeUser = null;
  }
  renderAuthUI();
  window.addEventListener("load", initGoogleIdentity);

  // 8. Payload Inquiry Form -> Dispatches Full Details to nikola36900@gmail.com
  const inquiryForm = document.getElementById("inquiryForm");
  const formFeedback = document.getElementById("formFeedback");
  const submitBtnLabel = document.getElementById("submitBtnLabel");
  const mailtoFallback = document.getElementById("mailtoFallback");

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const org = document.getElementById("orgName").value.trim();
      const email = document.getElementById("emailInput").value.trim();
      const mission = document.getElementById("missionSelect").value;
      const brief = document.getElementById("briefInput").value.trim();

      if (!org || !email || !email.includes("@") || !brief) {
        formFeedback.textContent = "COMPLETE ALL REQUIRED TELEMETRY FIELDS.";
        if (mailtoFallback) mailtoFallback.hidden = true;
        return;
      }

      const txId = `SF-${Math.floor(1000 + Math.random() * 9000)}`;
      const verifiedAccount = activeUser
        ? `${activeUser.name} <${activeUser.email}>`
        : "Guest (not signed in via Google)";
      const timestamp = new Date().toISOString();

      const emailBodyText = [
        `SPACEFORM PAYLOAD INQUIRY [${txId}]`,
        `Organization / Name: ${org}`,
        `Return Email: ${email}`,
        `Target Program: ${mission}`,
        `Google Account: ${verifiedAccount}`,
        `Submitted At (UTC): ${timestamp}`,
        ``,
        `Payload / Mission Brief:`,
        brief
      ].join("\n");

      const mailtoHref = `mailto:${encodeURIComponent(RECIPIENT_EMAIL)}?subject=${encodeURIComponent(
        `SPACEFORM Inquiry [${txId}] — ${mission}`
      )}&body=${encodeURIComponent(emailBodyText)}`;

      if (mailtoFallback) {
        mailtoFallback.href = mailtoHref;
      }

      if (submitBtnLabel) submitBtnLabel.textContent = "TRANSMITTING...";
      formFeedback.textContent = `ROUTING TO ${RECIPIENT_EMAIL.toUpperCase()}...`;

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            _subject: `SPACEFORM Inquiry [${txId}] — ${mission}`,
            _template: "table",
            _replyto: email,
            Reference_ID: txId,
            Organization_or_Name: org,
            Return_Email: email,
            Target_Program: mission,
            Google_Account: verifiedAccount,
            Payload_Mission_Brief: brief,
            Submitted_At_UTC: timestamp
          })
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === "false") {
          throw new Error(data.message || "Relay returned non-OK status");
        }

        formFeedback.textContent = `DISPATCHED [${txId}] TO ${RECIPIENT_EMAIL}`;
        if (mailtoFallback) mailtoFallback.hidden = false;
        inquiryForm.reset();
        renderAuthUI();
      } catch {
        formFeedback.textContent = `OFFLINE / ACTIVATION NEEDED — USE DIRECT MAILTO [${txId}]`;
        if (mailtoFallback) mailtoFallback.hidden = false;
      } finally {
        if (submitBtnLabel) submitBtnLabel.textContent = "TRANSMIT INQUIRY";
      }
    });
  }
});

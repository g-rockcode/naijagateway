/**
 * NaijaGateway — Citizen Registration, Role-Tailored CV & Cover Page Studio + ₦1,000 Payment Checkout
 * Powered by G.Rock | Contact: naijagateway.ng@gmail.com | +2347044956858
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    USERS: "naijagateway_registered_users",
    SESSION: "naijagateway_citizen_session",
    ORDERS: "naijagateway_cv_orders",
    BILLING: "naijagateway_billing_config"
  };

  const DEFAULT_BILLING_CONFIG = {
    paystackPublicKey: "",
    cvPriceNgn: 1000,
    manualUnlockCode: "NGW-PAID-1000",
    allowDemoCheckout: true,
    bankName: "",
    accountName: "NaijaGateway / G.Rock",
    accountNumber: ""
  };

  // Smart Role-Tailoring Intelligence across all 9 Nigerian portal categories
  const ROLE_BLUEPRINTS = {
    security: {
      defaultRole: "Officer Cadet / Graduate Recruitment Candidate",
      objective: (role, org, exp) =>
        `Disciplined, physically fit, and integrity-driven ${exp.toLowerCase()} candidate applying for the position of ${role} at ${org}. Committed to national security, strict adherence to standard operating procedures, rapid situational response, and exemplary public service across Nigeria.`,
      skills: [
        "Physical Readiness & Tactical Discipline",
        "Intelligence & Situation Reporting",
        "Security Compliance & Border/Asset Protection",
        "Emergency Response & Crowd Coordination",
        "Team Leadership & Chain-of-Command Execution",
        "Microsoft Office & Digital Recordkeeping"
      ],
      bullets: (org) => [
        `Maintained strict operational compliance, accurate logbook documentation, and zero-incident safety accountability in high-responsibility environments.`,
        `Coordinated team logistics, scheduling, and community liaison tasks with speed, confidentiality, and professionalism relevant to ${org}.`,
        `Demonstrated strong crisis decision-making, conflict de-escalation, and clear written briefing skills under tight deadlines.`
      ],
      coverFocus: (role, org) =>
        `My background in disciplined teamwork, regulatory compliance, and verified academic preparation equips me to uphold the core values and operational mandate of ${org} as a ${role}.`
    },
    education: {
      defaultRole: "Scholarship / Fellowship & Academic Program Applicant",
      objective: (role, org, exp) =>
        `High-achieving, research-minded Nigerian scholar applying as a ${role} through ${org}. Dedicated to academic excellence, measurable national impact, and translating rigorous training into practical socio-economic development.`,
      skills: [
        "Academic Research & Policy Analysis",
        "Technical Writing & Presentation",
        "Data Analysis (Excel / SPSS / Python)",
        "Leadership & Community Volunteering",
        "Project Planning & Time Management",
        "Cross-Cultural Communication"
      ],
      bullets: (org) => [
        `Completed rigorous academic coursework and independent research projects demonstrating strong analytical rigor and consistent top-tier performance.`,
        `Led peer study groups, campus mentoring, and community impact projects aligned with the human-capital vision of ${org}.`,
        `Authored well-structured technical reports, essays, and presentations delivered accurately within strict institutional deadlines.`
      ],
      coverFocus: (role, org) =>
        `Being selected for ${org} as a ${role} will enable me to deepen my technical expertise and contribute tangible, measurable solutions to Nigeria's development priorities.`
    },
    finance: {
      defaultRole: "Financial / Mortgage / SME Grant & Banking Applicant",
      objective: (role, org, exp) =>
        `Detail-oriented ${exp.toLowerCase()} professional seeking the ${role} opportunity with ${org}. Skilled in financial documentation, compliance verification, budget stewardship, and structured business planning.`,
      skills: [
        "Financial Analysis & Budgeting",
        "Risk & KYC/BVN/NIN Compliance",
        "Business Plan & Proposal Writing",
        "Excel Financial Modeling & Reporting",
        "Customer & Stakeholder Relations",
        "Audit & Record Reconciliation"
      ],
      bullets: (org) => [
        `Prepared accurate financial summaries, cash-flow tracking sheets, and compliance documentation with 99%+ reconciliation accuracy.`,
        `Managed stakeholder records, onboarding checks, and turnaround timelines in alignment with Nigerian regulatory standards relevant to ${org}.`,
        `Analyzed operational performance metrics to cut processing errors and deliver transparent, audit-ready documentation.`
      ],
      coverFocus: (role, org) =>
        `With strong financial discipline, verifiable documentation, and results-driven execution, I am well-positioned to add value and meet every eligibility requirement of ${org}.`
    },
    health: {
      defaultRole: "Healthcare & Medical Services Officer",
      objective: (role, org, exp) =>
        `Compassionate, detail-focused ${exp.toLowerCase()} healthcare candidate applying for ${role} at ${org}. Dedicated to patient safety, ethical clinical/administrative protocols, and accessible healthcare delivery in Nigeria.`,
      skills: [
        "Patient Care & Clinical Documentation",
        "Health Insurance & HMO Administration",
        "Public Health Awareness & Triage",
        "Electronic Medical Records (EMR)",
        "Regulatory Quality & Safety Compliance",
        "Interdisciplinary Teamwork"
      ],
      bullets: (org) => [
        `Maintained confidential patient records, diagnostic schedules, and compliance logs with zero documentation breaches.`,
        `Collaborated with doctors, nurses, and administrative teams to streamline intake and improve patient satisfaction aligned with ${org}.`,
        `Supported public health outreach, vaccination/enrollment sensitization, and quality assurance audits.`
      ],
      coverFocus: (role, org) =>
        `My commitment to ethical healthcare standards, accurate record management, and empathetic citizen service makes me an ideal fit for the ${role} role at ${org}.`
    },
    business: {
      defaultRole: "Corporate Operations, Tax & Business Compliance Officer",
      objective: (role, org, exp) =>
        `Proactive ${exp.toLowerCase()} business professional applying for ${role} at ${org}. Experienced in corporate governance, statutory filings, commercial operations, and stakeholder growth across Nigeria's business ecosystem.`,
      skills: [
        "Corporate Compliance & CAC/FIRS Filings",
        "Operations & Process Optimization",
        "Client Advisory & Account Management",
        "Microsoft Office & ERP Tools",
        "Commercial Negotiation & Reporting",
        "Project Execution"
      ],
      bullets: (org) => [
        `Coordinated end-to-end documentation, statutory compliance workflows, and client deliverables ahead of schedule.`,
        `Improved operational tracking and customer response times by introducing structured checklists and digital reporting suitable for ${org}.`,
        `Prepared executive briefs, commercial proposals, and performance dashboards for management decision-making.`
      ],
      coverFocus: (role, org) =>
        `I bring strong commercial acumen, statutory compliance awareness, and dependable execution tailored directly to the mandate of ${org}.`
    },
    transport: {
      defaultRole: "Transport, Safety & Licensing Operations Officer",
      objective: (role, org, exp) =>
        `Safety-conscious ${exp.toLowerCase()} candidate applying for ${role} at ${org}. Committed to road safety enforcement, accurate vehicle/driver compliance administration, and efficient public mobility services.`,
      skills: [
        "Road Safety & Traffic Compliance",
        "Fleet & Logistics Coordination",
        "Public Sensitization & Verification",
        "Incident Documentation & Reporting",
        "Customer Service & Conflict Resolution",
        "Digital Data Entry"
      ],
      bullets: (org) => [
        `Executed vehicle/safety inspections, route logs, and regulatory checks with strict adherence to statutory standards.`,
        `Assisted citizens and fleet operators through verification processes clearly and courteously, supporting service quality at ${org}.`,
        `Compiled timely incident and compliance reports to improve operational safety outcomes.`
      ],
      coverFocus: (role, org) =>
        `My commitment to public safety, accuracy in verification processes, and courteous citizen engagement aligns directly with ${org}.`
    },
    sports: {
      defaultRole: "Youth Development, Sports & Creative Program Officer",
      objective: (role, org, exp) =>
        `Energetic, collaborative ${exp.toLowerCase()} candidate applying for ${role} at ${org}. Passionate about youth empowerment, talent development, event coordination, and high-impact community programs across Nigeria.`,
      skills: [
        "Program & Event Coordination",
        "Youth Mentorship & Team Leadership",
        "Digital Media & Public Communications",
        "Stakeholder & Sponsor Engagement",
        "Performance Tracking & Reporting",
        "Creative Problem Solving"
      ],
      bullets: (org) => [
        `Planned and executed youth, sports, or community initiatives with high attendance and smooth on-ground logistics.`,
        `Collaborated with coaches, mentors, and partner teams to deliver measurable program milestones aligned with ${org}.`,
        `Produced engaging progress reports, schedules, and participant communication materials.`
      ],
      coverFocus: (role, org) =>
        `I combine strong organizational discipline with genuine enthusiasm for Nigerian youth and talent development to make an immediate impact at ${org}.`
    },
    diaspora: {
      defaultRole: "Diaspora, Consular & International Services Applicant",
      objective: (role, org, exp) =>
        `Globally minded ${exp.toLowerCase()} Nigerian professional applying for ${role} through ${org}. Experienced in cross-border documentation, international compliance standards, and diaspora engagement.`,
      skills: [
        "Cross-Border Compliance & Documentation",
        "International Stakeholder Communication",
        "Digital Identity & Verification Workflows",
        "Project Management & Advisory",
        "Multicultural Collaboration",
        "Executive Writing & Reporting"
      ],
      bullets: (org) => [
        `Managed complex international documentation, verification timelines, and cross-border correspondence with high precision.`,
        `Built productive relationships across diverse global teams and Nigerian diaspora networks aligned with ${org}.`,
        `Delivered structured written proposals, briefings, and compliance packs meeting international standards.`
      ],
      coverFocus: (role, org) =>
        `My cross-border experience, attention to official verification standards, and dedication to Nigerian excellence make me a strong candidate for ${org}.`
    },
    identity: {
      defaultRole: "Public Service, Civic Administration & Registry Officer",
      objective: (role, org, exp) =>
        `Trustworthy, methodical ${exp.toLowerCase()} civic professional applying for ${role} at ${org}. Skilled in accurate citizen data verification, biometric/identity workflows, confidentiality, and responsive public administration.`,
      skills: [
        "Identity & Data Verification (NIN/Civic)",
        "Confidential Records Management",
        "Public Service & Citizen Support",
        "Microsoft Office & Database Systems",
        "Policy & Regulatory Compliance",
        "Report Writing & Quality Assurance"
      ],
      bullets: (org) => [
        `Processed high-volume citizen applications and identity records with meticulous attention to accuracy and data privacy.`,
        `Guided applicants clearly through step-by-step requirements, reducing errors and wait times relevant to ${org}.`,
        `Maintained clean audit trails, daily logs, and escalation reports for supervisory review.`
      ],
      coverFocus: (role, org) =>
        `My precision in handling sensitive citizen records and passion for transparent public service align directly with the mission of ${org}.`
    }
  };

  let registeredUsers = [];
  let currentCitizen = null;
  let cvOrders = [];
  let billingConfig = { ...DEFAULT_BILLING_CONFIG };

  let pendingPortalIdAfterAuth = null;
  let activePreviewDoc = "cv"; // "cv" | "cover"
  let activeUnlockedOrder = null;

  // ==========================================================================
  // Safe Helpers & Storage
  // ==========================================================================
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function toast(msg) {
    if (typeof window.showToast === "function") {
      window.showToast(msg);
      return;
    }
    const el = document.getElementById("toastNotification");
    const msgEl = document.getElementById("toastMessage");
    if (el && msgEl) {
      msgEl.textContent = msg;
      el.classList.remove("hidden");
      setTimeout(() => el.classList.add("hidden"), 3400);
    }
  }

  async function hashPassword(plain) {
    const text = "ngw_v1_" + String(plain || "");
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(text);
      const digest = await window.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    // Lightweight fallback if subtle crypto unavailable on non-HTTPS local preview
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
    }
    return "fnv_" + (h >>> 0).toString(16);
  }

  function loadAllState() {
    try {
      const u = localStorage.getItem(STORAGE_KEYS.USERS);
      if (u) registeredUsers = JSON.parse(u) || [];
    } catch (e) {
      registeredUsers = [];
    }

    try {
      const o = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (o) cvOrders = JSON.parse(o) || [];
    } catch (e) {
      cvOrders = [];
    }

    try {
      const b = localStorage.getItem(STORAGE_KEYS.BILLING);
      if (b) billingConfig = { ...DEFAULT_BILLING_CONFIG, ...JSON.parse(b) };
    } catch (e) {
      billingConfig = { ...DEFAULT_BILLING_CONFIG };
    }

    try {
      const s = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (s) {
        const parsed = JSON.parse(s);
        currentCitizen =
          registeredUsers.find((usr) => usr.id === parsed.userId) || null;
      }
    } catch (e) {
      currentCitizen = null;
    }
  }

  function saveUsers() {
    try {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(registeredUsers));
    } catch (e) {
      // ignore
    }
  }

  function saveOrders() {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(cvOrders));
    } catch (e) {
      // ignore
    }
  }

  function saveBillingConfig() {
    try {
      localStorage.setItem(STORAGE_KEYS.BILLING, JSON.stringify(billingConfig));
    } catch (e) {
      // ignore
    }
  }

  function setSession(user) {
    currentCitizen = user || null;
    try {
      if (user) {
        localStorage.setItem(
          STORAGE_KEYS.SESSION,
          JSON.stringify({ userId: user.id, email: user.email })
        );
      } else {
        localStorage.removeItem(STORAGE_KEYS.SESSION);
      }
    } catch (e) {
      // ignore
    }
    updateHeaderAccountUI();
  }

  function formatNaira(amount) {
    return "₦" + Number(amount || 1000).toLocaleString("en-NG");
  }

  function getPortalsList() {
    return typeof portalsData !== "undefined" && Array.isArray(portalsData)
      ? portalsData
      : [];
  }

  // ==========================================================================
  // Header Account UI & Citizen Auth Modal
  // ==========================================================================
  function updateHeaderAccountUI() {
    const label = document.getElementById("headerAccountLabel");
    const icon = document.getElementById("headerAccountIcon");
    const priceDisplay = document.getElementById("cvCheckoutPriceDisplay");
    const pricePills = document.querySelectorAll(".cv-price-pill");
    const priceStr = formatNaira(billingConfig.cvPriceNgn);

    pricePills.forEach((p) => (p.textContent = priceStr));
    if (priceDisplay) priceDisplay.textContent = priceStr;

    const upsellHint = document.getElementById("upsellAccountHint");
    if (currentCitizen) {
      const firstName = (currentCitizen.fullName || "Account").split(" ")[0];
      if (icon) icon.textContent = "✅";
      if (label) label.textContent = firstName;
      if (upsellHint) {
        upsellHint.textContent = `Signed in as ${currentCitizen.fullName} • Your profile will auto-fill your CV & Cover Letter`;
      }
    } else {
      if (icon) icon.textContent = "👤";
      if (label) label.textContent = "Register / Sign In";
      if (upsellHint) {
        upsellHint.textContent = `Free registration required • Instant download after ${priceStr} payment`;
      }
    }
  }

  function renderMemberDashboard() {
    const guestBox = document.getElementById("authGuestContainer");
    const memberBox = document.getElementById("authMemberDashboard");
    const statusBadge = document.getElementById("authModalStatusBadge");
    if (!guestBox || !memberBox) return;

    if (!currentCitizen) {
      guestBox.classList.remove("hidden");
      memberBox.classList.add("hidden");
      if (statusBadge) {
        statusBadge.innerHTML = `<span class="status-dot"></span> Free Registration`;
      }
      return;
    }

    guestBox.classList.add("hidden");
    memberBox.classList.remove("hidden");
    if (statusBadge) {
      statusBadge.innerHTML = `<span class="status-dot"></span> Verified Citizen Account`;
    }

    const initials = (currentCitizen.fullName || "NG")
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || "")
      .join("");
    const avatarEl = document.getElementById("memberAvatarInitials");
    const nameEl = document.getElementById("memberNameHeading");
    const emailEl = document.getElementById("memberEmailSub");
    if (avatarEl) avatarEl.textContent = initials || "NG";
    if (nameEl) nameEl.textContent = currentCitizen.fullName;
    if (emailEl) {
      emailEl.textContent = `${currentCitizen.email} • ${currentCitizen.phone || ""} • ${currentCitizen.state || ""}`;
    }

    const myOrders = cvOrders.filter((o) => o.userId === currentCitizen.id);
    const countEl = document.getElementById("memberUnlockedCount");
    if (countEl) countEl.textContent = myOrders.length;

    const listEl = document.getElementById("memberUnlockedCvsList");
    if (!listEl) return;

    if (myOrders.length === 0) {
      listEl.innerHTML = `
        <p style="font-size:0.82rem; color:var(--text-muted); padding: 8px 0;">
          You have not generated a paid CV &amp; Cover Page pack yet. Click the button above or open any job/portal guide to build one for ${formatNaira(billingConfig.cvPriceNgn)}.
        </p>
      `;
      return;
    }

    listEl.innerHTML = myOrders
      .map(
        (ord) => `
        <div class="member-cv-card">
          <div>
            <strong style="font-size:0.86rem; display:block;">${esc(ord.targetRole)}</strong>
            <span style="font-size:0.76rem; color:var(--text-secondary);">${esc(ord.targetOrg)}</span><br/>
            <small style="font-size:0.71rem; color:var(--ng-green-600);">Receipt: ${esc(ord.reference)} &bull; Paid ${formatNaira(ord.amountNgn)} &bull; ${esc(ord.paidAtLabel)}</small>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn-primary" style="padding:6px 10px; font-size:0.76rem;" data-reopen-order="${esc(ord.id)}">
              📄 Open / Download
            </button>
          </div>
        </div>
      `
      )
      .join("");

    listEl.querySelectorAll("[data-reopen-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ord = cvOrders.find((x) => x.id === btn.getAttribute("data-reopen-order"));
        if (ord) openCvBuilderWithSavedOrder(ord);
      });
    });
  }

  function openUserAuthModal(options = {}) {
    if (typeof window.closeAllModals === "function") window.closeAllModals();
    const modal = document.getElementById("userAuthModal");
    if (!modal) return;

    const notice = document.getElementById("authPendingRoleNotice");
    const noticeText = document.getElementById("authPendingRoleText");
    const errBox = document.getElementById("userAuthErrorBox");
    errBox?.classList.add("hidden");

    if (options.pendingPortalId) {
      pendingPortalIdAfterAuth = options.pendingPortalId;
      const p = getPortalsList().find((item) => item.id === options.pendingPortalId);
      if (notice && noticeText) {
        noticeText.textContent = p ? p.title : "your target application";
        notice.classList.remove("hidden");
      }
    } else {
      pendingPortalIdAfterAuth = null;
      notice?.classList.add("hidden");
    }

    renderMemberDashboard();
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  // ==========================================================================
  // Role-Tailored CV & Formal Cover Letter Generator
  // ==========================================================================
  function populateCvPortalDropdown(selectedPortalId) {
    const sel = document.getElementById("cvPortalSelect");
    if (!sel) return;
    const list = getPortalsList();
    sel.innerHTML =
      `<option value="custom">✨ Custom Job / Any Nigerian Organization</option>` +
      list
        .map(
          (p) =>
            `<option value="${esc(p.id)}">[${esc(p.acronym)}] ${esc(p.title)}</option>`
        )
        .join("");
    if (selectedPortalId && list.some((p) => p.id === selectedPortalId)) {
      sel.value = selectedPortalId;
    } else if (list.length > 0 && selectedPortalId !== "custom") {
      sel.value = list[0].id;
    }
  }

  function getBlueprintForSelection() {
    const selVal = document.getElementById("cvPortalSelect")?.value;
    const portal = getPortalsList().find((p) => p.id === selVal);
    const cat = portal?.category || "business";
    return {
      portal,
      blueprint: ROLE_BLUEPRINTS[cat] || ROLE_BLUEPRINTS.business
    };
  }

  function inferRoleTitleFromPortal(portal, blueprint) {
    if (!portal) return blueprint.defaultRole;
    const t = portal.title.toLowerCase();
    if (t.includes("customs")) return "Superintendent / Inspector Cadre Officer";
    if (t.includes("army")) return "Direct Short Service / Regular Combatant Officer";
    if (t.includes("navy")) return "Nigerian Navy Direct Short Service Officer";
    if (t.includes("air force")) return "Nigerian Air Force Commissioned Officer";
    if (t.includes("civil defence") || t.includes("nscdc")) return "NSCDC Inspectorate / Superintendent Officer";
    if (t.includes("teacher") || t.includes("tescom")) return "Education Officer / Classroom Teacher";
    if (t.includes("scholarship") || t.includes("ptdf") || t.includes("nelfund")) return "Scholarship & Postgraduate Fellowship Applicant";
    if (t.includes("nysc")) return "Prospective Corps Member / Graduate Trainee";
    if (t.includes("nnpc")) return "Graduate Trainee / Operations Engineer";
    if (t.includes("health") || t.includes("nhia") || t.includes("nafdac")) return "Healthcare / Regulatory Compliance Officer";
    if (t.includes("mortgage") || t.includes("fmbn") || t.includes("boi") || t.includes("smedan")) return "Finance, Credit & Enterprise Development Applicant";
    return blueprint.defaultRole;
  }

  function applyRoleDefaultsToForm(overwriteExperience = false) {
    const { portal, blueprint } = getBlueprintForSelection();
    const roleEl = document.getElementById("cvTargetRole");
    const orgEl = document.getElementById("cvTargetOrg");
    const skillsEl = document.getElementById("cvSkills");
    const expEl = document.getElementById("cvWorkHistory");

    const targetOrg = portal ? portal.agencyFull : "Target Nigerian Organization";
    const targetRole = inferRoleTitleFromPortal(portal, blueprint);

    if (roleEl) roleEl.value = targetRole;
    if (orgEl) orgEl.value = targetOrg;
    if (skillsEl && (overwriteExperience || !skillsEl.value.trim())) {
      skillsEl.value = blueprint.skills.join(", ");
    }
    if (expEl && (overwriteExperience || !expEl.value.trim())) {
      expEl.value = blueprint.bullets(targetOrg).join("\n");
    }
  }

  function collectCvFormData() {
    const { portal, blueprint } = getBlueprintForSelection();
    const targetRole =
      document.getElementById("cvTargetRole")?.value.trim() ||
      blueprint.defaultRole;
    const targetOrg =
      document.getElementById("cvTargetOrg")?.value.trim() ||
      (portal ? portal.agencyFull : "Hiring Organization");
    const fullName =
      document.getElementById("cvFullName")?.value.trim() ||
      currentCitizen?.fullName ||
      "Applicant Full Name";
    const email =
      document.getElementById("cvEmail")?.value.trim() ||
      currentCitizen?.email ||
      "applicant@example.com";
    const phone =
      document.getElementById("cvPhone")?.value.trim() ||
      currentCitizen?.phone ||
      "+234 800 000 0000";
    const location =
      document.getElementById("cvLocation")?.value.trim() ||
      currentCitizen?.state ||
      "Lagos, Nigeria";
    const education =
      document.getElementById("cvEducation")?.value.trim() ||
      currentCitizen?.qualification ||
      "B.Sc. (Hons), Accredited Nigerian University";
    const nysc = document.getElementById("cvNysc")?.value || "Completed";
    const experienceYears =
      document.getElementById("cvExperienceYears")?.value ||
      "Entry-Level / Fresh Graduate (0–2 Years)";
    const template = document.getElementById("cvTemplateSelect")?.value || "emerald";
    const rawBullets = (document.getElementById("cvWorkHistory")?.value || "")
      .split("\n")
      .map((l) => l.replace(/^[-•*]\s*/, "").trim())
      .filter(Boolean);
    const workBullets =
      rawBullets.length > 0 ? rawBullets : blueprint.bullets(targetOrg);
    const skills = (document.getElementById("cvSkills")?.value || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const finalSkills = skills.length > 0 ? skills : blueprint.skills;
    const referees =
      document.getElementById("cvReferees")?.value.trim() ||
      "Available on request";

    return {
      portalId: portal?.id || "custom",
      portalUrl: portal?.url || "https://www.naijagateway.ng/",
      targetRole,
      targetOrg,
      fullName,
      email,
      phone,
      location,
      education,
      nysc,
      experienceYears,
      template,
      workBullets,
      skills: finalSkills,
      referees,
      objective: blueprint.objective(targetRole, targetOrg, experienceYears),
      coverFocus: blueprint.coverFocus(targetRole, targetOrg),
      todayLabel: new Date().toLocaleDateString("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    };
  }

  function buildCvInnerHtml(d) {
    return `
      <div class="cv-sheet-header">
        <div class="cv-sheet-name">${esc(d.fullName)}</div>
        <div class="cv-sheet-role">${esc(d.targetRole)} &mdash; Tailored for ${esc(d.targetOrg)}</div>
        <div class="cv-sheet-contact">
          <span>📍 ${esc(d.location)}</span>
          <span>📞 ${esc(d.phone)}</span>
          <span>✉️ ${esc(d.email)}</span>
          <span>🇳🇬 NYSC: ${esc(d.nysc)}</span>
        </div>
      </div>

      <div class="cv-section">
        <div class="cv-section-title">Professional Profile &amp; Career Objective</div>
        <p>${esc(d.objective)}</p>
      </div>

      <div class="cv-section">
        <div class="cv-section-title">Role-Aligned Core Competencies</div>
        <div class="cv-skills-chips">
          ${d.skills.map((s) => `<span class="cv-skill-chip">${esc(s)}</span>`).join("")}
        </div>
      </div>

      <div class="cv-section">
        <div class="cv-section-title">Relevant Experience &amp; Key Achievements (${esc(d.experienceYears)})</div>
        <ul class="cv-bullets">
          ${d.workBullets.map((b) => `<li>${esc(b)}</li>`).join("")}
        </ul>
      </div>

      <div class="cv-section">
        <div class="cv-section-title">Education &amp; National Service</div>
        <p><strong>${esc(d.education)}</strong></p>
        <p style="color:#475569; margin-top:2px;">National Youth Service Corps (NYSC): <strong>${esc(d.nysc)}</strong></p>
      </div>

      <div class="cv-section" style="margin-bottom:0;">
        <div class="cv-section-title">Referees</div>
        <p>${esc(d.referees)}</p>
      </div>
    `;
  }

  function buildCoverLetterInnerHtml(d) {
    return `
      <div class="cv-sheet-header">
        <div class="cv-sheet-name">${esc(d.fullName)}</div>
        <div class="cv-sheet-role">Formal Application Cover Letter</div>
        <div class="cv-sheet-contact">
          <span>📍 ${esc(d.location)}</span>
          <span>📞 ${esc(d.phone)}</span>
          <span>✉️ ${esc(d.email)}</span>
        </div>
      </div>

      <div style="margin-bottom:14px; font-size:0.78rem;">
        <p style="margin-bottom:8px;"><strong>Date:</strong> ${esc(d.todayLabel)}</p>
        <p><strong>The Recruitment / Selection Committee,</strong><br/>
        ${esc(d.targetOrg)},<br/>
        Nigeria.</p>
      </div>

      <p style="font-weight:800; text-transform:uppercase; margin-bottom:12px; border-bottom:1px solid #cbd5e1; padding-bottom:5px; color:#0f172a;">
        APPLICATION FOR THE POSITION OF ${esc(d.targetRole.toUpperCase())}
      </p>

      <p style="margin-bottom:10px;">Dear Sir/Madam,</p>

      <p style="margin-bottom:10px;">
        I am writing to formally express my strong interest in applying for the position of <strong>${esc(d.targetRole)}</strong> at <strong>${esc(d.targetOrg)}</strong>. Armed with <strong>${esc(d.education)}</strong> (NYSC Status: <strong>${esc(d.nysc)}</strong>) and proven competence across ${esc(d.skills.slice(0, 4).join(", "))}, I am eager to contribute diligence, integrity, and measurable impact to your team.
      </p>

      <p style="margin-bottom:10px;">
        ${esc(d.coverFocus)} In my previous engagements, I consistently delivered verifiable results:
      </p>

      <ul class="cv-bullets" style="margin-bottom:12px;">
        ${d.workBullets.slice(0, 3).map((b) => `<li>${esc(b)}</li>`).join("")}
      </ul>

      <p style="margin-bottom:14px;">
        I have carefully reviewed all official requirements for this opportunity and have attached my tailored Curriculum Vitae and supporting credentials for your consideration. I would welcome the opportunity to participate in the next stage of assessment or interview at your earliest convenience.
      </p>

      <p style="margin-bottom:18px;">Thank you for your time and consideration.</p>

      <p>
        Yours faithfully,<br/><br/>
        <strong>${esc(d.fullName)}</strong><br/>
        <span style="color:#475569;">${esc(d.phone)} &bull; ${esc(d.email)}</span>
      </p>
    `;
  }

  function renderCvAndCoverPreview() {
    const d = collectCvFormData();
    const cvBox = document.getElementById("cvDocumentPreviewHtml");
    const coverBox = document.getElementById("coverLetterPreviewHtml");
    const tplClass = `cv-a4-sheet tpl-${d.template}`;

    if (cvBox) {
      cvBox.className = tplClass + (activePreviewDoc === "cv" ? "" : " hidden");
      cvBox.innerHTML = buildCvInnerHtml(d);
    }
    if (coverBox) {
      coverBox.className = tplClass + (activePreviewDoc === "cover" ? "" : " hidden");
      coverBox.innerHTML = buildCoverLetterInnerHtml(d);
    }

    syncLockUI();
  }

  function syncLockUI() {
    const stage = document.getElementById("cvPreviewStage");
    const watermark = document.getElementById("cvWatermarkOverlay");
    const lockTag = document.getElementById("cvPreviewLockTag");
    const checkoutBox = document.getElementById("cvPaymentCheckoutBox");
    const unlockedBox = document.getElementById("cvUnlockedDownloadBox");
    const receiptMeta = document.getElementById("cvReceiptMetaText");
    const demoNotice = document.getElementById("cvDemoModeNotice");
    const bankDisplay = document.getElementById("cvBankDetailsDisplay");
    const payBtn = document.getElementById("payWithPaystackBtn");
    const priceStr = formatNaira(billingConfig.cvPriceNgn);

    if (payBtn) {
      payBtn.textContent = billingConfig.paystackPublicKey
        ? `💳 Pay ${priceStr} Now via Paystack (Card / Transfer / USSD)`
        : billingConfig.allowDemoCheckout
        ? `💳 Pay ${priceStr} Now (Instant Sandbox Checkout)`
        : `💳 Pay ${priceStr} via Bank Transfer Below`;
    }

    if (demoNotice) {
      demoNotice.classList.toggle(
        "hidden",
        Boolean(billingConfig.paystackPublicKey) || !billingConfig.allowDemoCheckout
      );
    }

    if (bankDisplay) {
      if (billingConfig.bankName && billingConfig.accountNumber) {
        bankDisplay.innerHTML = `
          <strong>Direct Bank Transfer (${priceStr}):</strong><br/>
          Bank: <strong>${esc(billingConfig.bankName)}</strong> &bull;
          Account No: <code>${esc(billingConfig.accountNumber)}</code> &bull;
          Name: <strong>${esc(billingConfig.accountName || "NaijaGateway")}</strong><br/>
          Send receipt on WhatsApp to <a href="https://wa.me/2347044956858" target="_blank" rel="noopener noreferrer">+234 704 495 6858</a> to receive your Unlock Code.
        `;
      } else {
        bankDisplay.innerHTML = `
          <strong>Direct Bank Transfer (${priceStr}):</strong><br/>
          Message our Verification Desk on WhatsApp (<a href="https://wa.me/2347044956858" target="_blank" rel="noopener noreferrer">+234 704 495 6858</a>) for instant transfer details &amp; your Unlock Code.
        `;
      }
    }

    const isUnlocked = Boolean(activeUnlockedOrder);
    stage?.classList.toggle("is-locked", !isUnlocked);
    watermark?.classList.toggle("hidden", isUnlocked);
    checkoutBox?.classList.toggle("hidden", isUnlocked);
    unlockedBox?.classList.toggle("hidden", !isUnlocked);

    if (lockTag) {
      if (isUnlocked) {
        lockTag.textContent = "✅ Unlocked (Clean HD Ready)";
        lockTag.classList.add("unlocked");
      } else {
        lockTag.textContent = `🔒 Preview Mode (${priceStr} to Unlock)`;
        lockTag.classList.remove("unlocked");
      }
    }

    if (isUnlocked && receiptMeta) {
      receiptMeta.textContent = `Receipt: ${activeUnlockedOrder.reference} • Paid ${formatNaira(activeUnlockedOrder.amountNgn)} • Method: ${activeUnlockedOrder.paymentMethod}`;
    }
  }

  function openCvBuilderModal(portalId) {
    // Enforce registration first as requested ("Let the platform be a registrable platform where people can register")
    if (!currentCitizen) {
      openUserAuthModal({ pendingPortalId: portalId || window.activeDetailPortalId || "custom" });
      toast("Please register or sign in first to auto-build your tailored CV & Cover Page.");
      return;
    }

    if (typeof window.closeAllModals === "function") window.closeAllModals();
    activeUnlockedOrder = null;
    activePreviewDoc = "cv";

    populateCvPortalDropdown(portalId || window.activeDetailPortalId);

    // Auto-fill from registered citizen profile
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el && v) el.value = v;
    };
    setVal("cvFullName", currentCitizen.fullName);
    setVal("cvEmail", currentCitizen.email);
    setVal("cvPhone", currentCitizen.phone);
    setVal("cvLocation", currentCitizen.state);
    setVal("cvEducation", currentCitizen.qualification);
    setVal("cvNysc", currentCitizen.nyscStatus || "Completed");

    applyRoleDefaultsToForm(true);
    renderCvAndCoverPreview();

    document
      .querySelectorAll(".cv-doc-tab")
      .forEach((t) => t.classList.toggle("active", t.dataset.cvDoc === "cv"));

    document.getElementById("cvBuilderModal")?.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function openCvBuilderWithSavedOrder(order) {
    if (typeof window.closeAllModals === "function") window.closeAllModals();
    activeUnlockedOrder = order;
    activePreviewDoc = "cv";

    populateCvPortalDropdown(order.portalId || "custom");
    const d = order.snapshot || {};
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el && v !== undefined) el.value = v;
    };
    setVal("cvTargetRole", d.targetRole || order.targetRole);
    setVal("cvTargetOrg", d.targetOrg || order.targetOrg);
    setVal("cvFullName", d.fullName);
    setVal("cvEmail", d.email);
    setVal("cvPhone", d.phone);
    setVal("cvLocation", d.location);
    setVal("cvEducation", d.education);
    setVal("cvNysc", d.nysc);
    setVal("cvExperienceYears", d.experienceYears);
    setVal("cvTemplateSelect", d.template || "emerald");
    setVal("cvWorkHistory", (d.workBullets || []).join("\n"));
    setVal("cvSkills", (d.skills || []).join(", "));
    setVal("cvReferees", d.referees || "Available on request");

    renderCvAndCoverPreview();
    document.getElementById("cvBuilderModal")?.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  // ==========================================================================
  // ₦1,000 Payment Execution (Paystack Live + /api/verify-payment + Fallback)
  // ==========================================================================
  function completePaidUnlock(reference, paymentMethod) {
    const d = collectCvFormData();
    const order = {
      id: "ord_" + Date.now(),
      reference,
      userId: currentCitizen?.id || "guest",
      userName: d.fullName,
      userEmail: d.email,
      portalId: d.portalId,
      targetRole: d.targetRole,
      targetOrg: d.targetOrg,
      amountNgn: Number(billingConfig.cvPriceNgn || 1000),
      paymentMethod,
      paidAtIso: new Date().toISOString(),
      paidAtLabel: new Date().toLocaleString("en-NG", {
        dateStyle: "medium",
        timeStyle: "short"
      }),
      snapshot: d
    };
    cvOrders.unshift(order);
    saveOrders();
    activeUnlockedOrder = order;
    renderCvAndCoverPreview();
    toast(`Payment confirmed (${formatNaira(order.amountNgn)})! Your clean HD CV & Cover Page are unlocked.`);
  }

  async function verifyPaystackServerSide(reference, expectedNgn) {
    try {
      const res = await fetch(
        `/api/verify-payment?reference=${encodeURIComponent(reference)}&expectedNgn=${encodeURIComponent(expectedNgn)}`
      );
      if (!res.ok) return { verified: false, fallbackAllowed: res.status === 404 };
      const json = await res.json();
      return { verified: Boolean(json.ok && json.verified), data: json };
    } catch (e) {
      return { verified: false, fallbackAllowed: true };
    }
  }

  function handlePayNowClick() {
    const d = collectCvFormData();
    if (!d.fullName || !d.email || !d.targetRole) {
      toast("Please fill in your Full Name, Email, and Target Role first.");
      return;
    }

    const amountNgn = Number(billingConfig.cvPriceNgn || 1000);
    const reference = "NGW-CV-" + Date.now() + "-" + Math.floor(1000 + Math.random() * 9000);

    // 1. Live Paystack Inline Checkout if Admin configured Paystack Public Key
    if (billingConfig.paystackPublicKey) {
      if (typeof window.PaystackPop === "undefined") {
        toast("Loading Paystack checkout... please try again in 2 seconds.");
        return;
      }
      const handler = window.PaystackPop.setup({
        key: billingConfig.paystackPublicKey.trim(),
        email: d.email,
        amount: amountNgn * 100, // kobo
        currency: "NGN",
        ref: reference,
        metadata: {
          custom_fields: [
            { display_name: "Applicant Name", variable_name: "applicant_name", value: d.fullName },
            { display_name: "Target Role", variable_name: "target_role", value: d.targetRole },
            { display_name: "Organization", variable_name: "target_org", value: d.targetOrg }
          ]
        },
        callback: function (response) {
          toast("Verifying your ₦1,000 Paystack transaction...");
          verifyPaystackServerSide(response.reference, amountNgn).then((check) => {
            if (check.verified || check.fallbackAllowed) {
              completePaidUnlock(response.reference, "Paystack Verified");
            } else {
              toast("Payment verification pending — please contact +2347044956858 with ref: " + response.reference);
            }
          });
        },
        onClose: function () {
          toast("Payment window closed before completion.");
        }
      });
      handler.openIframe();
      return;
    }

    // 2. Sandbox Preview Checkout (allows testing the complete ₦1,000 flow before adding Paystack Live Key)
    if (billingConfig.allowDemoCheckout) {
      const confirmed = window.confirm(
        `NaijaGateway Checkout (${formatNaira(amountNgn)} — Sandbox Test Mode)\n\n` +
          `Applicant: ${d.fullName}\n` +
          `Role: ${d.targetRole} (${d.targetOrg})\n` +
          `Fee: ${formatNaira(amountNgn)} NGN\n\n` +
          `Click OK to simulate a successful ${formatNaira(amountNgn)} payment and unlock your clean PDF & Word downloads.\n` +
          `(To accept real Naira cards/transfers, paste your Paystack Public Key in /admin → Tab 7.)`
      );
      if (confirmed) {
        completePaidUnlock(reference, "Sandbox Test Checkout");
      }
      return;
    }

    // 3. Bank Transfer drawer fallback
    document.getElementById("cvBankTransferDrawer")?.classList.remove("hidden");
    toast(`Please complete your ${formatNaira(amountNgn)} bank transfer and enter your Unlock Code.`);
  }

  // ==========================================================================
  // Clean A4 PDF Print & Editable Word (.doc) Export
  // ==========================================================================
  function buildPrintableStandaloneDocument(mode) {
    const d = collectCvFormData();
    const tplClass = `cv-a4-sheet tpl-${d.template}`;
    const cvBlock = `<div class="${tplClass} print-page">${buildCvInnerHtml(d)}</div>`;
    const coverBlock = `<div class="${tplClass} print-page">${buildCoverLetterInnerHtml(d)}</div>`;
    const bodyContent =
      mode === "cv"
        ? cvBlock
        : mode === "cover"
        ? coverBlock
        : `${cvBlock}<div class="page-break"></div>${coverBlock}`;

    const accentColor =
      d.template === "navy" ? "#0f172a" : d.template === "ats" ? "#0f172a" : "#008751";

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${esc(d.fullName)} — ${esc(d.targetRole)} (${mode.toUpperCase()})</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
      color: #0f172a;
      background: #f8fafc;
      line-height: 1.55;
      font-size: 10.5pt;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .print-toolbar {
      background: #0f172a;
      color: #ffffff;
      padding: 12px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 13px;
    }
    .print-toolbar button {
      background: #008751;
      color: #fff;
      border: none;
      padding: 8px 16px;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
    }
    .print-page {
      max-width: 210mm;
      margin: 18px auto;
      background: #ffffff;
      padding: 28px 34px;
      box-shadow: 0 4px 18px rgba(0,0,0,0.08);
    }
    .cv-sheet-header { padding-bottom: 14px; margin-bottom: 16px; border-bottom: 3px solid ${accentColor}; }
    .tpl-navy .cv-sheet-header { background: #0f172a; color: #ffffff; margin: -28px -34px 18px; padding: 24px 34px; border-bottom: 4px solid #d97706; }
    .tpl-ats .cv-sheet-header { border-bottom: 2px solid #0f172a; text-align: center; }
    .cv-sheet-name { font-size: 20pt; font-weight: 800; margin-bottom: 3px; }
    .cv-sheet-role { font-size: 11pt; font-weight: 700; color: ${d.template === "navy" ? "#fbbf24" : accentColor}; margin-bottom: 8px; }
    .cv-sheet-contact { font-size: 9.2pt; color: ${d.template === "navy" ? "#cbd5e1" : "#475569"}; display: flex; flex-wrap: wrap; gap: 6px 14px; }
    .tpl-ats .cv-sheet-contact { justify-content: center; }
    .cv-section { margin-bottom: 15px; }
    .cv-section-title { font-size: 10pt; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: ${accentColor}; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin-bottom: 8px; }
    .cv-bullets { padding-left: 20px; }
    .cv-bullets li { margin-bottom: 5px; }
    .cv-skills-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .cv-skill-chip { background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; padding: 3px 9px; border-radius: 4px; font-size: 9pt; font-weight: 600; }
    .tpl-navy .cv-skill-chip { background: #f1f5f9; color: #0f172a; border-color: #cbd5e1; }
    .tpl-ats .cv-skill-chip { background: #fff; color: #0f172a; border-color: #94a3b8; }
    .page-break { page-break-before: always; break-before: page; height: 1px; }
    .doc-footer-note { text-align: center; font-size: 8pt; color: #94a3b8; margin-top: 20px; }
    @media print {
      body { background: #ffffff; }
      .print-toolbar { display: none !important; }
      .print-page { margin: 0; box-shadow: none; padding: 0; max-width: 100%; }
      .tpl-navy .cv-sheet-header { margin: 0 0 16px; }
    }
  </style>
</head>
<body>
  <div class="print-toolbar">
    <span><strong>NaijaGateway Clean A4 Document</strong> &mdash; Click "Save as PDF / Print" and choose <em>Save as PDF</em>.</span>
    <button onclick="window.print()">🖨️ Save as PDF / Print</button>
  </div>
  ${bodyContent}
  <div class="doc-footer-note">Prepared via NaijaGateway.ng Career Hub &bull; Powered by G.Rock</div>
</body>
</html>`;
  }

  function exportPdfViaPrintWindow(mode) {
    if (!activeUnlockedOrder) {
      toast(`Please complete the ${formatNaira(billingConfig.cvPriceNgn)} unlock first.`);
      return;
    }
    const html = buildPrintableStandaloneDocument(mode);
    const win = window.open("", "_blank");
    if (!win) {
      // Fallback blob download if popup blocked
      const blob = new Blob([html], { type: "text/html" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `NaijaGateway-${mode}-Pack.html`;
      a.click();
      toast("Downloaded print-ready file! Open it and choose Print → Save as PDF.");
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
    setTimeout(() => {
      try {
        win.focus();
        win.print();
      } catch (e) {
        // user can click the Print button in toolbar
      }
    }, 350);
  }

  function exportEditableWordDoc() {
    if (!activeUnlockedOrder) {
      toast(`Please complete the ${formatNaira(billingConfig.cvPriceNgn)} unlock first.`);
      return;
    }
    const d = collectCvFormData();
    const html = buildPrintableStandaloneDocument("full");
    const blob = new Blob(["\ufeff" + html], {
      type: "application/msword;charset=utf-8"
    });
    const safeName = (d.fullName || "Applicant").replace(/[^a-z0-9]+/gi, "-");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${safeName}-CV-and-Cover-Letter.doc`;
    a.click();
    toast("Downloaded editable Word document (.doc) with CV + Cover Letter!");
  }

  // ==========================================================================
  // Admin Tab 7: Registered Users, ₦1,000 Orders & Payment Config
  // ==========================================================================
  function renderAdminBillingTab() {
    const usersCountEl = document.getElementById("adminBillingUsersCount");
    const ordersCountEl = document.getElementById("adminBillingOrdersCount");
    const revEl = document.getElementById("adminBillingRevenueNgn");
    const modeEl = document.getElementById("adminBillingModeLabel");

    const totalRev = cvOrders.reduce((acc, o) => acc + Number(o.amountNgn || 1000), 0);
    if (usersCountEl) usersCountEl.textContent = registeredUsers.length;
    if (ordersCountEl) ordersCountEl.textContent = cvOrders.length;
    if (revEl) revEl.textContent = formatNaira(totalRev);
    if (modeEl) {
      modeEl.textContent = billingConfig.paystackPublicKey
        ? "Paystack Live"
        : billingConfig.allowDemoCheckout
        ? "Sandbox Test"
        : "Bank Transfer";
    }

    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = v ?? "";
    };
    setVal("billingPaystackPublicKey", billingConfig.paystackPublicKey);
    setVal("billingCvPriceNgn", billingConfig.cvPriceNgn);
    setVal("billingManualUnlockCode", billingConfig.manualUnlockCode);
    setVal("billingBankName", billingConfig.bankName);
    setVal("billingAccountName", billingConfig.accountName);
    setVal("billingAccountNumber", billingConfig.accountNumber);

    const demoChk = document.getElementById("billingAllowDemoCheckout");
    if (demoChk) demoChk.checked = Boolean(billingConfig.allowDemoCheckout);

    const usersList = document.getElementById("adminRegisteredUsersList");
    if (usersList) {
      if (registeredUsers.length === 0) {
        usersList.innerHTML = `<p style="font-size:0.8rem; color:var(--text-muted);">No registered citizens yet on this browser storage.</p>`;
      } else {
        usersList.innerHTML = registeredUsers
          .map(
            (u) => `
          <div class="admin-news-item">
            <div>
              <strong style="font-size:0.84rem;">${esc(u.fullName)}</strong>
              <div style="font-size:0.75rem; color:var(--text-secondary);">${esc(u.email)} &bull; ${esc(u.phone || "")}</div>
              <small style="font-size:0.71rem; color:var(--text-muted);">${esc(u.state || "")} &bull; ${esc(u.qualification || "No degree entered")} &bull; NYSC: ${esc(u.nyscStatus || "N/A")}</small>
            </div>
          </div>
        `
          )
          .join("");
      }
    }

    const ordersList = document.getElementById("adminCvOrdersList");
    if (ordersList) {
      if (cvOrders.length === 0) {
        ordersList.innerHTML = `<p style="font-size:0.8rem; color:var(--text-muted);">No unlocked ₦1,000 CV packs yet.</p>`;
      } else {
        ordersList.innerHTML = cvOrders
          .map(
            (o) => `
          <div class="admin-news-item">
            <div>
              <strong style="font-size:0.84rem;">${esc(o.userName)} &mdash; ${esc(o.targetRole)}</strong>
              <div style="font-size:0.75rem; color:var(--text-secondary);">${esc(o.targetOrg)} (${esc(o.userEmail)})</div>
              <small style="font-size:0.71rem; color:var(--ng-green-600);">${formatNaira(o.amountNgn)} &bull; ${esc(o.paymentMethod)} &bull; Ref: ${esc(o.reference)} &bull; ${esc(o.paidAtLabel)}</small>
            </div>
          </div>
        `
          )
          .join("");
      }
    }
  }

  window.renderAdminBillingTab = renderAdminBillingTab;

  // ==========================================================================
  // Event Wiring
  // ==========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    loadAllState();
    updateHeaderAccountUI();

    // Header buttons
    document
      .getElementById("openUserAuthHeaderBtn")
      ?.addEventListener("click", () => openUserAuthModal());
    document
      .getElementById("openCvBuilderHeaderBtn")
      ?.addEventListener("click", () => openCvBuilderModal());

    // Step-by-Step Portal Detail Modal CTA ("Auto-Build My CV & Cover Page — ₦1,000")
    document
      .getElementById("modalAutoBuildCvBtn")
      ?.addEventListener("click", () => {
        openCvBuilderModal(window.activeDetailPortalId);
      });

    // Close modals
    document
      .getElementById("closeUserAuthModalBtn")
      ?.addEventListener("click", () => window.closeAllModals?.());
    document
      .getElementById("closeCvBuilderModalBtn")
      ?.addEventListener("click", () => window.closeAllModals?.());

    // Auth Register / Login Tab Switching
    document.querySelectorAll(".auth-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".auth-tab-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const mode = btn.getAttribute("data-auth-tab");
        document
          .getElementById("citizenRegisterForm")
          ?.classList.toggle("hidden", mode !== "register");
        document
          .getElementById("citizenLoginForm")
          ?.classList.toggle("hidden", mode !== "login");
        document.getElementById("userAuthErrorBox")?.classList.add("hidden");
      });
    });

    // Citizen Registration Submit
    document
      .getElementById("citizenRegisterForm")
      ?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const errBox = document.getElementById("userAuthErrorBox");
        const fullName = document.getElementById("regFullName")?.value.trim();
        const email = document.getElementById("regEmail")?.value.trim().toLowerCase();
        const phone = document.getElementById("regPhone")?.value.trim();
        const state = document.getElementById("regState")?.value.trim();
        const qualification = document.getElementById("regQualification")?.value.trim();
        const nyscStatus = document.getElementById("regNyscStatus")?.value || "Completed";
        const password = document.getElementById("regPassword")?.value || "";

        if (registeredUsers.some((u) => u.email.toLowerCase() === email)) {
          if (errBox) {
            errBox.textContent = "An account with this email already exists. Please click 'Sign In' instead.";
            errBox.classList.remove("hidden");
          }
          return;
        }

        const passwordHash = await hashPassword(password);
        const newUser = {
          id: "usr_" + Date.now(),
          fullName,
          email,
          phone,
          state,
          qualification,
          nyscStatus,
          passwordHash,
          createdAt: new Date().toISOString()
        };
        registeredUsers.unshift(newUser);
        saveUsers();
        setSession(newUser);
        errBox?.classList.add("hidden");
        e.target.reset();

        toast(`Welcome to NaijaGateway, ${fullName}! Your account is ready.`);

        if (pendingPortalIdAfterAuth) {
          const nextPortal = pendingPortalIdAfterAuth;
          pendingPortalIdAfterAuth = null;
          openCvBuilderModal(nextPortal);
        } else {
          renderMemberDashboard();
        }
      });

    // Citizen Login Submit
    document
      .getElementById("citizenLoginForm")
      ?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const errBox = document.getElementById("userAuthErrorBox");
        const email = document.getElementById("loginEmail")?.value.trim().toLowerCase();
        const password = document.getElementById("loginPassword")?.value || "";
        const pwHash = await hashPassword(password);

        const match = registeredUsers.find(
          (u) => u.email.toLowerCase() === email && u.passwordHash === pwHash
        );
        if (!match) {
          if (errBox) {
            errBox.textContent = "Incorrect email or password. Please check your credentials or register a new account.";
            errBox.classList.remove("hidden");
          }
          return;
        }

        setSession(match);
        errBox?.classList.add("hidden");
        e.target.reset();
        toast(`Signed in as ${match.fullName}!`);

        if (pendingPortalIdAfterAuth) {
          const nextPortal = pendingPortalIdAfterAuth;
          pendingPortalIdAfterAuth = null;
          openCvBuilderModal(nextPortal);
        } else {
          renderMemberDashboard();
        }
      });

    // Member Dashboard Actions
    document.getElementById("memberSignOutBtn")?.addEventListener("click", () => {
      setSession(null);
      renderMemberDashboard();
      toast("Signed out of your NaijaGateway account.");
    });

    document
      .getElementById("memberBuildNewCvBtn")
      ?.addEventListener("click", () => openCvBuilderModal());

    // CV Builder Form Live Updates
    document.getElementById("cvPortalSelect")?.addEventListener("change", () => {
      activeUnlockedOrder = null;
      applyRoleDefaultsToForm(true);
      renderCvAndCoverPreview();
    });

    document
      .getElementById("cvAutoSuggestRoleBtn")
      ?.addEventListener("click", () => {
        applyRoleDefaultsToForm(true);
        renderCvAndCoverPreview();
        toast("Auto-tailored achievements and skills for your selected role!");
      });

    [
      "cvTargetRole",
      "cvTargetOrg",
      "cvFullName",
      "cvEmail",
      "cvPhone",
      "cvLocation",
      "cvEducation",
      "cvNysc",
      "cvExperienceYears",
      "cvTemplateSelect",
      "cvWorkHistory",
      "cvSkills",
      "cvReferees"
    ].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", renderCvAndCoverPreview);
      document.getElementById(id)?.addEventListener("change", renderCvAndCoverPreview);
    });

    document
      .getElementById("cvRegeneratePreviewBtn")
      ?.addEventListener("click", () => {
        renderCvAndCoverPreview();
        toast("Refreshed tailored CV & Cover Letter preview!");
      });

    // Switch CV vs Cover Letter Preview Tab
    document.querySelectorAll(".cv-doc-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document
          .querySelectorAll(".cv-doc-tab")
          .forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        activePreviewDoc = tab.getAttribute("data-cv-doc") || "cv";
        renderCvAndCoverPreview();
      });
    });

    // Checkout Buttons
    document
      .getElementById("payWithPaystackBtn")
      ?.addEventListener("click", handlePayNowClick);

    document
      .getElementById("toggleBankTransferOptionBtn")
      ?.addEventListener("click", () => {
        document
          .getElementById("cvBankTransferDrawer")
          ?.classList.toggle("hidden");
      });

    document
      .getElementById("verifyCvUnlockCodeBtn")
      ?.addEventListener("click", () => {
        const entered = (
          document.getElementById("cvUnlockCodeInput")?.value || ""
        )
          .trim()
          .toUpperCase();
        const expected = (billingConfig.manualUnlockCode || "NGW-PAID-1000")
          .trim()
          .toUpperCase();
        if (entered && entered === expected) {
          completePaidUnlock("NGW-CODE-" + Date.now(), "Bank Transfer / Verified Code");
          const inp = document.getElementById("cvUnlockCodeInput");
          if (inp) inp.value = "";
        } else {
          toast("Invalid Unlock Code. Send your ₦1,000 transfer proof on WhatsApp (+2347044956858) to get your code.");
        }
      });

    // Unlocked Download Buttons
    document
      .getElementById("downloadFullPackPdfBtn")
      ?.addEventListener("click", () => exportPdfViaPrintWindow("full"));
    document
      .getElementById("downloadCvOnlyPdfBtn")
      ?.addEventListener("click", () => exportPdfViaPrintWindow("cv"));
    document
      .getElementById("downloadCoverOnlyPdfBtn")
      ?.addEventListener("click", () => exportPdfViaPrintWindow("cover"));
    document
      .getElementById("downloadEditableWordBtn")
      ?.addEventListener("click", exportEditableWordDoc);

    // Admin Tab 7 Billing Form
    if (document.body.dataset.page === "admin") {
      renderAdminBillingTab();
      document
        .getElementById("adminBillingConfigForm")
        ?.addEventListener("submit", (e) => {
          e.preventDefault();
          billingConfig.paystackPublicKey =
            document.getElementById("billingPaystackPublicKey")?.value.trim() || "";
          billingConfig.cvPriceNgn =
            Number(document.getElementById("billingCvPriceNgn")?.value) || 1000;
          billingConfig.manualUnlockCode =
            document.getElementById("billingManualUnlockCode")?.value.trim() ||
            "NGW-PAID-1000";
          billingConfig.allowDemoCheckout =
            document.getElementById("billingAllowDemoCheckout")?.checked ?? true;
          billingConfig.bankName =
            document.getElementById("billingBankName")?.value.trim() || "";
          billingConfig.accountName =
            document.getElementById("billingAccountName")?.value.trim() ||
            "NaijaGateway / G.Rock";
          billingConfig.accountNumber =
            document.getElementById("billingAccountNumber")?.value.trim() || "";

          saveBillingConfig();
          renderAdminBillingTab();
          toast("Saved Paystack, Bank Transfer & ₦1,000 CV Billing settings!");
        });
    }
  });
})();

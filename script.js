// ==================== SOUTH AFRICAN PUBLIC INSTITUTIONS REGISTRY ====================
const SA_PUBLIC_INSTITUTIONS = [
  {
    name: "Vaal University of Technology (VUT)",
    type: "Public University of Technology",
    domains: ["edu.vut.ac.za", "vut.ac.za"],
    prefixes: ["VUT", "221", "222", "223", "224"],
    defaultCourse: "BTech / Diploma in Software Engineering & IT"
  },
  {
    name: "University of Mpumalanga (UMP)",
    type: "Public University",
    domains: ["ump.ac.za"],
    prefixes: ["UMP", "219", "220"],
    defaultCourse: "Bachelor of Information & Communication Technology"
  },
  {
    name: "Tshwane University of Technology (TUT)",
    type: "Public University of Technology",
    domains: ["tut4life.ac.za", "tut.ac.za"],
    prefixes: ["TUT", "218"],
    defaultCourse: "National Diploma in Information Technology"
  },
  {
    name: "University of Johannesburg (UJ)",
    type: "Public University",
    domains: ["student.uj.ac.za", "uj.ac.za"],
    prefixes: ["UJ"],
    defaultCourse: "BSc Computer Science & Informatics"
  },
  {
    name: "University of South Africa (UNISA)",
    type: "Public University",
    domains: ["mylife.unisa.ac.za", "unisa.ac.za"],
    prefixes: ["UNISA"],
    defaultCourse: "BSc in Computing / Accounting Sciences"
  },
  {
    name: "University of Pretoria (UP)",
    type: "Public University",
    domains: ["tuks.co.za", "up.ac.za"],
    prefixes: ["UP"],
    defaultCourse: "BSc Information & Knowledge Systems"
  },
  {
    name: "University of Cape Town (UCT)",
    type: "Public University",
    domains: ["myuct.ac.za", "uct.ac.za"],
    prefixes: ["UCT"],
    defaultCourse: "BSc Computer Engineering"
  },
  {
    name: "Stellenbosch University (SU)",
    type: "Public University",
    domains: ["sun.ac.za"],
    prefixes: ["SU"],
    defaultCourse: "BCom Financial Accounting"
  },
  {
    name: "Ekurhuleni West TVET College (EWC)",
    type: "Public TVET College",
    domains: ["ewc.edu.za"],
    prefixes: ["EWC"],
    defaultCourse: "NC(V) / Report 191 Engineering & IT"
  },
  {
    name: "Gert Sibande TVET College",
    type: "Public TVET College",
    domains: ["gert-sibande.edu.za", "gscollege.edu.za"],
    prefixes: ["GSC", "GS"],
    defaultCourse: "National N Diploma: Financial Management / IT"
  }
];

function detectSAInstitution(rawInput) {
  const value = rawInput.trim().toLowerCase();
  if (!value) return null;

  if (value.includes("@")) {
    const domain = value.split("@")[1] || "";
    const exactMatch = SA_PUBLIC_INSTITUTIONS.find((inst) =>
      inst.domains.some((d) => domain === d || domain.endsWith("." + d))
    );
    if (exactMatch) {
      return { valid: true, institution: exactMatch };
    }
    if (domain.endsWith(".ac.za") || domain.endsWith(".edu.za")) {
      return {
        valid: true,
        institution: {
          name: `SA Public Institution (${domain})`,
          type: "Verified Public Higher Education",
          domains: [domain],
          defaultCourse: "Undergraduate Degree / National Diploma"
        }
      };
    }
    return {
      valid: false,
      reason: "Only South African government public university (.ac.za) or TVET college (.edu.za) emails are permitted."
    };
  }

  const upper = rawInput.trim().toUpperCase();
  const prefixMatch = SA_PUBLIC_INSTITUTIONS.find((inst) =>
    inst.prefixes.some((p) => upper.startsWith(p))
  );

  if (prefixMatch) {
    return { valid: true, institution: prefixMatch };
  }

  if (/^\d{8,10}$/.test(upper)) {
    return {
      valid: true,
      institution: {
        name: "Tshwane University of Technology (TUT)",
        type: "Public University of Technology",
        domains: ["tut4life.ac.za", "tut.ac.za"],
        defaultCourse: "National Diploma in Information Technology"
      }
    };
  }

  return {
    valid: false,
    reason: "Unrecognized student number format. Enter a valid public university/TVET student number or official institutional email."
  };
}

// ==================== INITIAL SEED CANDIDATES FOR SMART RANKING ====================
const SEED_CANDIDATES = [
  {
    id: "cand-1",
    name: "Thabo Mokoena",
    institution: "Vaal University of Technology (VUT)",
    course: "BTech Software Engineering",
    average: 84.5,
    improvement: "+4.2%",
    passedAll: true,
    wil: "12-month Software Engineering WIL at Vanderbijlpark Tech Hub",
    extramurals: "VUT Coding Club President, Varsity Hackathon 1st Place",
    skills: ["Software Engineering", "IT", "Python", "Java", "SQL", "Git"],
    reference: "Dr. M. Nkosi (Senior Lecturer — mnkosi@vut.ac.za)",
    email: "22019482@edu.vut.ac.za",
    phone: "072 441 8820"
  },
  {
    id: "cand-2",
    name: "Lerato Ndlovu",
    institution: "Tshwane University of Technology (TUT)",
    course: "National Diploma in Information Technology (Software Development)",
    average: 79.0,
    improvement: "+3.5%",
    passedAll: true,
    wil: "6-month Junior Systems Developer Intern",
    extramurals: "Women in Tech Mentor, Community Digital Literacy Volunteer",
    skills: ["IT", "Software Engineering", "JavaScript", "C#", "Cloud"],
    reference: "Prof. K. Molefe (HOD Computer Science — molefek@tut.ac.za)",
    email: "21944012@tut4life.ac.za",
    phone: "081 309 5514"
  },
  {
    id: "cand-3",
    name: "Bongani Khumalo",
    institution: "University of Mpumalanga (UMP)",
    course: "Bachelor of Information & Communication Technology",
    average: 81.2,
    improvement: "+5.0%",
    passedAll: false,
    wil: "Campus Network Lab Assistant",
    extramurals: "Enactus UMP Project Lead, University Chess Team",
    skills: ["IT", "Networking", "Cybersecurity", "Linux"],
    reference: "Dr. T. Mahlangu (Lecturer — tmahlangu@ump.ac.za)",
    email: "22108834@ump.ac.za",
    phone: "076 912 4401"
  },
  {
    id: "cand-4",
    name: "Ayanda Dlamini",
    institution: "Gert Sibande TVET College",
    course: "National N Diploma: Financial Accounting",
    average: 77.8,
    improvement: "+6.1%",
    passedAll: true,
    wil: "18-month Municipal Finance WIL Placement",
    extramurals: "SRC Academic Officer, Youth Entrepreneurship Volunteer",
    skills: ["Accounting", "Pastel", "Excel", "Financial Reporting"],
    reference: "Mr. P. Zwane (HOD Business Studies — pzwane@gert-sibande.edu.za)",
    email: "GSC20240912@gert-sibande.edu.za",
    phone: "063 228 9910"
  },
  {
    id: "cand-5",
    name: "Kabelo Sithole",
    institution: "Ekurhuleni West TVET College (EWC)",
    course: "NC(V) Information Technology & Computer Science",
    average: 75.4,
    improvement: "+2.8%",
    passedAll: true,
    wil: "IT Helpdesk & Hardware Support Practical",
    extramurals: "Peer Tutor, College Athletics Captain",
    skills: ["IT", "Hardware Support", "HTML/CSS", "Networking"],
    reference: "Ms. N. Maseko (Dean of Studies — nmaseko@ewc.edu.za)",
    email: "EWC20250419@ewc.edu.za",
    phone: "079 554 1129"
  }
];

// ==================== STATE MANAGEMENT ====================
const STORAGE_KEY = "intern_za_student_profile_v1";
let currentStudent = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
  verified: false,
  identifier: "",
  name: "Your Name",
  institution: "Public University / TVET College",
  institutionDomains: [],
  course: "Qualification / Course",
  terms: [],
  passedAll: true,
  wil: "",
  extramurals: "",
  skills: [],
  files: [],
  references: []
};

function saveStudentState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(currentStudent));
  renderStudentCV();
  renderEmployerSearch();
}

// ==================== TAB NAVIGATION ====================
const tabButtons = document.querySelectorAll("[data-tab]");
const tabPanels = document.querySelectorAll(".tab-panel");

function switchTab(tabName) {
  tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
  document.querySelectorAll(".nav-tabs .tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const target = btn.getAttribute("data-tab");
    if (target) switchTab(target);
  });
});

// ==================== LIVE INSTITUTION DETECTION ====================
const identifierInput = document.getElementById("studentIdentifier");
const detectionBox = document.getElementById("detectionBox");
const detectedInstitutionInput = document.getElementById("detectedInstitution");
const detectedCourseInput = document.getElementById("detectedCourse");

identifierInput.addEventListener("input", () => {
  const val = identifierInput.value.trim();
  if (!val) {
    detectionBox.classList.add("hidden");
    detectedInstitutionInput.value = "";
    return;
  }

  const result = detectSAInstitution(val);
  detectionBox.classList.remove("hidden", "valid", "invalid");

  if (result && result.valid) {
    detectionBox.classList.add("valid");
    detectionBox.textContent = `✓ Verified Public Institution: ${result.institution.name} (${result.institution.type})`;
    detectedInstitutionInput.value = result.institution.name;
    if (!detectedCourseInput.value) {
      detectedCourseInput.value = result.institution.defaultCourse;
    }
  } else {
    detectionBox.classList.add("invalid");
    detectionBox.textContent = `✕ ${result ? result.reason : "Invalid student identifier."}`;
    detectedInstitutionInput.value = "";
  }
});

// ==================== STUDENT REGISTRATION SUBMIT ====================
document.getElementById("studentRegForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const idVal = identifierInput.value.trim();
  const nameVal = document.getElementById("studentFullName").value.trim();
  const courseVal = detectedCourseInput.value.trim();
  const detection = detectSAInstitution(idVal);

  if (!detection || !detection.valid) {
    detectionBox.classList.remove("hidden", "valid");
    detectionBox.classList.add("invalid");
    detectionBox.textContent = "✕ Registration blocked: Only government public universities and TVET colleges are allowed.";
    return;
  }

  currentStudent.verified = true;
  currentStudent.identifier = idVal;
  currentStudent.name = nameVal;
  currentStudent.institution = detection.institution.name;
  currentStudent.institutionDomains = detection.institution.domains || [];
  currentStudent.course = courseVal || detection.institution.defaultCourse;

  updateSessionBadge(`Student: ${nameVal}`);
  saveStudentState();

  detectionBox.classList.remove("hidden", "invalid");
  detectionBox.classList.add("valid");
  detectionBox.textContent = `✓ Profile active for ${nameVal} at ${currentStudent.institution}. Complete Step 2 below to build your CV.`;
});

// ==================== FILE INPUT LABELS ====================
function bindFileLabel(inputId, labelId) {
  const input = document.getElementById(inputId);
  const label = document.getElementById(labelId);
  input.addEventListener("change", () => {
    if (input.files && input.files[0]) {
      label.textContent = `Selected: ${input.files[0].name}`;
    }
  });
}
bindFileLabel("transcriptFile", "transcriptName");
bindFileLabel("wilFile", "wilName");
bindFileLabel("certFile", "certName");

// ==================== 3-MONTH UPDATE & AUTO-CV BUILDER ====================
document.getElementById("quarterlyUpdateForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const termLabel = document.getElementById("termLabel").value;
  const termAvg = parseFloat(document.getElementById("termAverage").value);
  const passedAll = document.getElementById("passedAllModules").checked;

  if (!isNaN(termAvg)) {
    const existingIdx = currentStudent.terms.findIndex((t) => t.label === termLabel);
    const entry = { label: termLabel, avg: termAvg, passedAll };
    if (existingIdx >= 0) {
      currentStudent.terms[existingIdx] = entry;
    } else {
      currentStudent.terms.push(entry);
    }
  }

  currentStudent.passedAll = passedAll;
  currentStudent.wil = document.getElementById("wilDetails").value.trim() || currentStudent.wil;
  currentStudent.extramurals = document.getElementById("extramuralsInput").value.trim() || currentStudent.extramurals;

  const rawSkills = document.getElementById("skillsInput").value.trim();
  if (rawSkills) {
    currentStudent.skills = rawSkills.split(",").map((s) => s.trim()).filter(Boolean);
  }

  ["transcriptFile", "wilFile", "certFile"].forEach((id) => {
    const fInput = document.getElementById(id);
    if (fInput.files && fInput.files[0]) {
      currentStudent.files.push(`${fInput.files[0].name} (${termLabel})`);
    }
  });

  saveStudentState();
});

// ==================== INSTITUTIONAL REFERENCE VERIFICATION ====================
document.getElementById("referenceForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const refName = document.getElementById("refName").value.trim();
  const refRole = document.getElementById("refRole").value;
  const refEmail = document.getElementById("refEmail").value.trim().toLowerCase();
  const feedback = document.getElementById("refFeedback");

  const emailDomain = refEmail.split("@")[1] || "";
  const isOfficialAcademic = emailDomain.endsWith(".ac.za") || emailDomain.endsWith(".edu.za");

  if (!isOfficialAcademic) {
    feedback.style.color = "#b91c1c";
    feedback.textContent = "✕ Rejected: Reference must use an official university (.ac.za) or TVET college (.edu.za) email.";
    return;
  }

  currentStudent.references.push({
    name: refName,
    role: refRole,
    email: refEmail
  });

  feedback.style.color = "#004d2c";
  feedback.textContent = `✓ Verified institutional reference added: ${refName} (${refRole})`;
  document.getElementById("referenceForm").reset();
  saveStudentState();
});

// ==================== RENDER LIVE CV ====================
function calculateOverallAverage(terms) {
  if (!terms || terms.length === 0) return 0;
  const sum = terms.reduce((acc, t) => acc + t.avg, 0);
  return parseFloat((sum / terms.length).toFixed(1));
}

function calculateImprovement(terms) {
  if (!terms || terms.length < 2) return "Baseline Term";
  const diff = (terms[terms.length - 1].avg - terms[0].avg).toFixed(1);
  return diff >= 0 ? `+${diff}% growth` : `${diff}% change`;
}

function renderStudentCV() {
  document.getElementById("cvName").textContent = currentStudent.name;
  document.getElementById("cvInstitution").textContent = currentStudent.institution;
  document.getElementById("cvCourse").textContent = currentStudent.course;

  const overall = calculateOverallAverage(currentStudent.terms);
  document.getElementById("cvOverallAvg").textContent = `${overall}%`;
  document.getElementById("cvTrend").textContent =
    currentStudent.terms.length > 0 ? calculateImprovement(currentStudent.terms) : "No terms yet";

  const historyList = document.getElementById("cvHistoryList");
  if (currentStudent.terms.length === 0) {
    historyList.innerHTML = "<li>Add your latest term results on the left to generate your grade progression.</li>";
  } else {
    historyList.innerHTML = currentStudent.terms
      .map(
        (t) =>
          `<li><strong>${t.label}:</strong> ${t.avg}% average — ${
            t.passedAll ? "Passed all modules ✓" : "Module carry-over"
          }</li>`
      )
      .join("");
  }

  document.getElementById("cvWilText").textContent =
    currentStudent.wil || "No practical work added yet.";
  document.getElementById("cvExtraText").textContent =
    currentStudent.extramurals || "No extramural activities added yet.";

  const skillsWrap = document.getElementById("cvSkillsTags");
  skillsWrap.innerHTML = (currentStudent.skills || [])
    .map((s) => `<span>${s}</span>`)
    .join("");

  const filesList = document.getElementById("cvFilesList");
  filesList.innerHTML = (currentStudent.files || [])
    .map((f) => `<li>📎 ${f}</li>`)
    .join("");

  const refsList = document.getElementById("cvRefsList");
  if (!currentStudent.references || currentStudent.references.length === 0) {
    refsList.innerHTML = "<li>No verified institutional references yet.</li>";
  } else {
    refsList.innerHTML = currentStudent.references
      .map((r) => `<li><strong>${r.name}</strong> — ${r.role} (<code>${r.email}</code>) ✓</li>`)
      .join("");
  }
}

// ==================== EMPLOYER SEARCH & SMART RANKING ====================
const filterInstitution = document.getElementById("filterInstitution");
const filterCourse = document.getElementById("filterCourse");
const filterMinAvg = document.getElementById("filterMinAvg");
const filterSkill = document.getElementById("filterSkill");
const filterPassedAll = document.getElementById("filterPassedAll");
const employerTierSelect = document.getElementById("employerTierSelect");

function getAllRankedCandidates() {
  const pool = [...SEED_CANDIDATES];

  if (currentStudent.verified && currentStudent.terms.length > 0) {
    pool.push({
      id: "user-student",
      name: currentStudent.name,
      institution: currentStudent.institution,
      course: currentStudent.course,
      average: calculateOverallAverage(currentStudent.terms),
      improvement: calculateImprovement(currentStudent.terms),
      passedAll: currentStudent.passedAll,
      wil: currentStudent.wil || "Registered WIL Candidate",
      extramurals: currentStudent.extramurals || "Verified Student Member",
      skills: currentStudent.skills.length ? currentStudent.skills : ["Verified Student"],
      reference:
        currentStudent.references.length > 0
          ? `${currentStudent.references[0].name} (${currentStudent.references[0].role} — ${currentStudent.references[0].email})`
          : "Pending Institutional Reference",
      email: currentStudent.identifier,
      phone: "Verified Student Portal"
    });
  }

  return pool;
}

function renderEmployerSearch() {
  const instQuery = filterInstitution.value;
  const courseQuery = filterCourse.value.trim().toLowerCase();
  const minAvg = parseFloat(filterMinAvg.value) || 0;
  const skillQuery = filterSkill.value.trim().toLowerCase();
  const requirePassedAll = filterPassedAll.checked;
  const tier = employerTierSelect.value;

  let candidates = getAllRankedCandidates().filter((c) => {
    if (instQuery !== "ALL" && c.institution !== instQuery) return false;
    if (courseQuery && !c.course.toLowerCase().includes(courseQuery)) return false;
    if (c.average < minAvg) return false;
    if (requirePassedAll && !c.passedAll) return false;
    if (skillQuery) {
      const blob = `${c.skills.join(" ")} ${c.wil} ${c.extramurals}`.toLowerCase();
      if (!blob.includes(skillQuery)) return false;
    }
    return true;
  });

  candidates.sort((a, b) => {
    if (a.passedAll !== b.passedAll) return a.passedAll ? -1 : 1;
    if (b.average !== a.average) return b.average - a.average;
    return b.reference.includes("@") ? 1 : -1;
  });

  const summaryBar = document.getElementById("searchSummaryBar");
  const resultsEl = document.getElementById("candidateResults");

  summaryBar.textContent = `Showing ${candidates.length} smart-ranked candidate(s) • Sorted by Passed-All-Modules & Highest Average %`;

  if (candidates.length === 0) {
    resultsEl.innerHTML = `<div class="card"><p>No candidates match those exact filters. Try lowering the minimum average or selecting "All Public Universities & TVETs".</p></div>`;
    return;
  }

  resultsEl.innerHTML = candidates
    .map((c, idx) => {
      const rank = idx + 1;
      const isTop = rank === 1;
      const contactHtml =
        tier === "premium"
          ? `<button class="btn btn-gold btn-sm" onclick="openCandidateModal('${c.id}')">View Full CV &amp; Contact</button>`
          : `<button class="btn btn-outline-green btn-sm" onclick="switchTab('pricing')">Upgrade (3.5) for Full CV</button>`;

      return `
        <article class="candidate-card ${isTop ? "top-rank" : ""}">
          <div>
            <div class="cand-header">
              <span class="rank-badge ${isTop ? "" : "secondary"}">#${rank} Ranked</span>
              <h3>${c.name}</h3>
              <span class="score-pill">${c.average}% Avg (${c.improvement})</span>
            </div>
            <p class="inst-line"><strong>${c.institution}</strong> • ${c.course}</p>
            <div class="cand-metrics">
              <span class="metric-chip">${c.passedAll ? "✓ Passed All Modules" : "Module Carry-Over"}</span>
              <span class="metric-chip">Ref: ${c.reference}</span>
            </div>
            <p class="sub-text"><strong>WIL / Practical:</strong> ${c.wil}</p>
            <div class="mini-tags">
              ${c.skills.map((s) => `<span>${s}</span>`).join("")}
            </div>
          </div>
          <div class="cand-actions">
            ${contactHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

[filterInstitution, filterCourse, filterMinAvg, filterSkill, filterPassedAll, employerTierSelect].forEach(
  (el) => el.addEventListener("input", renderEmployerSearch)
);

// ==================== CANDIDATE FULL CV MODAL ====================
const candidateModal = document.getElementById("candidateModal");
const candidateModalBody = document.getElementById("candidateModalBody");

window.openCandidateModal = function (candId) {
  const c = getAllRankedCandidates().find((item) => item.id === candId);
  if (!c) return;

  candidateModalBody.innerHTML = `
    <span class="pill-gold">Premium Employer Full CV Access</span>
    <h3>${c.name} — ${c.average}% Average</h3>
    <p class="inst-line"><strong>${c.institution}</strong> | ${c.course}</p>
    <hr class="divider" />
    <p><strong>Academic Status:</strong> ${c.passedAll ? "Passed All Modules ✓" : "In Progress"} (${c.improvement})</p>
    <p><strong>Practical / WIL:</strong> ${c.wil}</p>
    <p><strong>Extramurals &amp; Leadership:</strong> ${c.extramurals}</p>
    <p><strong>Verified Institutional Reference:</strong> ${c.reference}</p>
    <hr class="divider" />
    <h4>Direct Candidate Contact</h4>
    <p><strong>Email:</strong> ${c.email}</p>
    <p><strong>Phone:</strong> ${c.phone}</p>
  `;
  candidateModal.classList.add("active");
};

document.getElementById("closeCandidateModal").addEventListener("click", () => {
  candidateModal.classList.remove("active");
});

// ==================== PRICING UNIT TOGGLE ====================
document.getElementById("currencyUnit").addEventListener("change", (e) => {
  const unit = e.target.value;
  document.querySelectorAll(".dynamic-price").forEach((el) => {
    el.textContent = unit;
  });
});

// ==================== LOGIN MODAL (STUDENT & COMPANY) ====================
const loginModal = document.getElementById("loginModal");
const roleTabs = document.querySelectorAll(".role-tab");
const loginIdLabel = document.getElementById("loginIdLabel");
const loginIdentifier = document.getElementById("loginIdentifier");
const loginFeedback = document.getElementById("loginFeedback");
let activeLoginRole = "student";

document.getElementById("openLoginBtn").addEventListener("click", () => {
  loginFeedback.textContent = "";
  loginModal.classList.add("active");
});

document.getElementById("closeLoginModal").addEventListener("click", () => {
  loginModal.classList.remove("active");
});

roleTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    roleTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeLoginRole = tab.getAttribute("data-role");
    if (activeLoginRole === "student") {
      loginIdLabel.textContent = "Student Number or Institutional Email";
      loginIdentifier.placeholder = "e.g. 221045@edu.vut.ac.za";
    } else {
      loginIdLabel.textContent = "Company Work Email";
      loginIdentifier.placeholder = "e.g. talent@mtn.co.za";
    }
  });
});

function updateSessionBadge(text) {
  const badge = document.getElementById("sessionBadge");
  badge.textContent = text;
  badge.classList.remove("hidden");
  document.getElementById("openLoginBtn").textContent = "Switch Account";
}

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const idVal = loginIdentifier.value.trim();

  if (activeLoginRole === "student") {
    const check = detectSAInstitution(idVal);
    if (!check || !check.valid) {
      loginFeedback.style.color = "#b91c1c";
      loginFeedback.textContent = "✕ Only South African public university or TVET student numbers/emails are allowed.";
      return;
    }
    updateSessionBadge(`Student: ${check.institution.name.split("(")[0].trim()}`);
    loginModal.classList.remove("active");
    switchTab("student");
  } else {
    if (!idVal.includes("@")) {
      loginFeedback.style.color = "#b91c1c";
      loginFeedback.textContent = "✕ Enter a valid company email address.";
      return;
    }
    const companyName = idVal.split("@")[1].split(".")[0].toUpperCase();
    updateSessionBadge(`Company: ${companyName}`);
    loginModal.classList.remove("active");
    switchTab("employer");
  }
});

// ==================== CONTACT FORM ====================
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  document.getElementById("contactFeedback").textContent =
    `✓ Thank you, ${name}. Your inquiry has been logged with the Intern verification desk.`;
  e.target.reset();
});

// Close modals when clicking backdrop
window.addEventListener("click", (e) => {
  if (e.target === loginModal) loginModal.classList.remove("active");
  if (e.target === candidateModal) candidateModal.classList.remove("active");
});

// ==================== INITIALIZE ====================
renderStudentCV();
renderEmployerSearch();

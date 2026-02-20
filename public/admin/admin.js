// ====== SETTINGS (change these) ======
const ADMIN_EMAIL = "admin@example.com";
const ADMIN_PASS = "admin123";

// WhatsApp country code for India
const WHATSAPP_COUNTRY = "91";

// ====== HELPERS ======
const LS = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
};

const isLoggedIn = () => localStorage.getItem("admin_logged_in") === "true";

// ====== BASIC SECURITY: 3 Attempts Lock ======
const ATTEMPTS_KEY = "admin_attempts";
const LOCK_KEY = "admin_lock_until";

function isLocked(){
  const until = Number(localStorage.getItem(LOCK_KEY) || 0);
  return Date.now() < until;
}
function recordFail(){
  const a = Number(localStorage.getItem(ATTEMPTS_KEY) || 0) + 1;
  localStorage.setItem(ATTEMPTS_KEY, String(a));
  if (a >= 3){
    localStorage.setItem(LOCK_KEY, String(Date.now() + 10*60*1000)); // 10 minutes
    localStorage.setItem(ATTEMPTS_KEY, "0");
  }
}

// ====== PAGE GUARD (protect dashboard) ======
(function protect() {
  const protectedPage = document.body?.dataset?.protected === "true";
  if (protectedPage && !isLoggedIn()) {
    window.location.href = "./login.html";
  }
})();

// ====== LOGIN PAGE ======
(function loginLogic() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  const msg = document.getElementById("msg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (isLocked()){
      msg.textContent = "Too many attempts. Try again after 10 minutes.";
      return;
    }

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
      localStorage.setItem("admin_logged_in", "true");
      localStorage.setItem(ATTEMPTS_KEY, "0");
      window.location.href = "./dashboard.html";
    } else {
      recordFail();
      msg.textContent = "Invalid credentials. Try again.";
    }
  });
})();

// ====== DASHBOARD: LOGOUT ======
(function logoutLogic() {
  const btn = document.getElementById("logoutBtn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    localStorage.removeItem("admin_logged_in");
    window.location.href = "./login.html";
  });
})();

// ====== DASHBOARD: TABS ======
(function tabs() {
  const navBtns = document.querySelectorAll(".navBtn");
  const tabs = document.querySelectorAll(".tab");
  if (!navBtns.length) return;

  navBtns.forEach((b) => {
    b.addEventListener("click", () => {
      navBtns.forEach(x => x.classList.remove("active"));
      tabs.forEach(t => t.classList.remove("active"));

      b.classList.add("active");
      document.getElementById(b.dataset.tab).classList.add("active");
    });
  });
})();

// ====== STATS ======
function updateStats(){
  const elCourses = document.getElementById("statCourses");
  const elNotices = document.getElementById("statNotices");
  const elResults = document.getElementById("statResults");
  const elEnq = document.getElementById("statEnquiries");
  if (!elCourses) return;

  elCourses.textContent = LS.get("admin_courses", []).length;
  elNotices.textContent = LS.get("admin_notices", []).length;
  elResults.textContent = LS.get("admin_results", []).length;
  elEnq.textContent = LS.get("website_enquiries", []).length;
}

// ====== COURSES CRUD ======
const courseKey = "admin_courses";

function renderCourses() {
  const tbody = document.querySelector("#coursesTable tbody");
  if (!tbody) return;
  const courses = LS.get(courseKey, []);
  tbody.innerHTML = courses.map(c => `
    <tr>
      <td>${escapeHtml(c.title)}</td>
      <td>₹${escapeHtml(c.fee)}</td>
      <td>${escapeHtml(c.batch)}</td>
      <td class="actions">
        <button class="btn small outline" onclick="editCourse('${c.id}')">Edit</button>
        <button class="btn small danger" onclick="deleteCourse('${c.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
  updateStats();
}

function editCourse(id) {
  const courses = LS.get(courseKey, []);
  const c = courses.find(x => x.id === id);
  if (!c) return;
  document.getElementById("courseId").value = c.id;
  document.getElementById("courseTitle").value = c.title;
  document.getElementById("courseFee").value = c.fee;
  document.getElementById("courseBatch").value = c.batch;
}

function deleteCourse(id) {
  if(!confirm("Delete this course?")) return;
  const courses = LS.get(courseKey, []).filter(x => x.id !== id);
  LS.set(courseKey, courses);
  renderCourses();
}

(function coursesInit(){
  const form = document.getElementById("courseForm");
  if (!form) return;

  document.getElementById("courseReset").addEventListener("click", () => {
    form.reset();
    document.getElementById("courseId").value = "";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("courseId").value || crypto.randomUUID();
    const title = document.getElementById("courseTitle").value.trim();
    const fee = document.getElementById("courseFee").value.trim();
    const batch = document.getElementById("courseBatch").value.trim();

    let courses = LS.get(courseKey, []);
    const exists = courses.some(x => x.id === id);
    if (exists) {
      courses = courses.map(x => x.id === id ? { id, title, fee, batch } : x);
    } else {
      courses.push({ id, title, fee, batch });
    }
    LS.set(courseKey, courses);
    form.reset();
    document.getElementById("courseId").value = "";
    renderCourses();
  });

  renderCourses();
})();

// ====== NOTICES CRUD ======
const noticeKey = "admin_notices";

function renderNotices() {
  const tbody = document.querySelector("#noticesTable tbody");
  if (!tbody) return;
  const notices = LS.get(noticeKey, []);
  tbody.innerHTML = notices.map(n => `
    <tr>
      <td>${escapeHtml(n.title)}</td>
      <td>${escapeHtml(n.date)}</td>
      <td class="actions">
        <button class="btn small danger" onclick="deleteNotice('${n.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
  updateStats();
}

function deleteNotice(id) {
  if(!confirm("Delete this notice?")) return;
  LS.set(noticeKey, LS.get(noticeKey, []).filter(x => x.id !== id));
  renderNotices();
}

(function noticesInit(){
  const form = document.getElementById("noticeForm");
  if (!form) return;

  document.getElementById("noticeReset").addEventListener("click", () => form.reset());

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = crypto.randomUUID();
    const title = document.getElementById("noticeTitle").value.trim();
    const date = document.getElementById("noticeDate").value;

    const notices = LS.get(noticeKey, []);
    notices.unshift({ id, title, date });
    LS.set(noticeKey, notices);
    form.reset();
    renderNotices();
  });

  renderNotices();
})();

// ====== RESULTS CRUD ======
const resultKey = "admin_results";

function renderResults() {
  const tbody = document.querySelector("#resultsTable tbody");
  if (!tbody) return;
  const results = LS.get(resultKey, []);
  tbody.innerHTML = results.map(r => `
    <tr>
      <td>${escapeHtml(r.name)}</td>
      <td>${escapeHtml(r.className)}</td>
      <td>${escapeHtml(r.percent)}</td>
      <td class="actions">
        <button class="btn small danger" onclick="deleteResult('${r.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
  updateStats();
}

function deleteResult(id) {
  if(!confirm("Delete this result?")) return;
  LS.set(resultKey, LS.get(resultKey, []).filter(x => x.id !== id));
  renderResults();
}

(function resultsInit(){
  const form = document.getElementById("resultForm");
  if (!form) return;

  document.getElementById("resultReset").addEventListener("click", () => form.reset());

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = crypto.randomUUID();
    const name = document.getElementById("studentName").value.trim();
    const className = document.getElementById("studentClass").value.trim();
    const percent = document.getElementById("studentPercent").value.trim();

    const results = LS.get(resultKey, []);
    results.unshift({ id, name, className, percent });
    LS.set(resultKey, results);
    form.reset();
    renderResults();
  });

  renderResults();
})();

// ====== ENQUIRIES (READ/DELETE) from website forms ======
const enquiryKey = "website_enquiries";

function renderEnquiries() {
  const tbody = document.querySelector("#enquiriesTable tbody");
  if (!tbody) return;
  const items = LS.get(enquiryKey, []);

  tbody.innerHTML = items.map(e => {
    const phoneDigits = String(e.phone || "").replace(/\D/g,"");
    const wa = phoneDigits ? `https://wa.me/${WHATSAPP_COUNTRY}${phoneDigits}` : "#";
    return `
      <tr>
        <td>${escapeHtml(e.name)}</td>
        <td>${escapeHtml(e.phone)}</td>
        <td>${escapeHtml(e.message)}</td>
        <td>${escapeHtml(e.time)}</td>
        <td class="actions">
          <a class="btn small whatsapp" target="_blank" rel="noopener" href="${wa}">WhatsApp</a>
          <button class="btn small copy" onclick="copyText('${escapeAttr(e.phone || "")}')">Copy</button>
          <button class="btn small danger" onclick="deleteEnquiry('${e.id}')">Delete</button>
        </td>
      </tr>
    `;
  }).join("");

  updateStats();
  applyEnquirySearch(); // re-apply filter if user typed search
}

function deleteEnquiry(id) {
  if(!confirm("Delete this enquiry?")) return;
  LS.set(enquiryKey, LS.get(enquiryKey, []).filter(x => x.id !== id));
  renderEnquiries();
}

function clearAllEnquiries(){
  if(!confirm("Clear ALL enquiries? This cannot be undone.")) return;
  LS.set(enquiryKey, []);
  renderEnquiries();
}

function exportEnquiriesCSV(){
  const items = LS.get(enquiryKey, []);
  if(!items.length){
    alert("No enquiries to export.");
    return;
  }

  const rows = [
    ["Name","Phone","Message","Time"],
    ...items.map(e => [
      safeCsv(e.name),
      safeCsv(e.phone),
      safeCsv(e.message),
      safeCsv(e.time),
    ])
  ];

  const csv = rows.map(r => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `enquiries_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function applyEnquirySearch(){
  const inp = document.getElementById("searchEnquiry");
  if(!inp) return;
  const value = inp.value.toLowerCase().trim();
  const rows = document.querySelectorAll("#enquiriesTable tbody tr");
  rows.forEach(row=>{
    row.style.display = row.textContent.toLowerCase().includes(value) ? "" : "none";
  });
}

function copyText(text){
  const t = String(text || "");
  if(!t) return;
  navigator.clipboard?.writeText(t)
    .then(()=> alert("Copied!"))
    .catch(()=> alert("Copy failed"));
}

(function enquiriesInit(){
  const btn = document.getElementById("seedEnquiries");
  if (btn) {
    btn.addEventListener("click", () => {
      const items = LS.get(enquiryKey, []);
      items.unshift({
        id: crypto.randomUUID(),
        name: "Rahul",
        phone: "9000000000",
        message: "Class 11 maths coaching fees?",
        time: new Date().toLocaleString()
      });
      LS.set(enquiryKey, items);
      renderEnquiries();
    });
  }

  const search = document.getElementById("searchEnquiry");
  if(search){
    search.addEventListener("input", applyEnquirySearch);
  }

  const exp = document.getElementById("exportEnquiries");
  if(exp){
    exp.addEventListener("click", exportEnquiriesCSV);
  }

  const clr = document.getElementById("clearEnquiries");
  if(clr){
    clr.addEventListener("click", clearAllEnquiries);
  }

  renderEnquiries();
})();

// ====== SAFE HTML ======
function escapeHtml(str){
  return String(str ?? "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

// for onclick attribute safety
function escapeAttr(str){
  return String(str ?? "")
    .replaceAll("\\","\\\\")
    .replaceAll("'","\\'")
    .replaceAll("\n"," ");
}

function safeCsv(v){
  const s = String(v ?? "");
  const escaped = s.replaceAll('"','""');
  return `"${escaped}"`;
}

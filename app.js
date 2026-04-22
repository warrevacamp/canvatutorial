console.log("JS geladen!");

/* --- BASIS DATA --- */
const ADMIN = {
  username: "admin",
  password: "CanvaMaster2025!",
  role: "admin",
  plan: null
};

let currentUser = null;

/* --- CURSUSDATA --- */
const courses = {
  beginner: {
    title: "Canva voor Beginners",
    lessons: [
      {
        title: "Wat is Canva?",
        content: "Canva is een online ontwerptool waarmee je eenvoudig posts, flyers, video's en meer maakt.",
        task: "Maak een nieuwe Canva‑post van 1080x1080."
      },
      {
        title: "Tekst toevoegen",
        content: "Je leert hoe je tekstvakken toevoegt, fonts kiest en kleuren instelt.",
        task: "Voeg een titel toe aan je ontwerp."
      },
      {
        title: "Kleuren & Branding",
        content: "Gebruik kleurpaletten en pas je ontwerp aan.",
        task: "Pas de achtergrondkleur aan."
      },
      {
        title: "Afbeeldingen gebruiken",
        content: "Upload je eigen foto's of gebruik Canva‑foto's.",
        task: "Voeg een afbeelding toe aan je ontwerp."
      },
      {
        title: "Exporteren",
        content: "Download je ontwerp als PNG, JPG of PDF.",
        task: "Download je ontwerp als PNG."
      }
    ]
  },

  intermediate: {
    title: "Canva Gevorderd",
    lessons: [
      { title: "Animaties", content: "Leer elementen animeren.", task: "Animeer een titel." },
      { title: "Branding Kit", content: "Gebruik je eigen kleuren en fonts.", task: "Maak een branding kit." },
      { title: "Layouts", content: "Werk met grids en frames.", task: "Gebruik een grid." },
      { title: "Workflows", content: "Leer sneller werken.", task: "Maak 3 varianten van 1 ontwerp." },
      { title: "Templates", content: "Maak je eigen templates.", task: "Maak een template." }
    ]
  },

  advanced: {
    title: "Canva Expert",
    lessons: [
      { title: "AI Tools", content: "Gebruik Magic Write & Magic Design.", task: "Gebruik Magic Write." },
      { title: "Effecten", content: "Schaduwen, glow, blur.", task: "Voeg een schaduw toe." },
      { title: "Mockups", content: "Plaats je ontwerp in mockups.", task: "Maak een mockup." },
      { title: "Automatisatie", content: "Gebruik bulk‑create.", task: "Maak 10 varianten automatisch." },
      { title: "Pro Export", content: "Exporteren voor drukwerk.", task: "Exporteer als PDF Print." }
    ]
  }
};

/* --- STORAGE --- */
function loadUsers() {
  let raw = localStorage.getItem("users");
  if (!raw) {
    localStorage.setItem("users", JSON.stringify([ADMIN]));
    return [ADMIN];
  }
  return JSON.parse(raw);
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function loadProgress(user, course) {
  return JSON.parse(localStorage.getItem(`progress_${user}_${course}`)) || 0;
}

function saveProgress(user, course, value) {
  localStorage.setItem(`progress_${user}_${course}`, JSON.stringify(value));
}

/* --- VIEW SWITCHER --- */
function showView(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* --- NAV ELEMENTEN --- */
const navLogin = document.getElementById("navLogin");
const navRegister = document.getElementById("navRegister");
const navDashboard = document.getElementById("navDashboard");
const navLearn = document.getElementById("navLearn");
const navHelpdesk = document.getElementById("navHelpdesk");
const accountBtn = document.getElementById("accountBtn");
const adminBtn = document.getElementById("adminBtn");
const logoutBtn = document.getElementById("logoutBtn");
const burgerBtn = document.getElementById("burgerBtn");
const navLinks = document.getElementById("navLinks");

/* --- BURGER MENU --- */
burgerBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

/* --- NAV BUTTONS --- */
document.querySelectorAll("[data-view]").forEach(btn => {
  btn.addEventListener("click", () => {
    showView(btn.dataset.view);
    navLinks.classList.remove("open");
  });
});

/* --- LOGOUT --- */
logoutBtn.addEventListener("click", () => {
  currentUser = null;
  showView("login");

  logoutBtn.classList.add("hidden");
  adminBtn.classList.add("hidden");
  accountBtn.classList.add("hidden");
  navDashboard.classList.add("hidden");
  navLearn.classList.add("hidden");
  navHelpdesk.classList.add("hidden");

  navLogin.classList.remove("hidden");
  navRegister.classList.remove("hidden");
});

/* --- REGISTREREN --- */
const registerForm = document.getElementById("registerForm");
const regUser = document.getElementById("regUser");
const regPass = document.getElementById("regPass");
const regPlan = document.getElementById("regPlan");
const regMsg = document.getElementById("regMsg");

registerForm.addEventListener("submit", e => {
  e.preventDefault();

  let users = loadUsers();
  let u = regUser.value.trim();
  let p = regPass.value.trim();
  let plan = regPlan.value;

  if (!u || !p || !plan) {
    regMsg.textContent = "Vul alles in!";
    return;
  }

  if (users.some(x => x.username === u)) {
    regMsg.textContent = "Gebruiker bestaat al!";
    return;
  }

  users.push({ username: u, password: p, role: "user", plan });
  saveUsers(users);

  regMsg.textContent = "Account aangemaakt!";
});

/* --- INLOGGEN --- */
const loginForm = document.getElementById("loginForm");
const loginUser = document.getElementById("loginUser");
const loginPass = document.getElementById("loginPass");
const loginMsg = document.getElementById("loginMsg");

const dashTitle = document.getElementById("dashTitle");
const dashPlan = document.getElementById("dashPlan");

loginForm.addEventListener("submit", e => {
  e.preventDefault();

  let users = loadUsers();
  let u = loginUser.value.trim();
  let p = loginPass.value.trim();

  let found = users.find(x => x.username === u && x.password === p);

  if (!found) {
    loginMsg.textContent = "Foute gebruikersnaam of wachtwoord.";
    return;
  }

  loginMsg.textContent = "";
  currentUser = found;

  logoutBtn.classList.remove("hidden");
  accountBtn.classList.remove("hidden");
  navDashboard.classList.remove("hidden");
  navLearn.classList.remove("hidden");
  navHelpdesk.classList.remove("hidden");

  navLogin.classList.add("hidden");
  navRegister.classList.add("hidden");

  if (found.role === "admin") {
    adminBtn.classList.remove("hidden");
    loadAdminTable();
    showView("admin");
    return;
  }

  adminBtn.classList.add("hidden");
  dashTitle.textContent = `Welkom ${found.username}!`;
  dashPlan.textContent = `Jouw leerplan: ${found.plan}`;
  showView("dashboard");
});

/* --- WACHTWOORD VERGETEN --- */
const forgotBtn = document.getElementById("forgotBtn");
const forgotUser = document.getElementById("forgotUser");
const resetPassBtn = document.getElementById("resetPassBtn");
const forgotMsg = document.getElementById("forgotMsg");

forgotBtn.addEventListener("click", () => showView("forgot"));

resetPassBtn.addEventListener("click", () => {
  let users = loadUsers();
  let name = forgotUser.value.trim();

  let u = users.find(x => x.username === name);
  if (!u) {
    forgotMsg.textContent = "Gebruiker niet gevonden.";
    return;
  }

  u.password = "NieuwWachtwoord123";
  saveUsers(users);

  forgotMsg.textContent = "Nieuw wachtwoord: NieuwWachtwoord123";
});

/* --- ACCOUNT --- */
const themeSelect = document.getElementById("themeSelect");
const newPass = document.getElementById("newPass");
const savePass = document.getElementById("savePass");
const accountMsg = document.getElementById("accountMsg");

themeSelect.addEventListener("change", () => {
  document.body.className = themeSelect.value === "default" ? "" : themeSelect.value;
  localStorage.setItem("theme", themeSelect.value);
});

let savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  themeSelect.value = savedTheme;
  document.body.className = savedTheme === "default" ? "" : savedTheme;
}

savePass.addEventListener("click", () => {
  let users = loadUsers();
  let u = users.find(x => x.username === currentUser.username);

  u.password = newPass.value.trim();
  saveUsers(users);

  accountMsg.textContent = "Wachtwoord gewijzigd!";
});

/* --- CURSUSSEN --- */
const openCourseBtns = document.querySelectorAll(".openCourse");
const courseDetail = document.getElementById("courseDetail");
const courseTitle = document.getElementById("courseTitle");
const lessonList = document.getElementById("lessonList");
const progressBar = document.getElementById("progressBar");
const backToCourses = document.getElementById("backToCourses");

let activeCourse = null;

openCourseBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    activeCourse = btn.dataset.course;
    loadCourse();
    showView("courseDetail");
  });
});

function loadCourse() {
  const c = courses[activeCourse];
  courseTitle.textContent = c.title;

  const progress = loadProgress(currentUser.username, activeCourse);
  const total = c.lessons.length;
  progressBar.style.width = `${(progress / total) * 100}%`;

  lessonList.innerHTML = "";

  c.lessons.forEach((lesson, index) => {
    const div = document.createElement("div");
    div.classList.add("course");
    div.innerHTML = `
      <h3>${lesson.title}</h3>
      <button class="btn openLesson" data-index="${index}">Open les</button>
    `;
    lessonList.appendChild(div);
  });

  document.querySelectorAll(".openLesson").forEach(btn => {
    btn.addEventListener("click", () => openLesson(btn.dataset.index));
  });
}

backToCourses.addEventListener("click", () => showView("learn"));

/* --- LES DETAIL --- */
const lessonDetail = document.getElementById("lessonDetail");
const lessonTitle = document.getElementById("lessonTitle");
const lessonContent = document.getElementById("lessonContent");
const lessonTask = document.getElementById("lessonTask");
const nextLesson = document.getElementById("nextLesson");
const backToCourse = document.getElementById("backToCourse");
const markDone = document.getElementById("markDone");

let activeLesson = 0;

function openLesson(index) {
  activeLesson = Number(index);
  const lesson = courses[activeCourse].lessons[activeLesson];

  lessonTitle.textContent = lesson.title;
  lessonContent.textContent = lesson.content;
  lessonTask.textContent = lesson.task;

  showView("lessonDetail");
}

backToCourse.addEventListener("click", () => showView("courseDetail"));

markDone.addEventListener("click", () => {
  let progress = loadProgress(currentUser.username, activeCourse);
  if (activeLesson === progress) {
    saveProgress(currentUser.username, activeCourse, progress + 1);
  }

  loadCourse();
  showView("courseDetail");

  const total = courses[activeCourse].lessons.length;
  if (progress + 1 === total) {
    showView("certificate");
  }
});

nextLesson.addEventListener("click", () => {
  const total = courses[activeCourse].lessons.length;
  if (activeLesson + 1 < total) {
    openLesson(activeLesson + 1);
  } else {
    showView("certificate");
  }
});

/* --- CERTIFICAAT --- */
const backToLearn = document.getElementById("backToLearn");
backToLearn.addEventListener("click", () => showView("learn"));

/* --- HELPDESK --- */
const helpName = document.getElementById("helpName");
const helpEmail = document.getElementById("helpEmail");
const helpPage = document.getElementById("helpPage");
const helpMessage = document.getElementById("helpMessage");
const helpFile = document.getElementById("helpFile");
const helpSend = document.getElementById("helpSend");
const helpMsg = document.getElementById("helpMsg");

helpSend.addEventListener("click", () => {
  const name = helpName.value.trim();
  const email = helpEmail.value.trim();
  const page = helpPage.value.trim();
  const msg = helpMessage.value.trim();

  if (!name || !email || !msg) {
    helpMsg.textContent = "Vul minstens naam, e-mail en foutbeschrijving in.";
    return;
  }

  let fileInfo = helpFile.files[0] ? helpFile.files[0].name : "Geen screenshot";

  const payload = { name, email, page, msg, fileInfo };

  console.log("HELPDESK MELDING:", payload);

  helpMsg.textContent = "Foutmelding verzonden! (in deze demo wordt het in de console gelogd).";

  helpName.value = "";
  helpEmail.value = "";
  helpPage.value = "";
  helpMessage.value = "";
  helpFile.value = "";
});

/* --- ADMIN --- */
const userTableBody = document.querySelector("#userTable tbody");
const addUserBtn = document.getElementById("addUserBtn");
const addUserModal = document.getElementById("addUserModal");
const newUserName = document.getElementById("newUserName");
const newUserPass = document.getElementById("newUserPass");
const newUserPlan = document.getElementById("newUserPlan");
const saveNewUser = document.getElementById("saveNewUser");
const cancelNewUser = document.getElementById("cancelNewUser");

function loadAdminTable() {
  let users = loadUsers();
  userTableBody.innerHTML = "";

  users.forEach((u, i) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${u.username}</td>
      <td>${u.role}</td>
      <td>${u.plan ?? "-"}</td>
      <td>${u.role !== "admin" ? `<button class="deleteBtn" data-i="${i}">Verwijder</button>` : "-"}</td>
    `;
    userTableBody.appendChild(row);
  });

  document.querySelectorAll(".deleteBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      let users = loadUsers();
      users.splice(btn.dataset.i, 1);
      saveUsers(users);
      loadAdminTable();
    });
  });
}

addUserBtn.addEventListener("click", () => {
  newUserName.value = "";
  newUserPass.value = "";
  newUserPlan.value = "";
  addUserModal.classList.remove("hidden");
});

cancelNewUser.addEventListener("click", () => {
  addUserModal.classList.add("hidden");
});

saveNewUser.addEventListener("click", () => {
  let users = loadUsers();
  let u = newUserName.value.trim();
  let p = newUserPass.value.trim();
  let plan = newUserPlan.value;

  if (!u || !p || !plan) return;
  if (users.some(x => x.username === u)) return;

  users.push({ username: u, password: p, role: "user", plan });
  saveUsers(users);
  addUserModal.classList.add("hidden");
  loadAdminTable();
});

/* --- INIT --- */
loadUsers();

const $ = (s, root=document) => root.querySelector(s);
const USER_KEY = "bilimiya_demo_user";
const ROOM_KEY = "bilimiya_demo_rooms";
const getUser = () => {
  try {
    const current = localStorage.getItem(USER_KEY);
    if (current) return JSON.parse(current);
    // Migrate an older local demo profile without losing the user's sample account.
    const old = localStorage.getItem("ilmora_demo_user");
    if (old) { localStorage.setItem(USER_KEY, old); return JSON.parse(old); }
    return null;
  } catch { return null; }
};
const setUser = user => localStorage.setItem(USER_KEY, JSON.stringify(user));
const getRooms = () => { try { return JSON.parse(localStorage.getItem(ROOM_KEY) || "[]"); } catch { return []; } };
const setRooms = rooms => localStorage.setItem(ROOM_KEY, JSON.stringify(rooms));
const user = getUser();
const userId = user ? (user.email || `${user.firstName} ${user.lastName}`).toLowerCase() : "guest";
const goToRole = account => location.href = account.role === "teacher" ? "teacher.html" : "student.html";

const menuButton = $(".menu-toggle");
if (menuButton) menuButton.addEventListener("click", () => $(".main-nav")?.classList.toggle("open"));

const registerForm = $("#registerForm");
if (registerForm) registerForm.addEventListener("submit", e => {
  e.preventDefault();
  const data = new FormData(registerForm);
  const account = {
    role: data.get("role"),
    firstName: String(data.get("firstName")).trim(),
    lastName: String(data.get("lastName")).trim(),
    email: String(data.get("email")).trim(),
    password: String(data.get("password"))
  };
  if (!account.role) return alert("Iltimos, rolingizni tanlang.");
  setUser(account);
  alert("BILIMIYA demo profili yaratildi. Haqiqiy akkauntlar uchun server talab qilinadi.");
  goToRole(account);
});

const loginForm = $("#loginForm");
if (loginForm) loginForm.addEventListener("submit", e => {
  e.preventDefault();
  const account = getUser();
  const data = new FormData(loginForm);
  const identity = String(data.get("identity")).trim().toLowerCase();
  if (!account || (account.email.toLowerCase() !== identity && `${account.firstName} ${account.lastName}`.toLowerCase() !== identity) || account.password !== data.get("password")) {
    alert("Demo hisob topilmadi. Avval ushbu brauzerda ro‘yxatdan o‘ting.");
    return;
  }
  goToRole(account);
});

document.querySelectorAll("[data-user-name]").forEach(el => { if (user) el.textContent = `${user.firstName} ${user.lastName}`; });
document.querySelectorAll("[data-user-email]").forEach(el => { if (user) el.textContent = user.email; });
document.querySelectorAll("[data-user-role]").forEach(el => { if (user) el.textContent = user.role === "teacher" ? "O‘qituvchi" : "O‘quvchi"; });
document.querySelectorAll("[data-logout]").forEach(el => el.addEventListener("click", () => {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem("ilmora_demo_user");
  location.href = "index.html";
}));

function makeCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  if (window.crypto?.getRandomValues) crypto.getRandomValues(bytes);
  else for (let i=0;i<bytes.length;i++) bytes[i] = Math.floor(Math.random()*256);
  return Array.from(bytes, b => chars[b % chars.length]).join("");
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function roomCard(room, ownerView=false) {
  const members = Array.isArray(room.members) ? room.members : [];
  return `<article class="room-card">
    <div class="room-card-top"><div><span class="room-subject">${escapeHTML(room.subject)}</span><h3>${escapeHTML(room.name)}</h3></div><span class="room-code">${escapeHTML(room.code)}</span></div>
    <p class="muted">${escapeHTML(room.grade || "Daraja ko‘rsatilmagan")} · ${escapeHTML(room.description || "Izoh berilmagan")}</p>
    <div class="room-meta"><span>👥 ${members.length} a’zo</span><span>📅 ${escapeHTML(room.createdAt || "")}</span></div>
    ${ownerView ? `<div class="room-actions"><button class="btn btn-ghost" type="button" data-copy-code="${escapeHTML(room.code)}">Kodni nusxalash</button><button class="btn btn-ghost" type="button" data-delete-room="${escapeHTML(room.id)}">Xonani o‘chirish</button></div><div class="room-members"><b>A’zolar:</b> ${members.length ? members.map(m=>escapeHTML(m.name)).join(", ") : "Hali a’zo yo‘q"}</div>` : `<div class="room-meta"><span>👩‍🏫 ${escapeHTML(room.teacherName || "O‘qituvchi")}</span></div>`}
  </article>`;
}

const createRoomForm = $("#createRoomForm");
if (createRoomForm) {
  if (!user || user.role !== "teacher") {
    createRoomForm.innerHTML = '<p class="muted">Xona yaratish uchun o‘qituvchi hisobi bilan kiring.</p>';
  } else {
    createRoomForm.addEventListener("submit", e => {
      e.preventDefault();
      const data = new FormData(createRoomForm);
      const rooms = getRooms();
      let code = makeCode();
      while (rooms.some(r => r.code === code)) code = makeCode();
      const room = {
        id: `room_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,
        ownerId: userId,
        teacherName: `${user.firstName} ${user.lastName}`,
        name: String(data.get("name")).trim(),
        subject: String(data.get("subject")),
        grade: String(data.get("grade")).trim(),
        description: String(data.get("description")).trim(),
        code,
        members: [],
        createdAt: new Date().toLocaleDateString("uz-UZ")
      };
      rooms.unshift(room);
      setRooms(rooms);
      createRoomForm.reset();
      renderTeacherRooms();
      alert(`Xona yaratildi! Taklif kodi: ${code}`);
    });
  }
  renderTeacherRooms();
}
function renderTeacherRooms() {
  const holder = $("#teacherRooms");
  if (!holder) return;
  const rooms = getRooms().filter(r => r.ownerId === userId);
  $("#teacherRoomCount").textContent = rooms.length;
  $("#teacherStudentCount").textContent = rooms.reduce((n,r)=>n+(r.members?.length || 0),0);
  holder.innerHTML = rooms.length ? rooms.map(r=>roomCard(r,true)).join("") : '<p class="muted">Hozircha xona yo‘q. Birinchi xonangizni yarating.</p>';
  holder.querySelectorAll("[data-copy-code]").forEach(btn => btn.addEventListener("click", async () => {
    const code = btn.dataset.copyCode;
    try { await navigator.clipboard.writeText(code); alert("Xona kodi nusxalandi: " + code); }
    catch { alert("Xona kodi: " + code); }
  }));
  holder.querySelectorAll("[data-delete-room]").forEach(btn => btn.addEventListener("click", () => {
    if (!confirm("Bu xonani o‘chirishni xohlaysizmi?")) return;
    setRooms(getRooms().filter(r => r.id !== btn.dataset.deleteRoom));
    renderTeacherRooms();
  }));
}

const joinRoomForm = $("#joinRoomForm");
if (joinRoomForm) {
  joinRoomForm.addEventListener("submit", e => {
    e.preventDefault();
    if (!user || user.role !== "student") return alert("Xonaga qo‘shilish uchun o‘quvchi hisobi bilan kiring.");
    const data = new FormData(joinRoomForm);
    const code = String(data.get("code")).trim().toUpperCase();
    const rooms = getRooms();
    const room = rooms.find(r => r.code === code);
    if (!room) return alert("Bunday xona kodi topilmadi. Kodni tekshirib qayta kiriting.");
    room.members = Array.isArray(room.members) ? room.members : [];
    if (room.members.some(m => m.id === userId)) return alert("Siz bu xonaga avval qo‘shilgansiz.");
    room.members.push({id:userId, name:`${user.firstName} ${user.lastName}`, joinedAt:new Date().toISOString()});
    setRooms(rooms);
    joinRoomForm.reset();
    renderStudentRooms();
    alert(`“${room.name}” xonasiga muvaffaqiyatli qo‘shildingiz!`);
  });
  renderStudentRooms();
}
function renderStudentRooms() {
  const holder = $("#studentRooms");
  if (!holder) return;
  const rooms = getRooms().filter(r => (r.members || []).some(m => m.id === userId));
  $("#studentRoomCount").textContent = rooms.length;
  holder.innerHTML = rooms.length ? rooms.map(r=>roomCard(r,false)).join("") : '<p class="muted">Hozircha hech qaysi xonaga qo‘shilmagansiz.</p>';
}

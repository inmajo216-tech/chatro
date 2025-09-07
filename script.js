let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
let currentChatWith = null;
let chats = JSON.parse(localStorage.getItem("chats")) || {};

/* إظهار شاشة */
function showView(viewId) {
  document.querySelectorAll(".view").forEach(v => v.style.display = "none");
  document.getElementById(viewId).style.display = "block";
}

/* إشعار */
function showNotification(msg, isError = false) {
  const notif = document.getElementById("notification");
  notif.textContent = msg;
  notif.style.background = isError ? "#e74c3c" : "#2ecc71";
  notif.className = "show";
  setTimeout(() => notif.className = notif.className.replace("show",""), 3000);
}

/* دخول المستخدم مباشرة */
function enterApp() {
  const name = document.getElementById("entry-name").value.trim();
  const password = document.getElementById("entry-password").value.trim();

  if(!name || !password) return showNotification("أدخل الاسم وكلمة المرور", true);

  // ابحث عن المستخدم
  let user = users.find(u => u.name === name && u.password === password);

  if(!user){
    // إنشاء مستخدم جديد
    user = {name, password, fullName:"", photo:"", friends:[], requests:[]};
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    showNotification("تم إنشاء حساب جديد");
    currentUser = user;
    localStorage.setItem("currentUser", JSON.stringify(user));
    return showView("name-view");
  }

  currentUser = user;
  localStorage.setItem("currentUser", JSON.stringify(user));
  updateMenu();
  showNotification("مرحباً بك من جديد");
  showView("menu-view");
}

/* الاسم الكامل */
function handleNameSubmit(){
  const fullName = document.getElementById("full-name").value.trim();
  if(!fullName) return showNotification("أدخل الاسم الكامل", true);
  currentUser.fullName = fullName;
  updateUser(currentUser);
  showNotification("تم حفظ الاسم");
  showView("photo-view");
}

/* رفع الصورة */
function handlePhotoSubmit(){
  const file = document.getElementById("photo-upload").files[0];
  if(!file) return skipPhoto();
  const reader = new FileReader();
  reader.onload = () => {
    currentUser.photo = reader.result;
    updateUser(currentUser);
    updateMenu();
    showNotification("تم رفع الصورة");
    showView("menu-view");
  }
  reader.readAsDataURL(file);
}

function skipPhoto(){
  updateMenu();
  showNotification("تم تخطي اختيار الصورة");
  showView("menu-view");
}

/* تحديث المستخدم */
function updateUser(user){
  users = users.map(u => u.name === user.name ? user : u);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(user));
}

/* تحديث القائمة */
function updateMenu(){
  const info = document.getElementById("user-info");
  info.innerHTML = `<p>👤 ${currentUser.fullName || currentUser.name}</p>
                    ${currentUser.photo ? `<img src="${currentUser.photo}" width="80">` : ""}`;
}

/* تسجيل الخروج */
function handleLogout(){
  currentUser = null;
  localStorage.removeItem("currentUser");
  showNotification("تم تسجيل الخروج");
  showView("entry-view");
}

/* بدء التطبيق */
function initApp(){
  if(currentUser){
    updateMenu();
    showView("menu-view");
  }else{
    showView("entry-view");
  }
}
initApp();

/* الوضع الليلي */
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", ()=>{
  document.body.classList.toggle("dark-mode");
  toggleBtn.textContent = document.body.classList.contains("dark-mode") ? "🌞":"🌙";
});

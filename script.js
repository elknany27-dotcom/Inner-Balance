/* حفظ البيانات من صفحة Login */
function handleLogin() {
  const fullName = document.getElementById("fullName").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const nickname = document.getElementById("nickname").value;
  const profilePic = document.getElementById("profilePic").files[0];

  if (!fullName || !email || !phone || !nickname) {
    alert("Please fill all fields");
    return;
  }

  const userData = {
    fullName,
    email,
    phone,
    nickname
  };

  localStorage.setItem("userData", JSON.stringify(userData));

  if (profilePic) {
    const reader = new FileReader();
    reader.onload = function () {
      localStorage.setItem("profilePic", reader.result);
      window.location.href = "profile.html";
    };
    reader.readAsDataURL(profilePic);
  } else {
    window.location.href = "profile.html";
  }
}


/* تحميل بيانات البروفايل */
window.onload = function () {
  const userData = JSON.parse(localStorage.getItem("userData"));
  const profilePic = localStorage.getItem("profilePic");

  if (!userData) return;

  document.getElementById("profileName").textContent = userData.fullName;
  document.getElementById("profileEmail").textContent = userData.email;
  document.getElementById("profilePhone").textContent = userData.phone;
  document.getElementById("profileNick").textContent = userData.nickname;

  if (profilePic) {
    document.getElementById("profileImage").src = profilePic;
  }
};
// عند الحفظ، هنستخدم إيميل المستخدم كـ Key
function getUserId() {
    const user = JSON.parse(localStorage.getItem('userAccount'));
    return user ? user.email : 'guest';
}
/* Logout */
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

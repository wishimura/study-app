document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  const errorBox = document.getElementById("login-error");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
      errorBox.textContent = "メールアドレスとパスワードを入力してください。";
      errorBox.classList.add("show");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorBox.textContent = "メールアドレスの形式が正しくありません。";
      errorBox.classList.add("show");
      return;
    }

    errorBox.classList.remove("show");
    saveUser({
      name: email.split("@")[0],
      email,
      grade: "中学2年",
      joinedAt: todayLabel(),
    });
    location.href = "home.html";
  });

  document.getElementById("demo-login").addEventListener("click", () => {
    saveUser({
      name: "さいたま 太郎",
      email: "demo@citrusapp.jp",
      grade: "中学2年",
      joinedAt: "2026-04-10",
    });
    location.href = "home.html";
  });
});

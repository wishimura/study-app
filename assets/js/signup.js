document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signup-form");
  const errorBox = document.getElementById("signup-error");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const gradeInput = form.querySelector('input[name="grade"]:checked');

    if (!name || !email || !password || !gradeInput) {
      errorBox.textContent = "すべての項目を入力してください。";
      errorBox.classList.add("show");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorBox.textContent = "メールアドレスの形式が正しくありません。";
      errorBox.classList.add("show");
      return;
    }
    if (password.length < 6) {
      errorBox.textContent = "パスワードは6文字以上で入力してください。";
      errorBox.classList.add("show");
      return;
    }

    errorBox.classList.remove("show");
    saveUser({
      name,
      email,
      grade: gradeInput.value,
      joinedAt: todayLabel(),
    });
    location.href = "home.html";
  });
});

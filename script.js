const themeButton = document.querySelector("#theme-toggle");

themeButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");

  themeButton.textContent = isDark
    ? "切換淺色模式"
    : "切換夜間模式";
});
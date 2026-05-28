const body = document.body;
const themeToggle = document.querySelector("#themeToggle");
const copyEmail = document.querySelector("#copyEmail");
const year = document.querySelector("#year");
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".work-card");

const savedTheme = localStorage.getItem("homepage-theme");

if (savedTheme === "light") {
  body.classList.add("light");
}

year.textContent = new Date().getFullYear();

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem(
    "homepage-theme",
    body.classList.contains("light") ? "light" : "dark",
  );
});

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;

    filters.forEach((item) => item.classList.remove("is-active"));
    filter.classList.add("is-active");

    cards.forEach((card) => {
      const shouldShow = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

copyEmail.addEventListener("click", async () => {
  const email = "ashuachutree@163.com";

  try {
    await navigator.clipboard.writeText(email);
    copyEmail.textContent = "已复制";
    setTimeout(() => {
      copyEmail.textContent = "复制邮箱";
    }, 1600);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

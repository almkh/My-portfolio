
// Плавное появление элементов при прокрутке

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

sections.forEach((section) => {
    section.classList.add("hidden");
    observer.observe(section);
});


const themeButton = document.getElementById("theme-toggle");

// Загружаем сохранённую тему
let savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeButton.textContent = "🌙 Тёмная тема";
} else {
    themeButton.textContent = "☀️ Светлая тема";
}

// Переключаем тему и сохраняем выбор
themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        localStorage.setItem("theme", "light");
        themeButton.textContent = "🌙 Тёмная тема";
    } else {
        localStorage.setItem("theme", "dark");
        themeButton.textContent = "☀️ Светлая тема";
    }
});


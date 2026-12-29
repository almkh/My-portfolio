
// 1. Анимации: элементы выезжают по очереди при прокрутке
const revealItems = document.querySelectorAll(
    ".hero > *, section:not(.hero) > h2, section:not(.hero) > p, .skill-card, .timeline-item, .project-card, .contact-form"
);
revealItems.forEach((item) => item.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
    let order = 0;
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        // каждый следующий элемент появляется чуть позже
        entry.target.style.animationDelay = order++ * 0.15 + "s";
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
    });
});

let revealStarted = false;
function startReveal() {
    if (revealStarted) return;
    revealStarted = true;
    revealItems.forEach((item) => observer.observe(item));
}

// Лёгкий наклон карточек проектов за курсором (только мышь)
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".project-card").forEach((card) => {
        card.addEventListener("pointermove", (e) => {
            if (e.pointerType !== "mouse") return;
            const box = card.getBoundingClientRect();
            const x = (e.clientX - box.left) / box.width - 0.5;
            const y = (e.clientY - box.top) / box.height - 0.5;
            card.style.transform = `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-8px)`;
        });
        card.addEventListener("pointerleave", () => (card.style.transform = ""));
    });
}


// 2. Переключение темы

const themeButton = document.getElementById("theme-toggle");

let currentTheme = localStorage.getItem("theme") || "dark";

function updateTheme() {
    document.body.classList.toggle("light-theme", currentTheme === "light");

    if (currentLanguage === "ru") {
        themeButton.textContent =
            currentTheme === "light" ? "🌙 Тёмная тема" : "☀️ Светлая тема";
    } else {
        themeButton.textContent =
            currentTheme === "light" ? "🌙 Dark theme" : "☀️ Light theme";
    }
}

themeButton.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", currentTheme);
    updateTheme();
});


// 3. Переключение языка

function t(ru, en) {
    return currentLanguage === "ru" ? ru : en;
}

const languageButton = document.getElementById("language-toggle");

let currentLanguage = localStorage.getItem("language") || "ru";

function updateLanguage() {
    const elements = document.querySelectorAll("[data-ru][data-en]");

    elements.forEach((element) => {
        element.textContent = element.dataset[currentLanguage];
    });

    document.querySelectorAll("[data-ph-ru]").forEach((field) => {
        field.placeholder = currentLanguage === "ru" ? field.dataset.phRu : field.dataset.phEn;
    });

    document.documentElement.lang = currentLanguage;

    document.title = "almkh — Web Developer Portfolio";

    languageButton.textContent =
        currentLanguage === "ru" ? "EN" : "RU";

    updateTheme();
}

languageButton.addEventListener("click", () => {
    currentLanguage = currentLanguage === "ru" ? "en" : "ru";

    localStorage.setItem("language", currentLanguage);

    updateLanguage();
});


// 4. Загружаем сохранённые настройки

updateLanguage();
// 5. Создание плавающих частиц

const particlesContainer = document.getElementById("particles");

for (let i = 0; i < 40; i++) {
    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 8 + "s";

    particlesContainer.appendChild(particle);
}
// 6. Экран загрузки

function hideLoader() {
    document.getElementById("loader").classList.add("hidden-loader");
    startReveal();
}

window.addEventListener("load", () => setTimeout(hideLoader, 700));
// запасной вариант: если что-то грузится слишком долго, не ждём
setTimeout(hideLoader, 3000);
// 7. Кнопка возврата наверх

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// 8. Отправка сообщений через EmailJS

if (window.emailjs) {
    emailjs.init({ publicKey: "rHILMdS9KKhRuilNQ" });
}

const messageForm = document.getElementById("message-form");
const formStatus = document.getElementById("form-status");
const sendButton = document.getElementById("send-button");
const buttonText = document.getElementById("button-text");
const buttonLoader = document.getElementById("button-loader");
messageForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!window.emailjs || !window.grecaptcha || !grecaptcha.getResponse) {
        formStatus.textContent = t("Форма не загрузилась. Обнови страницу.", "The form did not load. Please reload the page.");
        formStatus.className = "show error";
        return;
    }
    const captchaToken = grecaptcha.getResponse();

if (!captchaToken) {
    formStatus.textContent = t("Подтверди, что ты не робот!", "Please confirm you are not a robot!");
    formStatus.className = "show error";
    return;
}
    sendButton.disabled = true;
buttonText.textContent = t("Отправка...", "Sending...");
buttonLoader.classList.add("active");

    const inputs = messageForm.querySelectorAll("input");
    const message = messageForm.querySelector("textarea");


const templateParams = {
    from_name: inputs[0].value,
    from_email: inputs[1].value,
    message: message.value,
    "g-recaptcha-response": captchaToken
};

  emailjs.send(
    "service_xhmrsur",
    "template_iv0p2y8",
    templateParams
).then(() => {
    formStatus.textContent = t("✓ Сообщение успешно отправлено!", "✓ Message sent!");
    formStatus.style.opacity = "1";
    formStatus.className = "show success";
    messageForm.reset();
    grecaptcha.reset();
    sendButton.disabled = false;
buttonText.textContent = t("Отправить сообщение", "Send message");
buttonLoader.classList.remove("active");
}).catch((error) => {
    formStatus.textContent = t("Ошибка отправки. Попробуй ещё раз.", "Sending failed. Please try again.");
    formStatus.style.opacity = "1";
    formStatus.className = "show error";
    console.error(error);
    grecaptcha.reset();
    sendButton.disabled = false;
buttonText.textContent = t("Отправить сообщение", "Send message");
buttonLoader.classList.remove("active");
});
});
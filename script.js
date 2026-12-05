
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // TRANSLATIONS
    // =====================================

    const translations = {

        ru: {
            home: "Главная",
            about: "О нас",
            projects: "Проекты",
            join: "Участие",
            member: "Эко-активист",
            myProfile: "👤 Мой профиль",
            myProjects: "🌿 Мои проекты",
            settings: "⚙ Настройки",

            heroTitle: "Будь лидером экологических изменений!",
            heroText: "Мы объединяем людей, которые заботятся о природе, защищают окружающую среду и создают зелёное будущее. Вместе мы можем изменить мир!",
            heroButton: "Стать эко-лидером",

            aboutTitle: "🌍 О нашей организации",
            aboutText: "«ЭкоЛидеры» — это сообщество молодых лидеров, экологических активистов и волонтёров. Наша миссия — формировать экологическую культуру, развивать экологическое образование и вдохновлять людей заботиться о нашей планете. Школьный лидер экологии — Хакимов Азамат Муродович.",

            volunteers: "Эко-волонтёров",
            ecoProjects: "Экологических проектов",
            trees: "Посаженных деревьев",

            projectsTitle: "🌿 Наши проекты",

            project1Title: "Посади дерево",
            project1Text: "Организуем акции по посадке деревьев и восстановлению зелёных территорий.",

            project2Title: "Чистая планета",
            project2Text: "Проводим уборки парков, улиц и природных территорий.",

            project3Title: "Эко-образование",
            project3Text: "Развиваем экологическое мышление через тренинги и образовательные акции.",

            projectButton: "Участвовать",

            treeAlt: "Посадка деревьев",
            recycleAlt: "Переработка отходов",
            educationAlt: "Экологическое образование",

            joinText: "Оставь заявку и присоединяйся к нашему экологическому сообществу.",
            namePlaceholder: "Твоё имя",
            emailPlaceholder: "Твой Email",
            submitButton: "Отправить заявку",

            successMessage: "🌱 Спасибо, {name}! Твоя заявка сохранена.",
            errorMessage: "Пожалуйста, заполни все поля правильно.",

            footerText: "Вместе создаём зелёное будущее!",
            copyright: "© 2026 EcoLeaders. Все права защищены."
        },

        en: {
            home: "Home",
            about: "About us",
            projects: "Projects",
            join: "Join us",
            member: "Eco activist",
            myProfile: "👤 My profile",
            myProjects: "🌿 My projects",
            settings: "⚙ Settings",

            heroTitle: "Be a leader of environmental change!",
            heroText: "We bring together people who care about nature, protect the environment and create a green future. Together we can change the world!",
            heroButton: "Become an Eco Leader",

            aboutTitle: "🌍 About our organization",
            aboutText: "EcoLeaders is a community of young leaders, environmental activists and volunteers. Our mission is to build environmental awareness, develop environmental education and inspire people to care for our planet. School Environmental Leader — Khakimov Azamat Murodovich.",

            volunteers: "Eco-volunteers",
            ecoProjects: "Environmental projects",
            trees: "Trees planted",

            projectsTitle: "🌿 Our projects",

            project1Title: "Plant a Tree",
            project1Text: "We organize tree-planting events and restore green spaces.",

            project2Title: "Clean Planet",
            project2Text: "We organize cleanups in parks, streets and natural areas.",

            project3Title: "Eco-Education",
            project3Text: "We develop environmental awareness through training and educational events.",

            projectButton: "Participate",

            treeAlt: "Tree planting",
            recycleAlt: "Waste recycling",
            educationAlt: "Environmental education",

            joinText: "Leave an application and join our environmental community.",
            namePlaceholder: "Your name",
            emailPlaceholder: "Your Email",
            submitButton: "Submit application",

            successMessage: "🌱 Thank you, {name}! Your application has been saved.",
            errorMessage: "Please fill in all fields correctly.",

            footerText: "Together we create a greener future!",
            copyright: "© 2026 EcoLeaders. All rights reserved."
        },

        uz: {
            home: "Bosh sahifa",
            about: "Biz haqimizda",
            projects: "Loyihalar",
            join: "Qo‘shilish",
            member: "Ekofaol",
            myProfile: "👤 Mening profilim",
            myProjects: "🌿 Mening loyihalarim",
            settings: "⚙ Sozlamalar",

            heroTitle: "Ekologik o‘zgarishlar yetakchisi bo‘ling!",
            heroText: "Biz tabiatni asraydigan, atrof-muhitni himoya qiladigan va yashil kelajak yaratadigan insonlarni birlashtiramiz. Birgalikda dunyoni o‘zgartira olamiz!",
            heroButton: "Eko-yetakchi bo‘lish",

            aboutTitle: "🌍 Tashkilotimiz haqida",
            aboutText: "«EcoLeaders» — yosh yetakchilar, ekologik faollar va ko‘ngillilar hamjamiyati. Bizning maqsadimiz ekologik madaniyatni shakllantirish, ekologik ta’limni rivojlantirish va insonlarni sayyoramizga g‘amxo‘rlik qilishga ilhomlantirish. Maktab ekologiya yetakchisi — Xakimov Azamat Murodovich.",

            volunteers: "Eko-ko‘ngillilar",
            ecoProjects: "Ekologik loyihalar",
            trees: "Ekilgan daraxtlar",

            projectsTitle: "🌿 Loyihalarimiz",

            project1Title: "Daraxt eking",
            project1Text: "Daraxt ekish tadbirlarini tashkil qilamiz va yashil hududlarni tiklaymiz.",

            project2Title: "Toza sayyora",
            project2Text: "Bog‘lar, ko‘chalar va tabiiy hududlarda tozalash tadbirlarini o‘tkazamiz.",

            project3Title: "Eko-ta’lim",
            project3Text: "Treninglar va ta’lim tadbirlari orqali ekologik fikrlashni rivojlantiramiz.",

            projectButton: "Ishtirok etish",

            treeAlt: "Daraxt ekish",
            recycleAlt: "Chiqindilarni qayta ishlash",
            educationAlt: "Ekologik ta’lim",

            joinText: "Ariza qoldiring va ekologik hamjamiyatimizga qo‘shiling.",
            namePlaceholder: "Ismingiz",
            emailPlaceholder: "Elektron pochtangiz",
            submitButton: "Ariza yuborish",

            successMessage: "🌱 Rahmat, {name}! Arizangiz saqlandi.",
            errorMessage: "Iltimos, barcha maydonlarni to‘g‘ri to‘ldiring.",

            footerText: "Birgalikda yashil kelajak yaratamiz!",
            copyright: "© 2026 EcoLeaders. Barcha huquqlar himoyalangan."
        }
    };


    // =====================================
    // LANGUAGE SYSTEM
    // =====================================

    const languageSelect = document.getElementById("languageSelect");

    function setLanguage(lang) {

        if (!translations[lang]) {
            lang = "ru";
        }

        document.documentElement.lang = lang;

        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.dataset.i18n;

            if (translations[lang][key] !== undefined) {
                element.textContent = translations[lang][key];
            }

        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

            const key = element.dataset.i18nPlaceholder;

            if (translations[lang][key] !== undefined) {
                element.placeholder = translations[lang][key];
            }

        });

        document.querySelectorAll("[data-i18n-alt]").forEach(element => {

            const key = element.dataset.i18nAlt;

            if (translations[lang][key] !== undefined) {
                element.alt = translations[lang][key];
            }

        });

        localStorage.setItem("ecoLanguage", lang);

        if (languageSelect) {
            languageSelect.value = lang;
        }

        const message = document.getElementById("message");

        if (message && message.dataset.successName) {
            message.textContent =
                translations[lang].successMessage.replace(
                    "{name}",
                    message.dataset.successName
                );
        }
    }

    setLanguage(localStorage.getItem("ecoLanguage") || "ru");

    if (languageSelect) {
        languageSelect.addEventListener("change", function () {
            setLanguage(this.value);
        });
    }


    // =====================================
    // THEME SYSTEM - SVG ICONS
    // =====================================

    const themeBtn = document.getElementById("themeToggle");

    const sunIcon = `
        <svg class="theme-svg" viewBox="0 0 24 24"
             width="22" height="22"
             fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="round"
             stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2 M12 20v2
                     M4.93 4.93l1.42 1.42
                     M17.65 17.65l1.42 1.42
                     M2 12h2 M20 12h2
                     M4.93 19.07l1.42-1.42
                     M17.65 6.35l1.42-1.42"/>
        </svg>
    `;

    const moonIcon = `
        <svg class="theme-svg" viewBox="0 0 24 24"
             width="22" height="22"
             fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="round"
             stroke-linejoin="round" aria-hidden="true">
            <path d="M20.9 13A9 9 0 0 1 11 3.1
                     9 9 0 1 0 20.9 13Z"/>
        </svg>
    `;

    function setTheme(theme) {

        const isDark = theme === "dark";

        document.body.classList.toggle("dark-theme", isDark);

        if (themeBtn) {

            themeBtn.innerHTML = isDark ? sunIcon : moonIcon;

            themeBtn.setAttribute(
                "aria-label",
                isDark ? "Включить светлую тему" : "Включить тёмную тему"
            );

            themeBtn.setAttribute("title",
                isDark ? "Светлая тема" : "Тёмная тема"
            );
        }

        localStorage.setItem("ecoTheme", theme);
    }

    setTheme(localStorage.getItem("ecoTheme") || "light");

    if (themeBtn) {

        themeBtn.addEventListener("click", function () {

            const isDark =
                document.body.classList.contains("dark-theme");

            setTheme(isDark ? "light" : "dark");

        });

    }


    // =====================================
    // PROFILE MENU
    // =====================================

    const avatar = document.getElementById("avatarBtn");
    const profileMenu = document.getElementById("profileMenu");

    if (avatar && profileMenu) {

        avatar.addEventListener("click", function (event) {

            event.stopPropagation();
            profileMenu.classList.toggle("active");

        });

        document.addEventListener("click", function (event) {

            if (!event.target.closest(".profile")) {
                profileMenu.classList.remove("active");
            }

        });

    }


    // =====================================
    // MOBILE MENU
    // =====================================

    const menuBtn = document.getElementById("menuBtn");
    const navbar = document.getElementById("navbar");

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", function () {

            navbar.classList.toggle("active");

            menuBtn.textContent =
                navbar.classList.contains("active") ? "✕" : "☰";

        });

        navbar.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", function () {

                navbar.classList.remove("active");
                menuBtn.textContent = "☰";

            });

        });

    }


    // =====================================
    // JOIN FORM
    // =====================================

    const form = document.getElementById("joinForm");

    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const nameInput = document.getElementById("name");
            const emailInput = document.getElementById("email");
            const message = document.getElementById("message");

            if (!nameInput || !emailInput) return;

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();

            const currentLanguage =
                localStorage.getItem("ecoLanguage") || "ru";

            if (!name || !email || !emailInput.checkValidity()) {

                if (message) {
                    message.textContent =
                        translations[currentLanguage].errorMessage;
                }

                return;
            }

            let volunteers = [];

            try {

                volunteers = JSON.parse(
                    localStorage.getItem("ecoVolunteers") || "[]"
                );

                if (!Array.isArray(volunteers)) {
                    volunteers = [];
                }

            } catch (error) {
                volunteers = [];
            }

            volunteers.push({
                name: name,
                email: email,
                date: new Date().toLocaleDateString()
            });

            localStorage.setItem(
                "ecoVolunteers",
                JSON.stringify(volunteers)
            );

            if (message) {

                message.dataset.successName = name;

                message.textContent =
                    translations[currentLanguage].successMessage.replace(
                        "{name}",
                        name
                    );

            }

            form.reset();

        });

    }


    console.log("EcoLeaders успешно запущен!");

});

// =====================================
// ECOLEADERS SETTINGS
// =====================================

const openSettings = document.getElementById("openSettings");
const closeSettings = document.getElementById("closeSettings");
const settingsOverlay = document.getElementById("settingsOverlay");

const settingsLanguage = document.getElementById("settingsLanguage");
const settingsTheme = document.getElementById("settingsTheme");
const animationsToggle = document.getElementById("animationsToggle");
const notificationsToggle = document.getElementById("notificationsToggle");
const fontSizeSelect = document.getElementById("fontSizeSelect");

const saveSettings = document.getElementById("saveSettings");
const resetSettings = document.getElementById("resetSettings");
const settingsMessage = document.getElementById("settingsMessage");

function loadSettings() {

    settingsLanguage.value =
        localStorage.getItem("ecoLanguage") || "ru";

    settingsTheme.value =
        localStorage.getItem("ecoTheme") || "light";

    animationsToggle.checked =
        localStorage.getItem("ecoAnimations") !== "false";

    notificationsToggle.checked =
        localStorage.getItem("ecoNotifications") === "true";

    fontSizeSelect.value =
        localStorage.getItem("ecoFontSize") || "normal";

    applyExtraSettings();
}

function applyExtraSettings() {

    document.body.classList.toggle(
        "no-animations",
        !animationsToggle.checked
    );

    document.body.classList.remove(
        "font-small",
        "font-normal",
        "font-large"
    );

    document.body.classList.add(
        "font-" + fontSizeSelect.value
    );
}

function showSettings() {
    loadSettings();
    settingsOverlay.classList.add("active");
}

function hideSettings() {
    settingsOverlay.classList.remove("active");
}

if (openSettings) {
    openSettings.addEventListener("click", function(event) {
        event.preventDefault();

        showSettings();

        document.getElementById("profileMenu")
            ?.classList.remove("active");
    });
}

if (closeSettings) {
    closeSettings.addEventListener("click", hideSettings);
}

if (settingsOverlay) {
    settingsOverlay.addEventListener("click", function(event) {
        if (event.target === settingsOverlay) {
            hideSettings();
        }
    });
}

if (saveSettings) {

    saveSettings.addEventListener("click", function() {

        localStorage.setItem("ecoAnimations", animationsToggle.checked);
        localStorage.setItem("ecoNotifications", notificationsToggle.checked);
        localStorage.setItem("ecoFontSize", fontSizeSelect.value);

        // Используем существующие функции смены языка и темы
        if (typeof setLanguage === "function") {
            setLanguage(settingsLanguage.value);
        } else {
            localStorage.setItem("ecoLanguage", settingsLanguage.value);
        }

        if (typeof setTheme === "function") {
            setTheme(settingsTheme.value);
        } else {
            localStorage.setItem("ecoTheme", settingsTheme.value);
        }

        applyExtraSettings();

        settingsMessage.textContent = "✓ Настройки сохранены!";

    });
}

if (resetSettings) {

    resetSettings.addEventListener("click", function() {

        localStorage.setItem("ecoLanguage", "ru");
        localStorage.setItem("ecoTheme", "light");
        localStorage.setItem("ecoAnimations", "true");
        localStorage.setItem("ecoNotifications", "false");
        localStorage.setItem("ecoFontSize", "normal");

        loadSettings();

        if (typeof setLanguage === "function") {
            setLanguage("ru");
        }

        if (typeof setTheme === "function") {
            setTheme("light");
        }

        settingsMessage.textContent = "Настройки сброшены!";

    });
}

loadSettings();

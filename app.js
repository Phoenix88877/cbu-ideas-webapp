const tg = window.Telegram.WebApp;
tg.expand();
tg.ready();

// Управление отображением полей анонимности
const anonSwitch = document.getElementById("isAnonymous");
const personalInfo = document.getElementById("personalInfo");
const fullnameInput = document.getElementById("fullname");
const deptInput = document.getElementById("department");

anonSwitch.addEventListener("change", (e) => {
    if (e.target.checked) {
        personalInfo.style.display = "none";
        fullnameInput.required = false;
        deptInput.required = false;
    } else {
        personalInfo.style.display = "block";
        fullnameInput.required = true;
        deptInput.required = true;
    }
});

document.getElementById("ideaForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        category: document.getElementById("category").value,
        is_anonymous: anonSwitch.checked,
        fullname: anonSwitch.checked ? "Анонимно" : fullnameInput.value,
        department: anonSwitch.checked ? "Не указан" : deptInput.value,
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        initData: tg.initData || null
    };

    // Блокируем кнопку на время отправки
    const btn = document.getElementById("submitBtn");
    btn.disabled = true;
    btn.innerText = "Отправка...";

    try {
        const res = await fetch("/api/ideas/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        if (res.ok) {
            tg.showAlert("Идея отправлена. Спасибо за вклад!");
            tg.close();
        } else {
            throw new Error();
        }
    } catch (err) {
        tg.showAlert("Ошибка при отправке. Попробуйте позже.");
        btn.disabled = false;
        btn.innerText = "Отправить идею";
    }
});
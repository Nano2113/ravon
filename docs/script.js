// Управление модальными окнами
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const closeButtons = document.querySelectorAll('.close');

loginBtn.addEventListener('click', () => {
    loginModal.style.display = 'block';
});

registerBtn.addEventListener('click', () => {
    registerModal.style.display = 'block';
});

closeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.target.closest('.modal').style.display = 'none';
    });
});

window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
    }
    if (e.target === registerModal) {
        registerModal.style.display = 'none';
    }
});

// Обработка формы логина
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginForm.querySelector('input[type="email"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;
    
    // Сохранение в localStorage
    localStorage.setItem('userEmail', email);
    localStorage.setItem('isLoggedIn', 'true');
    
    alert('Вы успешно вошли!');
    loginModal.style.display = 'none';
    updateAuthButtons();
    loginForm.reset();
});

// Обработка формы регистрации
const registerForm = document.getElementById('registerForm');
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputs = registerForm.querySelectorAll('input');
    const name = inputs[0].value;
    const email = inputs[1].value;
    const password = inputs[2].value;
    const confirmPassword = inputs[3].value;
    
    if (password !== confirmPassword) {
        alert('Пароли не совпадают!');
        return;
    }
    
    // Сохранение в localStorage
    localStorage.setItem('userName', name);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('isLoggedIn', 'true');
    
    // Сохранение предпочтений пользователя
    localStorage.setItem('userPreferences', JSON.stringify({
        theme: 'light',
        notifications: true,
        language: 'ru'
    }));
    
    alert('Аккаунт успешно создан!');
    registerModal.style.display = 'none';
    updateAuthButtons();
    registerForm.reset();
});

// Google Sign-In callback
function handleCredentialResponse(response) {
    // Декодирование JWT токена
    const responsePayload = JSON.parse(atob(response.credential.split('.')[1]));
    
    localStorage.setItem('userName', responsePayload.name);
    localStorage.setItem('userEmail', responsePayload.email);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('googleAuth', 'true');
    
    loginModal.style.display = 'none';
    registerModal.style.display = 'none';
    updateAuthButtons();
    alert(`Добро пожаловать, ${responsePayload.name}!`);
}

// Инициализация Google Sign-In
window.onload = function () {
    google.accounts.id.initialize({
        client_id: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
        callback: handleCredentialResponse
    });
    
    const googleSigninElements = document.querySelectorAll('.g_id_signin');
    googleSigninElements.forEach(element => {
        google.accounts.id.renderButton(element, {
            theme: "outline",
            size: "large",
            width: "100%"
        });
    });
    
    checkUserLogin();
};

// Обновление кнопок авторизации
function updateAuthButtons() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userName = localStorage.getItem('userName');
    
    if (isLoggedIn) {
        loginBtn.textContent = `${userName || 'Профиль'}`;
        loginBtn.style.borderColor = '#FFB6D9';
        loginBtn.style.background = '#FFB6D9';
        registerBtn.style.display = 'none';
        
        loginBtn.addEventListener('click', showUserMenu);
    } else {
        loginBtn.textContent = 'Вход';
        loginBtn.style.borderColor = '#fff';
        loginBtn.style.background = 'transparent';
        registerBtn.style.display = 'block';
    }
}

// Показать меню пользователя
function showUserMenu() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn) {
        const userEmail = localStorage.getItem('userEmail');
        const choice = confirm(`Email: ${userEmail}\n\nНажмите OK для выхода`);
        if (choice) {
            logout();
        }
    }
}

// Функция выхода
function logout() {
    localStorage.setItem('isLoggedIn', 'false');
    localStorage.removeItem('userName');
    updateAuthButtons();
    alert('Вы вышли из аккаунта');
}

// Проверка статуса пользователя при загрузке
function checkUserLogin() {
    updateAuthButtons();
    loadUserPreferences();
}

// Сохранение предпочтений пользователя
function saveUserPreferences(preferences) {
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
}

// Загрузка предпочтений пользователя
function loadUserPreferences() {
    const preferences = localStorage.getItem('userPreferences');
    if (preferences) {
        const prefs = JSON.parse(preferences);
        // Применение предпочтений (можно добавить больше логики)
        if (prefs.theme === 'dark') {
            document.body.style.background = '#1a1a1a';
            document.body.style.color = '#fff';
        }
    }
}

// Навигация по меню
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        // Убираем активный класс со всех ссылок
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        // Добавляем активный класс текущей ссылке
        this.classList.add('active');
    });
});

// Кнопка "Начать исследование"
document.querySelector('.btn-large').addEventListener('click', () => {
    window.location.href = 'poems.html';
});

// Скролл в начало при клике на логотип
document.querySelector('.navbar-logo').addEventListener('click', () => {
    window.scrollTo(0, 0);
});

// Рекомендации на зависит от предпочтений пользователя
function getPoemRecommendations() {
    const preferences = localStorage.getItem('userPreferences');
    if (preferences) {
        // Логика для получения рекомендаций на основе предпочтений
    }
}
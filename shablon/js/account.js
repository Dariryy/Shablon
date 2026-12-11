'use strict';

const views = Array.from(document.querySelectorAll('[data-account-view]'));
const viewButtons = document.querySelectorAll('[data-show-view]');
const logoutButton = document.querySelector('[data-logout]');

function showAccountView(name) {
  views.forEach((view) => {
    const isActive = view.dataset.accountView === name;
    view.hidden = !isActive;
    view.classList.toggle('is-visible', isActive);
  });
}

viewButtons.forEach((button) => {
  button.addEventListener('click', () => showAccountView(button.dataset.showView));
});

document.querySelectorAll('[data-account-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const type = form.dataset.accountForm;
    const message = form.closest('.account-view')?.querySelector('[data-account-message]');

    if (type === 'login') {
      // Только демонстрация перехода. Проверки логина/пароля на сервере нет.
      const email = new FormData(form).get('email');
      const userLabel = document.querySelector('[data-demo-user]');
      if (userLabel && email) userLabel.textContent = String(email);
      showAccountView('dashboard');
      return;
    }

    if (message) {
      message.textContent = type === 'register'
        ? 'Демонстрация: регистрационная форма заполнена. Подключите сервер для создания аккаунта.'
        : 'Демонстрация: запрос сформирован. Для отправки письма нужен серверный обработчик.';
    }
    form.reset();
  });
});

logoutButton?.addEventListener('click', () => showAccountView('login'));

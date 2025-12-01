// Валідація email за допомогою заданого регулярного виразу:
// ^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$

const form = document.getElementById('subscription-form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');
const successDialog = document.getElementById('success-dialog');
const dialogEmail = document.getElementById('dialog-email');
const signupCard = document.getElementById('signup-card');

// Створюємо RegExp згідно із завданням
const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const value = emailInput.value.trim();

  // Скидаємо попередній стан
  emailError.textContent = '';
  emailInput.classList.remove('form__input--error');

  if (!value || !emailRegex.test(value)) {
    emailError.textContent = 'Valid email required';
    emailInput.classList.add('form__input--error');
    return;
  }

  // При успішній валідації ховаємо форму та показуємо dialog
  signupCard.style.display = 'none';
  dialogEmail.textContent = value;

  if (typeof successDialog.showModal === 'function') {
    successDialog.showModal();
  } else {
    // fallback для дуже старих браузерів — просто показати як блок
    successDialog.setAttribute('open', '');
  }
});

// Коли користувач закриває вікно успіху, повертаємо форму (опціонально)
successDialog.addEventListener('close', () => {
  signupCard.style.display = 'grid';
});



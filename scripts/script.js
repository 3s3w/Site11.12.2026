// ============================================================
// Сохранение позиции и состояния воспроизведения музыки
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  const audio = document.getElementById('bg-music');
  if (!audio) return;

  const savedTime = localStorage.getItem('musicTime');
  const wasPlaying = localStorage.getItem('musicPlaying') === 'true';

  if (savedTime) audio.currentTime = parseFloat(savedTime);

  if (wasPlaying) {
    audio.play().catch(() => { /* браузер не разрешил автоплей */ });
  }

  setInterval(() => {
    localStorage.setItem('musicTime', audio.currentTime);
    localStorage.setItem('musicPlaying', !audio.paused);
  }, 1000);
});

// ============================================================
// Бургер-меню
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  if (!burger || !nav) return;

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.classList.toggle('active', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
  });

  // Закрывать меню при клике по ссылке
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // Закрывать меню при клике вне его
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target)) {
      nav.classList.remove('open');
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
});

// ============================================================
// Форма обратной связи (Formspree)
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const messageEl = document.getElementById('formMessage');
  if (!form || !messageEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    messageEl.textContent = '';
    messageEl.className = 'form-message';

    // Валидация
    if (!name || !email || !message) {
      messageEl.textContent = 'Заполните все поля.';
      messageEl.classList.add('error');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      messageEl.textContent = 'Некорректный email.';
      messageEl.classList.add('error');
      return;
    }

    // Отправка
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        messageEl.textContent = 'Сообщение отправлено! Спасибо.';
        messageEl.classList.add('success');
        form.reset();
      } else {
        messageEl.textContent = 'Ошибка отправки. Попробуйте позже.';
        messageEl.classList.add('error');
      }
    } catch (err) {
      messageEl.textContent = 'Ошибка сети. Проверьте подключение.';
      messageEl.classList.add('error');
    }
  });
});
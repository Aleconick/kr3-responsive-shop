// Мобильное меню (бургер)
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');

if (navToggle && siteNav) {
  const closeNav = () => {
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Открыть меню');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (siteNav.classList.contains('is-open')) {
        closeNav();
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
      closeNav();
      navToggle.focus();
    }
  });
}

// Сворачиваемый фильтр каталога на мобильном
const filtersToggle = document.querySelector('.filters-toggle');
const filtersBlock = document.querySelector('#catalog-filters');

if (filtersToggle && filtersBlock) {
  filtersToggle.addEventListener('click', () => {
    const isOpen = filtersBlock.classList.toggle('is-open');
    filtersToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Доступное модальное окно <dialog>
const modal = document.querySelector('#orderModal');

if (modal) {
  let lastFocusedElement = null;

  const openModal = () => {
    lastFocusedElement = document.activeElement;

    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }

    const firstInteractive = modal.querySelector('input, textarea, select, button');
    if (firstInteractive) {
      firstInteractive.focus();
    }
  };

  const closeModal = () => {
    if (typeof modal.close === 'function' && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  };

  document.querySelectorAll('[data-modal-open]').forEach((button) => {
    button.addEventListener('click', openModal);
  });

  document.querySelectorAll('[data-modal-close]').forEach((button) => {
    button.addEventListener('click', closeModal);
  });

  modal.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeModal();
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}
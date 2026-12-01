/**
 * Rafaela Teixeira Massoterapia — Interatividade & Conversão WhatsApp
 */

// CONFIGURAÇÃO DO WHATSAPP (DDI + DDD + Número)
const WHATSAPP_NUMBER = '5549998041839';

document.addEventListener('DOMContentLoaded', () => {
  initWhatsAppLinks();
  initMobileMenu();
  initNavbarScroll();
  initServiceFilters();
  initPackageTabs();
  initScrollReveal();
  initCurrentYear();
});

/**
 * Configura todos os botões/links com classe .js-whatsapp para abrir
 * o WhatsApp com a mensagem personalizada codificada.
 */
function initWhatsAppLinks() {
  const links = document.querySelectorAll('.js-whatsapp');
  links.forEach((link) => {
    const customMsg =
      link.getAttribute('data-message') ||
      'Olá, Rafaela! Vim pelo site e gostaria de agendar uma sessão.';
    const encoded = encodeURIComponent(customMsg);
    link.setAttribute('href', `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });
}

/**
 * Menu Mobile Overlay
 */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  if (!toggle || !menu) return;

  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    menu.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeMenu();
    } else {
      toggle.setAttribute('aria-expanded', 'true');
      menu.setAttribute('aria-hidden', 'false');
      menu.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

/**
 * Sombra sutil na navbar ao rolar a página
 */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/**
 * Filtro em abas do Catálogo de Massagens
 */
function initServiceFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.service-card');
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');

      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      cards.forEach((card) => {
        const categories = (card.getAttribute('data-categories') || '').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

/**
 * Abas internas dos Pacotes de Drenagem Linfática (Duas Regiões / Corpo Inteiro)
 */
function initPackageTabs() {
  const tabs = document.querySelectorAll('[data-pkg-tab]');
  const listDuas = document.getElementById('pkg-duas-regioes');
  const listCorpo = document.getElementById('pkg-corpo-inteiro');
  const cta = document.getElementById('drenagemCta');

  if (!tabs.length || !listDuas || !listCorpo) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-pkg-tab');

      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      if (target === 'duas-regioes') {
        listDuas.hidden = false;
        listCorpo.hidden = true;
        if (cta) {
          const msg = 'Olá, Rafaela! Gostaria de escolher um Pacote de Drenagem Linfática (Duas Regiões).';
          cta.setAttribute('href', `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`);
        }
      } else {
        listDuas.hidden = true;
        listCorpo.hidden = false;
        if (cta) {
          const msg = 'Olá, Rafaela! Gostaria de escolher um Pacote de Drenagem Linfática (Corpo Inteiro).';
          cta.setAttribute('href', `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`);
        }
      }
    });
  });
}

/**
 * Animação suave de fade-in no scroll via IntersectionObserver
 */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Ano atual no rodapé
 */
function initCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

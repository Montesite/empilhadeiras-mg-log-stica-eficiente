document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header scroll state
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const iconMenu = document.getElementById('iconMenu');
  const iconClose = document.getElementById('iconClose');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      if (iconMenu && iconClose) {
        iconMenu.style.display = isOpen ? 'none' : 'block';
        iconClose.style.display = isOpen ? 'block' : 'none';
      }
    });
  }

  const closeMobileMenu = () => {
    if (mobileMenu) mobileMenu.classList.remove('open');
    if (iconMenu && iconClose) {
      iconMenu.style.display = 'block';
      iconClose.style.display = 'none';
    }
  };

  // Smooth scroll for buttons with data-scroll
  document.querySelectorAll('[data-scroll]').forEach((el) => {
    el.addEventListener('click', () => {
      const targetSelector = el.getAttribute('data-scroll');
      const target = document.querySelector(targetSelector);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      closeMobileMenu();
    });
  });

  document.querySelectorAll('.mobile-nav-link[href^="#"], .nav-link[href^="#"]').forEach((el) => {
    el.addEventListener('click', closeMobileMenu);
  });

  // Parallax backgrounds
  const parallaxLayers = [
    { el: document.getElementById('heroBg'), speed: 0.2 },
  ];
  document.querySelectorAll('.services-bg, .plans-bg, .contact-bg').forEach((el) => {
    parallaxLayers.push({ el, speed: -0.08 });
  });

  const onParallaxScroll = () => {
    const y = window.scrollY;
    parallaxLayers.forEach(({ el, speed }) => {
      if (!el) return;
      el.style.transform = `translateY(${y * speed}px) scale(1.1)`;
    });
  };
  window.addEventListener('scroll', onParallaxScroll, { passive: true });
  onParallaxScroll();

  // Formulário de orçamento
  const orcamentoForm = document.getElementById('orcamentoForm');
  const orcamentoFeedback = document.getElementById('orcamentoFeedback');

  if (orcamentoForm && orcamentoFeedback) {
    orcamentoForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = orcamentoForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
      orcamentoFeedback.style.display = 'none';

      try {
        const formData = new FormData(orcamentoForm);
        const response = await fetch('enviar-contato.php', {
          method: 'POST',
          body: formData,
        });
        const data = await response.json();

        orcamentoFeedback.textContent = data.mensagem;
        orcamentoFeedback.style.color = data.sucesso ? '#16a34a' : '#dc2626';
        orcamentoFeedback.style.display = 'block';

        if (data.sucesso) {
          orcamentoForm.reset();
        }
      } catch (err) {
        orcamentoFeedback.textContent = 'Não foi possível enviar sua solicitação no momento. Tente novamente mais tarde.';
        orcamentoFeedback.style.color = '#dc2626';
        orcamentoFeedback.style.display = 'block';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
});

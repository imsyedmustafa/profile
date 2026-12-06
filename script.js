document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Highlight active navigation link on scroll
  const sections = document.querySelectorAll('main section[id]');
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (!matchingLink) return;

      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((item) => item.classList.remove('active'));
        matchingLink.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // Interactive Career Timeline Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const timelineItems = document.querySelectorAll('.timeline-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      timelineItems.forEach((item) => {
        const categories = item.dataset.category || '';
        if (filter === 'all' || categories.includes(filter)) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // CV Modal controls
  const cvModal = document.getElementById('cvModal');
  const openCvBtn = document.getElementById('openCvBtn');
  const closeCvBtn = document.getElementById('closeCvBtn');
  const printCvBtn = document.getElementById('printCvBtn');

  const closeModal = () => {
    if (!cvModal) return;
    cvModal.hidden = true;
    document.body.style.overflow = '';
  };

  if (openCvBtn && cvModal) {
    openCvBtn.addEventListener('click', () => {
      cvModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeCvBtn) {
    closeCvBtn.addEventListener('click', closeModal);
  }

  if (cvModal) {
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cvModal && !cvModal.hidden) {
      closeModal();
    }
  });

  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // Contact form handling
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const inquiryType = document.getElementById('inquiryType').value;
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Please complete your name, email, and message.';
        formStatus.className = 'form-status error';
        return;
      }

      const subject = encodeURIComponent(`[Portfolio Inquiry - ${inquiryType}] from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInquiry Type: ${inquiryType}\n\nMessage:\n${message}`);
      window.location.href = `mailto:syed_mustafa@rediffmail.com?subject=${subject}&body=${body}`;

      formStatus.textContent = `Thank you, ${name}. Your email client has been opened to send your ${inquiryType} inquiry.`;
      formStatus.className = 'form-status success';
      contactForm.reset();
    });
  }
});

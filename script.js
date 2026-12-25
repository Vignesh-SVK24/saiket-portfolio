// Portfolio JavaScript: navigation, scroll effects, 3D tilt, carousel, typing effect & validation

document.addEventListener('DOMContentLoaded', () => {
  // Enable enhanced CSS entrance/reveal animations only when JS runs
  document.documentElement.classList.add('js-enabled');

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHoverFinePointer =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Keep footer copyright year up to date
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Close collapsible mobile menu after tapping a nav link
  const navMenu = document.getElementById('primaryNav');
  const navLinks = document.querySelectorAll('.site-navbar .nav-link');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu && navMenu.classList.contains('show') && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  // 3. Active navbar link highlighting on scroll
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === `#${activeId}`;
              link.classList.toggle('active', isMatch);
              if (isMatch) {
                link.setAttribute('aria-current', 'page');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  // 4. Scroll progress bar, scrolled navbar state & back-to-top button (rAF throttled)
  const navbar = document.querySelector('.site-navbar');
  const progressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTopBtn');
  let scrollTicking = false;

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const percent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = `${percent}%`;
    }

    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollTop > 20);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-shown', scrollTop > 320);
    }

    scrollTicking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  // 5. Typing effect cycling through roles in the hero
  const roleTyper = document.getElementById('roleTyper');
  const roles = ['AIML Student', 'Full Stack Development Intern', 'AI Engineer'];

  if (roleTyper && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = false;

    const typeStep = () => {
      const currentRole = roles[roleIndex];
      const prefixEl = document.querySelector('.typing-prefix');
      if (prefixEl) {
        prefixEl.textContent = /^[AEIOU]/i.test(currentRole) ? 'I am an ' : 'I am a ';
      }

      charIndex += isDeleting ? -1 : 1;
      roleTyper.textContent = currentRole.slice(0, charIndex);

      let delay = isDeleting ? 45 : 85;
      if (!isDeleting && charIndex === currentRole.length) {
        delay = 1800;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
      }

      window.setTimeout(typeStep, delay);
    };

    window.setTimeout(() => {
      isDeleting = true;
      typeStep();
    }, 1800);
  }

  // 6. Staggered fade & slide-up reveals on scroll
  const revealTargets = document.querySelectorAll('.reveal-item');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  // 7. Restrained Hero parallax (desktop fine pointer only; disabled on touch & reduced motion)
  const heroSection = document.getElementById('home');
  if (heroSection && !prefersReducedMotion && canHoverFinePointer) {
    let scrollRaf = null;
    const updateHeroScroll = () => {
      const y = Math.min(window.scrollY || 0, 600);
      heroSection.style.setProperty('--scroll-shift', `${y}px`);
      scrollRaf = null;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!scrollRaf) {
          scrollRaf = window.requestAnimationFrame(updateHeroScroll);
        }
      },
      { passive: true }
    );

    let pointerRaf = null;
    let targetX = 0;
    let targetY = 0;

    const applyHeroParallax = () => {
      heroSection.style.setProperty('--px', targetX.toFixed(3));
      heroSection.style.setProperty('--py', targetY.toFixed(3));
      pointerRaf = null;
    };

    heroSection.addEventListener(
      'pointermove',
      (event) => {
        const rect = heroSection.getBoundingClientRect();
        targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        if (!pointerRaf) {
          pointerRaf = window.requestAnimationFrame(applyHeroParallax);
        }
      },
      { passive: true }
    );

    heroSection.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      if (!pointerRaf) {
        pointerRaf = window.requestAnimationFrame(applyHeroParallax);
      }
    });
  }

  // 8. Restrained 3D pointer-responsive tilt & light sheen (desktop fine pointer only)
  const tiltCards = document.querySelectorAll('[data-tilt]');

  if (canHoverFinePointer && !prefersReducedMotion && tiltCards.length > 0) {
    tiltCards.forEach((card) => {
      const maxTilt = Number.parseFloat(card.getAttribute('data-tilt-max')) || 5;
      let rafId = null;

      const handleMove = (event) => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width;
          const py = (event.clientY - rect.top) / rect.height;
          const rotateY = (px - 0.5) * maxTilt * 2;
          const rotateX = (0.5 - py) * maxTilt * 2;

          card.classList.add('is-tilting');
          card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
          card.style.transform =
            `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0)`;

          rafId = null;
        });
      };

      const handleLeave = () => {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        card.classList.remove('is-tilting');
        card.style.transform = '';
      };

      card.addEventListener('pointermove', handleMove, { passive: true });
      card.addEventListener('pointerleave', handleLeave);
    });
  }

  // 8. 3D Spatial Glass Projects Card Slider (arrows, dots, click side cards, drag/swipe, keyboard, autoplay)
  const sliderEl = document.getElementById('projectsSlider');
  const viewportEl = document.getElementById('sliderViewport');
  const slides = sliderEl ? Array.from(sliderEl.querySelectorAll('.project-slide')) : [];
  const dots = sliderEl ? Array.from(sliderEl.querySelectorAll('.slider-dot')) : [];
  const prevBtn = document.getElementById('sliderPrevBtn');
  const nextBtn = document.getElementById('sliderNextBtn');
  const toggleBtn = document.getElementById('sliderToggleBtn');
  const toggleText = document.getElementById('sliderToggleText');
  const iconPause = document.getElementById('iconPause');
  const iconPlay = document.getElementById('iconPlay');
  const liveStatus = document.getElementById('sliderLiveStatus');

  if (sliderEl && slides.length > 0) {
    const total = slides.length;
    let activeIndex = 0;
    let autoplayTimer = null;
    let userPaused = prefersReducedMotion;
    let isHovering = false;
    let isFocused = false;
    const AUTOPLAY_MS = 5000;

    const projectTitles = [
      'Space Colony: Frontier',
      'Tic-Tac-Toe',
      'Vyom TechnologieZ',
      'Santa Adventure'
    ];

    const renderSlides = (announce = false) => {
      const prevIndex = (activeIndex - 1 + total) % total;
      const nextIndex = (activeIndex + 1) % total;

      slides.forEach((slide, idx) => {
        const isAct = idx === activeIndex;
        const isPrev = idx === prevIndex;
        const isNext = idx === nextIndex;

        slide.classList.toggle('is-active', isAct);
        slide.classList.toggle('is-prev', isPrev);
        slide.classList.toggle('is-next', isNext);
        slide.classList.toggle('is-hidden', !isAct && !isPrev && !isNext);
        slide.setAttribute('aria-hidden', String(!isAct));

        const cta = slide.querySelector('a.btn-slider-cta');
        if (cta) {
          if (isAct) {
            cta.removeAttribute('tabindex');
          } else {
            cta.setAttribute('tabindex', '-1');
          }
        }
      });

      dots.forEach((dot, idx) => {
        const isAct = idx === activeIndex;
        dot.classList.toggle('is-active', isAct);
        dot.setAttribute('aria-selected', String(isAct));
      });

      if (announce && liveStatus) {
        liveStatus.textContent = `Showing project ${activeIndex + 1} of ${total}: ${projectTitles[activeIndex] || ''}`;
      }
    };

    const stopAutoplay = () => {
      if (autoplayTimer) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (userPaused || isHovering || isFocused || prefersReducedMotion) return;
      autoplayTimer = window.setInterval(() => {
        activeIndex = (activeIndex + 1) % total;
        renderSlides(false);
      }, AUTOPLAY_MS);
    };

    const goToSlide = (targetIdx, announce = true) => {
      activeIndex = ((targetIdx % total) + total) % total;
      renderSlides(announce);
      startAutoplay();
    };

    const syncToggleUI = () => {
      if (!toggleBtn || !toggleText || !iconPause || !iconPlay) return;
      toggleBtn.setAttribute('aria-pressed', String(userPaused));
      toggleText.textContent = userPaused ? 'Play Autoplay' : 'Pause Autoplay';
      iconPause.classList.toggle('d-none', userPaused);
      iconPlay.classList.toggle('d-none', !userPaused);
    };

    // Click side cards to navigate directly to them
    slides.forEach((slide, idx) => {
      slide.addEventListener('click', (event) => {
        if (idx !== activeIndex && !event.target.closest('a')) {
          goToSlide(idx);
        }
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => goToSlide(activeIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => goToSlide(activeIndex + 1));
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number.parseInt(dot.getAttribute('data-slide-to'), 10);
        if (!Number.isNaN(idx)) {
          goToSlide(idx);
        }
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        userPaused = !userPaused;
        syncToggleUI();
        if (userPaused) {
          stopAutoplay();
        } else {
          startAutoplay();
        }
      });
    }

    // Pause on hover & keyboard focus
    sliderEl.addEventListener('mouseenter', () => {
      isHovering = true;
      stopAutoplay();
    });
    sliderEl.addEventListener('mouseleave', () => {
      isHovering = false;
      startAutoplay();
    });
    sliderEl.addEventListener('focusin', () => {
      isFocused = true;
      stopAutoplay();
    });
    sliderEl.addEventListener('focusout', (event) => {
      if (!sliderEl.contains(event.relatedTarget)) {
        isFocused = false;
        startAutoplay();
      }
    });

    // Keyboard ArrowLeft / ArrowRight navigation
    sliderEl.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToSlide(activeIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToSlide(activeIndex + 1);
      }
    });

    // Pointer drag (desktop mouse) & touch swipe (mobile)
    if (viewportEl) {
      let startX = null;
      let startY = null;
      let pointerId = null;

      viewportEl.addEventListener('pointerdown', (event) => {
        if (event.target.closest('a, button')) return;
        startX = event.clientX;
        startY = event.clientY;
        pointerId = event.pointerId;
        viewportEl.classList.add('is-dragging');
      });

      viewportEl.addEventListener('pointerup', (event) => {
        if (startX === null || event.pointerId !== pointerId) return;
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;
        viewportEl.classList.remove('is-dragging');
        startX = null;
        startY = null;
        pointerId = null;

        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) {
            goToSlide(activeIndex + 1);
          } else {
            goToSlide(activeIndex - 1);
          }
        }
      });

      viewportEl.addEventListener('pointercancel', () => {
        viewportEl.classList.remove('is-dragging');
        startX = null;
        startY = null;
        pointerId = null;
      });
    }

    // Initialize slider state
    renderSlides(false);
    syncToggleUI();
    startAutoplay();
  }

  // 9. Contact form validation (vanilla JS)
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const messageInput = document.getElementById('contactMessage');
  const charCountEl = document.getElementById('messageCharCount');

  if (contactForm) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let hasAttemptedSubmit = false;

    const fields = [
      {
        input: document.getElementById('contactName'),
        errorEl: document.getElementById('nameError'),
        validate: (value) => {
          if (value.length === 0) return 'Please enter your name.';
          if (value.length < 2) return 'Name must be at least 2 characters.';
          return '';
        }
      },
      {
        input: document.getElementById('contactEmail'),
        errorEl: document.getElementById('emailError'),
        validate: (value) => {
          if (value.length === 0) return 'Please enter your email address.';
          if (!emailPattern.test(value)) return 'Please enter a valid email address.';
          return '';
        }
      },
      {
        input: document.getElementById('contactSubject'),
        errorEl: document.getElementById('subjectError'),
        validate: (value) => {
          if (value.length === 0) return 'Please enter a subject.';
          if (value.length < 3) return 'Subject must be at least 3 characters.';
          return '';
        }
      },
      {
        input: messageInput,
        errorEl: document.getElementById('messageError'),
        validate: (value) => {
          if (value.length === 0) return 'Please enter a message.';
          if (value.length < 10) return 'Message must be at least 10 characters.';
          return '';
        }
      }
    ];

    const updateCharCount = () => {
      if (!messageInput || !charCountEl) return;
      const count = messageInput.value.trim().length;
      const label = count === 1 ? 'character' : 'characters';
      charCountEl.textContent = `${count} ${label} (min 10)`;
    };

    const validateField = (field) => {
      if (!field.input || !field.errorEl) return true;
      const trimmedValue = field.input.value.trim();
      const errorMessage = field.validate(trimmedValue);

      if (errorMessage) {
        field.input.classList.add('is-invalid');
        field.input.classList.remove('is-valid');
        field.input.setAttribute('aria-invalid', 'true');
        field.errorEl.textContent = errorMessage;
        return false;
      }

      field.input.classList.remove('is-invalid');
      field.input.classList.add('is-valid');
      field.input.setAttribute('aria-invalid', 'false');
      field.errorEl.textContent = '';
      return true;
    };

    if (messageInput) {
      messageInput.addEventListener('input', updateCharCount);
      updateCharCount();
    }

    fields.forEach((field) => {
      if (!field.input) return;
      field.input.addEventListener('input', () => {
        if (hasAttemptedSubmit) {
          validateField(field);
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      hasAttemptedSubmit = true;

      if (formStatus) {
        formStatus.classList.add('d-none');
      }

      let firstInvalidField = null;
      let isFormValid = true;

      fields.forEach((field) => {
        const valid = validateField(field);
        if (!valid) {
          isFormValid = false;
          if (!firstInvalidField && field.input) {
            firstInvalidField = field.input;
          }
        }
      });

      if (!isFormValid) {
        if (firstInvalidField) {
          firstInvalidField.focus();
        }
        return;
      }

      if (formStatus) {
        formStatus.classList.remove('d-none');
      }

      contactForm.reset();
      hasAttemptedSubmit = false;
      updateCharCount();

      fields.forEach((field) => {
        if (!field.input || !field.errorEl) return;
        field.input.classList.remove('is-valid', 'is-invalid');
        field.input.removeAttribute('aria-invalid');
        field.errorEl.textContent = '';
      });
    });
  }
});

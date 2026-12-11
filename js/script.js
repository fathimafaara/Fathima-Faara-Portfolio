/* ============================================================================
   FATHIMA FAARA PORTFOLIO - MAIN JAVASCRIPT
   ----------------------------------------------------------------------------
   Pure Vanilla JavaScript (No frameworks or libraries required).
   Handles navigation, image fallbacks, CV availability checks, project filters,
   project details modal, certificate lightbox, scroll reveal, and form validation.
   ============================================================================ */

(function () {
  'use strict';

  // Mark document as JS-enabled for progressive enhancement (scroll reveals)
  document.documentElement.classList.add('js-enabled');

  // Check user's reduced-motion accessibility preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     1. IMAGE FALLBACK HANDLING
     Automatically shows a clean placeholder if an image file has not been
     added yet inside the images/ folder.
     -------------------------------------------------------------------------- */
  function initImageFallbacks() {
    const fallbackImages = document.querySelectorAll('img[data-fallback-img]');

    fallbackImages.forEach(function (img) {
      const container = img.closest('[data-media-container]');
      if (!container) return;
      const placeholder = container.querySelector('[data-media-placeholder]');
      if (!placeholder) return;

      function showPlaceholder() {
        img.hidden = true;
        placeholder.hidden = false;
      }

      function showImage() {
        img.hidden = false;
        placeholder.hidden = true;
      }

      img.addEventListener('error', showPlaceholder);
      img.addEventListener('load', function () {
        if (img.naturalWidth === 0) {
          showPlaceholder();
        } else {
          showImage();
        }
      });

      // Handle images that already finished failing before script ran
      if (img.complete) {
        if (img.naturalWidth === 0) {
          showPlaceholder();
        } else {
          showImage();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. MOBILE HAMBURGER MENU & SMOOTH SCROLLING
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const primaryNav = document.getElementById('primary-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navToggle || !primaryNav) return;

    function openMenu() {
      primaryNav.classList.add('is-open');
      navToggle.setAttribute('aria-expanded', 'true');
      navToggle.setAttribute('aria-label', 'Close navigation menu');
    }

    function closeMenu() {
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation menu');
    }

    navToggle.addEventListener('click', function () {
      const isOpen = primaryNav.classList.contains('is-open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close mobile menu when a navigation link is selected
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    // Close mobile menu on Escape key or click outside
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        primaryNav.classList.contains('is-open') &&
        !primaryNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Smooth scrolling for internal anchor links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(function (anchor) {
      anchor.addEventListener('click', function (event) {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start'
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. ACTIVE NAVIGATION INDICATOR ON SCROLL
     Highlights the link corresponding to the currently visible section.
     -------------------------------------------------------------------------- */
  function initActiveSectionSpy() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');

    if (!sections.length || !navLinks.length) return;

    function setActiveLink(sectionId) {
      navLinks.forEach(function (link) {
        if (link.getAttribute('data-section') === sectionId) {
          link.classList.add('is-active');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('is-active');
          link.removeAttribute('aria-current');
        }
      });
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-30% 0px -55% 0px',
          threshold: 0
        }
      );

      sections.forEach(function (section) {
        observer.observe(section);
      });
    } else {
      window.addEventListener('scroll', function () {
        const scrollPos = window.scrollY + 120;
        sections.forEach(function (section) {
          if (
            scrollPos >= section.offsetTop &&
            scrollPos < section.offsetTop + section.offsetHeight
          ) {
            setActiveLink(section.id);
          }
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     4. SCROLL REVEAL ANIMATIONS
     Respects prefers-reduced-motion automatically.
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     5. CV DOWNLOAD & MISSING FILE DETECTION
     Checks whether assets/CV.pdf exists before downloading.
     If missing, displays a friendly message: "CV will be available soon."
     -------------------------------------------------------------------------- */
  function initCvDownload() {
    const cvButtons = document.querySelectorAll('[data-cv-download]');
    const feedbackMessages = document.querySelectorAll('[data-cv-feedback]');

    if (!cvButtons.length) return;

    let cvStatus = window.location.protocol === 'file:' ? 'available' : 'checking';

    function showCvFeedback(message) {
      feedbackMessages.forEach(function (el) {
        el.textContent = message;
        el.hidden = false;
      });
    }

    function hideCvFeedback() {
      feedbackMessages.forEach(function (el) {
        el.textContent = '';
        el.hidden = true;
      });
    }

    function triggerDownload(downloadUrl) {
      const tempLink = document.createElement('a');
      tempLink.href = downloadUrl;
      tempLink.setAttribute('download', 'CV.pdf');
      tempLink.style.display = 'none';
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
    }

    async function verifyCvExists(cvUrl) {
      try {
        let response = await fetch(cvUrl, { method: 'HEAD', cache: 'no-store' });
        if (response.status === 405) {
          response = await fetch(cvUrl, { method: 'GET', cache: 'no-store' });
        }
        const contentType = response.headers.get('content-type') || '';
        const contentLength = response.headers.get('content-length');
        const hasContent = contentLength === null || parseInt(contentLength, 10) > 0;
        const isPdf = response.ok && contentType.toLowerCase().includes('pdf') && hasContent;
        cvStatus = isPdf ? 'available' : 'missing';
      } catch (error) {
        cvStatus = 'missing';
      }
      return cvStatus;
    }

    if (cvStatus === 'checking') {
      const firstUrl = cvButtons[0].getAttribute('href') || 'assets/CV.pdf';
      verifyCvExists(firstUrl);
    }

    cvButtons.forEach(function (button) {
      button.addEventListener('click', async function (event) {
        const cvUrl = button.getAttribute('href') || 'assets/CV.pdf';

        // Ensure exact filename CV.pdf on the anchor element
        button.setAttribute('download', 'CV.pdf');

        // When already verified available (or local file://), allow native browser download directly
        if (cvStatus === 'available') {
          hideCvFeedback();
          return;
        }

        event.preventDefault();

        if (cvStatus === 'checking') {
          await verifyCvExists(cvUrl);
        }

        if (cvStatus === 'available') {
          hideCvFeedback();
          triggerDownload(cvUrl);
        } else {
          showCvFeedback('CV will be available soon.');
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. PROJECT FILTERING & PROJECT DETAILS MODAL
     -------------------------------------------------------------------------- */
  function initProjects() {
    const filterButtons = document.querySelectorAll('[data-project-filter]');
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('project-modal-close');
    const modalDoneBtn = document.getElementById('project-modal-done');
    const modalImg = document.getElementById('project-modal-img');
    const modalPlaceholder = document.getElementById('project-modal-placeholder');
    const modalPlaceholderTitle = document.getElementById('project-modal-placeholder-title');
    const modalPlaceholderPath = document.getElementById('project-modal-placeholder-path');
    const modalMeta = document.getElementById('project-modal-meta');
    const modalTitle = document.getElementById('project-modal-title');
    const modalDescription = document.getElementById('project-modal-description');
    const modalTech = document.getElementById('project-modal-tech');
    const modalGithub = document.getElementById('project-modal-github');

    let lastFocusedElement = null;

    // Filter buttons
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-project-filter');

        filterButtons.forEach(function (item) {
          item.classList.remove('is-active');
        });
        btn.classList.add('is-active');

        projectCards.forEach(function (card) {
          const cardType = card.getAttribute('data-project-type');
          if (filter === 'all' || cardType === filter) {
            card.hidden = false;
          } else {
            card.hidden = true;
          }
        });
      });
    });

    if (!modal) return;

    function closeProjectModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    function openProjectModal(card, triggerEl) {
      lastFocusedElement = triggerEl;

      const title = card.getAttribute('data-project-title') || '';
      const category = card.getAttribute('data-project-category') || '';
      const tech = card.getAttribute('data-project-tech') || '';
      const description = card.getAttribute('data-project-description') || '';
      const imagePath = card.getAttribute('data-project-image') || '';
      const githubUrl = card.getAttribute('data-project-github') || '';

      modalMeta.textContent = category;
      modalTitle.textContent = title;
      modalDescription.textContent = description;
      modalTech.textContent = tech ? 'Technologies / Components: ' + tech : '';

      if (githubUrl) {
        modalGithub.href = githubUrl;
        modalGithub.hidden = false;
      } else {
        modalGithub.href = '#';
        modalGithub.hidden = true;
      }

      // Configure modal image or graceful placeholder
      modalPlaceholderTitle.textContent = title;
      modalPlaceholderPath.textContent = 'Screenshot path: ' + imagePath;
      modalImg.hidden = false;
      modalPlaceholder.hidden = true;
      modalImg.alt = title + ' project preview';

      modalImg.onerror = function () {
        modalImg.hidden = true;
        modalPlaceholder.hidden = false;
      };
      modalImg.onload = function () {
        if (modalImg.naturalWidth === 0) {
          modalImg.hidden = true;
          modalPlaceholder.hidden = false;
        } else {
          modalImg.hidden = false;
          modalPlaceholder.hidden = true;
        }
      };
      modalImg.src = imagePath;

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      modalCloseBtn.focus();
    }

    // Bind View Details buttons
    const detailButtons = document.querySelectorAll('[data-open-project]');
    detailButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const card = button.closest('.project-card');
        if (card) {
          openProjectModal(card, button);
        }
      });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
    if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeProjectModal);

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.hidden) {
        closeProjectModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     7. CERTIFICATE LIGHTBOX
     Keyboard-accessible enlarged view with Escape key & close button.
     -------------------------------------------------------------------------- */
  function initCertificateLightbox() {
    const certTriggers = document.querySelectorAll('[data-cert-trigger]');
    const lightbox = document.getElementById('certificate-lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxPlaceholder = document.getElementById('lightbox-placeholder');
    const lightboxPlaceholderTitle = document.getElementById('lightbox-placeholder-title');
    const lightboxPlaceholderPath = document.getElementById('lightbox-placeholder-path');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxIssuer = document.getElementById('lightbox-issuer');

    if (!lightbox || !certTriggers.length) return;

    let lastTrigger = null;

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    function openLightbox(trigger) {
      lastTrigger = trigger;

      const title = trigger.getAttribute('data-cert-title') || '';
      const issuer = trigger.getAttribute('data-cert-issuer') || '';
      const imagePath = trigger.getAttribute('data-cert-image') || '';

      lightboxTitle.textContent = title;
      lightboxIssuer.textContent = issuer;
      lightboxPlaceholderTitle.textContent = title;
      lightboxPlaceholderPath.textContent = 'Upload certificate image at ' + imagePath;

      lightboxImg.hidden = false;
      lightboxPlaceholder.hidden = true;
      lightboxImg.alt = title + ' certificate issued by ' + issuer;

      lightboxImg.onerror = function () {
        lightboxImg.hidden = true;
        lightboxPlaceholder.hidden = false;
      };
      lightboxImg.onload = function () {
        if (lightboxImg.naturalWidth === 0) {
          lightboxImg.hidden = true;
          lightboxPlaceholder.hidden = false;
        } else {
          lightboxImg.hidden = false;
          lightboxPlaceholder.hidden = true;
        }
      };
      lightboxImg.src = imagePath;

      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    certTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        openLightbox(trigger);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  /* --------------------------------------------------------------------------
     8. FLOATING BACK-TO-TOP BUTTON
     -------------------------------------------------------------------------- */
  function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top-btn');
    if (!backToTopBtn) return;

    function toggleVisibility() {
      if (window.scrollY > 480) {
        backToTopBtn.hidden = false;
      } else {
        backToTopBtn.hidden = true;
      }
    }

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* --------------------------------------------------------------------------
     9. CONTACT FORM FRONT-END VALIDATION
     Validates required fields & email format; displays a clear message
     explaining that this form is a front-end demonstration only.
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');

    const errorName = document.getElementById('error-name');
    const errorEmail = document.getElementById('error-email');
    const errorMessage = document.getElementById('error-message');
    const formStatus = document.getElementById('form-status');

    function setFieldError(input, errorEl, message) {
      errorEl.textContent = message;
      if (message) {
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
      } else {
        input.classList.remove('is-invalid');
        input.removeAttribute('aria-invalid');
      }
    }

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Clear individual field errors as the user types
    [
      { input: nameInput, errorEl: errorName },
      { input: emailInput, errorEl: errorEmail },
      { input: messageInput, errorEl: errorMessage }
    ].forEach(function (pair) {
      pair.input.addEventListener('input', function () {
        setFieldError(pair.input, pair.errorEl, '');
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      formStatus.hidden = true;

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      let isValid = true;
      let firstInvalidInput = null;

      if (!nameVal) {
        setFieldError(nameInput, errorName, 'Please enter your name.');
        isValid = false;
        if (!firstInvalidInput) firstInvalidInput = nameInput;
      } else {
        setFieldError(nameInput, errorName, '');
      }

      if (!emailVal) {
        setFieldError(emailInput, errorEmail, 'Please enter your email address.');
        isValid = false;
        if (!firstInvalidInput) firstInvalidInput = emailInput;
      } else if (!isValidEmail(emailVal)) {
        setFieldError(emailInput, errorEmail, 'Please enter a valid email address (for example, name@example.com).');
        isValid = false;
        if (!firstInvalidInput) firstInvalidInput = emailInput;
      } else {
        setFieldError(emailInput, errorEmail, '');
      }

      if (!messageVal) {
        setFieldError(messageInput, errorMessage, 'Please enter a message.');
        isValid = false;
        if (!firstInvalidInput) firstInvalidInput = messageInput;
      } else {
        setFieldError(messageInput, errorMessage, '');
      }

      if (!isValid) {
        if (firstInvalidInput) firstInvalidInput.focus();
        return;
      }

      formStatus.textContent =
        'Thank you, ' +
        nameVal +
        '. Your form input has been validated. Please note that this is a front-end demonstration only and messages are not sent to a server. To contact me directly, please email fathimafaara20@gmail.com.';
      formStatus.hidden = false;
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     INITIALIZE ALL FEATURES ON DOM READY
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initImageFallbacks();
    initNavigation();
    initActiveSectionSpy();
    initScrollReveal();
    initCvDownload();
    initProjects();
    initCertificateLightbox();
    initBackToTop();
    initContactForm();
  });
})();

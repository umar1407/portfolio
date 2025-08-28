document.addEventListener('DOMContentLoaded', function() {
  // ===== Accessibility Improvements =====
  // Set focus to main content when skip link is clicked
  document.querySelector('.skip-link').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('main-content').focus();
  });

  // ===== Mobile Menu Functionality =====
  const menuToggle = document.querySelector('.menu-toggle');
  const navbar = document.getElementById('navbar');
  
  menuToggle.addEventListener('click', function() {
    const isExpanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', !isExpanded);
    navbar.classList.toggle('active');
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!navbar.contains(e.target) && e.target !== menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      navbar.classList.remove('active');
    }
  });

  // ===== Smooth Scrolling =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = document.querySelector('nav').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Update URL without jumping
        history.pushState(null, null, targetId);
        
        // Close mobile menu if open
        menuToggle.setAttribute('aria-expanded', 'false');
        navbar.classList.remove('active');
      }
    });
  });

  // ===== Form Validation =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      input.addEventListener('blur', validateInput);
      input.addEventListener('input', clearError);
    });
    
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      let isValid = true;
      inputs.forEach(input => {
        if (!validateInput({ target: input })) {
          isValid = false;
        }
      });
      
      if (isValid) {
        // Form is valid - process submission
        const formData = new FormData(contactForm);
        const formValues = Object.fromEntries(formData.entries());
        
        console.log('Form submitted:', formValues);
        alert(`Thank you, ${formValues.name}! Your message has been sent. I'll get back to you soon.`);
        
        // Reset form
        contactForm.reset();
      }
    });
    
    function validateInput(e) {
      const input = e.target;
      const errorElement = input.nextElementSibling;
      
      if (input.required && !input.value.trim()) {
        showError(input, errorElement, 'This field is required');
        return false;
      }
      
      if (input.type === 'email' && !isValidEmail(input.value)) {
        showError(input, errorElement, 'Please enter a valid email address');
        return false;
      }
      
      return true;
    }
    
    function showError(input, errorElement, message) {
      input.style.borderColor = 'var(--accent-color)';
      errorElement.textContent = message;
      errorElement.style.display = 'block';
      return false;
    }
    
    function clearError(e) {
      const input = e.target;
      const errorElement = input.nextElementSibling;
      
      input.style.borderColor = '';
      errorElement.textContent = '';
      errorElement.style.display = 'none';
    }
    
    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
  }

  // ===== Current Year in Footer =====
  document.getElementById('currentYear').textContent = new Date().getFullYear();

  // ===== Intersection Observer for Animations =====
  const sections = document.querySelectorAll('.section');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  sections.forEach(section => {
    observer.observe(section);
  });
});
// =====================================================
// EDIKE AFRICA - Main JavaScript
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all components
  initNavbar();
  initMobileMenu();
  initCalculator();
  initScrollAnimations();
  initStatCounters();
  initSmoothScroll();
});

// =====================================================
// NAVBAR
// =====================================================

function initNavbar() {
  const navbar = document.getElementById('navbar');
  
  function handleScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Check initial state
}

// =====================================================
// MOBILE MENU
// =====================================================

function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = mobileMenu.querySelectorAll('a');
  
  menuBtn.addEventListener('click', function() {
    menuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });
  
  // Close menu when clicking a link
  mobileLinks.forEach(link => {
    link.addEventListener('click', function() {
      menuBtn.classList.remove('active');
      mobileMenu.classList.remove('active');
    });
  });
}

// =====================================================
// REPAYMENT CALCULATOR
// =====================================================

function initCalculator() {
  const amountSlider = document.getElementById('amountSlider');
  const amountDisplay = document.getElementById('amountDisplay');
  const durationBtns = document.querySelectorAll('.duration-btn');
  const monthlyPaymentEl = document.getElementById('monthlyPayment');
  const durationTextEl = document.getElementById('durationText');
  const principalAmountEl = document.getElementById('principalAmount');
  const serviceFeeEl = document.getElementById('serviceFee');
  const totalAmountEl = document.getElementById('totalAmount');
  
  let amount = 500000;
  let months = 6;
  const interestRate = 0.05; // 5% flat rate
  
  function formatCurrency(value) {
    return '₦' + value.toLocaleString('en-NG');
  }
  
  function calculatePayments() {
    const totalInterest = Math.round(amount * interestRate * (months / 12));
    const totalAmount = amount + totalInterest;
    const monthlyPayment = Math.round(totalAmount / months);
    
    // Update display
    amountDisplay.textContent = formatCurrency(amount);
    monthlyPaymentEl.textContent = formatCurrency(monthlyPayment);
    durationTextEl.textContent = months + ' months';
    principalAmountEl.textContent = formatCurrency(amount);
    serviceFeeEl.textContent = formatCurrency(totalInterest);
    totalAmountEl.textContent = formatCurrency(totalAmount);
  }
  
  // Amount slider event
  amountSlider.addEventListener('input', function() {
    amount = parseInt(this.value);
    calculatePayments();
  });
  
  // Duration buttons event
  durationBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      durationBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      months = parseInt(this.dataset.months);
      calculatePayments();
    });
  });
  
  // Initial calculation
  calculatePayments();
}

// =====================================================
// SCROLL ANIMATIONS
// =====================================================

function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-up');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optional: stop observing after animation
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  fadeElements.forEach(el => {
    observer.observe(el);
  });
}

// =====================================================
// STAT COUNTERS
// =====================================================

function initStatCounters() {
  const statValues = document.querySelectorAll('.stat-value');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  statValues.forEach(stat => {
    observer.observe(stat);
  });
}

function animateCounter(element) {
  const target = parseFloat(element.dataset.target);
  const suffix = element.dataset.suffix || '';
  const prefix = element.dataset.prefix || '';
  const isDecimal = element.dataset.decimal === 'true';
  const duration = 2000;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = target * easeOut;
    
    const displayValue = isDecimal ? current.toFixed(1) : Math.round(current);
    element.textContent = prefix + displayValue + suffix;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}

// =====================================================
// SMOOTH SCROLL
// =====================================================

function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href === '#') return;
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        
        const navbarHeight = document.getElementById('navbar').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

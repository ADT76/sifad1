// ===== VARIABLES GLOBALES =====
const isScrolling = false
let ticking = false

// ===== UTILITAIRES =====
const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

const throttle = (func, limit) => {
  let inThrottle
  return function () {
    const args = arguments
    
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// ===== MENU SHOW/HIDE =====
const navMenu = document.getElementById("nav-menu")
const navToggle = document.getElementById("nav-toggle")
const navClose = document.getElementById("nav-close")

// Menu show
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu")
    document.body.style.overflow = "hidden"
  })
}

// Menu hidden
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu")
    document.body.style.overflow = "auto"
  })
}

// ===== REMOVE MENU MOBILE =====
const navLink = document.querySelectorAll(".nav__link")

function linkAction() {
  const navMenu = document.getElementById("nav-menu")
  navMenu.classList.remove("show-menu")
  document.body.style.overflow = "auto"
}
navLink.forEach((n) => n.addEventListener("click", linkAction))

// ===== SCROLL HEADER =====
function scrollHeader() {
  const nav = document.getElementById("header")
  if (window.scrollY >= 80) {
    nav.classList.add("scroll-header")
  } else {
    nav.classList.remove("scroll-header")
  }
}
window.addEventListener("scroll", throttle(scrollHeader, 10))

// ===== SCROLL SECTIONS ACTIVE LINK =====
const sections = document.querySelectorAll("section[id]")

function scrollActive() {
  const scrollY = window.pageYOffset

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight
    const sectionTop = current.offsetTop - 50
    const sectionId = current.getAttribute("id")
    const navLink = document.querySelector(`.nav__menu a[href*=${sectionId}]`)

    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.classList.add("active-link")
      } else {
        navLink.classList.remove("active-link")
      }
    }
  })
}

window.addEventListener("scroll", throttle(scrollActive, 10))

// ===== SCROLL REVEAL ANIMATION =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed")

      // Animation spéciale pour les compteurs
      if (entry.target.classList.contains("counter-animation")) {
        animateCounter(entry.target)
      }

      // Animation spéciale pour les barres de progression
      if (entry.target.classList.contains("progress-fill")) {
        entry.target.classList.add("animate")
      }

      // Animation de text reveal
      if (entry.target.classList.contains("text-reveal")) {
        entry.target.classList.add("animate")
      }

      // Animation staggered
      if (entry.target.classList.contains("stagger-animation")) {
        entry.target.classList.add("animate")
      }

      // Animation de slide pour les cartes
      if (entry.target.classList.contains("slide-in-card")) {
        entry.target.classList.add("animate")
      }
    }
  })
}, observerOptions)

// Observer tous les éléments avec les classes d'animation
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(`
    .scroll-reveal,
    .scroll-reveal-left,
    .scroll-reveal-right,
    .scroll-reveal-scale,
    .counter-animation,
    .progress-fill,
    .text-reveal,
    .stagger-animation,
    .slide-in-card
  `)

  animatedElements.forEach((el) => observer.observe(el))
})

// ===== ANIMATION DE COMPTEUR =====
function animateCounter(element) {
  const target = Number.parseInt(element.getAttribute("data-target")) || 100
  const duration = 2000
  const step = target / (duration / 16)
  let current = 0

  const updateCounter = () => {
    current += step
    if (current < target) {
      element.textContent = Math.floor(current)
      requestAnimationFrame(updateCounter)
    } else {
      element.textContent = target
    }
  }

  updateCounter()
}

// ===== PARALLAX EFFECT =====
function updateParallax() {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrolled = window.pageYOffset
      const parallaxElements = document.querySelectorAll(".parallax-element")

      parallaxElements.forEach((element) => {
        const speed = element.dataset.speed || 0.5
        const yPos = -(scrolled * speed)
        element.style.transform = `translateY(${yPos}px)`
      })

      ticking = false
    })
    ticking = true
  }
}

window.addEventListener("scroll", updateParallax)

// ===== PARTICULES FLOTTANTES =====
function createParticles() {
  const heroSection = document.querySelector(".hero")
  if (!heroSection) return

  const particlesContainer = document.createElement("div")
  particlesContainer.className = "particles"

  for (let i = 0; i < 8; i++) {
    const particle = document.createElement("div")
    particle.className = "particle"
    particlesContainer.appendChild(particle)
  }

  heroSection.appendChild(particlesContainer)
}


// ===== TYPEWRITER EFFECT =====
function typeWriter(element, text, speed = 100) {
  let i = 0
  element.innerHTML = ""

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i)
      i++
      setTimeout(type, speed)
    }
  }

  type()
}

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))

    if (target) {
      const headerHeight = document.querySelector(".header").offsetHeight
      const targetPosition = target.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

// ===== CONTACT FORM =====
const contactForm = document.getElementById("contact-form")

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    // Animation de loading
    const submitBtn = this.querySelector('button[type="submit"]')
    const originalText = submitBtn.innerHTML

    submitBtn.innerHTML = `
      <span class="loading-dots">
        <span></span>
        <span></span>
        <span></span>
      </span>
      Envoi en cours...
    `
    submitBtn.disabled = true

    // Simulation d'envoi
    setTimeout(() => {
      submitBtn.innerHTML = "✓ Message envoyé !"
      submitBtn.style.backgroundColor = "var(--green-500)"

      setTimeout(() => {
        submitBtn.innerHTML = originalText
        submitBtn.disabled = false
        submitBtn.style.backgroundColor = ""
        this.reset()
      }, 2000)
    }, 2000)
  })
}

// ===== TICKET SELECTION =====
const ticketCards = document.querySelectorAll(".ticket__card")

ticketCards.forEach((card) => {
  card.addEventListener("click", function () {
    // Animation de sélection
    ticketCards.forEach((c) => {
      c.classList.remove("ticket--selected")
      c.style.transform = ""
    })

    this.classList.add("ticket--selected")
    this.style.transform = "scale(1.02)"

    // Animation de shake pour attirer l'attention
    const button = this.querySelector(".ticket__btn")
    if (button) {
      button.classList.add("shake-animation")
      setTimeout(() => {
        button.classList.remove("shake-animation")
      }, 500)
    }
  })
})

// ===== HOVER ANIMATIONS =====
document.addEventListener("DOMContentLoaded", () => {
  // Animation de rotation pour les icônes
  const icons = document.querySelectorAll(".benefit__icon, .partner__icon, .info__icon")
  icons.forEach((icon) => {
    icon.classList.add("rotate-on-hover")
  })

  // Animation de morphing pour les boutons
  const buttons = document.querySelectorAll(".btn")
  buttons.forEach((btn) => {
    btn.classList.add("morph-button")
  })

  // Animation de zoom pour les images
  const images = document.querySelectorAll(".nav__logo, .footer__logo")
  images.forEach((img) => {
    img.parentElement.classList.add("zoom-on-hover")
  })

  // Animation de float pour les éléments décoratifs
  const decorations = document.querySelectorAll(".decoration")
  decorations.forEach((decoration, index) => {
    decoration.classList.add("float-animation")
    decoration.style.animationDelay = `${index * 0.5}s`
  })

  // Animation de pulse pour les éléments importants
  const importantElements = document.querySelectorAll(".hero__info-item, .ticket__badge")
  importantElements.forEach((el) => {
    el.classList.add("pulse-animation")
  })

  // Animation de glow pour les titres
  const titles = document.querySelectorAll(".hero__title, .section__title")
  titles.forEach((title) => {
    title.classList.add("glow-pulse")
  })
})

// ===== LOADING ANIMATION =====
window.addEventListener("load", () => {
  document.body.classList.add("loaded")

  // Créer les particules après le chargement
  createParticles()

  // Animation d'entrée pour le hero
  const heroTitle = document.querySelector(".hero__title")
  if (heroTitle) {
    heroTitle.classList.add("typewriter")
  }

  // Animation staggered pour les éléments de navigation
  const navItems = document.querySelectorAll(".nav__item")
  navItems.forEach((item, index) => {
    item.style.opacity = "0"
    item.style.transform = "translateY(-20px)"
    setTimeout(() => {
      item.style.transition = "all 0.5s ease"
      item.style.opacity = "1"
      item.style.transform = "translateY(0)"
    }, index * 100)
  })
})

// ===== RESIZE HANDLER =====
window.addEventListener(
  "resize",
  debounce(() => {
    // Recalculer les positions pour les animations
    scrollHeader()
    scrollActive()
  }, 250),
)

// ===== PERFORMANCE OPTIMIZATION =====
// Désactiver les animations sur les appareils avec des performances limitées
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
  document.documentElement.style.setProperty("--animation-duration", "0.1s")
}

// Pause des animations quand l'onglet n'est pas visible
document.addEventListener("visibilitychange", () => {
  const particles = document.querySelectorAll(".particle")
  if (document.hidden) {
    particles.forEach((particle) => {
      particle.style.animationPlayState = "paused"
    })
  } else {
    particles.forEach((particle) => {
      particle.style.animationPlayState = "running"
    })
  }
})

// ===== EASTER EGG =====
let clickCount = 0
const logo = document.querySelector(".nav__logo")

if (logo) {
  logo.addEventListener("click", () => {
    clickCount++
    if (clickCount === 5) {
      // Animation spéciale après 5 clics
      document.body.style.animation = "gradient-shift 2s ease"
      setTimeout(() => {
        document.body.style.animation = ""
        clickCount = 0
      }, 2000)
    }
  })
}

console.log("🎉 SIFAD - Animations chargées avec succès !")

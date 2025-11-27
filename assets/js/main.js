/*===== MENU SHOW/HIDE =====*/
const navMenu = document.getElementById("nav-menu")
const navToggle = document.getElementById("nav-toggle")
const navClose = document.getElementById("nav-close")

/*===== MENU SHOW =====*/
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu")
  })
}

/*===== MENU HIDDEN =====*/
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu")
  })
}

/*===== REMOVE MENU MOBILE =====*/
const navLinks = document.querySelectorAll(".nav__link")

function linkAction() {
  const navMenu = document.getElementById("nav-menu")
  navMenu.classList.remove("show-menu")
}
navLinks.forEach((n) => n.addEventListener("click", linkAction))

/*===== SCROLL HEADER =====*/
function scrollHeader() {
  const header = document.getElementById("header")
  if (this.scrollY >= 50) header.classList.add("scroll-header")
  else header.classList.remove("scroll-header")
}
window.addEventListener("scroll", scrollHeader)

/*===== SMOOTH SCROLLING =====*/
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

/*===== SCROLL ANIMATIONS =====*/
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate")
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(".benefit__card, .ticket__card, .partner__type, .info__card")
  animateElements.forEach((el) => {
    el.classList.add("scroll-animation")
    observer.observe(el)
  })
})

/*===== FORM VALIDATION =====*/
const contactForm = document.getElementById("contact-form")

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    // Get form data
    const formData = new FormData(this)
    const data = Object.fromEntries(formData)

    // Basic validation
    if (!data.prenom || !data.nom || !data.email || !data.message) {
      showNotification("Veuillez remplir tous les champs obligatoires.", "error")
      return
    }

    if (!isValidEmail(data.email)) {
      showNotification("Veuillez entrer une adresse email valide.", "error")
      return
    }

    // Submit form
    submitForm(formData)
  })
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}


function showNotification(message, type) {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification notification--${type}`
  notification.innerHTML = `
        <div class="notification__content">
            <i class="fas fa-${type === "success" ? "check-circle" : "exclamation-circle"}"></i>
            <span>${message}</span>
        </div>
        <button class="notification__close">
            <i class="fas fa-times"></i>
        </button>
    `

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === "success" ? "#10b981" : "#ef4444"};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `

  // Add to page
  document.body.appendChild(notification)

  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease"
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification)
      }
    }, 300)
  }, 5000)

  // Close button functionality
  const closeBtn = notification.querySelector(".notification__close")
  closeBtn.addEventListener("click", () => {
    notification.style.animation = "slideOut 0.3s ease"
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification)
      }
    }, 300)
  })
}

// Add notification animations to CSS
const style = document.createElement("style")
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification__content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification__close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 0.25rem;
        transition: background-color 0.2s;
    }
    
    .notification__close:hover {
        background-color: rgba(255, 255, 255, 0.2);
    }
`
document.head.appendChild(style)

/*===== TICKET SELECTION =====*/
document.querySelectorAll(".ticket__btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const ticketCard = this.closest(".ticket__card")
    const ticketTitle = ticketCard.querySelector(".ticket__title").textContent
    const ticketPrice = ticketCard.querySelector(".ticket__price").textContent

    showNotification(`Redirection vers la billetterie pour ${ticketTitle} (${ticketPrice})`, "success")

    // Here you would typically redirect to payment processor
    // window.location.href = `checkout.php?ticket=${encodeURIComponent(ticketTitle)}`;
  })
})

/*===== PARTNER DOWNLOAD =====*/
document.querySelectorAll(".btn").forEach((btn) => {
  if (btn.textContent.includes("Télécharger") || btn.textContent.includes("Dossier")) {
    btn.addEventListener("click", (e) => {
      e.preventDefault()
      showNotification("Téléchargement du dossier de partenariat...", "success")

      // Here you would typically trigger file download
      // window.open('assets/documents/dossier-partenariat-sifad.pdf', '_blank');
    })
  }
})

/*===== LOADING ANIMATION =====*/
window.addEventListener("load", () => {
  // Remove any loading screens
  const loader = document.querySelector(".loader")
  if (loader) {
    loader.style.opacity = "0"
    setTimeout(() => {
      loader.style.display = "none"
    }, 300)
  }

  // Trigger initial animations
  const heroElements = document.querySelectorAll(".hero .fade-in")
  heroElements.forEach((el, index) => {
    setTimeout(() => {
      el.style.opacity = "1"
      el.style.transform = "translateY(0)"
    }, index * 200)
  })
})

/*===== SCROLL TO TOP =====*/
const scrollTopBtn = document.createElement("button")
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>'
scrollTopBtn.className = "scroll-top"
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 3rem;
    height: 3rem;
    background: linear-gradient(135deg, var(--purple-800), var(--pink-600));
    color: var(--sifad-gold);
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
    z-index: 100;
`

document.body.appendChild(scrollTopBtn)

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    scrollTopBtn.style.display = "flex"
  } else {
    scrollTopBtn.style.display = "none"
  }
})

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

/*===== PARALLAX EFFECT =====*/
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const parallaxElements = document.querySelectorAll(".hero__decorations .decoration")

  parallaxElements.forEach((element, index) => {
    const speed = 0.5 + index * 0.1
    element.style.transform = `translateY(${scrolled * speed}px)`
  })
})


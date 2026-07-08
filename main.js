// --- Wait for DOM Content Loaded ---
document.addEventListener('DOMContentLoaded', () => {

  // --- Navbar Scroll Effect ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --- Mobile Menu Toggle ---
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = navToggle.querySelector('i');
      if (navMenu.classList.contains('open')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close menu when clicking on any link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = navToggle.querySelector('i');
        icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // --- Active Nav Link on Scroll ---
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 120)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // --- Gallery Filtering Logic ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Set active button
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');

      const filterValue = e.target.getAttribute('data-filter');

      galleryItems.forEach(item => {
        // Reset scale and display
        item.style.display = 'none';
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';

        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          // Trigger reflow for transition
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        }
      });
    });
  });

  // --- Gallery Lightbox ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');

  if (lightbox && lightboxImg && lightboxCaption) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('h4').textContent;
        const category = item.querySelector('span').textContent;
        
        lightbox.style.display = 'block';
        lightboxImg.src = img.src;
        lightboxCaption.textContent = `${category} - ${title}`;
        document.body.style.overflow = 'hidden'; // Stop scrolling
      });
    });

    const closeLightbox = () => {
      lightbox.style.display = 'none';
      document.body.style.overflow = 'auto'; // Re-enable scrolling
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target === lightboxClose) {
        closeLightbox();
      }
    });
  }

  // --- WhatsApp Contact Config ---
  // aqui puedes cambiar el numero de whatsapp del estudio (con codigo de pais, sin el signo mas y sin espacios)
  const WHATSAPP_NUMBER = '5491122334455'; // Change to actual studio phone number (including country code)

  // --- Product Inquiry via WhatsApp ---
  const productButtons = document.querySelectorAll('.btn-product-whatsapp');
  productButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const productName = btn.getAttribute('data-product');
      const message = `Hola FreeStyle Tattoo, estoy interesado en el producto: *${productName}*. ¿Tienen disponibilidad en el local?`;
      const encodedMessage = encodeURIComponent(message);
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
      window.open(url, '_blank');
    });
  });

  // --- Appointment Booking Form via WhatsApp ---
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      const service = document.getElementById('service').value;
      const details = document.getElementById('details').value || 'Sin detalles adicionales';

      const message = `Hola FreeStyle Tattoo, me gustaría agendar un turno para un servicio. Aquí están mis detalles:

- *Nombre:* ${name}
- *Teléfono:* ${phone}
- *Servicio:* ${service}
- *Detalles:* ${details}`;

      const encodedMessage = encodeURIComponent(message);
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
      window.open(url, '_blank');
    });
  }
});

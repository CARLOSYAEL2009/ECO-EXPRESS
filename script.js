document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. LOADER CONTROLLER
    // ==========================================
    const loader = document.getElementById("loader");
    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }, 500);
    });

    // ==========================================
    // 2. MENÚ HAMBURGUESA RESPONSIVE
    // ==========================================
    const menuHamburger = document.getElementById("menu-hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    menuHamburger.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        menuHamburger.classList.toggle("active");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuHamburger.classList.remove("active");
        });
    });

    // ==========================================
    // 3. CAMBIAR MODO OSCURO / CLARO
    // ==========================================
    const themeToggle = document.getElementById("theme-toggle");
    const icon = themeToggle.querySelector("i");

    // Revisar tema guardado en local storage
    if (localStorage.getItem("theme") === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        icon.classList.replace("fa-moon", "fa-sun");
    }

    themeToggle.addEventListener("click", () => {
        let currentTheme = document.documentElement.getAttribute("data-theme");
        if (currentTheme === "dark") {
            document.documentElement.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
            icon.classList.replace("fa-sun", "fa-moon");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
            icon.classList.replace("fa-moon", "fa-sun");
        }
    });

    // ==========================================
    // 4. FILTRO DINÁMICO DE PRODUCTOS
    // ==========================================
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            productCards.forEach(card => {
                if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
                    card.style.display = "block";
                    setTimeout(() => card.style.opacity = "1", 50);
                } else {
                    card.style.opacity = "0";
                    setTimeout(() => card.style.display = "none", 300);
                }
            });
        });
    });

    // ==========================================
    // 5. SLIDER AUTOMÁTICO DE TESTIMONIOS
    // ==========================================
    const slides = document.querySelectorAll(".slide");
    const dotsContainer = document.getElementById("slider-dots");
    let currentSlide = 0;
    let slideInterval;

    // Crear dots dinámicos
    slides.forEach((_, idx) => {
        const dot = document.createElement("div");
        dot.classList.add("dot");
        if (idx === 0) dot.classList.add("active");
        dot.addEventListener("click", () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dot");

    function goToSlide(n) {
        slides[currentSlide].classList.remove("active");
        dots[currentSlide].classList.remove("active");
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
        
        // Mover el contenedor interno del slider de forma limpia
        const sliderInner = document.getElementById("testimonial-slider");
        sliderInner.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function startSlider() {
        slideInterval = setInterval(nextSlide, 5000); // 5 segundos
    }

    startSlider();

    // ==========================================
    // 6. ACORDEÓN DINÁMICO (FAQ)
    // ==========================================
    const accordionHeaders = document.querySelectorAll(".accordion-header");

    accordionHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const item = header.parentElement;
            const content = header.nextElementSibling;

            if (item.classList.contains("active")) {
                content.style.maxHeight = null;
                item.classList.remove("active");
            } else {
                // Cerrar otros abiertos opcionalmente
                document.querySelectorAll(".accordion-item").forEach(i => {
                    i.classList.remove("active");
                    i.querySelector(".accordion-content").style.maxHeight = null;
                });

                item.classList.add("active");
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // ==========================================
    // 7. INTERSECTION OBSERVER (Animaciones & Contadores)
    // ==========================================
    const revealElements = document.querySelectorAll(".scroll-reveal");
    const statNumbers = document.querySelectorAll(".stat-number");
    let countersStarted = false;

    function startCounters() {
        statNumbers.forEach(num => {
            const target = +num.getAttribute("data-target");
            const isPercent = num.textContent.includes("%");
            let count = 0;
            const speed = target / 50; // velocidad adaptativa

            const updateCount = () => {
                count += Math.ceil(speed);
                if (count >= target) {
                    num.textContent = isPercent ? `${target}%` : `+${target}`;
                } else {
                    num.textContent = isPercent ? `${count}%` : `+${count}`;
                    setTimeout(updateCount, 30);
                }
            };
            updateCount();
        });
    }

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Si es un elemento a revelar
                if (entry.target.classList.contains("scroll-reveal")) {
                    entry.target.classList.add("revealed");
                }
                // Si es la sección de contadores y no ha iniciado
                if (entry.target.classList.contains("stats-section") && !countersStarted) {
                    countersStarted = true;
                    startCounters();
                }
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));
    const statsSection = document.querySelector(".stats-section");
    if(statsSection) observer.observe(statsSection);

    // ==========================================
    // 8. FORMULARIO DE CONTACTO CON VALIDACIÓN
    // ==========================================
    const form = document.getElementById("contact-form");
    const successMsg = document.getElementById("form-success");

    const setError = (input, message) => {
        const group = input.parentElement;
        const errorSpan = group.querySelector(".error-msg");
        errorSpan.textContent = message;
        input.style.borderColor = "#d32f2f";
    };

    const clearError = (input) => {
        const group = input.parentElement;
        const errorSpan = group.querySelector(".error-msg");
        errorSpan.textContent = "";
        input.style.borderColor = "";
    };

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValid = true;

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        // Validar Nombre
        if (name.value.trim() === "") {
            setError(name, "El nombre es requerido.");
            isValid = false;
        } else {
            clearError(name);
        }

        // Validar Correo
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
            setError(email, "Ingresa un correo electrónico válido.");
            isValid = false;
        } else {
            clearError(email);
        }

        // Validar Mensaje
        if (message.value.trim() === "") {
            setError(message, "El mensaje no puede estar vacío.");
            isValid = false;
        } else {
            clearError(message);
        }

        // Éxito
        if (isValid) {
            successMsg.style.display = "flex";
            form.reset();
            setTimeout(() => {
                successMsg.style.display = "none";
            }, 400);
        }
    });

    // ==========================================
    // 9. BOTÓN VOLVER ARRIBA Y NAVBAR ACTIVE STATE
    // ==========================================
    const backToTopBtn = document.getElementById("back-to-top");
    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        // Mostrar/Ocultar botón Volver Arriba
        if (window.scrollY > 400) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }

        // Iluminar enlace activo en el menú según el scroll
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});
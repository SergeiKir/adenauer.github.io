(() => {
	const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav ul li a");
    if (sections && navLinks) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navLinks.forEach(link => {
                        link.classList.remove("active");
                        if (link.getAttribute("href") === "#" + id) {
                            link.classList.add("active");
                        }
                    });
                }
            });
        }, {
            rootMargin: "-40% 0px -50% 0px",
            threshold: 0
        });
        sections.forEach(section => observer.observe(section));
    }
    const scrollBtn = document.getElementById("scrollTopBtn");
    const overviewSection = document.getElementById("ueberblick");
    if (scrollBtn && overviewSection) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                scrollBtn.style.display = "flex";
            } else {
                scrollBtn.style.display = "none";
            }
        });
        scrollBtn.addEventListener("click", () => {
            overviewSection.scrollIntoView({
                behavior: "smooth"
            });
        });
    }
    const year = new Date().getFullYear();
    document.getElementById("footerYear").textContent = year;

    const progressBar = document.getElementById("scrollProgress");
    if (progressBar) {
        window.addEventListener("scroll", () => {
            const scrollTop = window.scrollY;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            progressBar.style.width = progress + "%";
        });
    }

    const lightboxOverlay = document.getElementById("lightbox-overlay");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    if (lightboxOverlay && lightboxImg && closeBtn) {
        document.querySelectorAll(".zoom-image").forEach(link => {
            link.addEventListener("click", e => {
                e.preventDefault();
                const img = link.querySelector("img");
                const figcaption = link.querySelector("figcaption");

                lightboxImg.src = link.href;
                lightboxImg.alt = img.alt || "";
                if (lightboxCaption) {
                    lightboxCaption.textContent = figcaption ? figcaption.textContent : "";
                }

                lightboxOverlay.style.display = "flex";
            });
        });
        closeBtn.addEventListener("click", () => {
            lightboxOverlay.style.display = "none";
        });
        lightboxOverlay.addEventListener("click", e => {
            if (e.target === lightboxOverlay) {
                lightboxOverlay.style.display = "none";
            }
        });
    }
})();
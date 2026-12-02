
document.addEventListener("DOMContentLoaded", () => {

    // Select webpAge sections to animate
    
    const sections = document.querySelectorAll(
        ".welcome-section, " +
        ".services-section, " +
        ".inspiration-section, " +
        ".about-story, " +
        ".mission-section, " +
        ".values-section, " +
        ".services-intro, " +
        ".package-card, " +
        ".process-step, " +
        ".gallery-intro, " +
        ".gallery-item, " +
        //".contact-banner" +
        ".contact-info, " +
        ".contact-form-container, " +
        ".faq-section"
    );

    

    // Respect users who prefer reduced motion
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Don't hide content if animation isn't supported
    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }

    // Observe when sections enter the viewport
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    // Reveal the section
                    entry.target.classList.add("is-visible");

                    // Stop observing once revealed
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.08,
            rootMargin: "0px 0px -25px 0px"
        }
    );

    sections.forEach((section) => {
        section.classList.add("js-reveal");
        observer.observe(section);
    });

});


// ==================================
// GALLERY LIGHTBOX
// ==================================

document.addEventListener("DOMContentLoaded", () => {

    const galleryLinks =
        Array.from(document.querySelectorAll(".gallery-link"));

    const lightbox =
        document.getElementById("gallery-lightbox");

    // Other pages do not contain the gallery
    if (!lightbox || galleryLinks.length === 0) {
        return;
    }

    const lightboxImage =
        lightbox.querySelector(".lightbox-image");

    const lightboxCaption =
        lightbox.querySelector(".lightbox-caption");

    const lightboxCounter =
        lightbox.querySelector(".lightbox-counter");

    const closeButton =
        lightbox.querySelector(".lightbox-close");

    const prevButton =
        lightbox.querySelector(".lightbox-prev");

    const nextButton =
        lightbox.querySelector(".lightbox-next");

    let currentIndex = 0;

    // Display the selected photograph
    function showImage(index) {

        currentIndex =
            (index + galleryLinks.length) % galleryLinks.length;

        const selectedLink = galleryLinks[currentIndex];

        const selectedImage =
            selectedLink.querySelector("img");

        const caption =
            selectedLink.closest("figure")
                        .querySelector("figcaption");

        lightboxImage.src = selectedLink.href;
        lightboxImage.alt = selectedImage.alt;

        lightboxCaption.textContent = caption.textContent;

        lightboxCounter.textContent =
            `${currentIndex + 1} / ${galleryLinks.length}`;
    }

    // Open the lightbox
    galleryLinks.forEach((link, index) => {

        link.addEventListener("click", (event) => {

            if (typeof lightbox.showModal !== "function") {
                return;
            }

            event.preventDefault();

            showImage(index);
            lightbox.showModal();

            closeButton.focus();
        });

    });

    // Close
    closeButton.addEventListener("click", () => {
        lightbox.close();
    });

    // Previous photograph
    prevButton.addEventListener("click", () => {
        showImage(currentIndex - 1);
    });

    // Next photograph
    nextButton.addEventListener("click", () => {
        showImage(currentIndex + 1);
    });

    // Keyboard navigation
    lightbox.addEventListener("keydown", (event) => {

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showImage(currentIndex - 1);
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            showImage(currentIndex + 1);
        }

    });

    // Click outside the lightbox panel to close
    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {

            const rect = lightbox.getBoundingClientRect();

            const insidePanel =
                event.clientX >= rect.left &&
                event.clientX <= rect.right &&
                event.clientY >= rect.top &&
                event.clientY <= rect.bottom;

            if (!insidePanel) {
                lightbox.close();
            }
        }
    });

    // Release the enlarged image when the dialog closes
    lightbox.addEventListener("close", () => {
        lightboxImage.removeAttribute("src");
        galleryLinks[currentIndex].focus();
    });

});


// ==================================
// CONTACT FORM VALIDATION
// ==================================

document.addEventListener("DOMContentLoaded", () => {

    const contactForm =
        document.getElementById("contact-form");

    const feedback =
        document.getElementById("form-feedback");

    const successDialog =
        document.getElementById("success-dialog");

    const closeButton =
        document.getElementById("success-close");

    // Only execute on the Contact page
    if (!contactForm || !successDialog || !closeButton) {
        return;
    }

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        // Validate all input fields
        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();
            return;
        }

        // Form successfully validated
        successDialog.showModal();

        // Reset fields after successful validation
        contactForm.reset();

        // Clear previous feedback if present
        if (feedback) {
            feedback.textContent = "";
            feedback.className = "form-feedback";
        }
    });

    // Close the success dialog
    closeButton.addEventListener("click", () => {
        successDialog.close();
    });

});

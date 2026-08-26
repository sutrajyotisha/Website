/* ==========================================================
   EMAILJS INITIALIZATION
========================================================== */

(function () {

    if(typeof emailjs !== "undefined"){

        emailjs.init({

            publicKey: "EELNU7KbkmCQpVW_K"

        });

    }

})();


"use strict";

/* ==========================================================
   Dr. Parikshit Website
   Version 2.0
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeWebsite();

});

/* ==========================================================
   INITIALIZATION
========================================================== */

function initializeWebsite() {

    smoothScrolling();
    activeNavigation();
    navbarOnScroll();
    revealOnScroll();
    mobileMenu();

}/* ==========================================================
   SMOOTH SCROLLING
========================================================== */

function smoothScrolling() {

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {

        link.addEventListener("click", (event) => {

            const target =
                document.querySelector(link.getAttribute("href"));

            if (!target) return;

            event.preventDefault();


            /* Fast consultation navigation */

            if (link.id === "hero-consultation-btn") {

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                return;
            }


            /* Normal navigation */

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

}
/* ==========================================================
   ACTIVE NAVIGATION
========================================================== */

function activeNavigation() {

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {

                link.classList.add("active");

            }

        });

    });

}/* ==========================================================
   NAVBAR SCROLL EFFECT
========================================================== */

function navbarOnScroll() {

    const header = document.querySelector(".header");

    if (!header) return;

    window.addEventListener("scroll", () => {

        header.classList.toggle(

            "scrolled",

            window.scrollY > 80

        );

    });

}/* ==========================================================
   SCROLL REVEAL
========================================================== */

function revealOnScroll() {

    const sections =
        document.querySelectorAll("section");

    const observer =
        new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.05
        });


    sections.forEach(section => {

        section.classList.add("reveal");

        observer.observe(section);

    });

}
/* ==========================================================
   MOBILE MENU
========================================================== */

function mobileMenu() {

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (!menuButton || !navigation) return;

    menuButton.addEventListener("click", () => {

        menuButton.classList.toggle("active");

        navigation.classList.toggle("active");

    });

    const links = navigation.querySelectorAll("a");

    links.forEach(link => {

        link.addEventListener("click", () => {

            menuButton.classList.remove("active");

            navigation.classList.remove("active");

        });

    });

}

/* ==========================================================
   CONSULTATION FORM
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const consultationForm =
        document.getElementById("consultationForm");

    if (!consultationForm) {
        return;
    }

    const submitButton =
        consultationForm.querySelector(".submit-btn");

    const formMessage =
        document.getElementById("form-message");

    const whatsappButton =
        document.getElementById("whatsapp-confirm-btn");


    consultationForm.addEventListener("submit", async function (e) {

        e.preventDefault();
        e.stopPropagation();

        console.log("Consultation form submitted");


        /* Make sure browser validation has passed */
        if (!consultationForm.checkValidity()) {
            consultationForm.reportValidity();
            return;
        }


        submitButton.disabled = true;
        submitButton.textContent = "Sending...";


        /* Collect form data */
        const formData = new FormData(consultationForm);

        const name =
            formData.get("name") || "";

        const mobile =
            formData.get("mobile") || "";

        const email =
            formData.get("email") || "";

        const dob =
            formData.get("dob") || "";

        const birthtime =
            formData.get("birthtime") || "";

        const birthplace =
            formData.get("birthplace") || "";

        const service =
            formData.get("service") || "";

        const language =
            formData.get("language") || "";

        const contact =
            formData.get("contact") || "";

        const message =
            formData.get("message") || "";


        /* ======================================================
           WHATSAPP LINK
        ====================================================== */

        const whatsappText =
`Hello Dr. Parikshit,

I have submitted a consultation request through your website.

Name: ${name}
Mobile: ${mobile}
Email: ${email}
Date of Birth: ${dob}
Birth Time: ${birthtime}
Birth Place: ${birthplace}
Service: ${service}
Preferred Language: ${language}
Preferred Contact: ${contact}

Concern:
${message}

I would like to confirm my consultation slot.`;

        const whatsappURL =
            "https://wa.me/917517315159?text=" +
            encodeURIComponent(whatsappText);


        /* Set WhatsApp confirmation button */
        if (whatsappButton) {
            whatsappButton.href = whatsappURL;
        }


        /* ======================================================
           EMAILJS
        ====================================================== */

        try {

            if (
                typeof emailjs === "undefined" ||
                typeof emailjs.sendForm !== "function"
            ) {
                throw new Error(
                    "EmailJS library is not loaded."
                );
            }


            console.log("Sending consultation through EmailJS...");


            await emailjs.sendForm(
                "service_wz4wj5p",
                "template_6eolqbx",
                consultationForm
            );


            console.log("EmailJS submission successful");


            /* Show success */
            formMessage.style.display = "block";


            /* Hide form fields */
            consultationForm
                .querySelectorAll(
                    ".form-group, .checkbox-group, .submit-btn"
                )
                .forEach(function (element) {
                    element.style.display = "none";
                });


            formMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });


        } catch (error) {

            console.error(
                "EmailJS Error:",
                error
            );


            /*
             * IMPORTANT:
             * Even if EmailJS fails, don't leave the
             * user thinking the button is broken.
             */

            submitButton.disabled = false;
            submitButton.textContent = "Book Consultation";


            alert(
                "Your request could not be sent by email.\n\n" +
                "Please click OK to continue to WhatsApp and confirm your consultation."
            );


            /*
             * Open WhatsApp after EmailJS failure
             */
            window.open(
                whatsappURL,
                "_blank"
            );
        }

    });

});

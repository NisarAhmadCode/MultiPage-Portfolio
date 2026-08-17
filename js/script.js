// =========================
// SHARED NAVBAR
// =========================

const navbar = document.querySelector("#navbar");

if (navbar) {
    navbar.innerHTML = `
        <header class="navbar">

            <a href="index.html" class="logo">
                MY<span>PORTFOLIO</span>
            </a>

            <ul class="nav-links">
                <li>
                    <a href="index.html">Home</a>
                </li>

                <li>
                    <a href="projects.html">Projects</a>
                </li>

                <li>
                    <a href="about.html">About</a>
                </li>

                <li>
                    <a href="contact.html">Contact</a>
                </li>
            </ul>

        </header>
    `;
}


// =========================
// SHARED FOOTER
// =========================

const footer = document.querySelector("#footer");

if (footer) {
    footer.innerHTML = `
        <footer class="footer">

            <p>
                © 2026 My Portfolio. All rights reserved.
            </p>

            <div class="footer-links">
                <a href="index.html">Home</a>
                <a href="projects.html">Projects</a>
                <a href="about.html">About</a>
                <a href="contact.html">Contact</a>
            </div>

        </footer>
    `;
}


// =========================
// PROJECT DATA
// =========================

const projects = [
    {
        title: "E-Commerce Website",
        description:
            "A modern e-commerce website with products, cart and checkout functionality.",
        image: "https://picsum.photos/800/500?random=1",
        technologies: ["React", "Node.js", "MongoDB"]
    },

    {
        title: "Portfolio Website",
        description:
            "A responsive personal portfolio website for showcasing skills and projects.",
        image: "https://picsum.photos/800/500?random=2",
        technologies: ["HTML", "CSS", "JavaScript"]
    },

    {
        title: "WordPress Business Website",
        description:
            "A professional business website built using WordPress and Elementor.",
        image: "https://picsum.photos/800/500?random=3",
        technologies: ["WordPress", "Elementor", "WooCommerce"]
    },

    {
        title: "Task Management App",
        description:
            "A simple task management application for creating and managing tasks.",
        image: "https://picsum.photos/800/500?random=4",
        technologies: ["JavaScript", "Node.js", "MongoDB"]
    }
];


// =========================
// RENDER PROJECTS
// =========================

const projectsContainer =
    document.querySelector("#projects-container");

if (projectsContainer) {

    projects.forEach(project => {

        const card = document.createElement("article");

        card.classList.add("project-card");

        card.innerHTML = `
            <img
                src="${project.image}"
                alt="${project.title}"
                class="project-image"
            >

            <h2>${project.title}</h2>

            <p>${project.description}</p>

            <ul class="tech-list">
                ${project.technologies
                    .map(tech => `<li>${tech}</li>`)
                    .join("")}
            </ul>
        `;

        projectsContainer.appendChild(card);
    });
}


// =========================
// CONTACT FORM VALIDATION
// =========================

const contactForm =
    document.querySelector("#contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.querySelector("#name").value.trim();

        const email =
            document.querySelector("#email").value.trim();

        const message =
            document.querySelector("#message").value.trim();

        const nameError =
            document.querySelector("#name-error");

        const emailError =
            document.querySelector("#email-error");

        const messageError =
            document.querySelector("#message-error");

        const success =
            document.querySelector("#form-success");

        // Reset messages

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        success.textContent = "";

        let isValid = true;


        // Name validation

        if (name === "") {
            nameError.textContent =
                "Please enter your name.";

            isValid = false;
        }


        // Email validation

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {

            emailError.textContent =
                "Please enter your email.";

            isValid = false;

        } else if (!emailPattern.test(email)) {

            emailError.textContent =
                "Please enter a valid email.";

            isValid = false;
        }


        // Message validation

        if (message === "") {

            messageError.textContent =
                "Please enter your message.";

            isValid = false;

        } else if (message.length < 10) {

            messageError.textContent =
                "Message must be at least 10 characters.";

            isValid = false;
        }


        // Success

        if (isValid) {

            success.textContent =
                "Message submitted successfully!";

            contactForm.reset();
        }
    });
}


// =========================
// ACTIVE NAV LINK
// =========================

const currentPage =
    window.location.pathname.split("/").pop();

const navLinks =
    document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    const linkPage =
        link.getAttribute("href");

    if (
        linkPage === currentPage ||
        (currentPage === "" && linkPage === "index.html")
    ) {
        link.classList.add("active");
    }
});
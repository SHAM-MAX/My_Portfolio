document.addEventListener("DOMContentLoaded", () => {

    // ---------- EXISTING CODE (UNCHANGED) ----------
    window.scrollTo(0, 0);

    requestAnimationFrame(() => {
        document.body.classList.remove("preload");
    });

    const toggle = document.getElementById("themeToggle");
    const icon = toggle.querySelector("i");

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        icon.classList.replace("fa-moon", "fa-sun");
    }

    toggle.onclick = () => {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        icon.classList.toggle("fa-moon", !isDark);
        icon.classList.toggle("fa-sun", isDark);
        localStorage.setItem("theme", isDark ? "dark" : "light");
    };

    const logo = document.getElementById("logoTrigger");
    const overlay = document.getElementById("imageOverlay");

    logo.onclick = () => overlay.classList.add("active");
    overlay.onclick = () => overlay.classList.remove("active");

    const sections = document.querySelectorAll("section");
    const links = document.querySelectorAll(".nav-link");

    function updateActiveNav() {
        let current = "hero";
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 100) {
                current = section.id;
            }
        });
        links.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${current}`
            );
        });
    }

    updateActiveNav();
    window.addEventListener("scroll", updateActiveNav);

    // ---------- CONTACT FORM LOGIC ----------
    const form = document.getElementById("contact-form");

    form.addEventListener("submit", function () {

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const whatsappMessage =
            `Hello Sham,\n\n` +
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}`;

        const phoneNumber = "919150405616"; // WITH country code
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        // Open WhatsApp AFTER form submission starts
        setTimeout(() => {
            window.open(url, "_blank");
            form.reset(); // clear inputs
        }, 500);
    });

});

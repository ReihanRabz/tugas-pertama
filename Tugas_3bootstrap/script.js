
// Mengambil elemen dengan ID year
const yearElement = document.getElementById("year");

// Mengambil tahun saat ini
const currentYear = new Date().getFullYear();

// Menampilkan tahun pada website
yearElement.textContent = currentYear;


// Menutup navbar mobile setelah menu diklik
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbarMenu.classList.contains("show")) {

            bootstrap.Collapse
                .getOrCreateInstance(navbarMenu)
                .hide();

        }

    });

});

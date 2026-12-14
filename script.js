/* =====================================================
   SEARCH PANEL
===================================================== */

const searchButton = document.getElementById("searchButton");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");


searchButton.addEventListener("click", () => {

    searchPanel.classList.toggle("open");

    if (searchPanel.classList.contains("open")) {

        searchInput.focus();

    }

});


/* =====================================================
   PROJECT FILTER
===================================================== */

const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        /* Remove active state */

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        /* Add active state */

        button.classList.add("active");


        const filter = button.dataset.filter;


        projectCards.forEach(card => {

            const categories = card.dataset.category;


            if (
                filter === "all" ||
                categories.includes(filter)
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


/* =====================================================
   SEARCH PROJECTS
===================================================== */

searchInput.addEventListener("input", () => {

    const searchTerm =
        searchInput.value.toLowerCase().trim();


    projectCards.forEach(card => {

        const title =
            card.dataset.title.toLowerCase();


        if (title.includes(searchTerm)) {

            card.classList.remove("hidden");

        } else {

            card.classList.add("hidden");

        }

    });

});


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(
        ".section, .project-card, .learning-card"
    );


const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    },

    {
        threshold: 0.08
    }

);


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


/* =====================================================
   SMOOTH NAVIGATION
===================================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const target =
            document.querySelector(this.getAttribute("href"));


        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});
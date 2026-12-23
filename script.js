
document.addEventListener("DOMContentLoaded", () => {

    console.log("Buckeye Advisors website loaded.");


    // -------------------------------------
    // MOBILE NAVIGATION
    // -------------------------------------

    const menuButton = document.getElementById("menu-toggle");
    const navigation = document.getElementById("main-navigation");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("active");

            menuButton.classList.toggle("active", isOpen);

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );

        });


        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("active");
                menuButton.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

                menuButton.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

    }


    // -------------------------------------
    // SMOOTH SCROLLING
    // -------------------------------------

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // -------------------------------------
    // ROTATING MOTIVATIONAL QUOTES
    // -------------------------------------

    const quotes = [

        "Your future is worth preparing for.",

        "Every great journey begins with a single step.",

        "You don't need all the answers to begin.",

        "Great futures are built through thoughtful decisions.",

        "The path forward becomes clearer with the right guidance.",

        "Your potential is greater than your current circumstances.",

        "Small steps today can create meaningful opportunities tomorrow.",

        "Education opens doors to possibilities you haven't imagined.",

        "Believe in the opportunities that tomorrow can bring.",

        "Your dreams deserve a plan.",

        "Progress begins when you decide to move forward.",

        "Every challenge is an opportunity to learn and grow.",

        "The choices you make today help shape your tomorrow.",

        "There is more than one path to a successful future.",

        "Your journey does not have to look like anyone else's.",

        "Knowledge gives you the confidence to make informed decisions.",

        "A clear direction can make a big difference.",

        "Great opportunities often begin with preparation.",

        "Your story is still being written.",

        "Take the time to build a future that reflects your goals.",

        "Success is built through patience, preparation, and persistence.",

        "The right opportunity starts with an open mind.",

        "Every step forward is progress worth recognizing.",

        "Your background does not define your future.",

        "Learning today creates opportunities for tomorrow.",

        "You are capable of more than you may realize.",

        "A brighter future begins with a thoughtful first step.",

        "Don't let uncertainty stop you from exploring possibilities.",

        "Invest in your education, your growth, and your future.",

        "The future holds possibilities worth working toward."

    ];


    const quoteElement = document.getElementById("rotating-quote");

    let currentQuote = 0;


    function changeQuote() {

        if (!quoteElement) return;

        quoteElement.classList.add("quote-fade-out");

        setTimeout(() => {

            currentQuote = (currentQuote + 1) % quotes.length;

            quoteElement.textContent = quotes[currentQuote];

            quoteElement.classList.remove("quote-fade-out");

            quoteElement.classList.add("quote-fade-in");

            setTimeout(() => {

                quoteElement.classList.remove("quote-fade-in");

            }, 500);

        }, 500);

    }


    if (
        quoteElement &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

        setInterval(changeQuote, 6000);

    }


    // -------------------------------------
    // AUTOMATIC COPYRIGHT YEAR
    // -------------------------------------

    const yearElement = document.getElementById("current-year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }

});

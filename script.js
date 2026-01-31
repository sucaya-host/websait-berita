document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header Transition
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Reveal Animation on Scroll
    const revealEntries = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealEntries.forEach(el => revealObserver.observe(el));

    // 3. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // 4. Search Icon Interaction (Demo)
    // 4. Search Functionality
    const searchIcon = document.querySelector('.search-icon');
    const searchBar = document.querySelector('.search-bar');
    const searchInput = document.getElementById('searchInput');
    const searchClose = document.querySelector('.search-close');
    const cards = document.querySelectorAll('.card');

    // Open Search
    if (searchIcon && searchBar && searchInput) {
        searchIcon.addEventListener('click', () => {
            searchBar.classList.add('active');
            setTimeout(() => searchInput.focus(), 100); // Focus after transition starts
        });
    }

    // Close Search
    if (searchClose && searchBar) {
        searchClose.addEventListener('click', () => {
            searchBar.classList.remove('active');
            searchInput.value = ''; // Clear input
            filterCards(''); // Reset results
        });
    }

    // Filter Logic
    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            const term = e.target.value.toLowerCase();
            filterCards(term);
        });
    }

    function filterCards(term) {
        cards.forEach(card => {
            const title = card.querySelector('.card-title')?.innerText.toLowerCase() || '';
            const tag = card.querySelector('.tag')?.innerText.toLowerCase() || '';

            if (term === 'all' || title.includes(term) || tag.includes(term)) {
                card.style.display = 'block';
                // Re-trigger animation if needed
                setTimeout(() => card.classList.add('active'), 50);
            } else {
                card.style.display = 'none';
            }
        });
    }

    // 6. Navigation Filters
    const navFilters = document.querySelectorAll('.nav-filter');
    navFilters.forEach(filter => {
        filter.addEventListener('click', (e) => {
            e.preventDefault();
            const category = filter.getAttribute('data-filter');

            // Close mobile menu if open
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
            }

            if (cards.length > 0) {
                filterCards(category);
                // Update URL for shareability
                const url = new URL(window.location);
                url.searchParams.set('filter', category);
                window.history.pushState({}, '', url);
            } else {
                // If on template page, go home with filter param
                window.location.href = `1--konsep-desain---clean-autho-flash-ui.html?filter=${encodeURIComponent(category)}`;
            }
        });
    });

    // 7. Make Cards Clickable
    cards.forEach(card => {
        card.addEventListener('click', () => {
            window.location.href = 'article-template.html';
        });
    });

    // 8. Check URL for filter on load
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filter');
    if (filterParam && cards.length > 0) {
        // Run immediately
        filterCards(filterParam);
    }

    // 5. Newsletter Subscription (Demo)
    const subscribeBtn = document.querySelector('.newsletter-box button');
    const emailInput = document.querySelector('.newsletter-box input');

    if (subscribeBtn && emailInput) {
        subscribeBtn.addEventListener('click', () => {
            if (emailInput.value.trim() !== "") {
                alert(`Thank you for subscribing with email: ${emailInput.value}`);
                emailInput.value = "";
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    // Toggle submenu
    const toggleButtons = document.querySelectorAll('.nav-toggle');
    toggleButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            const submenu = button.nextElementSibling;
            const parentLi = button.closest('li');
            button.classList.toggle('active');
            submenu.classList.toggle('active');
            // Se fechar o tópico, remova o destaque do tópico e dos subitens
            if (!submenu.classList.contains('active')) {
                button.classList.remove('active');
                if (parentLi) parentLi.classList.remove('active');
                // Remove active dos subitens
                submenu.querySelectorAll('li, a').forEach(el => el.classList.remove('active'));
            }
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            // Remove all active classes
            document.querySelectorAll('.nav-menu a, .nav-menu li').forEach(el => el.classList.remove('active'));
            // Set active on clicked anchor and its li
            this.classList.add('active');
            const li = this.closest('li');
            if (li) li.classList.add('active');
            // If submenu, set active on parent topic
            const parentLi = this.closest('ul.submenu')?.closest('li');
            if (parentLi) {
                parentLi.classList.add('active');
                const parentA = parentLi.querySelector('a.nav-toggle');
                if (parentA) parentA.classList.add('active');
            }
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                // Se for um endpoint, abrir a caixa correspondente
                if (target.classList.contains('endpoint')) {
                    const heading = target.querySelector('.endpoint-heading');
                    const content = heading?.nextElementSibling;
                    if (heading && content && content.style.display !== 'block') {
                        content.style.display = 'block';
                        heading.classList.add('active');
                    }
                }
            }
        });
    });

    // On page load, highlight active menu based on hash
    if (window.location.hash) {
        const hash = window.location.hash;
        const activeLink = document.querySelector(`.nav-menu a[href='${hash}']`);
        if (activeLink) {
            document.querySelectorAll('.nav-menu a, .nav-menu li').forEach(el => el.classList.remove('active'));
            activeLink.classList.add('active');
            const li = activeLink.closest('li');
            if (li) li.classList.add('active');
            const parentLi = activeLink.closest('ul.submenu')?.closest('li');
            if (parentLi) {
                parentLi.classList.add('active');
                const parentA = parentLi.querySelector('a.nav-toggle');
                if (parentA) parentA.classList.add('active');
            }
        }
    }
    
    // Auto-expand submenu based on current location hash
    if (window.location.hash) {
        const targetElement = document.querySelector(window.location.hash);
        if (targetElement) {
            // Find which section this belongs to
            const section = targetElement.closest('.doc-section');
            if (section) {
                const sectionId = section.id;
                // Find and open the corresponding nav item
                const navItem = document.querySelector(`a[href="#${sectionId}"]`);
                if (navItem && navItem.classList.contains('nav-toggle')) {
                    navItem.classList.add('active');
                    const submenu = navItem.nextElementSibling;
                    if (submenu) {
                        submenu.classList.add('active');
                    }
                }
            }
        }
    }
    
    // Set method class on each endpoint and submenu link
    const endpoints = document.querySelectorAll('.endpoint');
    endpoints.forEach(endpoint => {
        const methodSpan = endpoint.querySelector('.method');
        if (methodSpan) {
            const methodClass = methodSpan.classList[1]; // get, post, put, delete
            endpoint.classList.add(methodClass);
            // Adiciona a classe do método ao link do submenu correspondente
            const endpointId = endpoint.id;
            if (endpointId) {
                const submenuLink = document.querySelector(`.submenu a[href="#${endpointId}"]`);
                if (submenuLink) {
                    submenuLink.classList.add(methodClass);
                }
            }
        }
    });

    // Make endpoint headings clickable to expand/collapse content
    const endpointHeadings = document.querySelectorAll('.endpoint-heading');
    endpointHeadings.forEach(heading => {
        // All endpoints start collapsed
        const content = heading.nextElementSibling;
        content.style.display = 'none';
        
        heading.addEventListener('click', () => {
            if (content.style.display === 'block') {
                content.style.display = 'none';
                heading.classList.remove('active');
            } else {
                content.style.display = 'block';
                heading.classList.add('active');
            }
        });
    });
});

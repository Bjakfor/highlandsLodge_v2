document.addEventListener('DOMContentLoaded', function(){
    const form = document.getElementById('bookingForm');
    if(!form) return;

    form.addEventListener('submit', function(e){
        e.preventDefault();

        // Basic validation: ensure required fields have values
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        for(const el of inputs){
            if(!el.value){
                el.focus();
                return;
            }
        }

        

        // Show a lightweight confirmation to the user
        const originalBtn = form.querySelector('button[type="submit"]');
        if(originalBtn){
            const prevText = originalBtn.textContent;
            originalBtn.textContent = 'Reserved ✓';
            originalBtn.disabled = true;
            setTimeout(() => {
                originalBtn.textContent = prevText;
                originalBtn.disabled = false;
            }, 2500);
        }

        // Optionally, you could send data to a server here with fetch()
        // For now we just show a confirmation alert
        setTimeout(()=>{
            alert('Thank you — your reservation request has been received. We will contact you to confirm availability and details.');
            form.reset();
        }, 300);
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.elegant-navbar');
    if (!navbar) return;
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for internal anchors
document.addEventListener('click', function (e) {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    const target = document.querySelector(href);
    if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    
    // Menu Toggle Functionality
    const toggleMenuBtn = document.getElementById('toggleFullMenuBtn');
    const fullMenuContainer = document.getElementById('fullMenuContainer');
    
    if (toggleMenuBtn && fullMenuContainer) {
        // Initialize aria state
        toggleMenuBtn.setAttribute('aria-expanded', 'false');

        toggleMenuBtn.addEventListener('click', () => {
            const isShowing = fullMenuContainer.classList.contains('show');

            if (isShowing) {
                // Hide menu: remove the class to start transition, then hide after transition ends
                fullMenuContainer.classList.remove('show');
                toggleMenuBtn.classList.remove('active');
                toggleMenuBtn.setAttribute('aria-expanded', 'false');
                toggleMenuBtn.innerHTML = '<i class="fas fa-book-open"></i> View Full Menu <i class="fas fa-chevron-down menu-arrow"></i>';

                // After transition finishes, set display:none to remove from flow
                // Named transition end handler so it can be removed cleanly
                function onTransitionEnd(e) {
                    // only respond when the transition target is the container
                    if (e && e.target !== fullMenuContainer) return;
                    fullMenuContainer.style.display = 'none';
                    fullMenuContainer.removeEventListener('transitionend', onTransitionEnd);
                    clearTimeout(fallback);
                }

                // If no transition events fire within 700ms, fallback to hide
                let fallback = setTimeout(() => {
                    fullMenuContainer.style.display = 'none';
                    fullMenuContainer.removeEventListener('transitionend', onTransitionEnd);
                }, 700);

                // Ensure we don't add multiple identical listeners
                fullMenuContainer.removeEventListener('transitionend', onTransitionEnd);
                fullMenuContainer.addEventListener('transitionend', onTransitionEnd);

                // Optionally scroll back to the button
                setTimeout(() => {
                    toggleMenuBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 150);
            } else {
                // Show menu: ensure it's display:block so transitions can occur
                fullMenuContainer.style.display = 'block';
                // Force reflow so the browser registers the display change before adding the class
                // eslint-disable-next-line no-unused-expressions
                fullMenuContainer.offsetHeight;

                fullMenuContainer.classList.add('show');
                toggleMenuBtn.classList.add('active');
                toggleMenuBtn.setAttribute('aria-expanded', 'true');
                toggleMenuBtn.innerHTML = '<i class="fas fa-book"></i> Hide Menu <i class="fas fa-chevron-up menu-arrow"></i>';

                // Scroll to menu after it expands
                setTimeout(() => {
                    fullMenuContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 350);
            }
        });
    }
    
    // Menu Tab Switching (for the full menu)
    const menuTabs = document.querySelectorAll('.full-menu-container .menu-tab');
    const menuCategories = document.querySelectorAll('.full-menu-container .menu-category');
    
    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            menuTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Get the target menu
            const targetMenu = tab.getAttribute('data-menu');
            
            // Hide all menu categories
            menuCategories.forEach(category => {
                category.style.display = 'none';
            });
            
            // Show the selected menu category
            const selectedCategory = document.getElementById(targetMenu + '-menu');
            if (selectedCategory) {
                selectedCategory.style.display = 'flex';
                selectedCategory.style.flexWrap = 'wrap';
            }
        });
    });

    // Wine & Liquor Toggle (collapsible summary -> full menu)
    const toggleWineBtn = document.getElementById('toggleWineBtn');
    const wineFullContainer = document.getElementById('wineFullContainer');
    const wineSection = document.getElementById('wine');

    if (toggleWineBtn && wineFullContainer && wineSection) {
        // initialize aria state
        toggleWineBtn.setAttribute('aria-expanded', 'false');

        toggleWineBtn.addEventListener('click', () => {
            const isExpanded = wineSection.classList.contains('expanded');

            if (isExpanded) {
                // collapse
                wineSection.classList.remove('expanded');
                toggleWineBtn.setAttribute('aria-expanded', 'false');
                toggleWineBtn.textContent = 'View Full Wine & Liquor Menu';

                function onTransitionEnd(e) {
                    if (e && e.target !== wineFullContainer) return;
                    wineFullContainer.style.display = 'none';
                    wineFullContainer.removeEventListener('transitionend', onTransitionEnd);
                    clearTimeout(fallback);
                }

                let fallback = setTimeout(() => {
                    wineFullContainer.style.display = 'none';
                    wineFullContainer.removeEventListener('transitionend', onTransitionEnd);
                }, 700);

                wineFullContainer.removeEventListener('transitionend', onTransitionEnd);

        // Hero background slider (crossfade using two layers)
        (function setupHeroSlider(){
            const hero = document.querySelector('.hero-section');
            const layerA = document.querySelector('.hero-bg .layer-a');
            const layerB = document.querySelector('.hero-bg .layer-b');
            if (!hero || !layerA || !layerB) return;

            const images = [
                'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920',
                'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1920',
                'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1920',
                'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1920'
            ];

            let active = 'A';
            let index = 0;

            // set initial images
            layerA.style.backgroundImage = `url('${images[0]}')`;
            layerA.style.opacity = '1';
            layerB.style.opacity = '0';

            const swap = () => {
                index = (index + 1) % images.length;
                if (active === 'A') {
                    layerB.style.backgroundImage = `url('${images[index]}')`;
                    layerB.style.opacity = '1';
                    layerA.style.opacity = '0';
                    active = 'B';
                } else {
                    layerA.style.backgroundImage = `url('${images[index]}')`;
                    layerA.style.opacity = '1';
                    layerB.style.opacity = '0';
                    active = 'A';
                }
            };

            // change every 1s (user requested faster rotation)
            const intervalMs = 1000;
            const totalRunMs = 10000; // stop after 10 seconds

            const iv = setInterval(swap, intervalMs);

            // stop after totalRunMs
            setTimeout(() => {
                clearInterval(iv);
            }, totalRunMs);
        })();

        // VMV content is shown by default; read-more controls removed.
                wineFullContainer.addEventListener('transitionend', onTransitionEnd);

                // scroll back to the button for context
                setTimeout(() => {
                    toggleWineBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 120);
            } else {
                // expand
                wineFullContainer.style.display = 'block';
                // force reflow
                // eslint-disable-next-line no-unused-expressions
                wineFullContainer.offsetHeight;

                wineSection.classList.add('expanded');
                toggleWineBtn.setAttribute('aria-expanded', 'true');
                toggleWineBtn.textContent = 'Hide Wine & Liquor Menu';

                // scroll into view after expand animation begins
                setTimeout(() => {
                    wineFullContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 300);
            }
        });
    }
});
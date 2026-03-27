document.addEventListener('DOMContentLoaded', () => {
    
    // Scroll Reveal implementation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    };
    
    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Rotating Text Logic (Keeping existing if any)
    const words = document.querySelectorAll('.rotating-text .word');
    if (words.length > 0) {
        let currentIndex = 0;
        
        setInterval(() => {
            const currentWord = words[currentIndex];
            const nextIndex = (currentIndex + 1) % words.length;
            const nextWord = words[nextIndex];
            
            currentWord.classList.remove('active');
            currentWord.classList.add('out');
            
            nextWord.classList.remove('next', 'out');
            nextWord.classList.add('active');
            
            setTimeout(() => {
                currentWord.classList.remove('out');
                currentWord.classList.add('next');
            }, 500);
            
            currentIndex = nextIndex;
        }, 3000);
    }
    
    // Radar Popover Logic
    const popover = document.getElementById('radar-popover');
    const popoverTitle = document.getElementById('radar-popover-title');
    const popoverText = document.getElementById('radar-popover-text');
    const popoverClose = document.getElementById('radar-popover-close');
    const radarIcons = document.querySelectorAll('.radar-icon-item');

    radarIcons.forEach(icon => {
        icon.addEventListener('click', (e) => {
            const title = icon.querySelector('.radar-icon-label').textContent;
            const summary = icon.getAttribute('data-summary');
            
            popoverTitle.textContent = title;
            popoverText.textContent = summary;

            // Positioning Logic
            const iconRect = icon.getBoundingClientRect();
            const wrapper = document.querySelector('.radar-wrapper');
            const wrapperRect = wrapper.getBoundingClientRect();
            
            console.log('Icon clicked:', title);
            console.log('Icon Rect:', iconRect);
            console.log('Wrapper Rect:', wrapperRect);

            // Calculate center of icon relative to wrapper
            const left = (iconRect.left + iconRect.width / 2) - wrapperRect.left;
            const top = iconRect.top - wrapperRect.top;
            
            console.log('Calculated Position:', { left, top });

            popover.style.setProperty('left', `${left}px`, 'important');
            popover.style.setProperty('top', `${top}px`, 'important');
            
            popover.classList.add('active');
            
            // Prevent event from bubbling up to document
            e.stopPropagation();
        });
    });

    popoverClose.addEventListener('click', () => {
        popover.classList.remove('active');
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (popover.classList.contains('active') && !popover.contains(e.target)) {
            popover.classList.remove('active');
        }
    });
});

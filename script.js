document.addEventListener('DOMContentLoaded', () => {
    
    const reveals = document.querySelectorAll('.reveal');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Elemen muncul ketika 15% terlihat di layar
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Stop observing once revealed (optional, for one-time animation)
                // observer.unobserve(entry.target); 
            }
            // Optional: Remove 'active' class when out of view for re-triggering animation
            // else {
            //    entry.target.classList.remove('active');
            // }
        });
    }, observerOptions);

    reveals.forEach(element => {
        observer.observe(element);
    });
});

document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".reveal").forEach(el => {
        gsap.from(el, {
            opacity: 0,
            y: 50,
            duration: 0.5,
            scrollTrigger: {
                trigger: el,
                start: "top 80%",
            }
        });
    });

    gsap.from(".hero-texto", {
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: "power1.out",
        stagger: {
            amount: 0.6,
            from: "start"
        }
    });
    
});

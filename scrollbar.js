gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.create({
  start: "top top", // Trigger starting from the top of the page
  end: 99999,       // Always active
  onUpdate: (self) => {
    // self.direction === 1 means scrolling down; -1 means scrolling up
    if (self.direction === 1) {
      // Scroll down: move the header up out of the viewport (hide)
      gsap.to(".nav-container", { y: -80, duration: 0.3, ease: "power2.out" });
    } else {
      // Scroll up: move the header back to its original position (show)
      gsap.to(".nav-container", { y: 0, duration: 0.3, ease: "power2.out" });
    }
  }
});
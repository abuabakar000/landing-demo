// The Signal — Core Interactions
document.addEventListener('DOMContentLoaded', () => {

  // 1. Initialize Lenis Smooth Scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  // Connect Lenis to GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // 2. Custom Minimalist Cursor Follower
  const cursor = document.getElementById('customCursor');
  const follower = document.getElementById('customCursorFollower');

  if (cursor && follower) {
    const cursorX = gsap.quickTo(cursor, "x", { duration: 0.08, ease: "power3.out" });
    const cursorY = gsap.quickTo(cursor, "y", { duration: 0.08, ease: "power3.out" });
    const followerX = gsap.quickTo(follower, "x", { duration: 0.25, ease: "power3.out" });
    const followerY = gsap.quickTo(follower, "y", { duration: 0.25, ease: "power3.out" });

    window.addEventListener('mousemove', (e) => {
      cursorX(e.clientX);
      cursorY(e.clientY);
      followerX(e.clientX);
      followerY(e.clientY);
    });

    // Cursor hover animations for active elements
    const hoverables = document.querySelectorAll('svg, a, .logo-wrapper, .serif-bold, .btn-showcase, .browser-mockup, .btn-bloom, .bloom-visual-wrapper, .phone-mockup, .wave-wrapper-two');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        document.body.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('hovered');
      });
    });
  }

  // 3. Magnetic Hover Button Interaction
  const magneticElements = document.querySelectorAll('.magnetic');
  magneticElements.forEach(element => {
    element.addEventListener('mousemove', (e) => {
      const bound = element.getBoundingClientRect();
      const strength = parseFloat(element.getAttribute('data-strength')) || 15;
      
      const x = (e.clientX - bound.left - bound.width / 2) / (bound.width / 2) * strength;
      const y = (e.clientY - bound.top - bound.height / 2) / (bound.height / 2) * strength;

      gsap.to(element, {
        x: x,
        y: y,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    element.addEventListener('mouseleave', () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.4)"
      });
    });
  });

  // 4. Subtle Mouse Parallax Effect on the Wave Image
  const waveWrapper = document.querySelector('.wave-wrapper');
  const waveImage = document.querySelector('.wave-image');

  if (waveWrapper && waveImage) {
    window.addEventListener('mousemove', (e) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      const mouseX = (e.clientX / width) - 0.5;
      const mouseY = (e.clientY / height) - 0.5;

      gsap.to(waveImage, {
        x: mouseX * 25,
        y: mouseY * 15,
        duration: 0.8,
        ease: "power2.out"
      });
    });
  }

  // 5. GSAP Entry Reveal Timeline (Hero Section)
  const revealTL = gsap.timeline({ delay: 0.2 });

  revealTL.to('.wave-wrapper', {
    opacity: 1,
    scale: 1,
    duration: 1.6,
    ease: "power4.out"
  });

  revealTL.to('.logo-wrapper', {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out"
  }, "-=1.2");

  revealTL.to('.headline', {
    opacity: 1,
    y: 0,
    duration: 1.2,
    ease: "power4.out"
  }, "-=1.0");

  // 6. Scroll Trigger Animations for Showcase Sections
  const showcaseSections = document.querySelectorAll('.product-showcase-section');
  showcaseSections.forEach(section => {
    const title = section.querySelector('.product-title');
    const desc = section.querySelector('.product-description');
    const actions = section.querySelector('.product-actions');
    const mockup = section.querySelector('.browser-mockup, .phone-mockup');

    gsap.from(title, {
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        toggleActions: "play none none none"
      },
      y: 50,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    });

    gsap.from(desc, {
      scrollTrigger: {
        trigger: section,
        start: "top 82%",
        toggleActions: "play none none none"
      },
      y: 40,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    });

    gsap.from(actions, {
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        toggleActions: "play none none none"
      },
      y: 35,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });

    gsap.from(mockup, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      y: 90,
      opacity: 0,
      scale: 0.96,
      duration: 1.4,
      ease: "power4.out"
    });
  });

  // 7. Scroll Trigger Animations for Bloom Sections
  const bloomSections = document.querySelectorAll('.bloom-section');
  bloomSections.forEach(section => {
    const title = section.querySelector('.bloom-title');
    const desc = section.querySelector('.bloom-desc');
    const actions = section.querySelector('.bloom-actions');
    const visual = section.querySelector('.bloom-visual-wrapper');

    gsap.from(title, {
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        toggleActions: "play none none none"
      },
      y: 50,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    });

    gsap.from(desc, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      y: 40,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    });

    gsap.from(actions, {
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        toggleActions: "play none none none"
      },
      y: 30,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });

    gsap.from(visual, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      y: 80,
      opacity: 0,
      scale: 0.98,
      duration: 1.4,
      ease: "power4.out"
    });
  });

  // 8. Subtle Mouse Parallax Effect on the Spiral Image (Section 4)
  const waveWrapperTwo = document.querySelector('.wave-wrapper-two');
  const waveImageTwo = waveWrapperTwo ? waveWrapperTwo.querySelector('.wave-image') : null;

  if (waveWrapperTwo && waveImageTwo) {
    window.addEventListener('mousemove', (e) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      const mouseX = (e.clientX / width) - 0.5;
      const mouseY = (e.clientY / height) - 0.5;

      gsap.to(waveImageTwo, {
        x: -mouseX * 25,
        y: -mouseY * 15,
        duration: 0.8,
        ease: "power2.out"
      });
    });
  }

  // 9. Scroll Trigger Animations for Split Section Two (Section 4)
  gsap.to('.wave-wrapper-two', {
    scrollTrigger: {
      trigger: '.split-section-two',
      start: "top 80%",
      toggleActions: "play none none none"
    },
    opacity: 1,
    scale: 1,
    duration: 1.6,
    ease: "power4.out"
  });

  gsap.to('.headline-two', {
    scrollTrigger: {
      trigger: '.split-section-two',
      start: "top 75%",
      toggleActions: "play none none none"
    },
    opacity: 1,
    y: 0,
    duration: 1.2,
    ease: "power4.out"
  });

});

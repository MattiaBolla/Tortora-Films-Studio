gsap.registerPlugin(ScrollTrigger);

/* MOBILE MENU */
/* MOBILE MENU */
/* MOBILE MENU */

const menuBtn = document.querySelector("#menu-btn");
const mobileMenu = document.querySelector("#mobile-menu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}


/* ANIMAZIONE MENU */
/* ANIMAZIONE MENU */
/* ANIMAZIONE MENU */

const nav = document.querySelector(".glass-nav");

if (nav) {
  const navOriginalHeight = window.innerWidth <= 1024 ? 100 : 137;

  gsap.set(nav, {
    height: navOriginalHeight,
    backgroundColor: "rgba(201, 192, 190, 0.08)",
    borderColor: "rgba(255, 255, 255, 0.24)"
  });

  ScrollTrigger.create({
    start: 600,
    end: "max",

    onEnter: () => {
      gsap.to(nav, {
        height: window.innerWidth <= 1024 ? 90 : 105,
        backgroundColor: "#A0938B",
        borderColor: "rgba(255, 255, 255, 0)",
        duration: 0.35,
        ease: "power2.out"
      });
    },

    onLeaveBack: () => {
      gsap.to(nav, {
        height: window.innerWidth <= 1024 ? 100 : 137,
        backgroundColor: "rgba(201, 192, 190, 0.08)",
        borderColor: "rgba(255, 255, 255, 0.24)",
        duration: 0.35,
        ease: "power2.out"
      });
    }
  });
}

/* ANIMAZIONE HOME */
/* ANIMAZIONE HOME */
/* ANIMAZIONE HOME */
/* ANIMAZIONE HOME */


//HEADER


if (document.querySelector(".standard-header")) {
  gsap.from(".standard-header img", {
    scale: 1.12,
    opacity: 0,
    duration: 1.4,
    ease: "power3.out"
  });

  gsap.from(".standard-header h1", {
    y: -60,
    opacity: 0,
    duration: 1.1,
    delay:0.3,
  });
}

if (document.querySelector(".about-section")) {
  gsap.from(".about-section img", {
    scale: 1.1,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".about-section img",
      start: "top 80%",
    }
  });

  gsap.from(".about-section h2", {
    y: -60,
    opacity: 0,
    duration: 1.4,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".about-section h2",
      start: "top 80%",
    }
  });

  gsap.from(".about-section p", {
    y: -60,
    opacity: 0,
    duration: 1.4,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".about-section p",
      start: "top 80%",
    }
  });
gsap.from(".about-section button", {
  y: -30,
  opacity: 0,
  duration: 1.4,
  stagger: 0.12,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".standard-btn",
    start: "top 85%",
  }
});
}

// ANIMAZIONE DIVISORE
if (document.querySelector(".divisore")) {
  const divisore = document.querySelector(".divisore");
  const leftLine = document.querySelector(".divisore > div:first-child");
  const logo = document.querySelector(".divisore img");
  const rightLine = document.querySelector(".divisore > div:last-child");

  gsap.set(leftLine, {
    scaleX: 0,
    transformOrigin: "right center"
  });

  gsap.set(rightLine, {
    scaleX: 0,
    transformOrigin: "left center"
  });

  gsap.set(logo, {
    scale: 0,
    rotate: -45,
    opacity: 0,
    transformOrigin: "center center"
  });

  const divisoreTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: divisore,
      start: "top 80%",
      
    }
  });

  divisoreTimeline
    .to(logo, {
      scale: 1,
      rotate: 0,
      opacity: 1,
      duration: 0.8,
      ease: "back.out(1.8)"
    })
    .to(leftLine, {
      scaleX: 1,
      duration: 0.9,
      ease: "power3.out"
    }, "-=0.35")
    .to(rightLine, {
      scaleX: 1,
      duration: 0.9,
      ease: "power3.out"
    }, "<");
}


if (document.querySelector(".video-animation")) {
  const videoCards = gsap.utils.toArray(".video-animation .weddings-card");

  videoCards.forEach((card) => {
    const img = card.querySelector(".weddings-img");

    gsap.from(card, {
      y: 70,
      opacity: 0,
      scale: 0.96,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        
      }
    });

    gsap.from(img, {
      scale: 1.12,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        
      }
    });
  });
}


if (document.querySelector(".services-section")) {
  gsap.from(".services-section h2", {
    y: -60,
    opacity: 0,
    duration: 1.4,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".services-section h2",
      start: "top 80%",
    }
  });
  gsap.from(".services-section .card", {
    y: -60,
    opacity: 0,
    duration: 1.4,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".card",
      start: "top 80%",
    }
  });
}

//DIV// 
if (document.querySelector(".div-animazione")) {
  gsap.from(".div-animazione", {
    scaleX: 0,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    transformOrigin: "center center",
    scrollTrigger: {
      trigger: ".div-animazione",
      start: "top 85%",
    }
  });
}

//JOURNAL//
// ANIMAZIONE JOURNAL SEMPLICE
if (document.querySelector(".journal-item")) {
  gsap.utils.toArray(".journal-item").forEach((item) => {
    gsap.from(item, {
      y: 50,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 85%"
      }
    });
  });
}


// DESTINATION WEDDING" //
// DESTINATION WEDDING" //
// DESTINATION WEDDING" //
// DESTINATION WEDDING" //

// ANIMAZIONE PARAGRAFO
if (document.querySelector(".paragrafo")) {
  gsap.from(".paragrafo h2", {
    x: -60,
    opacity: 0,
    duration: 1.1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".paragrafo",
      start: "top 80%",
      
    }
  });

  gsap.from(".paragrafo p, .paragrafo .standard-btn", {
    x: 60,
    opacity: 0,
    duration: 1.1,
    stagger: 0.18,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".paragrafo",
      start: "top 80%",
      
    }
  });
}

// SEZONE BOX //
if (document.querySelector(".box-section")) {
  gsap.from(".box-section h2", {
    y: -60,
    opacity: 0,
    duration: 1.1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".box-section",
      start: "top 50%",
      
    }
  });

  gsap.from(".box-section p", {
    y: 60,
    opacity: 0,
    duration: 1.1,
    stagger: 0.18,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".box-section",
      start: "top 50%",
      
    }
  });

if (document.querySelector(".button-animation")) {
  gsap.from(".button-animation", {
    y: 35,
    opacity: 0,
    duration: 0.5,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".button-animation",
      start: "top 80%",
    }
  });
}
}

if (document.querySelector(".box-inner")) {
  gsap.fromTo(".box-inner",
    {
      scale: 0.92
    },
    {
      scale: 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".box-section",
        start: "top 85%",
        end: "top 0%",
        scrub: true,
        
      }
    }
  );
}

// 5 W //
if (document.querySelector(".ww-item")) {
  gsap.from(".ww-item", {
    x: -70,
    opacity: 0,
    duration: 1,
    stagger: 0.18,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".ww-item",
      start: "top 80%",
      
    }
  });
}

if (document.querySelector(".left-text")) {
  gsap.from(".left-text", {
    x: -70,
    opacity: 0,
    duration: 1,
    stagger: 0.18,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".left-text",
      start: "top 60%",
      
    }
  });
}

// ANIMAZIONE DIVISORE VERTICALE
if (document.querySelector(".vertical-divisore")) {
  const verticalDivisore = document.querySelector(".vertical-divisore");
  const topLine = document.querySelector(".vertical-line-top");
  const bottomLine = document.querySelector(".vertical-line-bottom");
  const logo = document.querySelector(".vertical-logo");

  gsap.set(topLine, {
    scaleY: 0,
    transformOrigin: "bottom center"
  });

  gsap.set(bottomLine, {
    scaleY: 0,
    transformOrigin: "top center"
  });

  gsap.set(logo, {
    scale: 0,
    rotate: -45,
    opacity: 0,
    transformOrigin: "center center"
  });

  const verticalTl = gsap.timeline({
    scrollTrigger: {
      trigger: verticalDivisore,
      start: "top 75%",
      
    }
  });

  verticalTl
    .to(logo, {
      scale: 1,
      rotate: 0,
      opacity: 0.6,
      duration: 0.8,
      ease: "back.out(1.8)"
    })
    .to(topLine, {
      scaleY: 1,
      duration: 0.9,
      ease: "power3.out"
    }, "-=0.35")
    .to(bottomLine, {
      scaleY: 1,
      duration: 0.9,
      ease: "power3.out"
    }, "<");
}

if (document.querySelector(".bottom-line-animation")) {
  gsap.from(".bottom-line-animation", {
    scaleX: 0,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    transformOrigin: "center center",
    scrollTrigger: {
      trigger: ".bottom-line-animation",
      start: "top 85%",
      
    }
  });
}

// ANIMAZIONE TOP LOCATIONS
if (document.querySelector(".top-locations-w")) {
  gsap.from(".top-locations-w h2", {
    y: -50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".top-locations-w",
      start: "top 80%",
      
    }
  });

  gsap.from(".top-locations-w p", {
    y: 50,
    opacity: 0,
    duration: 1.1,
    delay: 0.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".top-locations-w",
      start: "top 80%",
      
    }
  });
}

// ALL FILMS //

// ANIMAZIONE SEZIONE FILMS
if (document.querySelector(".films-section")) {
  gsap.from(".films-section h2", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".films-section",
      start: "top 80%",
      
    }
  });

  gsap.from(".films-section .film-img", {
    y: 70,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".films-section .grid",
      start: "top 80%",
      
    }
  });

  gsap.from(".films-section .standard-btn", {
    y: 35,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".films-section .standard-btn",
      start: "top 90%",
    }
  });
}

//LOVE STORIES//
//LOVE STORIES//
//LOVE STORIES//
//LOVE STORIES//

if (document.querySelector(".video-card")) {
  gsap.from(".video-card", {
    y: 70,
    opacity: 0,
    duration: 1,
    stagger: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".video-card",
      start: "top 80%",
    }
  });
}

//SPECIAL DESTINATION//
//SPECIAL DESTINATION//
//SPECIAL DESTINATION//
//SPECIAL DESTINATION//

if (document.querySelector(".destination-section1")) {
  gsap.from(".destination-section h2", {
    x: -50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section1",
      start: "top 80%",
    }
  });

  gsap.from(".destination-section1 p", {
    x: -50,
    opacity: 0,
    duration: 1.1,
    delay: 0.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section1",
      start: "top 80%",
    }
  });

  gsap.from(".destination-section1 .standard-btn", {
    x: -50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section1 .standard-btn",
      start: "top 80%",
    }
  });

  gsap.from(".destination-section1 img", {
    x: 50,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section1 img",
      start: "top 80%",
    }
  });
}

// ITEM 2 //

if (document.querySelector(".destination-section2")) {
  gsap.from(".destination-section2 h2", {
    x: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section2",
      start: "top 80%",
    }
  });

  gsap.from(".destination-section2 p", {
    x: 50,
    opacity: 0,
    duration: 1.1,
    delay: 0.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section2",
      start: "top 80%",
    }
  });

  gsap.from(".destination-section2 .standard-btn", {
    x: 50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section2 .standard-btn",
      start: "top 80%",
    }
  });

  gsap.from(".destination-section2 img", {
    x: -50,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section2 img",
      start: "top 80%",
    }
  });
}

// ITEM 3 //

if (document.querySelector(".destination-section3")) {
  gsap.from(".destination-section3 h2", {
    x: -50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section3",
      start: "top 80%",
    }
  }); 

  gsap.from(".destination-section3 p", {
    x: -50,
    opacity: 0,
    duration: 1.1,
    delay: 0.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section3",
      start: "top 80%",
    }
  });

  gsap.from(".destination-section3 .standard-btn", {
    x: -50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section3 .standard-btn",
      start: "top 80%",
    }
  });

  gsap.from(".destination-section3 img", {
    x: 50,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".destination-section3 img",
      start: "top 80%",
    }
  });
}


// JOURNAL //
// JOURNAL //
// JOURNAL //
// JOURNAL //

if (document.querySelector(".journal-card")) {
  gsap.from(".journal-card", {
    y: 70,
    opacity: 0,
    duration: 1,
    stagger: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".journal-card",
      start: "top 80%",
    }
  });
}

if (document.querySelector(".journal-card2")) {
  gsap.from(".journal-card2", {
    y: 70,
    opacity: 0,
    duration: 1,
    stagger: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".journal-card2",
      start: "top 80%",
    }
  });
}

if (document.querySelector(".journal-card3")) {
  gsap.from(".journal-card3", {
    y: 70,
    opacity: 0,
    duration: 1,
    stagger: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".journal-card3",
      start: "top 80%",
    }
  });
}

//COLONNA DESTRA//

if (document.querySelector(".subtitles")) {
  gsap.from(".subtitles", {
    y: 30,
    opacity: 0,
    duration: 0.75,
    stagger: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".subtitles",
      start: "top 80%",
    }
  });
}

if (document.querySelector(".categories")) {
  gsap.from(".categories", {
    y: 30,
    opacity: 0,
    duration: 0.75,
    stagger: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".categories",
      start: "top 90%",
    }
  });
}

if (document.querySelector(".text-dreamers")) {
  gsap.from(".text-dreamers", {
    y: 30,
    opacity: 0,
    duration: 0.75,
    stagger: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".text-dreamers",
      start: "top 80%",
    }
  });
}

if (document.querySelector(".icons-journal")) {
  gsap.from(".icons-journal", {
    y: 30,
    opacity: 0,
    duration: 0.75,
    stagger: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".icons-journal",
      start: "top 90%",
    }
  });
}

if (document.querySelector(".popular-posts")) {
  gsap.from(".popular-posts", {
    y: 30,
    opacity: 0,
    duration: 0.75,
    stagger: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".popular-posts",
      start: "top 80%",
    }
  });
}

if (document.querySelector(".tags")) {
  gsap.from(".tags", {
    y: 30,
    opacity: 0,
    duration: 0.75,
    stagger: 0.25,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".tags",
      start: "top 80%",
    }
  });
}


// LET'S CONNECT //

if (document.querySelector(".form-section")) {
  const formFields = gsap.utils.toArray(".form-section .border-b, .form-section label, .form-section button");

  formFields.forEach((field) => {
    gsap.from(field, {
      y: 35,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: field,
        start: "top 85%",
      }
    });
  });
}













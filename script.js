gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

/* SCROLL SUAVE*/
 ScrollSmoother.create({
    smooth: 1.5,
    effects: true,
  });

function animacoesPagina() {
  /* ANIMACOES DE ENTRADA */
  gsap.from(".hero", {
    opacity: 0,
    duration: 1,
  });

  gsap.from("picture:nth-child(1)", {
    y: -60,
    duration: 1,
  });

  gsap.from("picture:nth-child(2)", {
    y: 60,
    duration: 1,
  });

  gsap.from(".cards", {
    opacity: 0,
    filter: "blur(20px)",
    stagger: 0.5,
    scrollTrigger: {
      trigger: ".card",
      start: "0% 80%",
      end: "100% 50%",
      scrub: true,
    },
  });

  gsap.from(".secaoObrigado ul li", {
    opacity: 0,
    x: 40,
    filter: "blur(10px)",
    stagger: 0.1,
    scrollTrigger: {
      trigger: ".secaoObrigado ul",
      start: "0% 80%",
      end: "100% 50%",
      scrub: true,
    },
  });

  gsap.from("footer", {
    y: -"-30%",
    imediinmediateRanger: false,
    scrollTrigger: {
      trigger: "footer",
      scrub: true,
      invalidateOnRefresh: true,
      end: "100% 100%",
    },
  });

  const textoSplite = document.querySelectorAll(".textSplit");

  textoSplite.forEach((element) => {
    const split = SplitText.create(element, {
      type: "words,chars, lines",
      mask: "lines",
    });

    gsap.from(split.chars, {
      y: 30,
      opacity: 0,
      duration: 0.5,
      stagger: 0.05,
      scrollTrigger: {
        trigger: element,
      },
    });
  });
}

const tl = gsap.timeline({
  onComplete: () => {
     animacoesPagina()
    gsap.to("#preloader", {
      opacity: 0,
      display: "none",
    });
  },
});

tl.to("#preloader path", {
  strokeDashoffset: 0,
  duration: 1.4,
});

tl.to("#preloader path", {
  duration: 1,
  strokeDashoffset: 0,
  fill: "rgb(168, 19, 19)",
});



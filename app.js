window.addEventListener("load", () => {
  window.scrollTo(0, 0);

  const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  nav.classList.toggle("active");
});

  let mm = gsap.matchMedia();

  // スマホ
  mm.add("(max-width: 768px)", () => {
    const tl = gsap.timeline();
    tl.fromTo(".text",
      { y:"20vh", opacity:0, scale:1 },
      { y:0, opacity:1, scale:1.5, duration:1, ease:"bounce.out" }
    )
    .to(".text",
      { y:-200, scale:2, duration:1, ease:"power1.inOut" }
    )
    .to(".img-wrap",
      { y:"-10vh", scale:1.5, duration:1, ease:"power1.inOut" },
      "-=1"
    );
  });

  // タブレット
  mm.add("(min-width: 769px) and (max-width: 1024px)", () => {
    const tl = gsap.timeline();
    tl.fromTo(".text",
      { y:"20vh", opacity:0, scale:1 },
      { y:0, opacity:1, scale:2.5, duration:1, ease:"bounce.out" }
    )
    .to(".text",
      { x:"-5vw", y:"-30vh", scale:3, duration:1, ease:"power1.inOut" }
    )
    .to(".img-wrap",
      { x:100, y:120, scale:1.3, duration:1, ease:"power1.inOut" },
      "-=1"
    );
  });

  // PC
  mm.add("(min-width: 1025px)", () => {
    const tl = gsap.timeline();
    tl.fromTo(".text",
      { y:"20vh", opacity:0, scale:1 },
      { y:0, opacity:1, scale:3, duration:1, ease:"bounce.out" }
    )
    .to(".text",
      { x:"-5vw", y:"-30vh", scale:4, duration:1, ease:"power1.inOut" }
    )
    .to(".img-wrap",
      { x:200, y:160, scale:1.5, duration:1, ease:"power1.inOut" },
      "-=1"
    );
  });

});
const items = gsap.utils.toArray(".staged-reveal")
const tl1 = gsap.timeline({
  scrollTrigger:{
    trigger:".stagedReveal",
    start:"top top",
    pin:true,
    scrub:1,
    end:"400%"
  }
})

items.forEach(element => {
  tl1.to(element,{
    y:"-50%",
    duration:1
  })
  tl1.to(element,{
    scale:0.5,
    duration:1
  })
});

// 文字をspanで囲む関数
function splitText(element) {
  const text = element.textContent;
  element.textContent = "";
  const chars = text.split("");
  chars.forEach(char => {
    const span = document.createElement("span");
    span.textContent = char;
    span.classList.add("char");
    element.appendChild(span);
  });
  return element.querySelectorAll(".char");
}

let mm = gsap.matchMedia();

mm.add("(min-width: 769px)", () => {
  // PC向けアニメーション
  const tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".de",
      start: "top top",
      end: "150%",
      pin: true,
      scrub: 1,
    },
  });

  tl2.fromTo(".text-animation h1 span",
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1, color: "aqua", delay: 0.5, stagger: 0.1 }
  )
  .fromTo(".img1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 2 })
  .fromTo(".img2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 2 })
  .fromTo(".img3", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 2 });
});


mm.add("(max-width: 768px)", () => {
  // スマホ向けアニメーション
  const tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".de",
      start: "top top",
      end: "300%",
      pin: true,
      scrub: 1,
    },
  });

  tl2.fromTo(".text-animation h1 span",
    { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1, duration: 1, color: "pink", delay: 0.2, stagger: 0.15 }
  )
  .fromTo(".img1", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 2 }) .to(".img1", {opacity:0, duration:2})
  .fromTo(".img2", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 2 }) .to(".img2", {opacity:0, duration:2})
  .fromTo(".img3", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 2 }) .to(".img3", {opacity:0, duration:2})
});



const tl3 = gsap.timeline({
  scrollTrigger:{
      trigger:".hero",
      start:"top top",
      end:"300%",
      pin:true,
      scrub:1,
    },
})

  tl3.fromTo(".text-line h1 span",
  {
    y:50
  },
  {
    duration:1,
    stagger:0.1,
    y:0
  }
)
tl3.to(".hero2",
  {
    x:"-90vw",
    duration:1
})
tl3.fromTo(".hero2 .text1",{
  opacity:0,
  filter:"blur(10px)"
},
{
  opacity:1,
  filter:"blur(0px)",
  ease:"power1.inOut",
  duration:2
})

tl3.fromTo(".hero2 .text2",{
  opacity:0,
  filter:"blur(10px)"
},
{
  opacity:1,
  filter:"blur(0px)" ,
  duration:2
})
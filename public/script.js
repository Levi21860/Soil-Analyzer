function enterAnimation(link, e, index) {
  link.tl.tweenFromTo(0, "midway");
}


function leaveAnimation(link, e) {
  link.tl.play();
}


let workLinkUnderlineAnimEnter;
let workLinkUnderlineAnimLeave;


let workLinks = document.querySelectorAll(".nav-links a");

workLinks.forEach((link, index, value) => {
  
  let underline = link.querySelector(".underline");
  link.tl = gsap.timeline({paused: true});
  
  link.tl.fromTo(underline, {
    width: "0%",
    left: "0%",
  }, {
    width: "100%",
    duration: 1, 
  });
  
  link.tl.add("midway");
  
  link.tl.fromTo(underline, {
    width: "100%",
    left: "0%",
  }, {
    width: "0%",
    left: "100%",
    duration: 1, 
    immediateRender: false
  });

  link.addEventListener("mouseenter", (e) => {
    enterAnimation(link, e, index);
  });


  link.addEventListener("mouseleave", (e) => {
    leaveAnimation(link, e);
  });

});
gsap.from(".main-heading p",{
    opacity:0,
    y:40,
    duration:1
});
gsap.from(".main-subheading p",{
    opacity:0,
    y:20,
    delay:1.2,
    duration:0.5
});
gsap.from(".about-1 .text-1 h2",{
    opacity:0,
    y:20,
    duration:0.4,
    scrollTrigger:{
        trigger:".about-1",
        scroller: "body",
        
        start:"top 80%"

    }
});
gsap.from(".about-1 .text-1 h3",{
    opacity:0,
    y:20,
    delay:0.4,
    duration:0.4,
    scrollTrigger:{
        trigger:".about-1",
        scroller: "body",
        
        start:"top 80%"

    }
});
gsap.from(".about-2 .text-2 h2",{
    opacity:0,
    y:20,
    duration:0.4,
    scrollTrigger:{
        trigger:".about-2",
        scroller: "body",
        
        start:"top 80%"

    }
});
gsap.from(".about-2 .text-2 h3",{
    opacity:0,
    y:20,
    delay:0.4,
    duration:0.4,
    scrollTrigger:{
        trigger:".about-2",
        scroller: "body",
        
        start:"top 80%"

    }
});
gsap.from(".about-3 .text-3 h2",{
    opacity:0,
    y:20,
    duration:0.4,
    scrollTrigger:{
        trigger:".about-3",
        scroller: "body",
        
        start:"top 80%"

    }
});
gsap.from(".about-3 .text-3 h3",{
    opacity:0,
    y:20,
    delay:0.4,
    duration:0.4,
    scrollTrigger:{
        trigger:".about-3",
        scroller: "body",
        
        start:"top 80%"

    }
});
gsap.to(".b1", {
  opacity: 1,
  y: 0,
  duration: 0.6,
  scrollTrigger: {
    trigger: ".b1",
    start: "top 90%",
    toggleActions: "play reverse play reverse",
    
  }
});
gsap.to(".b2", {
  opacity: 1,
  y: 0,
  duration: 0.6,
  scrollTrigger: {
    trigger: ".b2",
    start: "top 80%",
    toggleActions: "play reverse play reverse",
    
  }
});
gsap.to(".b3", {
  opacity: 1,
  y: 0,
  duration: 0.6,
  scrollTrigger: {
    trigger: ".b3",
    start: "top 70%",
    toggleActions: "play reverse play reverse",
    
  }
});


let boxes = document.querySelectorAll(".box");
boxes.forEach((box) => {
  box.addEventListener("mouseenter", () => {
    gsap.to(box, {
      scale: 1.2,
      duration: 0.3,
      ease: "power2.out"
    });
  });

  box.addEventListener("mouseleave", () => {
    gsap.to(box, {
      scale: 1.0,
      duration: 0.3,
      ease: "power2.inOut"
    });
  });
});
const items = document.querySelectorAll(".accordion button");

function toggleAccordion() {
  const itemToggle = this.getAttribute('aria-expanded');
  
  for (i = 0; i < items.length; i++) {
    items[i].setAttribute('aria-expanded', 'false');
  }
  
  if (itemToggle == 'false') {
    this.setAttribute('aria-expanded', 'true');
  }
}

items.forEach(item => item.addEventListener('click', toggleAccordion));


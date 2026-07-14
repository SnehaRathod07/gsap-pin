gsap.to('.container .box1', {
    rotate: 360,
    x: -500,
    opacity: 0.1,
    scrollTrigger: {
        trigger: '.container .box1',
        scroller: 'body',
        scrub: 1,
        start: 'top 30%',
        end: '+=750px',
        pin: true,
    }
})

gsap.to('.container .box2', {
    rotate: 360,
    scale: 1.5,
    scrollTrigger: {
        trigger: '.container .box2',
        scroller: 'body',
        scrub: 1,
        start: 'top 30%',
        end: '+=750px',
        pin: true,
    }
})

gsap.to('.container .box3', {
    rotate: 360,
    x: 500,
    opacity: 0.1,
    scrollTrigger: {
        trigger: '.container .box3',
        scroller: 'body',
        scrub: 1,
        start: 'top 30%',
        end: '+=750px',
        pin: true,
    }
})

gsap.to('.container2 .box4', {
    x: 500,
    scrollTrigger: {
        trigger: '.container2 .box4',
        scroller: 'body',
        scrub: 1,
        start: 'top 30%',
        end: '+=800px',
        pin: true,
    }
})

gsap.to('.container2 .box5', {
    rotate: 180,
    duration: 2, 
    scrollTrigger: {
        trigger: '.container2 .box5',
        scroller: 'body',
        scrub: 1,
        start: 'top 30%',
        end: '+=800px',
        pin: true,
    }
})

gsap.to('.container2 .box6', {
    x: -500,
    scrollTrigger: {
        trigger: '.container2 .box6',
        scroller: 'body',
        scrub: 1,
        start: 'top 30%',
        end: '+=800px',
        pin: true,
    }
})
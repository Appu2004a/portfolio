// 1. INTERACTIVE SPIDER NETWORK CANVAS ALGORITHM
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');

  let width, height, particles;
  
  // Track mouse position
  let mouse = {
      x: null,
      y: null,
      radius: 150 // Connection distance for the mouse
  };

  window.addEventListener('mousemove', function(event) {
      mouse.x = event.x;
      mouse.y = event.y;
  });

  // Remove mouse position when leaving window
  window.addEventListener('mouseout', function() {
      mouse.x = null;
      mouse.y = null;
  });

  class Particle {
      constructor() {
          this.x = Math.random() * width;
          this.y = Math.random() * height;
          this.vx = (Math.random() - 0.5) * 1.2; // Speed
          this.vy = (Math.random() - 0.5) * 1.2;
          this.radius = Math.random() * 2 + 1; // Node size
      }
      
      update() {
          this.x += this.vx;
          this.y += this.vy;
          
          // Bounce off edges smoothly
          if (this.x < 0 || this.x > width) this.vx = -this.vx;
          if (this.y < 0 || this.y > height) this.vy = -this.vy;
      }
      
      draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 212, 255, 0.8)'; // Cyan nodes
          ctx.fill();
      }
  }

  function initCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = [];
      
      // Calculate amount of particles based on screen size
      let numParticles = (width * height) / 9000;
      
      for (let i = 0; i < numParticles; i++) {
          particles.push(new Particle());
      }
  }

  function animateCanvas() {
      requestAnimationFrame(animateCanvas);
      ctx.clearRect(0, 0, width, height);
      
      for (let i = 0; i < particles.length; i++) {
          particles[i].update();
          particles[i].draw();
          
          // Connect particles to each other
          for (let j = i; j < particles.length; j++) {
              let dx = particles[i].x - particles[j].x;
              let dy = particles[i].y - particles[j].y;
              let distance = Math.sqrt(dx * dx + dy * dy);
              
              if (distance < 100) {
                  ctx.beginPath();
                  ctx.strokeStyle = `rgba(0, 212, 255, ${1 - distance/100})`; // Fading Cyan lines
                  ctx.lineWidth = 0.5;
                  ctx.moveTo(particles[i].x, particles[i].y);
                  ctx.lineTo(particles[j].x, particles[j].y);
                  ctx.stroke();
              }
          }
          
          // Connect particles to mouse pointer
          if (mouse.x != null && mouse.y != null) {
              let dx = particles[i].x - mouse.x;
              let dy = particles[i].y - mouse.y;
              let distance = Math.sqrt(dx * dx + dy * dy);
              
              if (distance < mouse.radius) {
                  ctx.beginPath();
                  // Violet connecting lines to the mouse to match the brand
                  ctx.strokeStyle = `rgba(157, 92, 245, ${1 - distance/mouse.radius})`; 
                  ctx.lineWidth = 1;
                  ctx.moveTo(particles[i].x, particles[i].y);
                  ctx.lineTo(mouse.x, mouse.y);
                  ctx.stroke();
              }
          }
      }
  }

  window.addEventListener('resize', initCanvas);
  initCanvas();
  animateCanvas();

  // 2. Typewriter Effect
  const roles = [
    "Electronics & Comm. Engineer.",
    "Content Creator.",
    "Embedded Systems Enthusiast.",
    "Assistant System Engineer."
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typewriterElement = document.getElementById('typewriter');

  function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 30 : 60;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = 2000; 
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400; 
    }

    setTimeout(typeEffect, speed);
  }
  setTimeout(typeEffect, 1000);

  // 3. Live IST Clock
  function updateClock() {
    const clockEl = document.getElementById('clock');
    const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    const timeString = new Intl.DateTimeFormat('en-US', options).format(new Date());
    clockEl.textContent = timeString + ' IST';
  }
  setInterval(updateClock, 1000);
  updateClock();

  // 4. Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    reveals.forEach(reveal => {
      const revealTop = reveal.getBoundingClientRect().top;
      if (revealTop < windowHeight - 80) {
        reveal.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); 

  // 5. Hamburger Menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
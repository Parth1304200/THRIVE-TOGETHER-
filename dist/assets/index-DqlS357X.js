(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function a(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=a(n);fetch(n.href,s)}})();function d(){const e=document.createElement("header");e.classList.add("header"),e.innerHTML=`
    <div class="container header-container">
      <a href="/" class="logo">
        <img src="/src/assets/images/logo.jpg" alt="Logo" class="header-logo">
        Thrive Together
      </a>
      <button class="mobile-menu-btn" aria-label="Toggle navigation">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </button>
      <nav class="nav-menu">
        <ul>
          <li><a href="/" class="nav-link">Home</a></li>
          <li><a href="/about" class="nav-link">About Us</a></li>
          <li><a href="/founder" class="nav-link">Founder</a></li>
          <li><a href="/departments" class="nav-link">Departments</a></li>
          <li><a href="/programs" class="nav-link">Programs</a></li>
          <li><a href="/gallery" class="nav-link">Gallery</a></li>
          <li><a href="/get-involved" class="nav-link">Get Involved</a></li>
          <li><a href="/contact" class="nav-link btn-link">Contact Us</a></li>
        </ul>
      </nav>
    </div>
  `;const t=e.querySelector(".mobile-menu-btn"),a=e.querySelector(".nav-menu");return t.addEventListener("click",()=>{t.classList.toggle("active"),a.classList.toggle("active")}),e}function p(){const e=document.createElement("footer");return e.classList.add("footer"),e.innerHTML=`
    <div class="container footer-container">
      <div class="footer-col">
        <h3>Thrive Together</h3>
        <p>Empowering communities and fostering growth for a better tomorrow.</p>
      </div>
      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="/about">About Us</a></li>
          <li><a href="/programs">Programs</a></li>
          <li><a href="/get-involved">Volunteer</a></li>
          <li><a href="/donate">Donate</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <p>Email: contact@thrivetogether.org</p>
        <p>Phone: +1 234 567 890</p>
        <div class="social-links">
          <a href="#">FB</a>
          <a href="#">IG</a>
          <a href="#">TW</a>
          <a href="#">LI</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${new Date().getFullYear()} Thrive Together. All rights reserved.</p>
    </div>
  `,e}function c(){const e=document.createElement("div");return e.classList.add("home-page"),e.innerHTML=`
    <!-- Hero Section -->
    <section class="hero">
      <div class="container hero-content text-center">
        <h1>Empowering Communities, <br> Transforming Lives</h1>
        <p>Join us in our mission to create sustainable change and equal opportunities for everyone.</p>
        <div class="hero-buttons">
          <a href="/get-involved" class="btn" data-link>Get Involved</a>
          <a href="/programs" class="btn" data-link>Our Programs</a>
        </div>
      </div>
    </section>

    <!-- Highlights / Mission Preview -->
    <section class="section highlights">
      <div class="container">
        <h2 class="text-center section-title">How We Make an Impact</h2>
        <div class="grid-3">
          <div class="card">
            <h3>Research</h3>
            <p>Data-driven insights to solve real-world problems.</p>
          </div>
          <div class="card">
            <h3>Community</h3>
            <p>Building strong networks of support and collaboration.</p>
          </div>
          <div class="card">
            <h3>Action</h3>
            <p>Direct intervention and sustainable projects.</p>
          </div>
        </div>
      </div>
    </section>
  `,e}function u(){const e=document.createElement("div");return e.classList.add("page-content"),e.innerHTML=`
    <section class="section">
      <div class="container">
        <h1 class="text-center section-title">About Us</h1>
        <div class="about-content">
          <p class="lead text-center">We are a non-profit organization dedicated to uplifting communities through sustainable development, education, and social welfare.</p>
          <br>
          <div class="grid-2">
            <div>
              <h3>Our Vision</h3>
              <p>To create a world where every individual has the opportunity to thrive and reach their full potential.</p>
            </div>
            <div>
              <h3>Our Mission</h3>
              <p>To empower marginalized communities by providing access to resources, education, and support networks.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,e}function m(){const e=document.createElement("div");return e.classList.add("page-content"),e.innerHTML=`
    <section class="section">
      <div class="container">
        <h1 class="text-center section-title">Meet Our Founder</h1>
        <div class="founder-card">
          <!-- <img src="/path/to/founder.jpg" alt="Founder Name" class="founder-img"> -->
          <div class="founder-info text-center">
            <h2>Jane Doe</h2>
            <p class="founder-title">Founder & CEO</p>
            <p class="founder-bio">
              With over 20 years of experience in social work, Jane Doe established Thrive Together to bridge the gap between resources and those in need. Her passion for community service drives every initiative we undertake.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,e}function v(){const e=document.createElement("div");e.classList.add("page-content");const a=[{name:"Research",desc:"Analyzing data to identify key areas for intervention."},{name:"Operations",desc:"Ensuring smooth execution of all our on-ground activities."},{name:"Social Media",desc:"Spreading awareness and engaging with our digital community."},{name:"Content",desc:"Storytelling that amplifies the voices of those we serve."},{name:"Public Relations",desc:"Building partnerships and managing media relations."}].map(i=>`
    <div class="card dept-card">
      <h3>${i.name}</h3>
      <p>${i.desc}</p>
    </div>
  `).join("");return e.innerHTML=`
    <section class="section">
      <div class="container">
        <h1 class="text-center section-title">Our Departments</h1>
        <div class="grid-3">
          ${a}
        </div>
      </div>
    </section>
  `,e}function h(){const e=document.createElement("div");e.classList.add("page-content");const a=[{src:"https://via.placeholder.com/400x300/DAB1DA/ffffff?text=Event+1",alt:"Community Event"},{src:"https://via.placeholder.com/400x300/DAB1DA/ffffff?text=Workshop",alt:"Workshop"},{src:"https://via.placeholder.com/400x300/DAB1DA/ffffff?text=Volunteers",alt:"Our Volunteers"},{src:"https://via.placeholder.com/400x300/DAB1DA/ffffff?text=Donation+Drive",alt:"Donation Drive"},{src:"https://via.placeholder.com/400x300/DAB1DA/ffffff?text=School+Visit",alt:"School Visit"},{src:"https://via.placeholder.com/400x300/DAB1DA/ffffff?text=Team",alt:"Our Team"}].map(i=>`
    <div class="gallery-item">
      <img src="${i.src}" alt="${i.alt}" loading="lazy">
      <div class="overlay">
        <p>${i.alt}</p>
      </div>
    </div>
  `).join("");return e.innerHTML=`
    <section class="section">
      <div class="container">
        <h1 class="text-center section-title">Gallery</h1>
        <div class="gallery-grid">
          ${a}
        </div>
      </div>
    </section>
  `,e}function f(){const e=document.createElement("div");e.classList.add("page-content");const a=[{title:"Education for All",desc:"Providing scholarships and study materials to underprivileged children.",impact:"1000+ Students supported"},{title:"Health Camps",desc:"Free medical checkups and medicine distribution in rural areas.",impact:"5000+ Patients treated"},{title:"Skill Development",desc:"Vocational training programs to empower youth and women.",impact:"200+ Jobs secured"},{title:"Green Earth",desc:"Tree plantation drives and waste management workshops.",impact:"10,000+ Trees planted"}].map(i=>`
    <div class="program-card">
      <div class="program-content">
        <h3>${i.title}</h3>
        <p>${i.desc}</p>
        <span class="impact-badge">${i.impact}</span>
        <button class="btn btn-sm">Learn More</button>
      </div>
    </div>
  `).join("");return e.innerHTML=`
    <section class="section">
      <div class="container">
        <h1 class="text-center section-title">Our Programs</h1>
        <div class="programs-list">
          ${a}
        </div>
      </div>
    </section>
  `,e}function g(){const e=document.createElement("div");return e.classList.add("page-content"),e.innerHTML=`
    <section class="section">
      <div class="container">
        <h1 class="text-center section-title">Get Involved</h1>
        <div class="grid-2 gap-4">
          <!-- Volunteer Section -->
          <div class="card p-4">
            <h2>Volunteer With Us</h2>
            <p>Join our team of dedicated volunteers and make a tangible difference in society.</p>
            <ul class="list-check">
              <li>Teaching & Mentorship</li>
              <li>Event Management</li>
              <li>Content Creation</li>
              <li>Field Work</li>
            </ul>
            <br>
            <a href="https://docs.google.com/forms/d/e/1FAIpQLScRvbeYHcAElLLx2tym4SqcS5c8sdGy_FoR4SlBKwzoUMA9bg/viewform" target="_blank" class="btn">Apply Now</a>
          </div>

          <!-- Donate Section -->
          <div class="card p-4 highlight-border">
            <h2>Donate</h2>
            <p>Your contributions help us sustain our programs and reach more people in need.</p>
            <div class="text-center" style="margin-top: 1.5rem;">
               <img src="/src/assets/images/donate-qr.png" alt="Scan to Donate" style="max-width: 200px; margin: 0 auto; display: block;">
               <p style="margin-top: 0.5rem; font-weight: 500;">Scan QR to Donate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,e}function b(){const e=document.createElement("div");return e.classList.add("page-content"),e.innerHTML=`
    <section class="section">
      <div class="container">
        <h1 class="text-center section-title">Contact Us</h1>
        <div class="contact-wrapper">
          <div class="contact-info">
            <h3>Get in Touch</h3>
            <p>Have questions? We'd love to hear from you.</p>
            <br>
            <div class="info-item">
              <strong>Email:</strong> contact@thrivetogether.org
            </div>
            <div class="info-item">
              <strong>Phone:</strong> +1 (555) 123-4567
            </div>
            <div class="info-item">
              <strong>Address:</strong> 123 Community Lane, Cityville, ST 12345
            </div>
          </div>

          <form class="contact-form" id="contactForm">
            <div class="form-group">
              <label for="name">Name</label>
              <input type="text" id="name" name="name" required placeholder="Your Name">
            </div>
            <div class="form-group">
              <label for="email">Email</label>
              <input type="email" id="email" name="email" required placeholder="Your Email">
            </div>
            <div class="form-group">
              <label for="message">Message</label>
              <textarea id="message" name="message" rows="5" required placeholder="How can we help?"></textarea>
            </div>
            <button type="submit" class="btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  `,e.querySelector("#contactForm").addEventListener("submit",t=>{t.preventDefault(),alert("Thank you for contacting us! We will get back to you soon."),t.target.reset()}),e}const o=document.querySelector("#app"),y={"/":c,"/index.html":c,"/about":u,"/founder":m,"/departments":v,"/gallery":h,"/programs":f,"/get-involved":g,"/contact":b};function l(){const e=window.location.pathname,t=y[e]||c;o.innerHTML="",o.appendChild(d());const a=document.createElement("main");a.id="main-content",a.classList.add("main-content"),a.appendChild(t()),o.appendChild(a),o.appendChild(p()),w()}function L(e){history.pushState(null,null,e),l()}function w(){document.querySelectorAll("a").forEach(e=>{e.host===window.location.host&&!e.hasAttribute("target")&&e.addEventListener("click",t=>{t.preventDefault();const a=e.getAttribute("href");L(a)})})}window.addEventListener("popstate",l);document.addEventListener("DOMContentLoaded",l);

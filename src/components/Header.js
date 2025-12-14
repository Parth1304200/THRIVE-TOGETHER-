
export function Header() {
  const header = document.createElement('header');
  header.classList.add('header');

  header.innerHTML = `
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
  `;

  // Mobile Menu Logic
  const mobileBtn = header.querySelector('.mobile-menu-btn');
  const navMenu = header.querySelector('.nav-menu');

  mobileBtn.addEventListener('click', () => {
    mobileBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  return header;
}

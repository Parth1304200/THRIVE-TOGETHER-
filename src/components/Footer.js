
export function Footer() {
    const footer = document.createElement('footer');
    footer.classList.add('footer');

    footer.innerHTML = `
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
  `;

    return footer;
}

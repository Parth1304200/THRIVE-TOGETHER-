
export function Contact() {
    const page = document.createElement('div');
    page.classList.add('page-content');

    page.innerHTML = `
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
  `;

    // Add event listener for form submission
    page.querySelector('#contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for contacting us! We will get back to you soon.');
        e.target.reset();
    });

    return page;
}

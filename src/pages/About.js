
export function About() {
    const about = document.createElement('div');
    about.classList.add('page-content');

    about.innerHTML = `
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
  `;
    return about;
}

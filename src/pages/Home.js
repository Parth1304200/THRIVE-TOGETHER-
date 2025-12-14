
export function Home() {
  const home = document.createElement('div');
  home.classList.add('home-page');

  home.innerHTML = `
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
  `;

  return home;
}

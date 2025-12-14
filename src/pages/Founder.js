
export function Founder() {
    const page = document.createElement('div');
    page.classList.add('page-content');

    page.innerHTML = `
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
  `;
    return page;
}

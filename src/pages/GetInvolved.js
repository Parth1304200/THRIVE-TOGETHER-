
export function GetInvolved() {
  const page = document.createElement('div');
  page.classList.add('page-content');

  page.innerHTML = `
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
  `;
  return page;
}


export function Departments() {
    const page = document.createElement('div');
    page.classList.add('page-content');

    const depts = [
        { name: 'Research', desc: 'Analyzing data to identify key areas for intervention.' },
        { name: 'Operations', desc: 'Ensuring smooth execution of all our on-ground activities.' },
        { name: 'Social Media', desc: 'Spreading awareness and engaging with our digital community.' },
        { name: 'Content', desc: 'Storytelling that amplifies the voices of those we serve.' },
        { name: 'Public Relations', desc: 'Building partnerships and managing media relations.' }
    ];

    const deptHTML = depts.map(dept => `
    <div class="card dept-card">
      <h3>${dept.name}</h3>
      <p>${dept.desc}</p>
    </div>
  `).join('');

    page.innerHTML = `
    <section class="section">
      <div class="container">
        <h1 class="text-center section-title">Our Departments</h1>
        <div class="grid-3">
          ${deptHTML}
        </div>
      </div>
    </section>
  `;
    return page;
}

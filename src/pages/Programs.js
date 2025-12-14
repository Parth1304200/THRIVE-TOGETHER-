
export function Programs() {
    const page = document.createElement('div');
    page.classList.add('page-content');

    const programs = [
        {
            title: 'Education for All',
            desc: 'Providing scholarships and study materials to underprivileged children.',
            impact: '1000+ Students supported'
        },
        {
            title: 'Health Camps',
            desc: 'Free medical checkups and medicine distribution in rural areas.',
            impact: '5000+ Patients treated'
        },
        {
            title: 'Skill Development',
            desc: 'Vocational training programs to empower youth and women.',
            impact: '200+ Jobs secured'
        },
        {
            title: 'Green Earth',
            desc: 'Tree plantation drives and waste management workshops.',
            impact: '10,000+ Trees planted'
        }
    ];

    const programsHTML = programs.map(prog => `
    <div class="program-card">
      <div class="program-content">
        <h3>${prog.title}</h3>
        <p>${prog.desc}</p>
        <span class="impact-badge">${prog.impact}</span>
        <button class="btn btn-sm">Learn More</button>
      </div>
    </div>
  `).join('');

    page.innerHTML = `
    <section class="section">
      <div class="container">
        <h1 class="text-center section-title">Our Programs</h1>
        <div class="programs-list">
          ${programsHTML}
        </div>
      </div>
    </section>
  `;
    return page;
}

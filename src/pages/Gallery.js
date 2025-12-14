
export function Gallery() {
    const page = document.createElement('div');
    page.classList.add('page-content');

    // Placeholder images
    const images = [
        { src: 'https://via.placeholder.com/400x300/DAB1DA/ffffff?text=Event+1', alt: 'Community Event' },
        { src: 'https://via.placeholder.com/400x300/DAB1DA/ffffff?text=Workshop', alt: 'Workshop' },
        { src: 'https://via.placeholder.com/400x300/DAB1DA/ffffff?text=Volunteers', alt: 'Our Volunteers' },
        { src: 'https://via.placeholder.com/400x300/DAB1DA/ffffff?text=Donation+Drive', alt: 'Donation Drive' },
        { src: 'https://via.placeholder.com/400x300/DAB1DA/ffffff?text=School+Visit', alt: 'School Visit' },
        { src: 'https://via.placeholder.com/400x300/DAB1DA/ffffff?text=Team', alt: 'Our Team' },
    ];

    const galleryHTML = images.map(img => `
    <div class="gallery-item">
      <img src="${img.src}" alt="${img.alt}" loading="lazy">
      <div class="overlay">
        <p>${img.alt}</p>
      </div>
    </div>
  `).join('');

    page.innerHTML = `
    <section class="section">
      <div class="container">
        <h1 class="text-center section-title">Gallery</h1>
        <div class="gallery-grid">
          ${galleryHTML}
        </div>
      </div>
    </section>
  `;
    return page;
}

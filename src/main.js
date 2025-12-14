import './style.css'
import { Header } from './components/Header.js'
import { Footer } from './components/Footer.js'
import { Home } from './pages/Home.js'
import { About } from './pages/About.js'
import { Founder } from './pages/Founder.js'
import { Departments } from './pages/Departments.js'
import { Gallery } from './pages/Gallery.js'
import { Programs } from './pages/Programs.js'
import { GetInvolved } from './pages/GetInvolved.js'
import { Contact } from './pages/Contact.js'

const app = document.querySelector('#app')

// Routes configuration
const routes = {
  '/': Home,
  '/index.html': Home,
  '/about': About,
  '/founder': Founder,
  '/departments': Departments,
  '/gallery': Gallery,
  '/programs': Programs,
  '/get-involved': GetInvolved,
  '/contact': Contact,
}

// Router Function
function router() {
  const path = window.location.pathname
  const PageComponent = routes[path] || Home // Default to Home or 404

  app.innerHTML = ''
  app.appendChild(Header())

  const main = document.createElement('main')
  main.id = 'main-content'
  main.classList.add('main-content')
  main.appendChild(PageComponent())
  app.appendChild(main)

  app.appendChild(Footer())

  // Re-attach listeners after rendering
  attachLinkListeners()
}

// Handle Navigation
function navigate(url) {
  history.pushState(null, null, url)
  router()
}

// Intercept clicks on links
function attachLinkListeners() {
  document.querySelectorAll('a').forEach(link => {
    // Only intercept local links
    if (link.host === window.location.host && !link.hasAttribute('target')) {
      link.addEventListener('click', e => {
        e.preventDefault()
        const href = link.getAttribute('href')
        navigate(href)
      })
    }
  })
}

// Listen for popstate (back/forward)
window.addEventListener('popstate', router)

// Initial Load
document.addEventListener('DOMContentLoaded', router)

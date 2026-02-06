const links = document.querySelectorAll('a[href^="#"]')
links.forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1)
    const el = document.getElementById(id)
    if (el) {
      e.preventDefault()
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      history.pushState(null, '', `#${id}`)
    }
  })
})
const about = document.querySelector('#about')
if (about) {
  const lines = about.querySelectorAll('.about-line')
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        lines.forEach((p, i) => {
          setTimeout(() => p.classList.add('visible'), i * 900)
        })
        obs.disconnect()
      }
    })
  }, { threshold: 0.2 })
  obs.observe(about)
}

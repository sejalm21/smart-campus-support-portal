import { useState } from 'react'

export default function CampusLinks() {
  const [search, setSearch] = useState('')

  const services = [
    {
      name: 'Student Portal',
      description: 'View your student profile and college records.',
      button: 'Open Portal',
      url: 'https://example.com/portal'
    },
    {
      name: 'Library Catalogue',
      description: 'Find books and library resources.',
      button: 'View Library',
      url: 'https://example.com/library'
    },
    {
      name: 'LMS – Online Classes',
      description: 'Access classes, materials and assignments.',
      button: 'Open LMS',
      url: 'https://example.com/lms'
    },
    {
      name: 'College Email',
      description: 'Read your college emails.',
      button: 'Open Email',
      url: 'https://example.com/email'
    }
  ]

  const results = services.filter((service) =>
    service.name.toLowerCase().includes(search.trim().toLowerCase())
  )

  return (
    <main className="campus-page">
      <p>COLLEGE SERVICES</p>
      <h1>Campus Links</h1>
      <p>Quickly open your college online services.</p>

      <input
        className="faq-search"
        aria-label="Search campus services"
        placeholder="Search campus services..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <h2>Popular services</h2>

      {results.length === 0 && <p>No matching services found.</p>}

      <div className="campus-grid">
        {results.map((service) => (
          <article className="campus-card" key={service.name}>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <a
              href={service.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {service.button} →
            </a>
          </article>
        ))}
      </div>
    </main>
  )
}
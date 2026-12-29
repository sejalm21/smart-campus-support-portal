import { useState, useEffect } from 'react'
import FAQ from './FAQ'
import LabSchedule from './LabSchedule'
import CampusLinks from './CampusLinks'
import GetHelp from './GetHelp'
import Announcements from './Announcements'
import { announcements } from './announcementData'
import './App.css'

function App() {
  const [page, setPage] = useState(window.location.hash)

useEffect(() => {
  const changePage = () => setPage(window.location.hash)
  window.addEventListener('hashchange', changePage)

  return () => window.removeEventListener('hashchange', changePage)
}, [])
  return (
    <div className="portal">
      <header className="header">
        <div className="brand">
          <div className="logo">SC</div>
          <div>
            <h2>Smart Campus IT Portal</h2>
            <p>Greenfield College</p>
          </div>
        </div>

        <nav>
  {[
    ['Home', '#home'],
    ['FAQs', '#faq'],
    ['Lab Schedule', '#labs'],
    ['Campus Links', '#links'],
    ['Get IT Help', '#help']
  ].map(([label, link]) => (
    <a
      key={link}
      href={link}
      className={(page || '#home') === link ? 'active-link' : ''}
      aria-current={(page || '#home') === link ? 'page' : undefined}
    >
      {label}
    </a>
  ))}
</nav>
      </header>
      {page === '#announcements' ? <Announcements /> : page === '#faq' ? <FAQ /> : page === '#labs' ? <LabSchedule /> : page === '#links' ? <CampusLinks /> : page === '#help' ? <GetHelp /> : (
      <main id="home">
        <section className="welcome">
          <p>GREENFIELD COLLEGE</p>
          <h1>Campus technology, made easier.</h1>
          <p>
            Find answers, check lab hours, open campus
            services, or contact IT.
          </p>
        </section>
        <section className="services">
  <h2>What do you need today?</h2>
  <p>Choose a service to get started.</p>

  <div className="service-grid">
    <a className="service-card" href="#faq">
      <span>❓</span>
      <h3>FAQs</h3>
      <p>Find answers to common questions.</p>
      <strong>Browse FAQs →</strong>
    </a>

    <a className="service-card" href="#labs">
      <span>📅</span>
      <h3>Lab Schedule</h3>
      <p>Check lab hours and availability.</p>
      <strong>View schedule →</strong>
    </a>

    <a className="service-card" href="#links">
      <span>🔗</span>
      <h3>Campus Links</h3>
      <p>Open college online services.</p>
      <strong>Open links →</strong>
    </a>

    <a className="service-card" href="#help">
      <span>✉️</span>
      <h3>Get IT Help</h3>
      <p>Send a request to the IT office.</p>
      <strong>Contact IT →</strong>
    </a>
  </div>
</section>
<section className="announcements">
  <div className="announcement-heading">
    <h2>Latest IT Announcements</h2>
    <a href="#announcements">View all →</a>
  </div>

  <div className="announcement-grid">
  {announcements.slice(0, 2).map((item) => (
    <article className="announcement-card" key={item.id}>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <small>{item.date}</small>
    </article>
  ))}
</div>
</section>

      </main>
      )}
      <footer className="footer">
  <div>
    <h3>Smart Campus IT Portal</h3>
    <p>Greenfield College · Student technology support</p>
  </div>

  <div>
    <h3>IT Office</h3>
    <p>Room 12, Admin Block</p>
    <p>it.helpdesk@greenfieldcollege.example</p>
  </div>
</footer>
    </div>
  )
}

export default App
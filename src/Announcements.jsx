import { announcements } from './announcementData'

export default function Announcements() {
  return (
    <main className="announcements-page">
      <a href="#home">← Back to Home</a>

      <p>CAMPUS UPDATES</p>
      <h1>IT Announcements</h1>
      <p>Read the latest updates from the college IT office.</p>

      {announcements.map((item) => (
        <article className="announcement-card" key={item.id}>
          <small>{item.date}</small>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </main>
  )
}
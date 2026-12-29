import { useState } from 'react'

export default function LabSchedule() {
  const [day, setDay] = useState('Monday')

  const days = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'
  ]

  const labs = [
    { name: 'Computer Lab 1', room: '101' },
    { name: 'Computer Lab 2', room: '102' },
    { name: 'Computer Lab 3', room: '103' }
  ]

  const schedule = {
    Monday: ['Open', 'Booked', 'Open'],
    Tuesday: ['Booked', 'Open', 'Open'],
    Wednesday: ['Open', 'Open', 'Booked'],
    Thursday: ['Open', 'Booked', 'Open'],
    Friday: ['Open', 'Open', 'Closed']
  }

  return (
    <main className="labs-page">
      <p>CAMPUS FACILITIES</p>
      <h1>Computer Lab Schedule</h1>
      <p>Check lab availability before you visit.</p>

      <div className="day-buttons">
        {days.map((name) => (
          <button
            key={name}
            className={day === name ? 'selected-day' : ''}
            onClick={() => setDay(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <h2>{day}’s lab hours</h2>

      {labs.map((lab, index) => (
        <div className="lab-row" key={lab.name}>
          <strong>{lab.name}</strong>
          <span>Room {lab.room}</span>
          <span>9 AM – 5 PM</span>
          <span>{schedule[day][index]}</span>
        </div>
      ))}
    </main>
  )
}
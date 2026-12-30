import { useState } from 'react'

export default function GetHelp() {
  const [request, setRequest] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    setRequest(Object.fromEntries(formData.entries()))

    window.scrollTo(0, 0)
  }

  return (
    <main className="help-page">
      <p>STUDENT SUPPORT</p>
      <h1>Get IT Help</h1>

      {request ? (
        <div className="help-form">
          <h2>✅ Form completed</h2>

          <p>Name: {request.student_name}</p>
          <p>Email: {request.student_email}</p>
          <p>Issue: {request.issue_type}</p>
          <p>Problem: {request.description}</p>

          <p>Demo confirmation. Your request has not been sent.</p>

          <button onClick={() => setRequest(null)}>
            Fill out another request
          </button>
        </div>
      ) : (
        <form className="help-form" onSubmit={handleSubmit}>
          <h2>Send a support request</h2>

          <label>
            Student name
            <input name="student_name" required />
          </label>

          <label>
            Student email
            <input name="student_email" type="email" required />
          </label>

          <label>
            Issue type
            <select name="issue_type" defaultValue="" required>
              <option value="" disabled>Choose a topic</option>
              <option>Wi-Fi</option>
              <option>Account</option>
              <option>Printing</option>
              <option>Other</option>
            </select>
          </label>

          <label>
            Describe the problem
            <textarea name="description" rows="4" required />
          </label>

          <p>Your demo request has been submitted successfully.</p>
          <button type="submit">Submit demo →</button>
        </form>
      )}
    </main>
  )
}